import { useDroppable } from '@dnd-kit/core'
import { useState } from 'react'
import type { Column as ColumnT, Task } from '../../domain/types'
import TaskCard from './TaskCard'
import ColumnHeader from './ColumnHeader'
import AddTaskButton from './AddTaskButton'

type Props = {
  column: ColumnT
  tasks: Task[]
  onCreateTask: (title: string) => void
  onRename: (name: string) => void
  onDelete: () => void
  users: (id: string) => any
}

export default function Column({ column, tasks, onCreateTask, onRename, onDelete, users }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: `column-${column.id}` })
  const [tempTitle, setTempTitle] = useState('')
  return (
    <div ref={setNodeRef} className={`flex-shrink-0 w-80 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 ${isOver ? 'ring-2 ring-blue-500' : ''}`} role="region" aria-label={`Columna ${column.name}`}>
      <ColumnHeader
  name={column.name}
  onRename={onRename}
  onAddTask={() => {
    const title = prompt('Título de la tarea');
    if (title && title.trim()) onCreateTask(title.trim());
  }}
  onDelete={onDelete}
/>
      <div className="mt-3 space-y-3 min-h-[20px]">
        {tasks.map(t => <TaskCard key={t.id} task={t} users={users} />)}
      </div>
      <div className="mt-3">
        <form onSubmit={(e)=>{e.preventDefault(); if(tempTitle.trim()){ onCreateTask(tempTitle.trim()); setTempTitle('') }}}>
          <input value={tempTitle} onChange={e=>setTempTitle(e.currentTarget.value)} placeholder="Nueva tarea (Enter)" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950" aria-label="Título de nueva tarea" />
        </form>
        <AddTaskButton onClick={() => { if (tempTitle.trim()) { onCreateTask(tempTitle.trim()); setTempTitle('') } }} />
      </div>
    </div>
  )
}
