import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';
import { Sidebar } from './Sidebar';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-black">
      <Sidebar />
      <div className="pb-24">{children}</div>
      <div className="fixed bottom-0 left-0 right-0 z-30">
        <BottomNav />
      </div>
    </div>
  );
}
