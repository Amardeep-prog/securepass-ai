import { useEffect, useState } from 'react';
import { Copy, RefreshCw, Check } from 'lucide-react';
import { generatePassphrase, type PassphraseOptions } from '../../lib/generator';

const SEPARATORS = ['-', '_', '.', ''];

export default function PassphraseGeneratorPanel() {
  const [opts, setOpts] = useState<PassphraseOptions>({
    wordCount: 4,
    separator: '-',
    capitalize: true,
    includeNumber: true,
  });
  const [value, setValue] = useState('');
  const [copied, setCopied] = useState(false);

  const regenerate = () => setValue(generatePassphrase(opts));

  useEffect(() => {
    regenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts]);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="glass glow-border rounded-2xl p-5 sm:p-6">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Passphrase Generator</p>

      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3.5">
        <span className="mono flex-1 break-all text-sm text-[#00ff88]">{value}</span>
        <button onClick={copy} aria-label="Copy passphrase" className="focus-ring text-white/40 transition hover:text-[#00ff88]">
          {copied ? <Check className="h-4 w-4 text-[#00ff88]" /> : <Copy className="h-4 w-4" />}
        </button>
        <button onClick={regenerate} aria-label="Regenerate passphrase" className="focus-ring text-white/40 transition hover:text-[#00ff88]">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center justify-between text-xs text-white/50">
            <span>Word Count</span>
            <span className="mono text-[#00ff88]">{opts.wordCount}</span>
          </div>
          <input
            type="range"
            min={3}
            max={8}
            value={opts.wordCount}
            onChange={(e) => setOpts((o) => ({ ...o, wordCount: Number(e.target.value) }))}
            className="w-full accent-[#00ff88]"
          />
        </div>
        <div>
          <p className="mb-2 text-xs text-white/50">Separator</p>
          <div className="flex gap-1.5">
            {SEPARATORS.map((s) => (
              <button
                key={s || 'none'}
                onClick={() => setOpts((o) => ({ ...o, separator: s }))}
                className={`focus-ring flex-1 rounded-lg border py-1.5 text-xs transition ${
                  opts.separator === s ? 'border-[#00ff88]/50 bg-[#00ff88]/15 text-[#00ff88]' : 'border-white/10 text-white/40'
                }`}
              >
                {s === '' ? 'none' : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] text-white/60">
          <input
            type="checkbox"
            checked={opts.capitalize}
            onChange={() => setOpts((o) => ({ ...o, capitalize: !o.capitalize }))}
            className="h-3.5 w-3.5 accent-[#00ff88]"
          />
          Capitalize Words
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] text-white/60">
          <input
            type="checkbox"
            checked={opts.includeNumber}
            onChange={() => setOpts((o) => ({ ...o, includeNumber: !o.includeNumber }))}
            className="h-3.5 w-3.5 accent-[#00ff88]"
          />
          Include Number
        </label>
      </div>
    </div>
  );
}
