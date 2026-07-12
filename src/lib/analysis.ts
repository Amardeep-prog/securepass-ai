import {
  COMMON_PASSWORDS,
  SPORTS_TEAMS,
  CITIES,
  MONTHS,
  SEASONS,
  KEYBOARD_WALKS,
  SEQUENTIAL_PATTERNS,
  EAGER_WORDS,
} from '../data/wordlists';

export interface CompositionFlags {
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumbers: boolean;
  hasSymbols: boolean;
  hasLength: boolean;
  hasRandomness: boolean;
}

export interface CrackTimeEstimate {
  label: string;
  seconds: number;
  display: string;
  icon: 'online' | 'gpu' | 'offline' | 'quantum';
}

export interface DictionaryHit {
  category: string;
  token: string;
}

export interface PatternHit {
  type: string;
  detail: string;
}

export type Verdict = 'Very Weak' | 'Weak' | 'Fair' | 'Good' | 'Strong' | 'Excellent';

export interface AnalysisResult {
  password: string;
  length: number;
  entropy: number;
  entropyLabel: string;
  charsetSize: number;
  composition: CompositionFlags;
  crackTimes: CrackTimeEstimate[];
  keyboardPatterns: PatternHit[];
  dictionaryHits: DictionaryHit[];
  repeatPatterns: PatternHit[];
  riskScore: number; // 0-100, higher = safer
  grade: string;
  verdict: Verdict;
  strengthPercent: number; // 0-100 for the meter
  suggestions: string[];
}

function detectCharsetSize(pw: string): number {
  let size = 0;
  if (/[a-z]/.test(pw)) size += 26;
  if (/[A-Z]/.test(pw)) size += 26;
  if (/[0-9]/.test(pw)) size += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) size += 33;
  return size || 1;
}

function shannonEntropyBits(pw: string): number {
  // Combine charset-based entropy with a Shannon-entropy sanity check,
  // taking the more conservative (lower) of the two so repeated
  // characters don't inflate the score.
  const charsetSize = detectCharsetSize(pw);
  const charsetEntropy = pw.length * Math.log2(charsetSize);

  const freq: Record<string, number> = {};
  for (const ch of pw) freq[ch] = (freq[ch] || 0) + 1;
  const shannonPerChar = Object.values(freq).reduce((sum, count) => {
    const p = count / pw.length;
    return sum - p * Math.log2(p);
  }, 0);
  const shannonEntropy = shannonPerChar * pw.length;

  if (pw.length === 0) return 0;
  return Math.min(charsetEntropy, shannonEntropy === 0 ? charsetEntropy : shannonEntropy * 1.15);
}

function entropyLabel(bits: number): string {
  if (bits < 28) return 'Very Weak';
  if (bits < 36) return 'Weak';
  if (bits < 60) return 'Reasonable';
  if (bits < 80) return 'Strong';
  return 'Excellent';
}

function formatDuration(seconds: number): string {
  if (!isFinite(seconds) || seconds > 1e21) return 'Effectively Unbreakable';
  if (seconds < 1) return 'Instantly';
  const units: [string, number][] = [
    ['second', 1],
    ['minute', 60],
    ['hour', 3600],
    ['day', 86400],
    ['month', 2629800],
    ['year', 31557600],
    ['century', 3155760000],
  ];
  let chosen = units[0];
  for (const u of units) {
    if (seconds >= u[1]) chosen = u;
  }
  const value = seconds / chosen[1];
  const rounded = value >= 100 ? Math.round(value).toLocaleString() : value.toFixed(1);
  return `${rounded} ${chosen[0]}${value >= 2 ? 's' : ''}`;
}

function estimateCrackTimes(entropyBits: number): CrackTimeEstimate[] {
  const combinations = Math.pow(2, entropyBits);
  // Guesses-per-second assumptions for different attacker classes
  const rates: { label: string; icon: CrackTimeEstimate['icon']; rate: number }[] = [
    { label: 'Online Attack', icon: 'online', rate: 100 }, // rate-limited login form
    { label: 'GPU Attack', icon: 'gpu', rate: 1e10 }, // offline hash cracking rig
    { label: 'Offline Attack', icon: 'offline', rate: 1e6 }, // salted, slower hash (bcrypt-ish)
    { label: 'Quantum Estimate', icon: 'quantum', rate: 1e10 * Math.sqrt(2) ** 20 }, // rough Grover speedup guess
  ];
  return rates.map((r) => {
    const seconds = combinations / (2 * r.rate);
    return {
      label: r.label,
      seconds,
      display: r.label === 'Quantum Estimate' && entropyBits < 40 ? 'Unknown' : formatDuration(seconds),
      icon: r.icon,
    };
  });
}

