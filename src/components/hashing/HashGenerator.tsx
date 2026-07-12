import { useEffect, useState } from 'react';
import { Copy, Check, Loader2 } from 'lucide-react';
import { generateHash, HASH_ALGORITHMS, type HashAlgorithm } from '../../lib/hashing';

const STRENGTH_COLOR: Record<string, string> = {
  Deprecated: '#ff4d6d',
  Weak: '#ffd54f',
  Recommended: '#00ff88',
};

export default function HashGenerator() {
  const [input, setInput] = useState('CorrectHorseBatteryStaple');
  const [hashes, setHashes] = useState<Partial<Record<HashAlgorithm, string>>>({});
  const [loading, setLoading] = useState<HashAlgorithm | null>(null);
  const [copied, setCopied] = useState<HashAlgorithm | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const algo of HASH_ALGORITHMS) {
        if (cancelled) return;
        setLoading(algo.id);
        try {
          const h = await generateHash(algo.id, input);
          if (!cancelled) setHashes((prev) => ({ ...prev, [algo.id]: h }));
        } catch {
          if (!cancelled) setHashes((prev) => ({ ...prev, [algo.id]: 'Error computing hash' }));
        }
      }
      if (!cancelled) setLoading(null);
    })();
    return () => {
      cancelled = true;
    };
  }, [input]);

  const copy = async (algo: HashAlgorithm, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(algo);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="glass glow-border rounded-2xl p-5 sm:p-6">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Hash Generator</p>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        spellCheck={false}
        placeholder="Text to hash…"
        className="mono focus-ring w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-[#00e5ff]/50"
      />

      <div className="mt-4 space-y-2">
        {HASH_ALGORITHMS.map((algo) => (
          <div key={algo.id} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2.5">
            <div className="mb-1 flex items-center justify-between">
              <span className="mono text-xs font-semibold text-white/80">{algo.id}</span>
              <span
                className="rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide"
                style={{ color: STRENGTH_COLOR[algo.strength], background: `${STRENGTH_COLOR[algo.strength]}1a` }}
              >
                {algo.strength}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {loading === algo.id ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-white/30" />
              ) : (
                <span className="mono flex-1 break-all text-[11px] text-white/50">{hashes[algo.id] || '—'}</span>
              )}
              {hashes[algo.id] && loading !== algo.id && (
                <button
                  onClick={() => copy(algo.id, hashes[algo.id]!)}
                  className="focus-ring shrink-0 text-white/30 transition hover:text-[#00e5ff]"
                  aria-label={`Copy ${algo.id} hash`}
                >
                  {copied === algo.id ? <Check className="h-3.5 w-3.5 text-[#00ff88]" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
