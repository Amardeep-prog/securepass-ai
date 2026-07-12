import { KeyRound, AlertTriangle, ShieldCheck } from 'lucide-react';
import Card from './Card';
import type { AnalysisResult } from '../../lib/analysis';

export default function PatternDetectionCard({ result }: { result: AnalysisResult }) {
  const all = [...result.keyboardPatterns, ...result.repeatPatterns];
  return (
    <Card title="Pattern Detection" icon={<KeyRound className="h-4 w-4" />} accent="#ffd54f">
      {all.length === 0 ? (
        <p className="flex items-center gap-2 text-xs text-[#00ff88]">
          <ShieldCheck className="h-3.5 w-3.5" /> No keyboard walks or sequential patterns detected.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {all.slice(0, 6).map((p, i) => (
            <li key={i} className="flex items-center gap-2 rounded-lg bg-[#ffd54f]/8 px-2.5 py-1.5 text-xs text-[#ffd54f]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span className="text-white/60">{p.type}:</span>
              <span className="mono text-[#ffd54f]">{p.detail}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
