export function readPersistedTime(key: string, fallback = 0): number {
  try {
    const raw = localStorage.getItem(`${key}:t`);
    if (raw === null) return fallback;
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function writePersistedTime(key: string, value: number): void {
  try {
    localStorage.setItem(`${key}:t`, String(value));
  } catch {
    /* localStorage may be unavailable (private mode, quota) — ignore */
  }
}
