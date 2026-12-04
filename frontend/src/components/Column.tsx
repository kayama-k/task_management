import type { Task } from '../types.ts'
import TaskCard from './TaskCard.tsx'

function Column({ title, tasks }: { title: string; tasks: Task[] }) {
  return (
    // 画面が狭いときは横スクロールを出さず、列の幅を縮める。
    <section className="flex w-full flex-col rounded-[10px] bg-column p-3 min-[769px]:w-80 min-[769px]:min-w-0">
      <h2 className="flex items-center gap-2 px-1 pt-1 pb-3 text-sm font-semibold">
        {title}
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-count px-1.5 text-xs text-white">
          {tasks.length}
          <span className="sr-only">件</span>
        </span>
      </h2>
      <ul className="flex min-h-2 flex-col gap-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </ul>
    </section>
  )
}

export default Column
