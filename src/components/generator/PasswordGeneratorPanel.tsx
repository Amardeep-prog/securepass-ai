import { useEffect, useState } from 'react';
import { Copy, RefreshCw, Check } from 'lucide-react';
import { generatePassword, type GeneratorOptions } from '../../lib/generator';
import { analyzePassword, strengthColor } from '../../lib/analysis';

const LENGTHS = [12, 16, 20, 24, 32, 64];

interface Props {
  onGenerated: (pw: string) => void;
}

export default function PasswordGeneratorPanel({ onGenerated }: Props) {
  const [opts, setOpts] = useState<GeneratorOptions>({
    length: 20,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    avoidSimilar: false,
    excludeAmbiguous: false,
    pronounceable: false,
  });
  const [value, setValue] = useState('');
  const [copied, setCopied] = useState(false);

  const regenerate = () => {
    const pw = generatePassword(opts);
    setValue(pw);
    onGenerated(pw);
  };

  useEffect(() => {
    regenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts]);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const analysis = value ? analyzePassword(value) : null;

  const toggle = (key: keyof GeneratorOptions) =>
    setOpts((o) => ({ ...o, [key]: !o[key] }));

  const checkboxes: { key: keyof GeneratorOptions; label: string }[] = [
    { key: 'uppercase', label: 'Uppercase' },
    { key: 'lowercase', label: 'Lowercase' },
    { key: 'numbers', label: 'Numbers' },
    { key: 'symbols', label: 'Symbols' },
    { key: 'avoidSimilar', label: 'Avoid Similar Characters' },
    { key: 'excludeAmbiguous', label: 'Exclude Ambiguous' },
    { key: 'pronounceable', label: 'Pronounceable' },
  ];

  return (
    <div className="glass glow-border rounded-2xl p-5 sm:p-6">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Enterprise Generator</p>

      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3.5">
        <span className="mono flex-1 break-all text-sm text-white">{value}</span>
        <button onClick={copy} aria-label="Copy password" className="focus-ring text-white/40 transition hover:text-[#00e5ff]">
          {copied ? <Check className="h-4 w-4 text-[#00ff88]" /> : <Copy className="h-4 w-4" />}
        </button>
        <button onClick={regenerate} aria-label="Regenerate password" className="focus-ring text-white/40 transition hover:text-[#00e5ff]">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {analysis && (
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${analysis.strengthPercent}%`, background: strengthColor(analysis.strengthPercent) }}
          />
        </div>
      )}

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs text-white/50">
          <span>Length</span>
          <span className="mono text-[#00e5ff]">{opts.length}</span>
        </div>
        <input
          type="range"
          min={8}
          max={64}
          value={opts.length}
          onChange={(e) => setOpts((o) => ({ ...o, length: Number(e.target.value) }))}
          className="w-full accent-[#00e5ff]"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {LENGTHS.map((l) => (
            <button
              key={l}
              onClick={() => setOpts((o) => ({ ...o, length: l }))}
              className={`focus-ring rounded-full border px-2.5 py-0.5 text-[11px] transition ${
                opts.length === l ? 'border-[#00e5ff]/50 bg-[#00e5ff]/15 text-[#00e5ff]' : 'border-white/10 text-white/40 hover:border-white/25'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {checkboxes.map((cb) => (
          <label
            key={cb.key}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] text-white/60 transition hover:border-[#00e5ff]/30"
          >
            <input
              type="checkbox"
              checked={Boolean(opts[cb.key])}
              onChange={() => toggle(cb.key)}
              className="h-3.5 w-3.5 accent-[#00e5ff]"
            />
            {cb.label}
          </label>
        ))}
      </div>
    </div>
  );
}
