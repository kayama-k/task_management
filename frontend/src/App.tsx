import { useEffect, useState } from 'react'
import { fetchTasks } from './api/tasks.ts'
import Board from './components/Board.tsx'
import type { Task } from './types.ts'

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; tasks: Task[] }

function App() {
  const [state, setState] = useState<LoadState>({ status: 'loading' })

  useEffect(() => {
    // StrictMode では開発中に effect が2回実行されるため、1回目の通信は中断する。
    const controller = new AbortController()
    fetchTasks(controller.signal)
      .then((tasks) => setState({ status: 'ready', tasks }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        const message = err instanceof Error ? err.message : String(err)
        setState({ status: 'error', message })
      })
    return () => controller.abort()
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-header px-4 py-4 text-white shadow-md">
        <h1 className="text-xl font-bold">TaskBoard</h1>
      </header>
      {state.status === 'loading' && (
        <p role="status" className="p-10 text-center text-sub">
          読み込み中...
        </p>
      )}
      {state.status === 'error' && (
        <p role="alert" className="bg-danger px-4 py-2 text-white">
          タスクを読み込めませんでした。バックエンドの起動を確認して、再読み込みしてください。({state.message})
        </p>
      )}
      {state.status === 'ready' && <Board tasks={state.tasks} />}
    </div>
  )
}

export default App
