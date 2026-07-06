import { MessageCircle, LayoutGrid, Box, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/uiStore';

const tabs = [
  { path: '/chat', icon: MessageCircle },
  { path: '/tools', icon: LayoutGrid },
  { path: '/memory', icon: Box },
] as const;

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const openSidebar = useUIStore((s) => s.openSidebar);

  return (
    <nav
      className="border-t border-kisu-border bg-black/90 backdrop-blur-xl"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-md items-center justify-around py-2.5">
        {tabs.map(({ path, icon: Icon }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              aria-label={path.slice(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors"
            >
              <Icon size={22} className={cn(active ? 'text-white' : 'text-kisu-dim')} strokeWidth={active ? 2.25 : 1.75} />
            </button>
          );
        })}
        <button
          onClick={openSidebar}
          aria-label="profile"
          className="flex h-11 w-11 items-center justify-center rounded-full transition-colors"
        >
          <User size={22} className="text-kisu-dim" strokeWidth={1.75} />
        </button>
      </div>
    </nav>
  );
}
