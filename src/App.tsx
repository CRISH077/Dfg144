import { Navigate, Route, Routes } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuthStore } from '@/store/authStore';
import { SplashPage } from '@/pages/SplashPage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ChatPage } from '@/pages/ChatPage';
import { ToolsPage } from '@/pages/ToolsPage';
import { MemoryPage } from '@/pages/MemoryPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { PluginsPage } from '@/pages/PluginsPage';
import { VoiceAssistantPage } from '@/pages/VoiceAssistantPage';
import { NewChatPage } from '@/pages/NewChatPage';

function RequireAuth({ children }: { children: ReactNode }) {
  const token = useAuthStore((s) => s.token);
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/chat"
        element={
          <RequireAuth>
            <ChatPage />
          </RequireAuth>
        }
      />
      <Route
        path="/tools"
        element={
          <RequireAuth>
            <ToolsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/memory"
        element={
          <RequireAuth>
            <MemoryPage />
          </RequireAuth>
        }
      />
      <Route
        path="/settings"
        element={
          <RequireAuth>
            <SettingsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/plugins"
        element={
          <RequireAuth>
            <PluginsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/voice"
        element={
          <RequireAuth>
            <VoiceAssistantPage />
          </RequireAuth>
        }
      />
      <Route
        path="/new-chat"
        element={
          <RequireAuth>
            <NewChatPage />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
