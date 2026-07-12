import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import Card from './Card';
import type { AnalysisResult } from '../../lib/analysis';
import { analyzePassword } from '../../lib/analysis';
import { HASH_ALGORITHMS } from '../../lib/hashing';

const AXIS_STYLE = { fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono, monospace' };
const TOOLTIP_STYLE = {
  background: '#0a1128',
  border: '1px solid rgba(0,229,255,0.25)',
  borderRadius: 10,
  fontSize: 11,
  color: '#e6ecff',
};

function CharDistribution({ password }: { password: string }) {
  const counts = { Upper: 0, Lower: 0, Number: 0, Symbol: 0 };
  for (const ch of password) {
    if (/[A-Z]/.test(ch)) counts.Upper++;
    else if (/[a-z]/.test(ch)) counts.Lower++;
    else if (/[0-9]/.test(ch)) counts.Number++;
    else counts.Symbol++;
  }
  const data = Object.entries(counts).map(([name, value]) => ({ name, value }));
  const colors = ['#00e5ff', '#00ff88', '#ffd54f', '#7b61ff'];

  return (
    <Card title="Character Distribution" accent="#00e5ff">
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="name" tick={AXIS_STYLE} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} tickLine={false} />
          <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

function EntropyGrowth({ password }: { password: string }) {
  const data = [];
  for (let i = 1; i <= password.length; i++) {
    const partial = analyzePassword(password.slice(0, i));
    data.push({ len: i, entropy: Math.round(partial.entropy * 10) / 10 });
  }
  return (
    <Card title="Entropy Growth" accent="#7b61ff">
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="len" tick={AXIS_STYLE} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} tickLine={false} />
          <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Line type="monotone" dataKey="entropy" stroke="#7b61ff" strokeWidth={2.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

function RiskBreakdown({ result }: { result: AnalysisResult }) {
  const penalties = [
    { name: 'Dictionary Hits', value: result.dictionaryHits.length * 10 },
    { name: 'Keyboard Patterns', value: result.keyboardPatterns.length * 8 },
    { name: 'Repeats/Sequences', value: result.repeatPatterns.length * 6 },
    { name: 'Remaining Score', value: result.riskScore },
  ].filter((d) => d.value > 0);
  const colors = ['#ff4d6d', '#ffd54f', '#ff8a4d', '#00ff88'];

  if (penalties.length === 1) {
    return (
      <Card title="Risk Breakdown" accent="#00ff88">
        <div className="flex h-[160px] items-center justify-center text-xs text-white/40">
          No risk penalties detected — score driven entirely by strength.
        </div>
      </Card>
    );
  }

  return (
    <Card title="Risk Breakdown" accent="#ffd54f">
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie data={penalties} dataKey="value" nameKey="name" innerRadius={35} outerRadius={60} paddingAngle={3}>
            {penalties.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={TOOLTIP_STYLE} />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}

function CrackTimeComparison({ result }: { result: AnalysisResult }) {
  const data = result.crackTimes.map((c) => ({
    name: c.label.replace(' Attack', '').replace(' Estimate', ''),
    // log-scale seconds for visual comparability, floor at 0
    value: Math.max(0, Math.log10(Math.max(c.seconds, 1))),
  }));
  return (
    <Card title="Crack Time Comparison (log₁₀ seconds)" accent="#00e5ff">
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis type="number" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" tick={AXIS_STYLE} axisLine={false} tickLine={false} width={70} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="#00e5ff" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

function HashStrengthChart() {
  const strengthMap: Record<string, number> = {
    Deprecated: 1,
    Weak: 2,
    Recommended: 4,
  };
  const data = HASH_ALGORITHMS.map((h) => ({ name: h.id, value: strengthMap[h.strength] }));
  const colorFor = (v: number) => (v <= 1 ? '#ff4d6d' : v === 2 ? '#ffd54f' : '#00ff88');
  return (
    <Card title="Hash Algorithm Strength" accent="#00ff88" className="sm:col-span-2">
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="name" tick={AXIS_STYLE} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} tickLine={false} />
          <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} domain={[0, 4]} hide />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((d, i) => (
              <Cell key={i} fill={colorFor(d.value)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

export default function ChartsSection({ result }: { result: AnalysisResult }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 px-1">
        <BarChart3 className="h-4 w-4 text-[#00e5ff]" />
        <h2 className="display text-sm font-semibold uppercase tracking-wide text-white/70">Visual Security Dashboard</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <CharDistribution password={result.password} />
        <EntropyGrowth password={result.password} />
        <RiskBreakdown result={result} />
        <CrackTimeComparison result={result} />
        <HashStrengthChart />
      </div>
    </div>
  );
}
