import { ShieldCheck, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#00e5ff]/10 bg-[#050816]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00e5ff]/20 to-[#7b61ff]/20 glow-border">
            <ShieldCheck className="h-5 w-5 text-[#00e5ff]" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <p className="display text-[15px] font-bold tracking-wide text-white">
              SecurePass <span className="text-[#00e5ff]">AI</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Enterprise Security Intelligence</p>
          </div>
        </div>

        <nav className="hidden items-center gap-7 text-sm text-white/60 md:flex">
          <a href="#dashboard" className="transition hover:text-[#00e5ff]">Dashboard</a>
          <a href="#generator" className="transition hover:text-[#00e5ff]">Generator</a>
          <a href="#hashing" className="transition hover:text-[#00e5ff]">Hashing</a>
          <a href="#enterprise" className="transition hover:text-[#00e5ff]">Enterprise</a>
        </nav>

        <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-3.5 text-xs text-white/70 transition hover:border-[#00e5ff]/40 hover:text-white focus-ring">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#00e5ff]/30 to-[#7b61ff]/30">
            <User className="h-3.5 w-3.5" />
          </span>
          SOC Analyst
        </button>
      </div>
    </header>
  );
}
