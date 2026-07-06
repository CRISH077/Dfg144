import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { TopBar } from '@/components/layout/TopBar';
import { AGENTS } from '@/lib/agents';
import { useChatStore } from '@/store/chatStore';
import { cn } from '@/lib/utils';

export function NewChatPage() {
  const [selected, setSelected] = useState<string>('general');
  const createConversation = useChatStore((s) => s.createConversation);
  const navigate = useNavigate();

  function handleCreate() {
    createConversation(selected);
    navigate('/chat');
  }

  return (
    <div className="min-h-screen bg-black">
      <TopBar title="New Chat" variant="close" />

      <div className="px-4 pt-4">
        <p className="mb-3 text-[13px] text-kisu-muted">Choose an Agent</p>

        <div className="kisu-card mb-6 divide-y divide-kisu-border/60 px-4">
          {AGENTS.map((agent) => (
            <button
              key={agent.id}
              onClick={() => setSelected(agent.id)}
              className="flex w-full items-center gap-3 py-3.5 text-left"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kisu-elevated text-white">
                <agent.icon size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] text-white">{agent.name}</p>
                <p className="truncate text-[13px] text-kisu-muted">{agent.description}</p>
              </div>
              <div
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                  selected === agent.id ? 'border-white bg-white' : 'border-kisu-border'
                )}
              >
                {selected === agent.id && <Check size={14} className="text-black" strokeWidth={3} />}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={handleCreate}
          className="flex w-full items-center justify-center gap-2 rounded-pill bg-white py-3.5 text-[15px] font-medium text-black active:opacity-80"
        >
          Create Chat
        </button>
      </div>
    </div>
  );
}