function getComposition(pw: string): CompositionFlags {
  const hasUppercase = /[A-Z]/.test(pw);
  const hasLowercase = /[a-z]/.test(pw);
  const hasNumbers = /[0-9]/.test(pw);
  const hasSymbols = /[^a-zA-Z0-9]/.test(pw);
  const hasLength = pw.length >= 12;
  const uniqueRatio = pw.length > 0 ? new Set(pw).size / pw.length : 0;
  const hasRandomness = uniqueRatio > 0.6 && pw.length >= 8;
  return { hasUppercase, hasLowercase, hasNumbers, hasSymbols, hasLength, hasRandomness };
}

function detectKeyboardPatterns(pw: string): PatternHit[] {
  const lower = pw.toLowerCase();
  const hits: PatternHit[] = [];
  for (const walk of KEYBOARD_WALKS) {
    if (lower.includes(walk)) {
      hits.push({ type: 'Keyboard Walk', detail: walk });
    }
  }
  // Detect adjacent-key runs of 4+ chars on a QWERTY row not already covered
  const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890'];
  for (const row of rows) {
    for (let i = 0; i <= row.length - 4; i++) {
      const seg = row.slice(i, i + 4);
      if (lower.includes(seg) && !hits.some((h) => h.detail.includes(seg))) {
        hits.push({ type: 'Keyboard Row', detail: seg });
      }
      const rev = seg.split('').reverse().join('');
      if (lower.includes(rev) && !hits.some((h) => h.detail.includes(rev))) {
        hits.push({ type: 'Keyboard Row (reversed)', detail: rev });
      }
    }
  }
  return hits;
}

function detectSequentialAndRepeats(pw: string): PatternHit[] {
  const hits: PatternHit[] = [];
  const lower = pw.toLowerCase();

  for (const seq of SEQUENTIAL_PATTERNS) {
    if (lower.includes(seq)) hits.push({ type: 'Sequential/Repeated', detail: seq });
  }

  // Generic ascending/descending numeric or alpha run detection (4+ chars)
  for (let i = 0; i < pw.length - 3; i++) {
    const a = pw.charCodeAt(i);
    const b = pw.charCodeAt(i + 1);
    const c = pw.charCodeAt(i + 2);
    const d = pw.charCodeAt(i + 3);
    if (b - a === 1 && c - b === 1 && d - c === 1) {
      hits.push({ type: 'Ascending Run', detail: pw.slice(i, i + 4) });
    }
    if (a - b === 1 && b - c === 1 && c - d === 1) {
      hits.push({ type: 'Descending Run', detail: pw.slice(i, i + 4) });
    }
  }

  // Repeated character runs (aaa, 1111)
  const repeatMatch = pw.match(/(.)\1{2,}/g);
  if (repeatMatch) {
    repeatMatch.forEach((m) => hits.push({ type: 'Repeated Character', detail: m }));
  }

  return hits;
}

function detectDictionaryHits(pw: string): DictionaryHit[] {
  const lower = pw.toLowerCase();
  const hits: DictionaryHit[] = [];

  const scan = (list: string[], category: string) => {
    for (const word of list) {
      if (word.length >= 3 && lower.includes(word)) {
        hits.push({ category, token: word });
      }
    }
  };

  scan(COMMON_PASSWORDS, 'Common Password');
  scan(SPORTS_TEAMS, 'Sports Team');
  scan(CITIES, 'City');
  scan(MONTHS, 'Month');
  scan(EAGER_WORDS, 'Common Word');

  // Season + year e.g. summer2024, Winter23
  for (const season of SEASONS) {
    const re = new RegExp(`${season}[-_]?\\d{2,4}`, 'i');
    if (re.test(pw)) hits.push({ category: 'Season-Year', token: season });
  }

  // Year pattern (19xx / 20xx) treated as a light dictionary signal
  if (/(19|20)\d{2}/.test(pw)) {
    hits.push({ category: 'Year', token: pw.match(/(19|20)\d{2}/)?.[0] || '' });
  }

  return hits;
}

