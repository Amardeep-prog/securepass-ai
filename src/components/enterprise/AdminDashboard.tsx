import { LayoutDashboard } from 'lucide-react';
import type { SessionLogEntry } from '../../store/useAppStore';

export default function AdminDashboard({ log }: { log: SessionLogEntry[] }) {
  const total = log.length;
  const avgEntropy = total ? log.reduce((s, l) => s + l.entropy, 0) / total : 0;
  const weakPct = total ? (log.filter((l) => l.riskScore < 55).length / total) * 100 : 0;
  const strongPct = total ? (log.filter((l) => l.riskScore >= 75).length / total) * 100 : 0;

  const mistakeCounts: Record<string, number> = {};
  log.forEach((l) => l.mistakes.forEach((m) => (mistakeCounts[m] = (mistakeCounts[m] || 0) + 1)));
  const topMistakes = Object.entries(mistakeCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const weakest = [...log].sort((a, b) => a.riskScore - b.riskScore).slice(0, 5);

  return (
    <div className="glass glow-border rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <LayoutDashboard className="h-4 w-4 text-[#00e5ff]" />
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Admin Dashboard · This Session</p>
      </div>

      {total === 0 ? (
        <p className="text-xs text-white/35">Analyze a few passwords to populate session-wide statistics.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Passwords Tested" value={String(total)} color="#00e5ff" />
            <Stat label="Average Entropy" value={`${avgEntropy.toFixed(1)} bits`} color="#7b61ff" />
            <Stat label="Weak Password %" value={`${weakPct.toFixed(0)}%`} color="#ff4d6d" />
            <Stat label="Strong Password %" value={`${strongPct.toFixed(0)}%`} color="#00ff88" />
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-white/35">Most Common Mistakes</p>
              <ul className="space-y-1.5">
                {topMistakes.length === 0 && <li className="text-xs text-white/30">No mistakes detected this session.</li>}
                {topMistakes.map(([m, count]) => (
                  <li key={m} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-1.5 text-xs text-white/60">
                    {m}
                    <span className="mono text-[#ffd54f]">{count}×</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-white/35">Weakest Tested (masked)</p>
              <ul className="space-y-1.5">
                {weakest.map((w, i) => (
                  <li key={i} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-1.5 text-xs">
                    <span className="mono text-white/60">{w.masked}</span>
                    <span className="mono text-[#ff4d6d]">{w.riskScore}/100</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
      <p className="display text-xl font-bold" style={{ color }}>{value}</p>
      <p className="mt-1 text-[10px] uppercase tracking-wide text-white/35">{label}</p>
    </div>
  );
}
