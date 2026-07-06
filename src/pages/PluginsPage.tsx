import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Globe, Youtube, FileText, Calculator, Languages, Download, Check } from 'lucide-react';
import { TopBar } from '@/components/layout/TopBar';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';

const CATALOG = [
  { id: 'web_browser', name: 'Web Browser', description: 'Browse the web within KISU', icon: Globe },
  { id: 'youtube_summarizer', name: 'YouTube Summarizer', description: 'Summarize YouTube videos', icon: Youtube },
  { id: 'pdf_reader', name: 'PDF Reader', description: 'Read and analyze PDF files', icon: FileText },
  { id: 'calculator', name: 'Calculator', description: 'Do calculations quickly', icon: Calculator },
  { id: 'translator', name: 'Translator', description: 'Translate between languages', icon: Languages },
];

const TABS = ['All', 'Installed', 'Popular'] as const;

export function PluginsPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('All');

  const { data } = useQuery({ queryKey: ['plugins'], queryFn: api.plugins, retry: false });
  const installedIds = new Set(data?.plugins.map((p) => p.id) ?? []);

  const list = CATALOG.filter((p) => {
    if (tab === 'Installed') return installedIds.has(p.id);
    if (tab === 'Popular') return ['web_browser', 'pdf_reader', 'calculator'].includes(p.id);
    return true;
  });

  return (
    <div className="min-h-screen bg-black pb-10">
      <TopBar title="Plugins" />

      <div className="px-4 pt-4">
        <div className="mb-5 flex gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'rounded-pill px-4 py-1.5 text-[13px] transition-colors',
                tab === t ? 'bg-white text-black' : 'border border-kisu-border text-kisu-muted'
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="kisu-card mb-5 divide-y divide-kisu-border/60 px-4">
          {list.map((plugin) => {
            const installed = installedIds.has(plugin.id);
            return (
              <div key={plugin.id} className="flex items-center gap-3 py-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kisu-elevated text-white">
                  <plugin.icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] text-white">{plugin.name}</p>
                  <p className="truncate text-[13px] text-kisu-muted">{plugin.description}</p>
                </div>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-kisu-border text-white">
                  {installed ? <Check size={15} /> : <Download size={15} />}
                </div>
              </div>
            );
          })}
          {list.length === 0 && <p className="py-6 text-center text-[13px] text-kisu-dim">No plugins here yet.</p>}
        </div>

        <button className="kisu-pill flex w-full items-center justify-center gap-2 py-3 text-[14px] text-white active:opacity-60">
          Explore More Plugins
        </button>
      </div>
    </div>
  );
}
