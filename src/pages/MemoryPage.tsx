import { useState } from 'react';
import { Search, User, Sliders, StickyNote, History } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useChatStore } from '@/store/chatStore';
import { ListRow } from '@/components/ui/ListRow';

export function MemoryPage() {
  const [query, setQuery] = useState('');
  const conversations = useChatStore((s) => s.conversations);
  const totalMessages = conversations.reduce((sum, c) => sum + c.messages.length, 0);

  const categories = [
    { icon: User, label: 'Personal Info', count: 0 },
    { icon: Sliders, label: 'Preferences', count: 0 },
    { icon: StickyNote, label: 'Important Notes', count: 0 },
    { icon: History, label: 'Chat History', count: totalMessages },
  ];

  return (
    <AppShell>
      <div className="px-4" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 20px)' }}>
        <h1 className="mb-5 text-[22px] font-medium text-white">Memory</h1>

        <div className="mb-5 flex items-center gap-2 rounded-pill border border-kisu-border bg-kisu-surface px-4 py-3">
          <Search size={16} className="text-kisu-dim" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search memories..."
            className="w-full bg-transparent text-[14px] text-white placeholder:text-kisu-dim focus:outline-none"
          />
        </div>

        <div className="kisu-card mb-4 divide-y divide-kisu-border/60 px-4">
          {categories
            .filter((c) => c.label.toLowerCase().includes(query.toLowerCase()) || !query)
            .map((c) => (
              <ListRow
                key={c.label}
                icon={<c.icon size={18} />}
                title={c.label}
                subtitle={`${c.count} items`}
                showChevron
              />
            ))}
        </div>

        <button className="kisu-pill w-full py-3 text-[14px] text-white active:opacity-60">Manage Memory</button>

        <p className="mt-4 text-center text-[12px] text-kisu-dim">
          Personal Info, Preferences, and Notes are stored on-device once you start using them —
          nothing is uploaded automatically.
        </p>
      </div>
    </AppShell>
  );
}
