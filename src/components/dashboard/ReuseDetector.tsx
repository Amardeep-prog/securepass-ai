import { Repeat, ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react';
import Card from './Card';

interface Props {
  occurrences: number;
}

export default function ReuseDetector({ occurrences }: Props) {
  let level: 'None' | 'Low' | 'Medium' | 'High' = 'None';
  if (occurrences >= 3) level = 'High';
  else if (occurrences === 2) level = 'Medium';
  else if (occurrences === 1) level = 'Low';

  const config = {
    None: { color: '#00ff88', Icon: ShieldCheck, text: 'Not seen elsewhere in this session.' },
    Low: { color: '#ffd54f', Icon: ShieldQuestion, text: 'Analyzed once before in this session.' },
    Medium: { color: '#ff8a4d', Icon: ShieldAlert, text: 'Reused multiple times this session — rotate it.' },
    High: { color: '#ff4d6d', Icon: ShieldAlert, text: 'Heavily reused this session — high compromise blast radius.' },
  }[level];

  const Icon = config.Icon;

  return (
    <Card title="Password Reuse Detector" icon={<Repeat className="h-4 w-4" />} accent={config.color}>
      <div className="flex items-center gap-3">
        <Icon className="h-8 w-8 shrink-0" style={{ color: config.color }} />
        <div>
          <p className="text-sm font-semibold" style={{ color: config.color }}>{level} Risk</p>
          <p className="mt-0.5 text-[11px] text-white/45">{config.text}</p>
        </div>
      </div>
      <p className="mt-3 text-[10px] text-white/30">
        Tracked locally via a one-way hash of passwords analyzed this session — never the raw value.
      </p>
    </Card>
  );
}
