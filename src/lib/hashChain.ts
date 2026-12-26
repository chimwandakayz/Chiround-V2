/**
 * Cryptographic Hash Chaining Utility
 * Provides client and server-side SHA-256 verification matching PostgreSQL trigger logic
 */

export async function computeSha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function generateHistoryHash(params: {
  prevHash: string;
  clubId: string;
  actorId?: string;
  action: string;
  details?: Record<string, unknown>;
  createdAt: string;
}): Promise<string> {
  const detailsStr = params.details ? JSON.stringify(params.details) : '{}';
  const rawString = `${params.prevHash}${params.clubId}${params.actorId || ''}${params.action}${detailsStr}${params.createdAt}`;
  return computeSha256(rawString);
}

export async function verifyHistoryChain(entries: Array<{
  id: number;
  club_id: string;
  actor_id?: string;
  action: string;
  details: Record<string, unknown>;
  prev_hash: string;
  hash: string;
  created_at: string;
}>): Promise<{ isValid: boolean; brokenAtIndex?: number }> {
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    if (i === 0) {
      if (entry.prev_hash !== 'GENESIS') {
        return { isValid: false, brokenAtIndex: 0 };
      }
    } else {
      const parent = entries[i - 1];
      if (entry.prev_hash !== parent.hash) {
        return { isValid: false, brokenAtIndex: i };
      }
    }

    const calculatedHash = await generateHistoryHash({
      prevHash: entry.prev_hash,
      clubId: entry.club_id,
      actorId: entry.actor_id,
      action: entry.action,
      details: entry.details,
      createdAt: entry.created_at,
    });

    if (calculatedHash !== entry.hash) {
      return { isValid: false, brokenAtIndex: i };
    }
  }

  return { isValid: true };
}
