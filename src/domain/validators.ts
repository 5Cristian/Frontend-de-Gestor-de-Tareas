import { z } from 'zod'
export const projectSchema = z.object({ name: z.string().min(1) })
export type ProjectInput = z.infer<typeof projectSchema>
export const columnSchema = z.object({ name: z.string().min(1) })
export type ColumnInput = z.infer<typeof columnSchema>
export const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  assignees: z.array(z.string()).default([]),
  dueDate: z.string().optional()
})
export type TaskInput = z.infer<typeof taskSchema>
