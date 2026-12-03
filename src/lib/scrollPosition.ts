export function readScrollPosition(key: string): number {
  try {
    const value = Number(sessionStorage.getItem(key));
    return Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
}

export function writeScrollPosition(key: string, value: number) {
  try {
    sessionStorage.setItem(key, String(value));
  } catch {
    // Browsing still works when session storage is unavailable.
  }
}
