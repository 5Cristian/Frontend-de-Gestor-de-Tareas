import { act, renderHook } from '@testing-library/react'
import { useKanban } from '../hooks/useKanban'

beforeEach(() => { localStorage.clear() })

test('moveTask within same column reorders', () => {
  const { result } = renderHook(() => useKanban())
  const { getTasksByColumn } = result.current
  const columnId = 'c1'
  const tasks = getTasksByColumn(columnId)
  const firstId = tasks[0].id
  act(()=>{ result.current.moveTask(firstId, columnId, tasks.length - 1) })
  const reordered = result.current.getTasksByColumn(columnId)
  expect(reordered[reordered.length-1].id).toBe(firstId)
})

test('moveTask to another column appends', () => {
  const { result } = renderHook(() => useKanban())
  const from = result.current.getTasksByColumn('c1')[0]
  act(()=>{ result.current.moveTask(from.id, 'c2', result.current.getTasksByColumn('c2').length) })
  const c2 = result.current.getTasksByColumn('c2')
  expect(c2[c2.length-1].id).toBe(from.id)
})
