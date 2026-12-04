import type { Task, TaskPriority } from '../types.ts'

const PRIORITY_BADGES: Record<TaskPriority, { label: string; className: string }> = {
  high: { label: '高', className: 'bg-high' },
  medium: { label: '中', className: 'bg-medium' },
  low: { label: '低', className: 'bg-low' },
}

function TaskCard({ task }: { task: Task }) {
  const priority = PRIORITY_BADGES[task.priority]

  return (
    <li className="rounded-lg bg-white p-3 text-sm shadow-sm">
      <div className="font-medium break-words">{task.title}</div>
      <div className="mt-2 flex items-center gap-2 text-xs">
        <span className={`rounded px-2 py-0.5 font-bold text-white ${priority.className}`}>
          {/* 画面には「高」などだけを出し、読み上げには項目名を補う。 */}
          <span className="sr-only">優先度: </span>
          {priority.label}
        </span>
        {/* new Date("YYYY-MM-DD") はUTC扱いになるため、文字列のまま整形する。 */}
        {task.dueDate && <span className="text-sub">期限: {task.dueDate.replaceAll('-', '/')}</span>}
      </div>
    </li>
  )
}

export default TaskCard
