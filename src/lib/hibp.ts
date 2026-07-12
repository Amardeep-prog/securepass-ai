export interface BreachResult {
  breached: boolean;
  occurrences: number;
  error?: string;
}

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-1', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

/**
 * Checks a password against the Have I Been Pwned Pwned Passwords API
 * using k-anonymity: only the first 5 characters of the SHA-1 hash are
 * ever sent over the network, so the full password/hash never leaves
 * the browser.
 */
export async function checkHibp(password: string): Promise<BreachResult> {
  if (!password) return { breached: false, occurrences: 0 };
  try {
    const hash = await sha1Hex(password);
    const prefix = hash.slice(0, 5);
    const suffix = hash.slice(5);

    const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: { 'Add-Padding': 'true' },
    });
    if (!res.ok) throw new Error(`HIBP responded with ${res.status}`);
    const text = await res.text();
    const lines = text.split('\n');
    for (const line of lines) {
      const [suf, count] = line.trim().split(':');
      if (suf === suffix) {
        return { breached: true, occurrences: parseInt(count, 10) || 0 };
      }
    }
    return { breached: false, occurrences: 0 };
  } catch (err) {
    return {
      breached: false,
      occurrences: 0,
      error: err instanceof Error ? err.message : 'Breach check unavailable',
    };
  }
}

// Well-known breach corpora used to illustrate "appeared in" context.
// The live HIBP range API only confirms presence/absence + occurrence
// count (for privacy, it does not disclose source breaches), so this
// list is presented as illustrative context for commonly-reused
// passwords rather than a per-password authoritative source list.
export const NOTABLE_CORPORA = ['Adobe', 'LinkedIn', 'Dropbox', 'Canva', 'Collection #1'];
