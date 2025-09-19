import { useKanban } from '../../hooks/useKanban'
import ProjectCard from './ProjectCard'
import { daysUntil } from '../../lib/time' // (ya lo tenías)

export default function ProjectList() {
  const { state } = useKanban()

  // 🔢 Helper: estadísticas por proyecto (total y completadas)
  const statsByProject = (projectId: string) => {
    const cols = state.columns.filter(c => c.projectId === projectId)
    const tasks = state.tasks.filter(t => t.projectId === projectId)

    const total = tasks.length

    // Consideramos "hecho" las columnas cuyo nombre suene a completado.
    const doneByName = cols
      .filter(c => /complet|hecho|done/i.test(c.name))
      .map(c => c.id)

    // Si no hay ninguna que coincida por nombre, tomamos la última por `order`.
    const fallbackLast =
      doneByName.length === 0 && cols.length
        ? [cols.reduce((a, b) => (a.order > b.order ? a : b)).id]
        : []

    const doneColumnIds = doneByName.length ? doneByName : fallbackLast
    const done = tasks.filter(t => doneColumnIds.includes(t.columnId)).length

    return { total, done }
  }

  // 🗂️ Orden por proximidad al vencimiento (como ya hacías)
  const projects = [...state.projects].sort((a, b) => {
    const da = daysUntil(a.dueDate) ?? 99999
    const db = daysUntil(b.dueDate) ?? 99999
    return da - db
  })

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map(p => (
        <ProjectCard key={p.id} project={p} stats={statsByProject(p.id)} />
      ))}
    </div>
  )
}

