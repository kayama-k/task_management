import type { TaskList } from '../types.ts'

/** GET /api/lists: 全リストをカード込み(position順)で取得する。 */
export async function fetchLists(signal?: AbortSignal): Promise<TaskList[]> {
  const res = await fetch('/api/lists', { signal })
  if (!res.ok) {
    throw new Error(`GET /api/lists が失敗しました(HTTP ${res.status})`)
  }
  return res.json()
}
