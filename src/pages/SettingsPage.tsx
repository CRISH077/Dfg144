import { useState } from 'react';
import type { ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Server, Cpu, Palette, Globe, Vibrate, Volume2 } from 'lucide-react';
import { TopBar } from '@/components/layout/TopBar';
import { ListRow } from '@/components/ui/ListRow';
import { Toggle } from '@/components/ui/Toggle';
import { useSettingsStore } from '@/store/settingsStore';
import { api } from '@/lib/api';

export function SettingsPage() {
  const {
    apiBaseUrl,
    setApiBaseUrl,
    selectedModel,
    setSelectedModel,
    autoSpeech,
    toggleAutoSpeech,
    hapticFeedback,
    toggleHapticFeedback,
  } = useSettingsStore();

  const [editingUrl, setEditingUrl] = useState(false);
  const [urlDraft, setUrlDraft] = useState(apiBaseUrl);

  const { data: modelsData } = useQuery({
    queryKey: ['models', apiBaseUrl],
    queryFn: api.models,
    retry: false,
  });

  return (
    <div className="min-h-screen bg-black pb-10">
      <TopBar title="Settings" />

      <div className="px-4 pt-5">
        <Section title="Connection">
          {editingUrl ? (
            <div className="flex gap-2 px-4 py-3">
              <input
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="https://your-backend.onrender.com"
                className="flex-1 rounded-lg bg-kisu-elevated px-3 py-2 text-[13px] text-white focus:outline-none"
              />
              <button
                onClick={() => {
                  setApiBaseUrl(urlDraft.trim());
                  setEditingUrl(false);
                }}
                className="rounded-lg bg-white px-3 text-[13px] font-medium text-black"
              >
                Save
              </button>
            </div>
          ) : (
            <ListRow
              icon={<Server size={18} />}
              title="Backend URL"
              subtitle={apiBaseUrl}
              showChevron
              onClick={() => {
                setUrlDraft(apiBaseUrl);
                setEditingUrl(true);
              }}
            />
          )}
        </Section>

        <Section title="AI Model">
          {(modelsData?.models ?? []).map((m) => (
            <ListRow
              key={m.id}
              icon={<Cpu size={18} />}
              title={m.label}
              subtitle={m.context}
              trailing={
                selectedModel === m.id ? (
                  <span className="h-2 w-2 rounded-full bg-white" />
                ) : undefined
              }
              onClick={() => setSelectedModel(m.id)}
            />
          ))}
          {!modelsData && (
            <p className="px-4 py-3 text-[13px] text-kisu-dim">
              Connect a backend URL above to load available models.
            </p>
          )}
        </Section>

        <Section title="Appearance">
          <ListRow icon={<Palette size={18} />} title="Theme" subtitle="Nothing Dark" showChevron />
        </Section>

        <Section title="General">
          <ListRow icon={<Globe size={18} />} title="Language" subtitle="English" showChevron />
          <ListRow
            icon={<Volume2 size={18} />}
            title="Auto Speech"
            trailing={<Toggle checked={autoSpeech} onChange={toggleAutoSpeech} />}
          />
          <ListRow
            icon={<Vibrate size={18} />}
            title="Haptic Feedback"
            trailing={<Toggle checked={hapticFeedback} onChange={toggleHapticFeedback} />}
          />
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 px-1 text-[12px] uppercase tracking-wide text-kisu-dim">{title}</p>
      <div className="kisu-card divide-y divide-kisu-border/60 px-4">{children}</div>
    </div>
  );
}
