import { motion } from 'framer-motion';
import type { AnalysisResult } from '../../lib/analysis';
import { strengthColor } from '../../lib/analysis';

export default function StrengthMeter({ result }: { result: AnalysisResult }) {
  const color = strengthColor(result.strengthPercent);
  return (
    <div className="glass glow-border rounded-2xl p-5">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">Live Password Strength</p>
        <span className="mono text-xs font-semibold" style={{ color }}>{result.verdict}</span>
      </div>
      <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, #FF4D6D, #ffb14d, #FFD54F, #00FF88, #00E5FF)` }}
          initial={{ width: 0 }}
          animate={{ width: `${result.strengthPercent}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: `0 0 16px 2px ${color}` }}
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-white/35">
        <span>Very Weak</span>
        <span>Weak</span>
        <span>Fair</span>
        <span>Good</span>
        <span>Strong</span>
        <span>Excellent</span>
      </div>
    </div>
  );
}
