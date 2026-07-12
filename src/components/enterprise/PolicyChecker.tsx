import { useState } from 'react';
import { Building2, Check, X } from 'lucide-react';
import type { AnalysisResult } from '../../lib/analysis';

interface Policy {
  name: string;
  minLength: number;
  requireUpper: boolean;
  requireNumber: boolean;
  requireSymbol: boolean;
  historyNote: string;
  rotationNote: string;
}

const POLICIES: Policy[] = [
  { name: 'Windows AD', minLength: 14, requireUpper: true, requireNumber: true, requireSymbol: true, historyNote: 'Remembers last 24 passwords', rotationNote: '90-day rotation (typical baseline)' },
  { name: 'Azure AD', minLength: 12, requireUpper: true, requireNumber: true, requireSymbol: true, historyNote: 'Banned password list + fuzzy matching', rotationNote: 'No forced rotation (Microsoft guidance)' },
  { name: 'Google Workspace', minLength: 12, requireUpper: false, requireNumber: false, requireSymbol: false, historyNote: 'Admin-configurable reuse limit', rotationNote: 'Admin-configurable, none by default' },
  { name: 'Okta', minLength: 12, requireUpper: true, requireNumber: true, requireSymbol: true, historyNote: 'Configurable password history (default 4)', rotationNote: 'Configurable expiration policy' },
  { name: 'AWS IAM', minLength: 14, requireUpper: true, requireNumber: true, requireSymbol: true, historyNote: 'Prevent password reuse (up to 24)', rotationNote: 'Configurable max password age' },
];

export default function PolicyChecker({ result }: { result: AnalysisResult }) {
  const [selected, setSelected] = useState<string>('Windows AD');
  const policy = POLICIES.find((p) => p.name === selected)!;

  const checks: [string, boolean, string][] = [
    [`Minimum Length (${policy.minLength})`, result.length >= policy.minLength, `${result.length} chars`],
    ['Complexity — Uppercase', !policy.requireUpper || result.composition.hasUppercase, ''],
    ['Complexity — Numbers', !policy.requireNumber || result.composition.hasNumbers, ''],
    ['Complexity — Symbols', !policy.requireSymbol || result.composition.hasSymbols, ''],
  ];
  const passed = checks.every((c) => c[1]);

  return (
    <div className="glass glow-border rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Building2 className="h-4 w-4 text-[#00e5ff]" />
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Password Policy Checker</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {POLICIES.map((p) => (
          <button
            key={p.name}
            onClick={() => setSelected(p.name)}
            className={`focus-ring rounded-full border px-3 py-1.5 text-[11px] transition ${
              selected === p.name ? 'border-[#00e5ff]/50 bg-[#00e5ff]/15 text-[#00e5ff]' : 'border-white/10 text-white/45 hover:border-white/25'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className={`mt-4 rounded-xl border px-4 py-3 text-sm font-semibold ${passed ? 'border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]' : 'border-[#ff4d6d]/30 bg-[#ff4d6d]/10 text-[#ff4d6d]'}`}>
        {passed ? `Compliant with ${policy.name} policy` : `Does not meet ${policy.name} policy`}
      </div>

      <ul className="mt-3 space-y-1.5">
        {checks.map(([label, ok, note], i) => (
          <li key={i} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-xs">
            <span className="flex items-center gap-2 text-white/60">
              {ok ? <Check className="h-3.5 w-3.5 text-[#00ff88]" /> : <X className="h-3.5 w-3.5 text-[#ff4d6d]" />}
              {label}
            </span>
            {note && <span className="mono text-white/35">{note}</span>}
          </li>
        ))}
      </ul>

      <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-white/40">
        <div className="rounded-lg bg-white/5 px-3 py-2">
          <p className="text-white/25">History</p>
          <p className="mt-0.5 text-white/60">{policy.historyNote}</p>
        </div>
        <div className="rounded-lg bg-white/5 px-3 py-2">
          <p className="text-white/25">Rotation</p>
          <p className="mt-0.5 text-white/60">{policy.rotationNote}</p>
        </div>
      </div>
    </div>
  );
}
