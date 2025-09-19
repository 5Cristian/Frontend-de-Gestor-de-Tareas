import Providers from '../app/providers'
import ProjectList from '../components/project/ProjectList'
import { useModal } from '../hooks/useModal'
import ProjectFormModal from '../components/project/ProjectFormModal'
import Button from '../components/common/Button'
import { useKanban } from '../hooks/useKanban'
import Reminders from '../components/project/Reminders'

export default function ProjectsPage() {
  const modal = useModal()
  const { createProject, state } = useKanban()
  return (
    <Providers>
      <main className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-5xl font-semibold">Proyectos</h2>
          <Button onClick={modal.onOpen} aria-label="Nuevo proyecto">+ Nuevo Proyecto</Button>
        </div>
        <Reminders projects={state.projects} />
        <ProjectList />
        <ProjectFormModal open={modal.open} onClose={modal.onClose} onSubmit={(name, due)=>createProject(name, due)} />
      </main>
    </Providers>
  )
}
