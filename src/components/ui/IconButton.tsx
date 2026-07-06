import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'ghost' | 'filled' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'h-8 w-8',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
};

export function IconButton({ children, variant = 'ghost', size = 'md', className, ...props }: IconButtonProps) {
  return (
    <button
      className={cn(
        'flex items-center justify-center rounded-full transition-colors active:scale-95',
        sizeMap[size],
        variant === 'ghost' && 'text-white hover:bg-white/5',
        variant === 'filled' && 'bg-white text-black hover:bg-white/90',
        variant === 'outline' && 'border border-kisu-border text-white hover:bg-white/5',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
