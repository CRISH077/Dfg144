import { useEffect, useRef, useState } from 'react';
import { Menu, SquarePen } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { useChatStore } from '@/store/chatStore';
import { useSettingsStore } from '@/store/settingsStore';
import { streamChatCompletion } from '@/lib/api';
import { KisuWordmark } from '@/components/ui/KisuWordmark';
import { ChatMessageBubble } from '@/components/chat/ChatMessageBubble';
import { ChatInput } from '@/components/chat/ChatInput';
import { PlanningSteps } from '@/components/chat/PlanningSteps';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomNav } from '@/components/layout/BottomNav';
import { getAgent } from '@/lib/agents';
import type { AgentStatus } from '@/types';

export function ChatPage() {
  const openSidebar = useUIStore((s) => s.openSidebar);
  const user = useAuthStore((s) => s.user);
  const selectedModel = useSettingsStore((s) => s.selectedModel);
  const {
    conversations,
    activeConversationId,
    createConversation,
    addMessage,
    appendToMessage,
    setMessageStatus,
    getActiveConversation,
  } = useChatStore();

  const [agentStatus, setAgentStatus] = useState<AgentStatus>('idle');
  const scrollRef = useRef<HTMLDivElement>(null);

  const conversation =
    getActiveConversation() ?? (activeConversationId === null ? undefined : conversations[0]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages.length, agentStatus]);

  async function handleSend(text: string) {
    let convId = activeConversationId;
    if (!convId) {
      convId = createConversation('general');
    }

    addMessage(convId, { role: 'user', content: text });
    setAgentStatus('understanding');

    const assistantMsgId = addMessage(convId, { role: 'assistant', content: '', status: 'streaming' });
    setTimeout(() => setAgentStatus('generating'), 400);

    const conv = useChatStore.getState().conversations.find((c) => c.id === convId);
    const agent = getAgent(conv?.agentId ?? 'general');
    const history = (conv?.messages ?? [])
      .filter((m) => m.id !== assistantMsgId)
      .map((m) => ({ role: m.role, content: m.content }));
    const messagesWithSystem = [{ role: 'system', content: agent.systemPrompt }, ...history];

    let receivedAny = false;

    await streamChatCompletion(
      messagesWithSystem,
      (chunk) => {
        if (chunk.type === 'delta' && chunk.content) {
          receivedAny = true;
          setAgentStatus('completed');
          appendToMessage(convId!, assistantMsgId, chunk.content);
        } else if (chunk.type === 'done') {
          setMessageStatus(convId!, assistantMsgId, 'done');
          setAgentStatus('idle');
        } else if (chunk.type === 'error') {
          if (!receivedAny) {
            appendToMessage(convId!, assistantMsgId, chunk.error ?? 'Something went wrong.');
          }
          setMessageStatus(convId!, assistantMsgId, 'error');
          setAgentStatus('idle');
        }
      },
      { provider: 'openrouter', model: selectedModel }
    );
  }

  const messages = conversation?.messages ?? [];
  const firstName = user?.email?.split('@')[0] ?? 'there';

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Sidebar />

      <header
        className="sticky top-0 z-20 flex items-center justify-between border-b border-kisu-border bg-black/90 px-4 py-3.5 backdrop-blur-xl"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 14px)' }}
      >
        <button onClick={openSidebar} aria-label="Menu" className="flex h-9 w-9 items-center justify-center text-white">
          <Menu size={22} />
        </button>
        <KisuWordmark size="sm" />
        <button
          onClick={() => createConversation('general')}
          aria-label="New chat"
          className="flex h-9 w-9 items-center justify-center text-white"
        >
          <SquarePen size={20} />
        </button>
      </header>

      <main className="flex-1 space-y-4 px-4 pb-48 pt-5">
        {messages.length === 0 && (
          <div>
            <h1 className="text-[26px] font-medium text-white">Hello, {capitalize(firstName)}</h1>
            <p className="mt-1 text-[15px] text-kisu-muted">How can I help you today?</p>
          </div>
        )}

        {messages.map((m) => (
          <ChatMessageBubble key={m.id} message={m} />
        ))}

        {agentStatus !== 'idle' && agentStatus !== 'completed' && <PlanningSteps currentStatus={agentStatus} />}

        <div ref={scrollRef} />
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-kisu-border bg-black/95 backdrop-blur-xl">
        <div className="px-3 pt-2.5">
          <ChatInput onSend={handleSend} />
        </div>
        <BottomNav />
      </div>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
