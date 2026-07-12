import { BookX, ShieldCheck, AlertOctagon } from 'lucide-react';
import Card from './Card';
import type { AnalysisResult } from '../../lib/analysis';

export default function DictionaryDetectionCard({ result }: { result: AnalysisResult }) {
  return (
    <Card title="Dictionary Attack Detection" icon={<BookX className="h-4 w-4" />} accent="#ff4d6d">
      {result.dictionaryHits.length === 0 ? (
        <p className="flex items-center gap-2 text-xs text-[#00ff88]">
          <ShieldCheck className="h-3.5 w-3.5" /> Clean against RockYou-style, seasonal, sports, city, and month wordlists.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {result.dictionaryHits.slice(0, 6).map((hit, i) => (
            <li key={i} className="flex items-center gap-2 rounded-lg bg-[#ff4d6d]/8 px-2.5 py-1.5 text-xs">
              <AlertOctagon className="h-3.5 w-3.5 shrink-0 text-[#ff4d6d]" />
              <span className="text-white/50">{hit.category}:</span>
              <span className="mono text-[#ff4d6d]">{hit.token}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
