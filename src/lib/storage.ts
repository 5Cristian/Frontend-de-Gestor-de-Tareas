export const STORAGE_KEYS = { STATE: 'kanbanflow/state/v1', THEME: 'kanbanflow/theme' } as const
export function loadJSON<T>(key: string): T | null {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : null } catch { return null }
}
export function saveJSON<T>(key: string, value: T) { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }
