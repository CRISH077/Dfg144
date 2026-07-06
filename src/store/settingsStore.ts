import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  apiBaseUrl: string;
  selectedModel: string;
  autoSpeech: boolean;
  hapticFeedback: boolean;
  setApiBaseUrl: (url: string) => void;
  setSelectedModel: (model: string) => void;
  toggleAutoSpeech: () => void;
  toggleHapticFeedback: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      apiBaseUrl: 'http://localhost:4000',
      selectedModel: 'nvidia/nemotron-3-ultra-550b-a55b:free',
      autoSpeech: true,
      hapticFeedback: true,
      setApiBaseUrl: (url) => set({ apiBaseUrl: url }),
      setSelectedModel: (model) => set({ selectedModel: model }),
      toggleAutoSpeech: () => set((s) => ({ autoSpeech: !s.autoSpeech })),
      toggleHapticFeedback: () => set((s) => ({ hapticFeedback: !s.hapticFeedback })),
    }),
    { name: 'kisu-settings' }
  )
);
