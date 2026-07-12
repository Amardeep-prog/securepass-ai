import { Wifi, Cpu, HardDrive, Atom } from 'lucide-react';
import Card from './Card';
import type { AnalysisResult } from '../../lib/analysis';
import { motion } from 'framer-motion';

const ICONS = {
  online: Wifi,
  gpu: Cpu,
  offline: HardDrive,
  quantum: Atom,
};

export default function CrackTimeCards({ result }: { result: AnalysisResult }) {
  return (
    <Card title="Estimated Crack Time" icon={<Cpu className="h-4 w-4" />} accent="#7b61ff" className="sm:col-span-2">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {result.crackTimes.map((c, i) => {
          const Icon = ICONS[c.icon];
          return (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-white/10 bg-black/20 p-3 text-center"
            >
              <Icon className="mx-auto mb-1.5 h-4 w-4 text-[#7b61ff]" />
              <p className="text-[10px] uppercase tracking-wide text-white/35">{c.label}</p>
              <p className="mono mt-1 text-[13px] font-semibold text-white/90">{c.display}</p>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
