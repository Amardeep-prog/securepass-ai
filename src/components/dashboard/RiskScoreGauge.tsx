import { motion } from 'framer-motion';
import type { AnalysisResult } from '../../lib/analysis';
import { strengthColor } from '../../lib/analysis';

export default function RiskScoreGauge({ result }: { result: AnalysisResult }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const color = strengthColor(result.riskScore);
  const offset = circumference - (result.riskScore / 100) * circumference;

  return (
    <div className="glass glow-border flex flex-col items-center rounded-2xl p-6 text-center">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Overall Risk Score</p>
      <div className="relative h-[170px] w-[170px]">
        <svg viewBox="0 0 170 170" className="h-full w-full -rotate-90">
          <circle cx="85" cy="85" r={radius} stroke="rgba(255,255,255,0.06)" strokeWidth="12" fill="none" />
          <motion.circle
            cx="85"
            cy="85"
            r={radius}
            stroke={color}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="display text-4xl font-extrabold text-white">{result.riskScore}</span>
          <span className="text-[10px] text-white/35">/ 100</span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          className="display flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold"
          style={{ background: `${color}22`, color }}
        >
          {result.grade}
        </span>
        <span className="text-sm font-medium text-white/70">{result.verdict}</span>
      </div>
    </div>
  );
}
