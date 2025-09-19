import { Link, useParams } from 'react-router-dom'
import Providers from '../app/providers'
import { useKanban } from '../hooks/useKanban'
import Board from '../components/board/Board'

export default function BoardPage() {
  const { id } = useParams<{ id: string }>()
  const { getProjectById } = useKanban()
  const project = id ? getProjectById(id) : null
  if (!project) {
    return (
      <Providers>
        <main className="p-4">
          <p>Proyecto no encontrado.</p>
          <Link className="underline" to="/">Volver</Link>
        </main>
      </Providers>
    )
  }
  return (
    <Providers>
      <main className="p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{project.name}</h2>
          <Link className="underline" to="/">← Proyectos</Link>
        </div>
        <Board projectId={project.id} />
      </main>
    </Providers>
  )
}
