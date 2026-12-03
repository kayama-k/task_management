import type { Task } from '../types.ts'
import TaskCard from './TaskCard.tsx'

function Column({ title, tasks }: { title: string; tasks: Task[] }) {
  return (
    <section className="flex w-full flex-col rounded-[10px] bg-column p-2 min-[769px]:max-h-[calc(100vh-100px)] min-[769px]:w-[272px] min-[769px]:shrink-0">
      <h2 className="px-2.5 pt-2 pb-3 text-sm font-semibold">{title}</h2>
      <ul className="flex min-h-2 flex-col gap-1.5 overflow-y-auto p-0.5">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </ul>
    </section>
  )
}

export default Column
