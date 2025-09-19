import { useDraggable } from '@dnd-kit/core'
import type { Task, User } from '../../domain/types'
import Avatar from '../common/Avatar'

export default function TaskCard({ task, users }: { task: Task, users: (id: string) => User | null }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: `task-${task.id}` })
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      role="article"
      aria-roledescription="tarea"
      className={`p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm cursor-grab active:cursor-grabbing ${isDragging ? 'opacity-70 ring-2 ring-blue-500' : ''}`}
      style={style}
    >
      <div className="font-medium mb-2">{task.title}</div>
      <div className="flex -space-x-2">
        {task.assignees.map(aid => {
          const u = users(aid)
          return u ? <div key={aid} className="inline-block"><Avatar user={u} /></div> : null
        })}
      </div>
    </div>
  )
}
