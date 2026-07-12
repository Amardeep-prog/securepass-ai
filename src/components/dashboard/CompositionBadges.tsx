import { Check, X, ListChecks } from 'lucide-react';
import Card from './Card';
import type { AnalysisResult } from '../../lib/analysis';

export default function CompositionBadges({ result }: { result: AnalysisResult }) {
  const items: [string, boolean][] = [
    ['Uppercase', result.composition.hasUppercase],
    ['Lowercase', result.composition.hasLowercase],
    ['Numbers', result.composition.hasNumbers],
    ['Symbols', result.composition.hasSymbols],
    ['Length ≥ 12', result.composition.hasLength],
    ['Randomness', result.composition.hasRandomness],
  ];
  return (
    <Card title="Password Composition" icon={<ListChecks className="h-4 w-4" />} accent="#00ff88">
      <div className="flex flex-wrap gap-2">
        {items.map(([label, ok]) => (
          <span
            key={label}
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] ${
              ok ? 'border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]' : 'border-white/10 bg-white/5 text-white/35'
            }`}
          >
            {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
            {label}
          </span>
        ))}
      </div>
    </Card>
  );
}
