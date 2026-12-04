import type { Task } from '../types.ts'

/** GET /api/tasks: 全タスクを id 順で取得する。 */
export async function fetchTasks(signal?: AbortSignal): Promise<Task[]> {
  const res = await fetch('/api/tasks', { signal })
  if (!res.ok) {
    throw new Error(`GET /api/tasks が失敗しました(HTTP ${res.status})`)
  }
  return res.json()
}
