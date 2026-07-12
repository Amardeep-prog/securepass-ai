import { md5, sha1, sha256, sha512, bcrypt, argon2id, pbkdf2, createSHA256 } from 'hash-wasm';

export type HashAlgorithm = 'MD5' | 'SHA1' | 'SHA256' | 'SHA512' | 'bcrypt' | 'Argon2' | 'PBKDF2';

export async function generateHash(algorithm: HashAlgorithm, input: string): Promise<string> {
  if (!input) return '';
  switch (algorithm) {
    case 'MD5':
      return md5(input);
    case 'SHA1':
      return sha1(input);
    case 'SHA256':
      return sha256(input);
    case 'SHA512':
      return sha512(input);
    case 'bcrypt':
      return bcrypt({ password: input, salt: new Uint8Array(16).map(() => Math.floor(Math.random() * 256)), costFactor: 10, outputType: 'encoded' });
    case 'Argon2':
      return argon2id({
        password: input,
        salt: new Uint8Array(16).map(() => Math.floor(Math.random() * 256)),
        parallelism: 1,
        iterations: 3,
        memorySize: 4096,
        hashLength: 32,
        outputType: 'encoded',
      });
    case 'PBKDF2':
      return pbkdf2({
        password: input,
        salt: 'securepass-ai-salt',
        iterations: 100000,
        hashLength: 32,
        hashFunction: createSHA256(),
        outputType: 'hex',
      });
    default:
      return '';
  }
}

export const HASH_ALGORITHMS: { id: HashAlgorithm; strength: 'Weak' | 'Recommended' | 'Deprecated' }[] = [
  { id: 'MD5', strength: 'Deprecated' },
  { id: 'SHA1', strength: 'Weak' },
  { id: 'SHA256', strength: 'Recommended' },
  { id: 'SHA512', strength: 'Recommended' },
  { id: 'bcrypt', strength: 'Recommended' },
  { id: 'Argon2', strength: 'Recommended' },
  { id: 'PBKDF2', strength: 'Recommended' },
];

export interface HashIdentification {
  algorithm: string;
  confidence: string;
  note: string;
}

export function identifyHash(hash: string): HashIdentification[] {
  const clean = hash.trim();
  const results: HashIdentification[] = [];

  if (/^\$2[aby]?\$\d{2}\$[./A-Za-z0-9]{53}$/.test(clean)) {
    results.push({ algorithm: 'bcrypt', confidence: 'High', note: 'Adaptive hash, includes cost factor and salt — recommended.' });
  }
  if (/^\$argon2(id|i|d)\$/.test(clean)) {
    results.push({ algorithm: 'Argon2', confidence: 'High', note: 'Memory-hard hash — current best-practice choice.' });
  }
  if (/^[a-fA-F0-9]{32}$/.test(clean)) {
    results.push({ algorithm: 'MD5', confidence: 'High', note: 'Weak — Deprecated. Cryptographically broken, do not use for passwords.' });
  }
  if (/^[a-fA-F0-9]{40}$/.test(clean)) {
    results.push({ algorithm: 'SHA1', confidence: 'High', note: 'Weak — Deprecated for password storage. Vulnerable to collision attacks.' });
  }
  if (/^[a-fA-F0-9]{64}$/.test(clean)) {
    results.push({ algorithm: 'SHA256', confidence: 'Medium', note: 'Fast hash — use only with a strong KDF wrapper (e.g. PBKDF2) for passwords, otherwise Recommended for integrity checks.' });
  }
  if (/^[a-fA-F0-9]{128}$/.test(clean)) {
    results.push({ algorithm: 'SHA512', confidence: 'Medium', note: 'Fast hash — pair with a KDF for password storage; Recommended for integrity checks.' });
  }
  if (/^\$pbkdf2/.test(clean)) {
    results.push({ algorithm: 'PBKDF2', confidence: 'High', note: 'Iterated KDF — Recommended when iteration count is sufficiently high.' });
  }

  if (results.length === 0) {
    results.push({ algorithm: 'Unknown', confidence: 'Low', note: 'Hash format not recognized by this identifier.' });
  }
  return results;
}
