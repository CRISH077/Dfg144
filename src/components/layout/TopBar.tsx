import { ChevronLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';

interface TopBarProps {
  title: string;
  variant?: 'back' | 'close';
  trailing?: ReactNode;
}

export function TopBar({ title, variant = 'back', trailing }: TopBarProps) {
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-20 flex items-center gap-3 border-b border-kisu-border bg-black/90 px-4 py-3.5 backdrop-blur-xl"
      style={{ paddingTop: 'calc(env(safe-area-inset-top) + 14px)' }}
    >
      <button
        onClick={() => navigate(-1)}
        aria-label={variant === 'close' ? 'Close' : 'Back'}
        className="flex h-8 w-8 items-center justify-center rounded-full text-white active:bg-white/10"
      >
        {variant === 'close' ? <X size={20} /> : <ChevronLeft size={22} />}
      </button>
      <h1 className="flex-1 truncate text-[17px] font-medium text-white">{title}</h1>
      {trailing}
    </header>
  );
}
