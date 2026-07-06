import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ListRowProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
  onClick?: () => void;
  showChevron?: boolean;
  className?: string;
}

export function ListRow({ icon, title, subtitle, trailing, onClick, showChevron, className }: ListRowProps) {
  const Comp = onClick ? 'button' : 'div';
  return (
    <Comp
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 py-3.5 text-left',
        onClick && 'active:opacity-60 transition-opacity',
        className
      )}
    >
      {icon && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kisu-elevated text-white">
          {icon}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] text-white">{title}</p>
        {subtitle && <p className="truncate text-[13px] text-kisu-muted">{subtitle}</p>}
      </div>
      {trailing}
      {showChevron && <ChevronRight size={18} className="text-kisu-dim shrink-0" />}
    </Comp>
  );
}
