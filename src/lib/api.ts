import { useSettingsStore } from '@/store/settingsStore';
import { useAuthStore } from '@/store/authStore';
import type { FreeModel } from '@/types';

function getBaseUrl(): string {
  return useSettingsStore.getState().apiBaseUrl.replace(/\/$/, '');
}

function getToken(): string | null {
  return useAuthStore.getState().token;
}

class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${getBaseUrl()}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(res.status, data?.message ?? `Request failed with status ${res.status}`);
  }

  return data as T;
}

export const api = {
  register: (email: string, password: string) =>
    request<{ token: string; user: { id: string; email: string } }>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  login: (email: string, password: string) =>
    request<{ token: string; user: { id: string; email: string } }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  me: () => request<{ id: string; email: string }>('/api/v1/auth/me'),

  models: () => request<{ models: FreeModel[] }>('/api/v1/chat/models'),

  providers: () =>
    request<{ providers: { name: string; configured: boolean }[] }>('/api/v1/chat/providers'),

  plugins: () =>
    request<{ plugins: { id: string; name: string; description: string }[] }>('/api/v1/plugins'),
};

export interface StreamChunk {
  type: 'delta' | 'done' | 'error';
  content?: string;
  error?: string;
}

/**
 * Streams a chat completion from the backend's SSE endpoint.
 * Calls onChunk for every token/event and resolves when the stream ends.
 */
export async function streamChatCompletion(
  messages: { role: string; content: string }[],
  onChunk: (chunk: StreamChunk) => void,
  options: { provider?: string; model?: string } = {}
): Promise<void> {
  const token = getToken();
  const res = await fetch(`${getBaseUrl()}/api/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ messages, ...options }),
  });

  if (!res.ok || !res.body) {
    const errText = await res.text().catch(() => 'Stream request failed');
    onChunk({ type: 'error', error: errText });
    return;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice('data:'.length).trim();
      try {
        const chunk = JSON.parse(payload) as StreamChunk;
        onChunk(chunk);
        if (chunk.type === 'done' || chunk.type === 'error') return;
      } catch {
        // Ignore malformed keep-alive lines
      }
    }
  }
}

export { ApiError };
