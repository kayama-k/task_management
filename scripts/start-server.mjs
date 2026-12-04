// 指定ポートでサーバーを起動する。ポートが使用中なら、使っているプロセスを停止してから起動する。
// 使い方: node scripts/start-server.mjs backend|frontend
// 別のポートでは起動しない(画面の /api 中継先などが固定の番号を前提にしているため)。
import { execFileSync, spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const servers = {
  backend: {
    port: 8080,
    cwd: path.join(root, 'backend'),
    command: '.\\gradlew.bat bootRun --console=plain',
    env: { SERVER_PORT: '8080' },
  },
  frontend: {
    port: 5173,
    cwd: path.join(root, 'frontend'),
    command: 'npm run dev -- --port 5173 --strictPort',
    env: {},
  },
}

// 停止すると OS や DB(Docker)まで落ちるプロセス。
const PROTECTED = /^(system|svchost|lsass|wininit|services|csrss|smss|com\.docker|docker|vpnkit|wslrelay|wslhost|vmmem)/i

function fail(message) {
  console.error(`[start-server] ${message}`)
  process.exit(1)
}

function listenerPids(port) {
  const output = execFileSync('netstat', ['-ano'], { encoding: 'utf8' })
  const pids = new Set()
  for (const line of output.split(/\r?\n/)) {
    const [protocol, local, , state, pid] = line.trim().split(/\s+/)
    if (protocol === 'TCP' && state === 'LISTENING' && local.endsWith(`:${port}`)) {
      pids.add(Number(pid))
    }
  }
  return [...pids]
}

function processName(pid) {
  const output = execFileSync('tasklist', ['/FI', `PID eq ${pid}`, '/FO', 'CSV', '/NH'], {
    encoding: 'utf8',
  })
  return output.match(/^"([^"]+)"/)?.[1] ?? '(不明)'
}

async function freePort(port) {
  const holders = listenerPids(port).map((pid) => ({ pid, name: processName(pid) }))
  if (holders.length === 0) return

  const blocked = holders.find((h) => h.pid <= 4 || PROTECTED.test(h.name))
  if (blocked) {
    fail(
      `ポート ${port} は ${blocked.name} (PID ${blocked.pid}) が使用中です。` +
        'OS または Docker のプロセスなので停止しません。利用者に確認してください' +
        `(Docker の場合は docker ps --filter publish=${port})。`,
    )
  }

  for (const { pid, name } of holders) {
    console.log(`[start-server] ポート ${port} を使用中の ${name} (PID ${pid}) を停止します`)
    try {
      execFileSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' })
    } catch {
      // 先に終了していた場合もある。解放されたかは下で確認する。
    }
  }

  for (let i = 0; i < 30; i++) {
    if (listenerPids(port).length === 0) return
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  fail(`ポート ${port} を解放できませんでした。別のポートでは起動しません。`)
}

const [target, ...rest] = process.argv.slice(2)
if (!Object.hasOwn(servers, target ?? '') || rest.length > 0) {
  fail('使い方: node scripts/start-server.mjs backend|frontend(ポートは指定できません)')
}
if (process.platform !== 'win32') {
  fail('このスクリプトは Windows 用です。')
}

const server = servers[target]
await freePort(server.port)

console.log(`[start-server] ${target} をポート ${server.port} で起動します`)
const child = spawn('cmd.exe', ['/d', '/s', '/c', server.command], {
  cwd: server.cwd,
  env: { ...process.env, ...server.env },
  stdio: 'inherit',
})
child.on('error', (error) => fail(`起動できませんでした: ${error.message}`))
child.on('exit', (code) => process.exit(code ?? 1))
