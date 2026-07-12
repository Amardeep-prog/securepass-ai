import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  accent?: string;
}

export default function Card({ title, icon, children, className = '', accent = '#00e5ff' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className={`glass relative overflow-hidden rounded-2xl p-5 ${className}`}
      style={{ boxShadow: `0 0 0 1px ${accent}22, 0 0 30px -12px ${accent}33` }}
    >
      <div className="mb-3.5 flex items-center gap-2">
        {icon && (
          <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: `${accent}1a`, color: accent }}>
            {icon}
          </span>
        )}
        <h3 className="display text-[13px] font-semibold uppercase tracking-wide text-white/80">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}
