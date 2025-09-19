import { Link } from 'react-router-dom'
import { Project } from '../../domain/types'
import { formatDueBadge } from '../../lib/time'

type Stats = { total: number; done: number }

export default function ProjectCard({ project, stats }: { project: Project; stats?: Stats }) {
  const f = formatDueBadge(project.dueDate)
  const cls = !f
    ? ''
    : f.tone === 'danger'
    ? 'bg-red-100 text-red-700'
    : f.tone === 'warn'
    ? 'bg-amber-100 text-amber-700'
    : 'bg-emerald-100 text-emerald-700'

  // % completado
  const pct = stats && stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0

  return (
    <Link
      to={`/projects/${project.id}`}
      className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold">{project.name}</h3>
        {f && <span className={`text-xs px-2 py-0.5 rounded-full ${cls}`}>{f.label}</span>}
      </div>

      <p className="text-sm text-zinc-500">Creado: {new Date(project.createdAt).toLocaleDateString()}</p>

      {/* 🔵 Barra de progreso (solo si hay tareas) */}
      {stats && stats.total > 0 && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-zinc-500">
            <span>
              {stats.done}/{stats.total} completadas
            </span>
            <span>{pct}%</span>
          </div>
          <div className="mt-1 h-1.5 rounded bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded bg-emerald-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}
    </Link>
  )
}
