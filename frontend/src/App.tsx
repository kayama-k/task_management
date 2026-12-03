import { useEffect, useState } from 'react'
import { fetchLists } from './api/lists.ts'
import Board from './components/Board.tsx'
import type { TaskList } from './types.ts'

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; lists: TaskList[] }

function App() {
  const [state, setState] = useState<LoadState>({ status: 'loading' })

  useEffect(() => {
    // StrictMode では開発中に effect が2回実行されるため、1回目の通信は中断する。
    const controller = new AbortController()
    fetchLists(controller.signal)
      .then((lists) => setState({ status: 'ready', lists }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        const message = err instanceof Error ? err.message : String(err)
        setState({ status: 'error', message })
      })
    return () => controller.abort()
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-black/15 px-5 py-3 text-white">
        <h1 className="text-xl font-bold">Task Board</h1>
      </header>
      {state.status === 'loading' && (
        <p role="status" className="p-10 text-center text-white">
          読み込み中...
        </p>
      )}
      {state.status === 'error' && (
        <p role="alert" className="bg-danger px-4 py-2 text-white">
          タスクを読み込めませんでした。バックエンドの起動を確認して、再読み込みしてください。({state.message})
        </p>
      )}
      {state.status === 'ready' && <Board lists={state.lists} />}
    </div>
  )
}

export default App
