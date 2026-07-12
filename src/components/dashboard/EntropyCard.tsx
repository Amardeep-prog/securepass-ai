import { Binary } from 'lucide-react';
import Card from './Card';
import type { AnalysisResult } from '../../lib/analysis';

export default function EntropyCard({ result }: { result: AnalysisResult }) {
  return (
    <Card title="Entropy Calculator" icon={<Binary className="h-4 w-4" />} accent="#00e5ff">
      <div className="flex items-end gap-2">
        <span className="display text-4xl font-extrabold text-white">{result.entropy.toFixed(1)}</span>
        <span className="mb-1 text-xs text-white/40">bits</span>
      </div>
      <p className="mono mt-1 text-xs" style={{ color: '#00e5ff' }}>{result.entropyLabel}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-white/45">
        <div className="rounded-lg bg-white/5 px-2.5 py-2">
          <p className="text-white/30">Charset Size</p>
          <p className="mono text-white/80">{result.charsetSize} symbols</p>
        </div>
        <div className="rounded-lg bg-white/5 px-2.5 py-2">
          <p className="text-white/30">Length</p>
          <p className="mono text-white/80">{result.length} chars</p>
        </div>
      </div>
    </Card>
  );
}
