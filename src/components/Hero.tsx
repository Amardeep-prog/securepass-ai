import { motion } from 'framer-motion';
import { Activity, Radar, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-4 pt-16 text-center sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/25 bg-[#00e5ff]/5 px-4 py-1.5 text-xs text-[#00e5ff]"
      >
        <Radar className="h-3.5 w-3.5 animate-pulse-glow" />
        LIVE THREAT INTELLIGENCE ENGINE ONLINE
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
      >
        Enterprise Password
        <br />
        <span className="bg-gradient-to-r from-[#00e5ff] via-[#7b61ff] to-[#00ff88] bg-clip-text text-transparent animate-gradient-x">
          Security Analyzer
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="mx-auto mt-5 max-w-2xl text-balance text-sm text-white/55 sm:text-base"
      >
        Analyze password security using real-world attack intelligence, entropy calculation,
        AI-assisted recommendations, and live breach monitoring — entirely in your browser.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-6 text-[11px] text-white/40"
      >
        <span className="flex items-center gap-1.5"><Activity className="h-3.5 w-3.5 text-[#00ff88]" /> zxcvbn-ts scoring</span>
        <span className="flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-[#7b61ff]" /> HIBP k-anonymity breach check</span>
        <span className="flex items-center gap-1.5"><Radar className="h-3.5 w-3.5 text-[#00e5ff]" /> Client-side only — nothing leaves your browser</span>
      </motion.div>
    </section>
  );
}
