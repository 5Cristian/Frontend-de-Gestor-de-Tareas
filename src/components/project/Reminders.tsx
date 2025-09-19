import { Project } from '../../domain/types'
import { daysUntil, formatDueBadge } from '../../lib/time'

export default function Reminders({ projects }: { projects: Project[] }) {
  const soon = projects
    .filter(p => p.dueDate !== undefined && daysUntil(p.dueDate)! <= 3)
    .sort((a,b) => daysUntil(a.dueDate!)! - daysUntil(b.dueDate!)!)
  if (soon.length === 0) return null
  return (
    <div className="p-3 rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-500 text-amber-800 dark:text-amber-300">
      <strong>Recordatorios:</strong>{' '}
      {soon.map((p, i) => {
        const tag = formatDueBadge(p.dueDate)
        return <span key={p.id}>{p.name} — {tag?.label}{i < soon.length-1 ? ', ' : ''}</span>
      })}
    </div>
  )
}
