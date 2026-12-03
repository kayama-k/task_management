// backend の dto/TaskResponse.java と同じ形。

export type TaskStatus = 'todo' | 'in_progress' | 'done'

export type TaskPriority = 'high' | 'medium' | 'low'

export type Task = {
  id: number
  title: string
  status: TaskStatus
  priority: TaskPriority
  /** 期限。例 "2026-12-10"。未設定なら null。 */
  dueDate: string | null
}
