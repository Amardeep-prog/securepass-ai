const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?';
const AMBIGUOUS = 'il1Lo0O';
const SIMILAR = "il1Lo0OB8S5Z2";

export interface GeneratorOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  avoidSimilar: boolean;
  excludeAmbiguous: boolean;
  pronounceable: boolean;
}

function secureRandomInt(max: number): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function filterChars(chars: string, avoidSimilar: boolean, excludeAmbiguous: boolean): string {
  let result = chars;
  if (avoidSimilar) result = result.split('').filter((c) => !SIMILAR.includes(c)).join('');
  if (excludeAmbiguous) result = result.split('').filter((c) => !AMBIGUOUS.includes(c)).join('');
  return result;
}

export function generatePassword(opts: GeneratorOptions): string {
  if (opts.pronounceable) return generatePronounceable(opts.length);

  let pool = '';
  const pools: string[] = [];
  if (opts.uppercase) pools.push(filterChars(UPPER, opts.avoidSimilar, opts.excludeAmbiguous));
  if (opts.lowercase) pools.push(filterChars(LOWER, opts.avoidSimilar, opts.excludeAmbiguous));
  if (opts.numbers) pools.push(filterChars(NUMBERS, opts.avoidSimilar, opts.excludeAmbiguous));
  if (opts.symbols) pools.push(filterChars(SYMBOLS, opts.avoidSimilar, opts.excludeAmbiguous));
  pool = pools.join('');

  if (!pool) pool = filterChars(LOWER + NUMBERS, opts.avoidSimilar, opts.excludeAmbiguous);

  const chars: string[] = [];
  // Guarantee at least one char from each selected pool
  for (const p of pools) {
    if (p.length > 0) chars.push(p[secureRandomInt(p.length)]);
  }
  while (chars.length < opts.length) {
    chars.push(pool[secureRandomInt(pool.length)]);
  }
  // Fisher-Yates shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, opts.length).join('');
}

const CONSONANTS = 'bcdfghjklmnpqrstvwxyz';
const VOWELS = 'aeiou';

function generatePronounceable(length: number): string {
  let result = '';
  let useConsonant = secureRandomInt(2) === 0;
  while (result.length < length) {
    const set = useConsonant ? CONSONANTS : VOWELS;
    result += set[secureRandomInt(set.length)];
    useConsonant = !useConsonant;
  }
  // Capitalize first letter and inject a digit for a touch of strength
  result = result.charAt(0).toUpperCase() + result.slice(1, length - 1) + secureRandomInt(10);
  return result.slice(0, length);
}

const PASSPHRASE_WORDS = [
  'coffee', 'lion', 'sky', 'matrix', 'ocean', 'tiger', 'rocket', 'ember',
  'granite', 'willow', 'comet', 'canyon', 'falcon', 'nebula', 'quartz',
  'thunder', 'meadow', 'harbor', 'cipher', 'lantern', 'glacier', 'phoenix',
  'orbit', 'velvet', 'sierra', 'cobalt', 'ridge', 'summit', 'ember', 'delta',
  'crimson', 'juniper', 'zenith', 'basalt', 'echo', 'forge', 'horizon',
];

export interface PassphraseOptions {
  wordCount: number;
  separator: string;
  capitalize: boolean;
  includeNumber: boolean;
}

export function generatePassphrase(opts: PassphraseOptions): string {
  const words: string[] = [];
  for (let i = 0; i < opts.wordCount; i++) {
    let word = PASSPHRASE_WORDS[secureRandomInt(PASSPHRASE_WORDS.length)];
    if (opts.capitalize) word = word.charAt(0).toUpperCase() + word.slice(1);
    words.push(word);
  }
  if (opts.includeNumber) {
    words.push(String(secureRandomInt(9000) + 1000));
  }
  return words.join(opts.separator);
}
