import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  MessageSquare,
  Users,
  Box,
  LayoutGrid,
  Puzzle,
  Settings as SettingsIcon,
} from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { ListRow } from '@/components/ui/ListRow';

const navItems = [
  { icon: Plus, label: 'New Chat', path: '/new-chat' },
  { icon: MessageSquare, label: 'Chats', path: '/chat' },
  { icon: Users, label: 'Agents', path: '/new-chat' },
  { icon: Box, label: 'Memory', path: '/memory' },
  { icon: LayoutGrid, label: 'Tools', path: '/tools' },
  { icon: Puzzle, label: 'Plugins', path: '/plugins' },
  { icon: SettingsIcon, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  const { sidebarOpen, closeSidebar } = useUIStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  function go(path: string) {
    closeSidebar();
    navigate(path);
  }

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 z-40 bg-black/60"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
            className="fixed left-0 top-0 z-50 flex h-full w-[78%] max-w-xs flex-col border-r border-kisu-border bg-black px-4 pt-14"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div className="mb-6 flex items-center gap-3 px-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-kisu-elevated text-white">
                {user?.email?.[0]?.toUpperCase() ?? 'K'}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium text-white">{user?.email ?? 'Guest'}</p>
                <p className="text-[13px] text-kisu-muted">Free Plan</p>
              </div>
            </div>

            <div className="flex-1 divide-y divide-kisu-border/50 overflow-y-auto">
              {navItems.map((item) => (
                <ListRow
                  key={item.label}
                  icon={<item.icon size={18} />}
                  title={item.label}
                  onClick={() => go(item.path)}
                />
              ))}
            </div>

            <button
              onClick={() => {
                logout();
                closeSidebar();
                navigate('/login');
              }}
              className="mb-4 rounded-xl border border-kisu-border py-3 text-[14px] text-kisu-muted active:opacity-60"
            >
              Log out
            </button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
