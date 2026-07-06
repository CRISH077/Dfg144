import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Square, Info } from 'lucide-react';
import { useChatStore } from '@/store/chatStore';

// Minimal ambient typing for the non-standard SpeechRecognition API.
interface SpeechRecognitionResultLike {
  transcript: string;
}
interface SpeechRecognitionEventLike extends Event {
  results: { [index: number]: { [index: number]: SpeechRecognitionResultLike } };
}
interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
}

export function VoiceAssistantPage() {
  const navigate = useNavigate();
  const { activeConversationId, createConversation, addMessage } = useChatStore();

  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [seconds, setSeconds] = useState(0);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let text = '';
      for (let i = 0; i < Object.keys(event.results).length; i++) {
        text += event.results[i][0].transcript;
      }
      setTranscript(text);
    };
    recognition.onerror = () => setSupported(false);
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
    timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);

    return () => {
      recognition.stop();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function stopAndSend() {
    recognitionRef.current?.stop();
    if (timerRef.current) clearInterval(timerRef.current);

    if (transcript.trim()) {
      const convId = activeConversationId ?? createConversation('general');
      addMessage(convId, { role: 'user', content: transcript.trim() });
    }
    navigate('/chat');
  }

  function cancel() {
    recognitionRef.current?.stop();
    if (timerRef.current) clearInterval(timerRef.current);
    navigate(-1);
  }

  return (
    <div className="flex min-h-screen flex-col bg-black px-6">
      <header
        className="flex items-center justify-between py-4"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 14px)' }}
      >
        <button onClick={cancel} aria-label="Close" className="flex h-9 w-9 items-center justify-center text-white">
          <X size={22} />
        </button>
        <h1 className="text-[16px] font-medium text-white">Voice Assistant</h1>
        <button aria-label="Info" className="flex h-9 w-9 items-center justify-center text-white">
          <Info size={20} />
        </button>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-kisu-border">
          <div className="flex items-end gap-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-white animate-pulse-dot"
                style={{
                  height: `${16 + (i % 3) * 12}px`,
                  animationDelay: `${i * 0.08}s`,
                  animationPlayState: listening ? 'running' : 'paused',
                }}
              />
            ))}
          </div>
        </div>

        {supported ? (
          <>
            <p className="text-[15px] text-white">{listening ? 'Listening...' : 'Stopped'}</p>
            <p className="font-mono text-[13px] text-kisu-muted">{formatSeconds(seconds)}</p>
            {transcript && <p className="max-w-xs text-center text-[14px] text-kisu-muted">{transcript}</p>}
          </>
        ) : (
          <p className="max-w-xs text-center text-[14px] text-kisu-muted">
            Voice input isn't supported in this browser. Try Chrome on Android, or type your message instead.
          </p>
        )}
      </div>

      <div className="flex items-center justify-center gap-6 pb-12">
        <button
          onClick={cancel}
          aria-label="Cancel"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-kisu-border text-white active:bg-white/5"
        >
          <X size={22} />
        </button>
        <button
          onClick={stopAndSend}
          aria-label="Stop and send"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-kisu-border text-white active:bg-white/5"
        >
          <Square size={20} fill="white" />
        </button>
      </div>
    </div>
  );
}

function formatSeconds(total: number) {
  const m = Math.floor(total / 60)
    .toString()
    .padStart(2, '0');
  const s = (total % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
