import type { Task, TaskStatus } from '../types.ts'
import Column from './Column.tsx'

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'todo', title: '未着手' },
  { status: 'in_progress', title: '作業中' },
  { status: 'done', title: '完了' },
]

/** status で3列に分ける。列内の順序は API の応答(id順)のまま。 */
function Board({ tasks }: { tasks: Task[] }) {
  return (
    <main className="flex flex-1 flex-col gap-5 px-4 pt-6 pb-4 min-[769px]:flex-row">
      {COLUMNS.map((column) => (
        <Column
          key={column.status}
          title={column.title}
          tasks={tasks.filter((task) => task.status === column.status)}
        />
      ))}
    </main>
  )
}

export default Board
