const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 8;
const MAX_GLOBAL_HITS = 40;
const MAX_KEYS = 5_000;
const hits = new Map<string, number[]>();
let globalHits: number[] = [];

function recent(stamps: number[], now: number): number[] {
  return stamps.filter((stamp) => now - stamp < WINDOW_MS);
}

function isIp(value: string): boolean {
  return /^(?:\d{1,3}\.){3}\d{1,3}$/.test(value) || /^[0-9a-f:]+$/i.test(value);
}

function prune(now: number): void {
  if (hits.size <= MAX_KEYS) return;
  for (const [key, stamps] of hits) {
    const kept = recent(stamps, now);
    if (kept.length === 0) hits.delete(key);
    else hits.set(key, kept);
    if (hits.size <= MAX_KEYS) break;
  }
}

export function allowRequest(key: string): boolean {
  const now = Date.now();
  globalHits = recent(globalHits, now);
  if (globalHits.length >= MAX_GLOBAL_HITS) {
    return false;
  }

  const safeKey = key.slice(0, 128) || "unknown";
  const current = recent(hits.get(safeKey) ?? [], now);
  if (current.length >= MAX_HITS) {
    hits.set(safeKey, current);
    return false;
  }

  current.push(now);
  hits.set(safeKey, current);
  globalHits.push(now);
  prune(now);
  return true;
}

export function clientKey(request: Request): string {
  // Use the hop added by the hosting proxy, not a client-supplied first value.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const last = hops[hops.length - 1];
    if (last && isIp(last)) return last;
  }

  const realIp = request.headers.get("x-real-ip")?.trim() ?? "";
  if (realIp && isIp(realIp)) return realIp;
  return "unknown";
}
