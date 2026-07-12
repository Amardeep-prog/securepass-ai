import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    const fontSize = 15;
    let columns = Math.floor(width / fontSize);
    let drops = new Array(columns).fill(1);
    const chars = '01';

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      columns = Math.floor(width / fontSize);
      drops = new Array(columns).fill(1);
    };
    window.addEventListener('resize', resize);

    let frame: number;
    const draw = () => {
      ctx.fillStyle = 'rgba(5, 8, 22, 0.08)';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(0, 229, 255, 0.35)';
      ctx.font = `${fontSize}px JetBrains Mono, monospace`;
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-[0.35]" aria-hidden="true" />;
}

function FloatingShield() {
  return (
    <motion.div
      className="pointer-events-none absolute right-[4%] top-24 hidden w-[280px] opacity-70 lg:block xl:w-[360px]"
      animate={{ y: [0, -18, 0], rotate: [0, 1.5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="shieldGrad" x1="0" y1="0" x2="200" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#7B61FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#00FF88" stopOpacity="0.35" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M100 8 L184 40 V108 C184 156 148 194 100 212 C52 194 16 156 16 108 V40 Z"
          stroke="url(#shieldGrad)"
          strokeWidth="2.5"
          fill="rgba(0,229,255,0.05)"
          filter="url(#glow)"
        />
        <path
          d="M100 8 L184 40 V108 C184 156 148 194 100 212 C52 194 16 156 16 108 V40 Z"
          stroke="rgba(0,229,255,0.25)"
          strokeWidth="1"
          fill="none"
          strokeDasharray="4 6"
        />
        <path d="M70 108 L90 128 L134 84" stroke="#00FF88" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
        <circle cx="100" cy="110" r="70" stroke="rgba(0,229,255,0.15)" strokeWidth="1" fill="none" />
        <circle cx="100" cy="110" r="90" stroke="rgba(123,97,255,0.12)" strokeWidth="1" fill="none" strokeDasharray="2 8" />
      </svg>
    </motion.div>
  );
}

export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050816]">
      <div className="absolute inset-0 cyber-grid" />
      <MatrixRain />
      <div className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-[#7B61FF] opacity-[0.10] blur-[140px]" />
      <div className="absolute right-[-10%] top-[20%] h-[460px] w-[460px] rounded-full bg-[#00E5FF] opacity-[0.10] blur-[140px]" />
      <div className="absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] rounded-full bg-[#00FF88] opacity-[0.08] blur-[140px]" />
      <FloatingShield />
    </div>
  );
}