function computeRiskScore(params: {
  entropy: number;
  dictionaryHits: DictionaryHit[];
  keyboardPatterns: PatternHit[];
  repeatPatterns: PatternHit[];
  composition: CompositionFlags;
  length: number;
  breached: boolean | null;
}): number {
  let score = Math.min(70, (params.entropy / 100) * 70); // entropy contributes up to 70
  const compBonus =
    (params.composition.hasUppercase ? 4 : 0) +
    (params.composition.hasLowercase ? 3 : 0) +
    (params.composition.hasNumbers ? 4 : 0) +
    (params.composition.hasSymbols ? 6 : 0) +
    (params.composition.hasLength ? 8 : 0) +
    (params.composition.hasRandomness ? 5 : 0);
  score += compBonus;

  score -= params.dictionaryHits.length * 10;
  score -= params.keyboardPatterns.length * 8;
  score -= params.repeatPatterns.length * 6;
  if (params.length < 8) score -= 20;
  if (params.breached) score -= 40;

  return Math.max(0, Math.min(100, Math.round(score)));
}

function gradeFromScore(score: number): string {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}

function verdictFromScore(score: number): Verdict {
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Strong';
  if (score >= 55) return 'Good';
  if (score >= 35) return 'Fair';
  if (score >= 15) return 'Weak';
  return 'Very Weak';
}

function buildSuggestions(result: {
  composition: CompositionFlags;
  dictionaryHits: DictionaryHit[];
  keyboardPatterns: PatternHit[];
  repeatPatterns: PatternHit[];
  length: number;
  entropy: number;
}): string[] {
  const s: string[] = [];
  if (result.length < 12) s.push('Increase length to at least 12–16 characters — length matters more than complexity.');
  if (!result.composition.hasSymbols) s.push('Add one or two symbols to expand the character set attackers must search.');
  if (!result.composition.hasUppercase || !result.composition.hasLowercase) s.push('Mix uppercase and lowercase letters throughout, not just at the start.');
  if (result.dictionaryHits.length > 0) s.push('Avoid dictionary words, names, and common passwords — swap in unrelated words or invented spellings.');
  if (result.keyboardPatterns.length > 0) s.push('Avoid keyboard walks like "qwerty" or "asdfgh" — these are the first patterns attackers try.');
  if (result.repeatPatterns.length > 0) s.push('Replace predictable sequences and repeated characters with non-adjacent, unrelated substitutions.');
  if (!result.composition.hasRandomness) s.push('Increase randomness — avoid reusing the same characters or predictable substitutions like "@" for "a".');
  if (result.entropy < 60) s.push('Consider a passphrase of 4–6 unrelated words for both high entropy and memorability.');
  s.push('Use a unique password for every account and store it in a password manager.');
  s.push('Enable multi-factor authentication (MFA) wherever it is offered.');
  return Array.from(new Set(s));
}

export function analyzePassword(password: string, breached: boolean | null = null): AnalysisResult {
  const length = password.length;
  const entropy = shannonEntropyBits(password);
  const composition = getComposition(password);
  const crackTimes = estimateCrackTimes(entropy);
  const keyboardPatterns = detectKeyboardPatterns(password);
  const dictionaryHits = detectDictionaryHits(password);
  const repeatPatterns = detectSequentialAndRepeats(password);

  const riskScore = computeRiskScore({
    entropy,
    dictionaryHits,
    keyboardPatterns,
    repeatPatterns,
    composition,
    length,
    breached,
  });

  const strengthPercent = riskScore;

  return {
    password,
    length,
    entropy,
    entropyLabel: entropyLabel(entropy),
    charsetSize: detectCharsetSize(password),
    composition,
    crackTimes,
    keyboardPatterns,
    dictionaryHits,
    repeatPatterns,
    riskScore,
    grade: gradeFromScore(riskScore),
    verdict: verdictFromScore(riskScore),
    strengthPercent,
    suggestions: buildSuggestions({ composition, dictionaryHits, keyboardPatterns, repeatPatterns, length, entropy }),
  };
}

export function strengthColor(percent: number): string {
  if (percent < 20) return '#FF4D6D';
  if (percent < 40) return '#ff8a4d';
  if (percent < 60) return '#FFD54F';
  if (percent < 80) return '#00FF88';
  return '#00E5FF';
}
