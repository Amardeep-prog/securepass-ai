import { History, KeyRound, ScanSearch, Wrench, Wand2, Copy, Save } from 'lucide-react';
import Card from './Card';
import type { TimelineEvent } from '../../store/useAppStore';

const ICONS: Record<TimelineEvent['type'], React.ComponentType<{ className?: string }>> = {
  'Password Created': KeyRound,
  Analyzed: ScanSearch,
  Improved: Wrench,
  Generated: Wand2,
  Copied: Copy,
  Saved: Save,
};

export default function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <Card title="Live Activity Timeline" icon={<History className="h-4 w-4" />} accent="#7b61ff" className="sm:col-span-2">
      {events.length === 0 ? (
        <p className="text-xs text-white/35">Events will appear here as you analyze and generate passwords.</p>
      ) : (
        <ol className="flex flex-wrap gap-2">
          {events.slice(-10).reverse().map((e) => {
            const Icon = ICONS[e.type];
            return (
              <li
                key={e.id}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-white/55"
              >
                <Icon className="h-3 w-3 text-[#7b61ff]" />
                {e.type}
                <span className="mono text-white/25">{new Date(e.timestamp).toLocaleTimeString()}</span>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
}
