export function daysUntil(isoDate?: string): number | null {
  if (!isoDate) return null
  const due = new Date(isoDate).getTime()
  const now = Date.now()
  return Math.ceil((due - now) / (1000*60*60*24))
}
export function formatDueBadge(isoDate?: string): { label: string; tone: 'ok'|'warn'|'danger' } | null {
  const d = daysUntil(isoDate)
  if (d === null) return null
  if (d < 0) return { label: 'Vencido', tone: 'danger' }
  if (d === 0) return { label: 'Vence hoy', tone: 'warn' }
  if (d <= 3) return { label: `Faltan ${d} día${d===1?'':'s'}`, tone: 'warn' }
  return { label: `Faltan ${d} días`, tone: 'ok' }
}
