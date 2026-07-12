import { useState } from 'react';
import { Eye, EyeOff, ClipboardPaste, Wand2, ScanSearch } from 'lucide-react';
import { generatePassword } from '../lib/generator';

interface Props {
  password: string;
  onChange: (pw: string) => void;
  onAnalyze: () => void;
}

export default function PasswordInput({ password, onChange, onAnalyze }: Props) {
  const [show, setShow] = useState(false);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) onChange(text);
    } catch {
      // Clipboard permission denied — silently ignore, user can type/paste manually
    }
  };

  const handleGenerate = () => {
    const pw = generatePassword({
      length: 18,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      avoidSimilar: true,
      excludeAmbiguous: false,
      pronounceable: false,
    });
    onChange(pw);
    setShow(true);
  };

  return (
    <section className="mx-auto mt-10 max-w-3xl px-6" id="analyzer">
      <div className="glass glow-border relative overflow-hidden rounded-2xl p-5 sm:p-6">
        <div className="scanline pointer-events-none absolute inset-0 rounded-2xl" />
        <label htmlFor="pw-input" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">
          Password Input
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              id="pw-input"
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Type or paste a password to analyze…"
              spellCheck={false}
              autoComplete="off"
              className="mono focus-ring w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 pr-11 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-[#00e5ff]/50"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? 'Hide password' : 'Show password'}
              className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-[#00e5ff]"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={handlePaste}
            className="focus-ring flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70 transition hover:border-[#00e5ff]/40 hover:text-white"
          >
            <ClipboardPaste className="h-3.5 w-3.5" /> Paste Password
          </button>
          <button
            onClick={handleGenerate}
            className="focus-ring flex items-center gap-1.5 rounded-lg border border-[#7b61ff]/30 bg-[#7b61ff]/10 px-3 py-2 text-xs text-[#c3b8ff] transition hover:border-[#7b61ff]/60 hover:bg-[#7b61ff]/20"
          >
            <Wand2 className="h-3.5 w-3.5" /> Generate Secure Password
          </button>
          <button
            onClick={onAnalyze}
            className="focus-ring ml-auto flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00e5ff] to-[#7b61ff] px-4 py-2 text-xs font-semibold text-[#050816] shadow-[0_0_20px_-4px_rgba(0,229,255,0.6)] transition hover:brightness-110"
          >
            <ScanSearch className="h-3.5 w-3.5" /> Analyze
          </button>
        </div>
      </div>
    </section>
  );
}
