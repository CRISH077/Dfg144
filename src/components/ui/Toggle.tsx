import { cn } from '@/lib/utils';

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label?: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        'relative h-7 w-12 rounded-pill transition-colors duration-200 shrink-0',
        checked ? 'bg-white' : 'bg-kisu-elevated border border-kisu-border'
      )}
    >
      <span
        className={cn(
          'absolute top-1 h-5 w-5 rounded-full transition-transform duration-200',
          checked ? 'translate-x-6 bg-black' : 'translate-x-1 bg-white'
        )}
      />
    </button>
  );
}
