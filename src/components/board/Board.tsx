import { DndContext, DragEndEvent } from '@dnd-kit/core'
import { useState } from 'react'
import Column from './Column'
import { useKanban } from '../../hooks/useKanban'
import { ID } from '../../domain/types'

export default function Board({ projectId }: { projectId: ID }) {
  const { getColumnsByProject, getTasksByColumn, createTask, renameColumn, deleteColumn, moveTask, usersById, createColumn } = useKanban()
  const cols = getColumnsByProject(projectId)
  const [filter, setFilter] = useState('')

  const onDragEnd = (e: DragEndEvent) => {
    const active = e.active
    const over = e.over
    if (!over) return
    const taskId = String(active.id).replace('task-','')
    const overColumnId = String(over.id).replace('column-','')
    const toIndex = getTasksByColumn(overColumnId).length
    moveTask(taskId, overColumnId, toIndex)
  }

  const filterFn = (title: string) => title.toLowerCase().includes(filter.toLowerCase())

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <button className="px-3 py-2 rounded-md border" onClick={() => {
          const name = prompt('Nombre de la nueva columna')
          if (name) createColumn(projectId, name)
        }}>+ Columna</button>
        <input value={filter} onChange={(e)=>setFilter(e.currentTarget.value)} placeholder="Buscar por título..." className="px-3 py-2 rounded-md border flex-1 max-w-sm" aria-label="Buscar tareas" />
      </div>
      <DndContext onDragEnd={onDragEnd}>
        <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-4" role="list" aria-label="Lista de columnas">
          {cols.map(col => {
            const tasks = getTasksByColumn(col.id).filter(t => filterFn(t.title))
            return (
              <Column key={col.id} column={col} tasks={tasks} onCreateTask={(title)=>createTask(projectId, col.id, { title })} onRename={(name)=>renameColumn(col.id, name)} onDelete={()=>deleteColumn(col.id)} users={usersById} />
            )
          })}
        </div>
      </DndContext>
    </div>
  )
}
