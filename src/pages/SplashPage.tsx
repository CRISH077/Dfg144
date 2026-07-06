import { useNavigate } from 'react-router-dom';
import { KisuMark } from '@/components/ui/KisuMark';
import { KisuWordmark } from '@/components/ui/KisuWordmark';

export function SplashPage() {
  const navigate = useNavigate();

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-between bg-black px-8 py-16"
      onClick={() => navigate('/login')}
    >
      <div />

      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3">
          <KisuWordmark size="lg" />
          <p className="text-[11px] tracking-[0.3em] text-kisu-muted">AI AGENT</p>
        </div>

        <KisuMark size={140} animated />

        <p className="text-center text-[15px] text-kisu-muted">
          Think. Ask. Create.
          <br />
          KISU is here to help.
        </p>
      </div>

      <div className="flex gap-1.5">
        <span className="h-1.5 w-5 rounded-pill bg-white" />
        <span className="h-1.5 w-1.5 rounded-pill bg-kisu-border" />
        <span className="h-1.5 w-1.5 rounded-pill bg-kisu-border" />
      </div>
    </div>
  );
}
