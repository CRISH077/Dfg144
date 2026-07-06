import { useState } from 'react';
import { Server, ChevronDown } from 'lucide-react';
import { useSettingsStore } from '@/store/settingsStore';
import { cn } from '@/lib/utils';

export function ServerUrlField() {
  const { apiBaseUrl, setApiBaseUrl } = useSettingsStore();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(apiBaseUrl);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setApiBaseUrl(draft.trim().replace(/\/$/, ''));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 text-[13px] text-kisu-dim"
      >
        <Server size={14} />
        <span className="flex-1 truncate text-left">Server: {apiBaseUrl}</span>
        <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="mt-2 flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="https://your-backend.onrender.com"
            className="flex-1 rounded-lg border border-kisu-border bg-kisu-surface px-3 py-2 text-[13px] text-white placeholder:text-kisu-dim focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-white px-3 text-[13px] font-medium text-black"
          >
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      )}
    </div>
  );
}
