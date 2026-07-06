export type ChatRole = 'system' | 'user' | 'assistant' | 'tool';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  status?: 'streaming' | 'done' | 'error';
}

export interface Conversation {
  id: string;
  title: string;
  agentId: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface FreeModel {
  id: string;
  label: string;
  context: string;
  note?: string;
}

export interface ToolDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface MemoryCategory {
  id: string;
  label: string;
  count: number;
  icon: string;
}

export interface User {
  id: string;
  email: string;
}

export type AgentStatus =
  | 'idle'
  | 'understanding'
  | 'planning'
  | 'searching'
  | 'reading'
  | 'analyzing'
  | 'generating'
  | 'finalizing'
  | 'completed';
