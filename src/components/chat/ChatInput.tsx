import { useState, type KeyboardEvent } from 'react';
import { Mic, ArrowUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ onSend, disabled, placeholder = 'Message KISU...' }: ChatInputProps) {
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="mx-auto flex max-w-md items-end gap-2 rounded-pill border border-kisu-border bg-kisu-surface px-2 py-2">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        className="max-h-28 flex-1 resize-none bg-transparent px-2.5 py-1.5 text-[15px] text-white placeholder:text-kisu-dim focus:outline-none"
      />
      <button
        onClick={() => navigate('/voice')}
        aria-label="Voice input"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white active:bg-white/10"
      >
        <Mic size={19} />
      </button>
      <button
        onClick={handleSend}
        disabled={!value.trim() || disabled}
        aria-label="Send"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-opacity disabled:opacity-30"
      >
        <ArrowUp size={19} strokeWidth={2.5} />
      </button>
    </div>
  );
}
