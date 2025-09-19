import type { Column, ID, KanbanState, Project, Task, User } from '../domain/types'
import { usePersistedState } from './usePersistedState'
import { newId } from '../lib/id'
import { STORAGE_KEYS } from '../lib/storage'
import { useMemo } from 'react'

const nowISO = () => new Date().toISOString()

const seed = (): KanbanState => {
  const users: User[] = [
    { id: 'u1', name: 'Ana López' },
    { id: 'u2', name: 'Carlos Méndez' },
    { id: 'u3', name: 'María José' },
    { id: 'u4', name: 'Luis Pérez' },
  ]
  const projectId = 'p1'
  const projects: Project[] = [
    { id: projectId, name: 'Proyecto Demo', createdAt: nowISO(), updatedAt: nowISO(), dueDate: new Date(Date.now()+5*24*60*60*1000).toISOString() },
  ]
  const columns: Column[] = [
    { id: 'c1', projectId, name: 'Pendiente', order: 0 },
    { id: 'c2', projectId, name: 'En Proceso', order: 1 },
    { id: 'c3', projectId, name: 'Completado', order: 2 },
  ]
  const tasks: Task[] = [
    { id:'t1', projectId, columnId:'c1', title:'Configurar Vite', assignees:['u1'], order:0, createdAt: nowISO(), updatedAt: nowISO() },
    { id:'t2', projectId, columnId:'c1', title:'Diseñar UI', assignees:['u2','u3'], order:1, createdAt: nowISO(), updatedAt: nowISO() },
    { id:'t3', projectId, columnId:'c2', title:'Implementar hooks', assignees:['u1'], order:0, createdAt: nowISO(), updatedAt: nowISO() },
    { id:'t4', projectId, columnId:'c2', title:'Drag & Drop', assignees:['u4'], order:1, createdAt: nowISO(), updatedAt: nowISO() },
    { id:'t5', projectId, columnId:'c3', title:'README', assignees:['u2'], order:0, createdAt: nowISO(), updatedAt: nowISO() },
  ]
  return { users, projects, columns, tasks }
}

export function useKanban() {// aca se maneja toda la lógica del tablero: crear proyectos, columnas y tareas, y mover tarjetas con drag & drop.
  const [state, setState] = usePersistedState<KanbanState>(STORAGE_KEYS.STATE, seed)//usePersistedState lo suamos para guardar automáticamente todo en localStorage.

  const getProjectById = (id: ID) => state.projects.find(p => p.id === id) ?? null
  const getColumnsByProject = (projectId: ID) => [...state.columns.filter(c => c.projectId === projectId)].sort((a,b)=>a.order-b.order)
  const getTasksByColumn = (columnId: ID) => [...state.tasks.filter(t => t.columnId === columnId)].sort((a,b)=>a.order-b.order)

  function createProject(name: string, dueDate?: string): Project {
    const p: Project = { id: newId(), name, createdAt: nowISO(), updatedAt: nowISO(), dueDate }
    setState(s => ({ ...s, projects: [...s.projects, p] }))
    const cols: Column[] = [
      { id: newId(), projectId: p.id, name:'Pendiente', order:0 },
      { id: newId(), projectId: p.id, name:'En Proceso', order:1 },
      { id: newId(), projectId: p.id, name:'Completado', order:2 },
    ]
    setState(s => ({ ...s, columns: [...s.columns, ...cols] }))
    return p
  }
  function updateProject(id: ID, patch: Partial<Project>) {
    setState(s => ({ ...s, projects: s.projects.map(p => p.id===id ? { ...p, ...patch, updatedAt: nowISO() } : p) }))
  }
  function deleteProject(id: ID) {
    setState(s => ({ ...s, projects: s.projects.filter(p => p.id!==id), columns: s.columns.filter(c => c.projectId!==id), tasks: s.tasks.filter(t => t.projectId!==id) }))
  }

  function createColumn(projectId: ID, name: string) {
    const order = getColumnsByProject(projectId).length
    const col: Column = { id: newId(), projectId, name, order }
    setState(s => ({ ...s, columns: [...s.columns, col] }))
    return col
  }
  function renameColumn(columnId: ID, name: string) {
    setState(s => ({ ...s, columns: s.columns.map(c => c.id===columnId? { ...c, name } : c) }))
  }
  function reorderColumns(projectId: ID, columnIdsInOrder: ID[]) {
    setState(s => ({
      ...s,
      columns: s.columns.map(c => c.projectId===projectId ? { ...c, order: columnIdsInOrder.indexOf(c.id) } : c)
    }))
  }
  function deleteColumn(columnId: ID) {
    setState(s => ({ ...s, columns: s.columns.filter(c => c.id!==columnId), tasks: s.tasks.filter(t => t.columnId!==columnId) }))
  }

  function createTask(projectId: ID, columnId: ID, data: { title: string; description?: string; assignees?: ID[]; dueDate?: string }) {
    const order = getTasksByColumn(columnId).length
    const t: Task = { id: newId(), projectId, columnId, title: data.title, description: data.description, assignees: data.assignees ?? [], dueDate: data.dueDate, order, createdAt: nowISO(), updatedAt: nowISO() }
    setState(s => ({ ...s, tasks: [...s.tasks, t] }))
    return t
  }
  function updateTask(taskId: ID, patch: Partial<Task>) {
    setState(s => ({ ...s, tasks: s.tasks.map(t => t.id===taskId ? { ...t, ...patch, updatedAt: nowISO() } : t) }))
  }
  function deleteTask(taskId: ID) {
    setState(s => ({ ...s, tasks: s.tasks.filter(t => t.id!==taskId) }))
  }
  function moveTask(taskId: ID, toColumnId: ID, toIndex: number) {
    setState(s => {
      const task = s.tasks.find(t => t.id===taskId)
      if (!task) return s
      const fromColumnId = task.columnId
      const fromTasks = s.tasks.filter(t => t.columnId===fromColumnId && t.id!==taskId).sort((a,b)=>a.order-b.order)
      const toTasks = s.tasks.filter(t => t.columnId===toColumnId && t.id!==taskId).sort((a,b)=>a.order-b.order)
      toIndex = Math.max(0, Math.min(toIndex, toTasks.length))
      toTasks.splice(toIndex, 0, { ...task, columnId: toColumnId })

      const reassign = (arr: Task[]) => arr.map((t, idx) => ({ ...t, order: idx }))

      const updatedTasks = s.tasks.map(t => t.id===taskId ? { ...t, columnId: toColumnId, updatedAt: nowISO() } : t) as Task[]

      const remapped = updatedTasks.map(t => {
        if (t.columnId===fromColumnId) {
          const list = reassign(fromTasks)
          return list.find(x => x.id===t.id) ?? t
        }
        if (t.columnId===toColumnId) {
          const list = reassign(toTasks)
          return list.find(x => x.id===t.id) ?? t
        }
        return t
      })
      return { ...s, tasks: remapped }
    })
  }

  const usersById = useMemo(() => {
    const map = new Map(state.users.map(u => [u.id, u]))
    return (id: ID) => map.get(id) ?? null
  }, [state.users])

  return { state, getProjectById, getColumnsByProject, getTasksByColumn, usersById,
    createProject, updateProject, deleteProject,
    createColumn, renameColumn, reorderColumns, deleteColumn,
    createTask, updateTask, moveTask, deleteTask }
}
