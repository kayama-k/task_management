export type DueStatus = 'overdue' | 'soon' | 'upcoming'

const ONE_DAY_MS = 24 * 60 * 60 * 1000

/** 予定日時の表示文字列と、バッジの色分けに使う状態を返す。 */
export function describeDueDate(dueAt: string, now: Date = new Date()) {
  const due = new Date(dueAt)
  const diffMs = due.getTime() - now.getTime()

  let status: DueStatus = 'upcoming'
  if (diffMs < 0) status = 'overdue'
  else if (diffMs <= ONE_DAY_MS) status = 'soon'

  const label = due.toLocaleString('ja-JP', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return { status, label }
}
