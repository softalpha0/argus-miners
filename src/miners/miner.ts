// Token-bucket rate limit per caller, shared by every miner.
export function makeRateLimiter(rate: number, now: () => number = Date.now): (who: string) => boolean {
  const buckets = new Map<string, { tokens: number; at: number }>();
  return (who: string) => {
    const t = now();
    const b = buckets.get(who) ?? { tokens: rate * 2, at: t };
    b.tokens = Math.min(rate * 2, b.tokens + ((t - b.at) / 1000) * rate);
    b.at = t;
    if (buckets.size > 5000) buckets.clear();
    buckets.set(who, b);
    if (b.tokens < 1) return false;
    b.tokens -= 1;
    return true;
  };
}
