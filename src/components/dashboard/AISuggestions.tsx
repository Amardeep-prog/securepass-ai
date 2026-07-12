import { Sparkles, ArrowRight } from 'lucide-react';
import Card from './Card';
import type { AnalysisResult } from '../../lib/analysis';

export default function AISuggestions({ result }: { result: AnalysisResult }) {
  return (
    <Card title="AI Recommendations" icon={<Sparkles className="h-4 w-4" />} accent="#7b61ff" className="sm:col-span-2">
      <ul className="grid gap-2 sm:grid-cols-2">
        {result.suggestions.map((s, i) => (
          <li key={i} className="flex items-start gap-2 rounded-lg bg-[#7b61ff]/8 px-3 py-2 text-xs text-white/70">
            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7b61ff]" />
            {s}
          </li>
        ))}
      </ul>
    </Card>
  );
}
