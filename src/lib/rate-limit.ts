import "server-only";

type Rule = { limit: number; windowMs: number };

const hits = new Map<string, number[]>();
const MAX_KEYS = 5000;

/**
 * Sliding-window limit kept in memory. Each server instance counts on its own
 * and forgets on restart, so this slows down abuse but is not a hard quota.
 * Use a shared store such as Redis if the limit has to be strict.
 */
export function rateLimit(name: string, request: Request, rules: Rule[]) {
  const now = Date.now();
  const key = `${name}:${clientIp(request)}`;
  const longest = Math.max(...rules.map((rule) => rule.windowMs));
  const recent = (hits.get(key) ?? []).filter((time) => now - time < longest);

  for (const { limit, windowMs } of rules) {
    const inWindow = recent.filter((time) => now - time < windowMs);
    const oldest = inWindow[0];
    if (oldest !== undefined && inWindow.length >= limit) {
      return { ok: false as const, retryAfter: Math.ceil((oldest + windowMs - now) / 1000) };
    }
  }

  recent.push(now);
  hits.delete(key);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) {
    const first = hits.keys().next().value;
    if (first !== undefined) hits.delete(first);
  }
  return { ok: true as const };
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return request.headers.get("x-real-ip") ?? forwarded ?? "unknown";
}
