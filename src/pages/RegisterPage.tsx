import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api, ApiError } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { KisuMark } from '@/components/ui/KisuMark';
import { ServerUrlField } from '@/components/ui/ServerUrlField';

export function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const setSession = useAuthStore((s) => s.setSession);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.register(email, password);
      setSession(res.token, res.user);
      navigate('/chat');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not reach the server. Check your API URL in Settings.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-black px-6">
      <div className="mb-10 flex flex-col items-center gap-4">
        <KisuMark size={64} />
        <h1 className="text-[20px] font-medium text-white">Create your account</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="kisu-card w-full px-4 py-3.5 text-[15px] text-white placeholder:text-kisu-dim focus:outline-none"
        />
        <input
          type="password"
          required
          minLength={8}
          placeholder="Password (min. 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="kisu-card w-full px-4 py-3.5 text-[15px] text-white placeholder:text-kisu-dim focus:outline-none"
        />

        {error && <p className="text-[13px] text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full rounded-pill bg-white py-3.5 text-[15px] font-medium text-black disabled:opacity-50"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-[14px] text-kisu-muted">
        Already have an account?{' '}
        <Link to="/login" className="text-white underline underline-offset-2">
          Sign in
        </Link>
      </p>

      <ServerUrlField />
    </div>
  );
}
