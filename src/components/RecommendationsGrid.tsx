import { Ruler, Shuffle, Ban, KeySquare, Vault } from 'lucide-react';

const CARDS = [
  { icon: Ruler, title: 'Increase Length', desc: 'Every extra character multiplies the search space attackers must brute-force through.', color: '#00e5ff' },
  { icon: Shuffle, title: 'Replace Predictable Words', desc: 'Swap dictionary words and names for unrelated terms or invented spellings.', color: '#7b61ff' },
  { icon: Ban, title: 'Avoid Reused Passwords', desc: 'A single leaked password should never unlock more than one account.', color: '#ff4d6d' },
  { icon: KeySquare, title: 'Use MFA', desc: 'Multi-factor authentication stops most account takeovers even if a password leaks.', color: '#ffd54f' },
  { icon: Vault, title: 'Enable a Password Manager', desc: 'Generate and store unique, high-entropy passwords for every account automatically.', color: '#00ff88' },
];

export default function RecommendationsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="display mb-5 text-center text-lg font-semibold text-white/80">Security Recommendations</h2>
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {CARDS.map((c) => (
          <div key={c.title} className="glass rounded-2xl p-4 text-center transition hover:-translate-y-1" style={{ boxShadow: `0 0 0 1px ${c.color}22` }}>
            <c.icon className="mx-auto mb-2.5 h-6 w-6" style={{ color: c.color }} />
            <p className="display text-[13px] font-semibold text-white/85">{c.title}</p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-white/40">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
