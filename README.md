# SecurePass AI — Enterprise Password Security Analyzer

A dark, neon SOC-style dashboard for analyzing password security in real time: entropy
calculation, crack-time estimation, dictionary & keyboard-pattern detection, live
Have I Been Pwned breach checks, a password/passphrase generator, a multi-algorithm
hash generator + identifier, enterprise IAM policy checks, and a session admin
dashboard — all running **entirely client-side**.

## Tech Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- Framer Motion (animation)
- Recharts (charts)
- Zustand (state)
- `hash-wasm` (MD5 / SHA-1 / SHA-256 / SHA-512 / bcrypt / Argon2 / PBKDF2)
- Web Crypto API (SHA-1 for the HIBP k-anonymity check)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## How it works

- **Strength & entropy** are computed locally using a charset + Shannon-entropy blend
  (synchronous, offline, no external scoring API).
- **Dictionary & pattern detection** run against curated wordlists in
  `src/data/wordlists.ts` (common passwords, sports teams, cities, months,
  season-year tokens, keyboard walks, sequential runs).
- **Breach intelligence** uses the [Have I Been Pwned Pwned Passwords
  API](https://haveibeenpwned.com/API/v3#PwnedPasswords) via k-anonymity: only the
  first 5 characters of the password's SHA-1 hash are ever sent over the network.
  This requires outbound network access to `api.pwnedpasswords.com`.
- **Reuse detection** and the **admin dashboard** are tracked in-memory for the
  current session only, using one-way SHA-256 hashes and masked previews — the raw
  password is never stored.
- **Hashing tools** run entirely in-browser via WebAssembly (`hash-wasm`).

## Project Structure

```
src/
  components/
    dashboard/     # strength meter, entropy, crack time, patterns, charts, gauge…
    generator/      # password + passphrase generators
    hashing/        # hash generator + identifier
    enterprise/     # IAM policy checker, admin dashboard
  data/wordlists.ts # dictionary/pattern corpora
  lib/               # analysis, hibp, hashing, generator engines
  store/              # zustand session store
```

## Notes

- This is a security *education / hygiene* tool. It does not transmit or persist raw
  passwords anywhere — analysis is local, and the only network call is the
  privacy-preserving HIBP range lookup.
- The bundled wordlists are small, representative samples (not the full 14M-entry
  RockYou corpus) to keep the bundle lightweight.
