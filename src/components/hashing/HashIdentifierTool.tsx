import { useState } from 'react';
import { ScanLine } from 'lucide-react';
import { identifyHash } from '../../lib/hashing';

export default function HashIdentifierTool() {
  const [input, setInput] = useState('5f4dcc3b5aa765d61d8327deb882cf99');
  const results = input ? identifyHash(input) : [];

  return (
    <div className="glass glow-border rounded-2xl p-5 sm:p-6">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Hash Identifier</p>
      <div className="relative">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder="Paste a hash…"
          className="mono focus-ring w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 pr-10 text-sm text-white outline-none transition focus:border-[#00e5ff]/50"
        />
        <ScanLine className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
      </div>

      <div className="mt-4 space-y-2">
        {results.map((r, i) => (
          <div key={i} className="rounded-lg border border-white/10 bg-black/20 px-3.5 py-3">
            <div className="flex items-center justify-between">
              <span className="mono text-sm font-semibold text-[#00e5ff]">{r.algorithm}</span>
              <span className="text-[10px] uppercase tracking-wide text-white/35">Confidence: {r.confidence}</span>
            </div>
            <p className="mt-1 text-[11px] text-white/45">{r.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
