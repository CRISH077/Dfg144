import { cn } from '@/lib/utils';

export function KisuWordmark({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'text-base tracking-[0.35em]',
    md: 'text-2xl tracking-[0.4em]',
    lg: 'text-4xl tracking-[0.5em]',
  };

  return (
    <span
      className={cn('font-mono font-medium uppercase select-none text-white', sizes[size], className)}
      style={{ fontFamily: '"JetBrains Mono", monospace' }}
    >
      KISU
    </span>
  );
}
