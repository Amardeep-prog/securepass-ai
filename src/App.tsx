import { useEffect, useMemo, useState } from 'react';
import BackgroundFX from './components/BackgroundFX';
import Header from './components/Header';
import Hero from './components/Hero';
import PasswordInput from './components/PasswordInput';
import StrengthMeter from './components/dashboard/StrengthMeter';
import EntropyCard from './components/dashboard/EntropyCard';
import CrackTimeCards from './components/dashboard/CrackTimeCards';
import CompositionBadges from './components/dashboard/CompositionBadges';
import PatternDetectionCard from './components/dashboard/PatternDetectionCard';
import DictionaryDetectionCard from './components/dashboard/DictionaryDetectionCard';
import ReuseDetector from './components/dashboard/ReuseDetector';
import AISuggestions from './components/dashboard/AISuggestions';
import BreachIntel, { type HibpStatus } from './components/dashboard/BreachIntel';
import HashPreview from './components/dashboard/HashPreview';
import RiskScoreGauge from './components/dashboard/RiskScoreGauge';
import ChartsSection from './components/dashboard/ChartsSection';
import Timeline from './components/dashboard/Timeline';
import PasswordGeneratorPanel from './components/generator/PasswordGeneratorPanel';
import PassphraseGeneratorPanel from './components/generator/PassphraseGeneratorPanel';
import HashGenerator from './components/hashing/HashGenerator';
import HashIdentifierTool from './components/hashing/HashIdentifierTool';
import PolicyChecker from './components/enterprise/PolicyChecker';
import AdminDashboard from './components/enterprise/AdminDashboard';
import RecommendationsGrid from './components/RecommendationsGrid';
import Footer from './components/Footer';
import { analyzePassword } from './lib/analysis';
import { checkHibp } from './lib/hibp';
import { generateHash } from './lib/hashing';
import { useAppStore } from './store/useAppStore';

function useDebounced<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function maskPassword(pw: string): string {
  if (pw.length <= 2) return '*'.repeat(pw.length);
  return pw[0] + '*'.repeat(Math.max(1, pw.length - 2)) + pw[pw.length - 1];
}

export default function App() {
  const [password, setPassword] = useState('');
  const debouncedPassword = useDebounced(password, 300);
  const [hibp, setHibp] = useState<{ status: HibpStatus; breached: boolean; occurrences: number; error?: string | null }>({
    status: 'idle',
    breached: false,
    occurrences: 0,
  });
  const [reuseCount, setReuseCount] = useState(0);
  const [processedHashes, setProcessedHashes] = useState<Set<string>>(new Set());

  const timeline = useAppStore((s) => s.timeline);
  const sessionLog = useAppStore((s) => s.sessionLog);
  const addEvent = useAppStore((s) => s.addEvent);
  const addSessionLog = useAppStore((s) => s.addSessionLog);
  const recordHistory = useAppStore((s) => s.recordHistory);

  // Live local analysis (no network) — recomputed once breach status resolves
  const baseResult = useMemo(
    () => (debouncedPassword ? analyzePassword(debouncedPassword, hibp.status === 'done' ? hibp.breached : null) : null),
    [debouncedPassword, hibp.status, hibp.breached]
  );

  // HIBP breach check (network, k-anonymity — only hash prefix leaves the browser)
  useEffect(() => {
    if (!debouncedPassword) {
      setHibp({ status: 'idle', breached: false, occurrences: 0 });
      return;
    }
    let cancelled = false;
    setHibp((h) => ({ ...h, status: 'loading' }));
    checkHibp(debouncedPassword).then((res) => {
      if (cancelled) return;
      if (res.error) setHibp({ status: 'error', breached: false, occurrences: 0, error: res.error });
      else setHibp({ status: 'done', breached: res.breached, occurrences: res.occurrences });
    });
    return () => {
      cancelled = true;
    };
  }, [debouncedPassword]);

  // Reuse detection + session log + timeline — once per unique password, hashed client-side
  useEffect(() => {
    if (!debouncedPassword) return;
    let cancelled = false;
    (async () => {
      const hash = await generateHash('SHA256', debouncedPassword);
      if (cancelled) return;
      const result = analyzePassword(debouncedPassword);
      const priorOccurrences = recordHistory({ hash, entropy: result.entropy, riskScore: result.riskScore, timestamp: Date.now() });
      setReuseCount(priorOccurrences);

      if (!processedHashes.has(hash)) {
        setProcessedHashes((prev) => new Set(prev).add(hash));
        const mistakes = [
          ...result.dictionaryHits.map((d) => d.category),
          ...result.keyboardPatterns.map(() => 'Keyboard Pattern'),
          ...result.repeatPatterns.map(() => 'Repeated/Sequential'),
          ...(result.composition.hasLength ? [] : ['Too Short']),
          ...(result.composition.hasSymbols ? [] : ['No Symbols']),
        ];
        addSessionLog({ masked: maskPassword(debouncedPassword), entropy: result.entropy, riskScore: result.riskScore, mistakes });
        addEvent('Analyzed');
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedPassword]);

  const handleAnalyzeClick = () => addEvent('Analyzed');
  const handleGenerated = () => addEvent('Generated');

  return (
    <div className="min-h-screen">
      <BackgroundFX />
      <Header />
      <main>
        <Hero />
        <PasswordInput password={password} onChange={setPassword} onAnalyze={handleAnalyzeClick} />

        <section id="dashboard" className="mx-auto max-w-6xl px-6 py-10">
          {!baseResult ? (
            <div className="glass rounded-2xl px-6 py-16 text-center text-sm text-white/35">
              Enter a password above to see the live security dashboard.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <StrengthMeter result={baseResult} />
                </div>
                <RiskScoreGauge result={baseResult} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <EntropyCard result={baseResult} />
                <HashPreview password={baseResult.password} />
                <CrackTimeCards result={baseResult} />
                <CompositionBadges result={baseResult} />
                <PatternDetectionCard result={baseResult} />
                <DictionaryDetectionCard result={baseResult} />
                <ReuseDetector occurrences={reuseCount} />
                <BreachIntel status={hibp.status} breached={hibp.breached} occurrences={hibp.occurrences} error={hibp.error} />
                <AISuggestions result={baseResult} />
                <Timeline events={timeline} />
              </div>

              <ChartsSection result={baseResult} />
            </div>
          )}
        </section>

        <section id="generator" className="mx-auto max-w-6xl px-6 py-10">
          <h2 className="display mb-5 text-center text-lg font-semibold text-white/80">Password Generator</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            <PasswordGeneratorPanel onGenerated={handleGenerated} />
            <PassphraseGeneratorPanel />
          </div>
        </section>

        <section id="hashing" className="mx-auto max-w-6xl px-6 py-10">
          <h2 className="display mb-5 text-center text-lg font-semibold text-white/80">Hash Tools</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            <HashGenerator />
            <HashIdentifierTool />
          </div>
        </section>

        <section id="enterprise" className="mx-auto max-w-6xl px-6 py-10">
          <h2 className="display mb-5 text-center text-lg font-semibold text-white/80">Enterprise Features</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {baseResult ? (
              <PolicyChecker result={baseResult} />
            ) : (
              <div className="glass rounded-2xl px-6 py-16 text-center text-sm text-white/35">
                Enter a password to check it against enterprise IAM policies.
              </div>
            )}
            <AdminDashboard log={sessionLog} />
          </div>
        </section>

        <RecommendationsGrid />
      </main>
      <Footer />
    </div>
  );
}
