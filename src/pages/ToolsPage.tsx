import { useQuery } from '@tanstack/react-query';
import { Search, ImageIcon, Code2, FileText, Mic, StickyNote, Calculator } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { api } from '@/lib/api';
import { ListRow } from '@/components/ui/ListRow';

const CATALOG = [
  { id: 'web_search', name: 'Web Search', description: 'Search anything on the web', icon: Search },
  { id: 'image_gen', name: 'Image Generator', description: 'Create stunning AI images', icon: ImageIcon },
  { id: 'code_runner', name: 'Code Runner', description: 'Run code in multiple languages', icon: Code2 },
  { id: 'file_analyzer', name: 'File Analyzer', description: 'Analyze documents & files', icon: FileText },
  { id: 'voice_assistant', name: 'Voice Assistant', description: 'Speak and get answers', icon: Mic },
  { id: 'note_maker', name: 'Note Maker', description: 'Create and manage notes', icon: StickyNote },
  { id: 'calculator', name: 'Calculator', description: 'Do calculations quickly', icon: Calculator },
];

export function ToolsPage() {
  const { data } = useQuery({
    queryKey: ['plugins'],
    queryFn: api.plugins,
    retry: false,
  });

  const availableIds = new Set(data?.plugins.map((p) => p.id) ?? []);

  return (
    <AppShell>
      <div
        className="px-4 pt-5"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 20px)' }}
      >
        <h1 className="mb-5 text-[22px] font-medium text-white">Tools</h1>
        <div className="kisu-card divide-y divide-kisu-border/60 px-4">
          {CATALOG.map((tool) => {
            const available = availableIds.has(tool.id);
            return (
              <ListRow
                key={tool.id}
                icon={<tool.icon size={18} />}
                title={tool.name}
                subtitle={available ? tool.description : `${tool.description} · Coming soon`}
                showChevron
                onClick={() => {}}
                className={!available ? 'opacity-50' : ''}
              />
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
