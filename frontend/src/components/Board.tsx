import type { TaskList } from '../types.ts'
import ListColumn from './ListColumn.tsx'

/** 並び順は API の応答(position順)のまま。 */
function Board({ lists }: { lists: TaskList[] }) {
  if (lists.length === 0) {
    return <p className="p-10 text-center text-white">リストがありません</p>
  }

  return (
    <main className="flex flex-1 flex-col gap-3 px-5 py-4 min-[769px]:flex-row min-[769px]:items-start min-[769px]:overflow-x-auto">
      {lists.map((list) => (
        <ListColumn key={list.id} list={list} />
      ))}
    </main>
  )
}

export default Board
