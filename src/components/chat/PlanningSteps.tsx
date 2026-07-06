import { Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AgentStatus } from '@/types';

const STEP_ORDER: { key: AgentStatus; label: string }[] = [
  { key: 'understanding', label: 'Understanding request' },
  { key: 'planning', label: 'Planning' },
  { key: 'searching', label: 'Searching references' },
  { key: 'generating', label: 'Generating response' },
];

export function PlanningSteps({ currentStatus }: { currentStatus: AgentStatus }) {
  const currentIndex = STEP_ORDER.findIndex((s) => s.key === currentStatus);

  return (
    <div className="kisu-card w-full max-w-[82%] px-4 py-3.5">
      <p className="mb-2.5 text-[14px] text-white">I'll take care of that for you.</p>
      <p className="mb-2 text-[12px] uppercase tracking-wide text-kisu-dim">Planning</p>
      <div className="space-y-2">
        {STEP_ORDER.map((step, i) => {
          const done = currentIndex > i || currentStatus === 'completed';
          const active = currentIndex === i;
          return (
            <div key={step.key} className="flex items-center gap-2.5">
              <div
                className={cn(
                  'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                  done ? 'border-white bg-white' : 'border-kisu-border'
                )}
              >
                {done && <Check size={10} className="text-black" strokeWidth={3} />}
                {active && !done && <Loader2 size={10} className="animate-spin text-white" />}
              </div>
              <span className={cn('text-[13px]', done || active ? 'text-white' : 'text-kisu-dim')}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
