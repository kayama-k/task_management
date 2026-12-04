// PreToolUse フック: このプロジェクトのサーバーを、起動スクリプトを通さずに
// (またはポートを変えて)起動するコマンドを拒否する。
// コマンドの文字列で判定するため、すべての起動方法を防げるわけではない。
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const projectName = path.basename(root).toLowerCase()

// コマンドの先頭に付くもの(環境変数の代入、シェル経由の指定など)。
const PREFIX = String.raw`^\s*\(?\s*(?:(?:[A-Za-z_]\w*=\S*|\$env:\w+\s*=\s*\S+|nohup|start|exec|call|time)\s+)*(?:(?:cmd(?:\.exe)?\s+\/{1,2}[ck]|(?:powershell|pwsh)(?:\.exe)?\s+(?:-\w+\s+)*|(?:ba)?sh\s+-l?c|Start-Process)\s+)?["']?`

const LAUNCHERS = [
  // ./gradlew.bat bootRun
  String.raw`(?:\S*[\/\\])?gradlew?(?:\.bat)?["']?\s+(?:\S+\s+)*?["']?:?bootRun\b`,
  // npm run dev / npm --prefix frontend run preview
  String.raw`npm(?:\.cmd)?\s+(?:\S+\s+)*?run(?:-script)?\s+(?:dev|preview)(?![\w:-])`,
  String.raw`(?:yarn|pnpm)\s+(?:run\s+)?(?:dev|preview)(?![\w:-])`,
  // vite / npx vite(vite build などは対象外)
  String.raw`(?:(?:npx|pnpm\s+exec|npm\s+exec)\s+(?:-\S+\s+)*)?(?:\S*[\/\\])?vite(?:\.cmd)?(?![^\s"'])(?!\s+(?:build|--version|-v|--help)\b)`,
  String.raw`node(?:\.exe)?\s+["']?\S*vite\.js(?![^\s"'])(?!\s+build\b)`,
].map((launcher) => new RegExp(PREFIX + launcher, 'i'))

const PORT_OVERRIDE = /(?:--|-D)server\.port\b|\bSERVER_PORT\s*=/i
const PORT_OPTION = /--port\b/i
const SERVER_RELATED = /vite|npm|gradlew|java|start-server/i

function violation(command) {
  for (const segment of command.split(/[;&|\r\n]+/)) {
    if (PORT_OVERRIDE.test(segment) || (PORT_OPTION.test(segment) && SERVER_RELATED.test(segment))) {
      return 'ポートの変更は禁止です'
    }
    if (LAUNCHERS.some((pattern) => pattern.test(segment))) {
      return 'サーバーの直接起動は禁止です'
    }
  }
  return null
}

function inScope(cwd, command) {
  const relative = path.relative(root, path.resolve(cwd || root))
  const inside = !relative.startsWith('..') && !path.isAbsolute(relative)
  return inside || command.toLowerCase().includes(projectName)
}

let raw = ''
process.stdin.setEncoding('utf8')
for await (const chunk of process.stdin) raw += chunk

const input = JSON.parse(raw)
const command = input.tool_input?.command ?? ''
const reason = inScope(input.cwd, command) ? violation(command) : null

if (reason) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason:
          `${reason}(CLAUDE.md「サーバー起動ルール」)。` +
          `次を使ってください: node "${path.join(root, 'scripts', 'start-server.mjs')}" backend|frontend` +
          '(8080 / 5173 が使用中なら、停止してから同じポートで起動します)',
      },
    }),
  )
}
