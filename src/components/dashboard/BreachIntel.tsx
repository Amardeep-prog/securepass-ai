import { RadioTower, ShieldCheck, ShieldX, Loader2 } from 'lucide-react';
import Card from './Card';
import { NOTABLE_CORPORA } from '../../lib/hibp';

export type HibpStatus = 'idle' | 'loading' | 'done' | 'error';

interface Props {
  status: HibpStatus;
  breached: boolean;
  occurrences: number;
  error?: string | null;
}

export default function BreachIntel({ status, breached, occurrences, error }: Props) {
  return (
    <Card title="Real Breach Intelligence · HIBP" icon={<RadioTower className="h-4 w-4" />} accent={breached ? '#ff4d6d' : '#00ff88'}>
      {status === 'idle' && <p className="text-xs text-white/35">Waiting for password input…</p>}
      {status === 'loading' && (
        <p className="flex items-center gap-2 text-xs text-white/50">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Querying Have I Been Pwned (k-anonymity)…
        </p>
      )}
      {status === 'error' && (
        <p className="text-xs text-white/40">
          Breach check unavailable ({error}). This requires outbound access to api.pwnedpasswords.com.
        </p>
      )}
      {status === 'done' && breached && (
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-[#ff4d6d]">
            <ShieldX className="h-4 w-4" /> Leaked — YES
          </p>
          <p className="mono mt-1 text-xs text-white/50">
            Seen in <span className="text-[#ff4d6d]">{occurrences.toLocaleString()}</span> known breach dumps
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {NOTABLE_CORPORA.map((c) => (
              <span key={c} className="rounded-full border border-[#ff4d6d]/25 bg-[#ff4d6d]/8 px-2 py-0.5 text-[10px] text-[#ff4d6d]">
                {c}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-white/30">
            Illustrative corpus context — HIBP's range API confirms exposure count without naming source breaches.
          </p>
        </div>
      )}
      {status === 'done' && !breached && (
        <p className="flex items-center gap-2 text-sm font-semibold text-[#00ff88]">
          <ShieldCheck className="h-4 w-4" /> No known breach
        </p>
      )}
    </Card>
  );
}
