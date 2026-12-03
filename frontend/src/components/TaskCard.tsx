import type { Task, TaskPriority } from '../types.ts'

const PRIORITY_BADGES: Record<TaskPriority, { label: string; className: string }> = {
  high: { label: '高', className: 'bg-high text-high-ink' },
  medium: { label: '中', className: 'bg-medium text-medium-ink' },
  low: { label: '低', className: 'bg-low text-low-ink' },
}

function TaskCard({ task }: { task: Task }) {
  const priority = PRIORITY_BADGES[task.priority]

  return (
    <li className="rounded-md bg-white px-2.5 py-2 text-sm shadow-[0_1px_0_rgba(9,30,66,0.25)]">
      <div className="break-words">{task.title}</div>
      <div className="mt-1.5 flex items-center gap-2 text-xs">
        <span className={`rounded px-1.5 py-0.5 font-semibold ${priority.className}`}>
          優先度: {priority.label}
        </span>
        {/* new Date("YYYY-MM-DD") はUTC扱いになるため、文字列のまま整形する。 */}
        {task.dueDate && <span className="text-sub">期限: {task.dueDate.replaceAll('-', '/')}</span>}
      </div>
    </li>
  )
}

export default TaskCard
