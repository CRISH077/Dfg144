import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Conversation, ChatMessage } from '@/types';
import { generateId } from '@/lib/utils';

interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  createConversation: (agentId: string) => string;
  setActive: (id: string) => void;
  addMessage: (conversationId: string, message: Omit<ChatMessage, 'id' | 'createdAt'>) => string;
  appendToMessage: (conversationId: string, messageId: string, delta: string) => void;
  setMessageStatus: (conversationId: string, messageId: string, status: ChatMessage['status']) => void;
  deleteConversation: (id: string) => void;
  getActiveConversation: () => Conversation | undefined;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeConversationId: null,

      createConversation: (agentId) => {
        const id = generateId();
        const now = new Date().toISOString();
        const conversation: Conversation = {
          id,
          title: 'New chat',
          agentId,
          messages: [],
          createdAt: now,
          updatedAt: now,
        };
        set((s) => ({
          conversations: [conversation, ...s.conversations],
          activeConversationId: id,
        }));
        return id;
      },

      setActive: (id) => set({ activeConversationId: id }),

      addMessage: (conversationId, message) => {
        const id = generateId();
        const createdAt = new Date().toISOString();
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  updatedAt: createdAt,
                  title:
                    c.title === 'New chat' && message.role === 'user'
                      ? message.content.slice(0, 40)
                      : c.title,
                  messages: [...c.messages, { ...message, id, createdAt }],
                }
              : c
          ),
        }));
        return id;
      },

      appendToMessage: (conversationId, messageId, delta) => {
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === messageId ? { ...m, content: m.content + delta } : m
                  ),
                }
              : c
          ),
        }));
      },

      setMessageStatus: (conversationId, messageId, status) => {
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: c.messages.map((m) => (m.id === messageId ? { ...m, status } : m)),
                }
              : c
          ),
        }));
      },

      deleteConversation: (id) =>
        set((s) => ({
          conversations: s.conversations.filter((c) => c.id !== id),
          activeConversationId: s.activeConversationId === id ? null : s.activeConversationId,
        })),

      getActiveConversation: () => {
        const s = get();
        return s.conversations.find((c) => c.id === s.activeConversationId);
      },
    }),
    { name: 'kisu-chats' }
  )
);
