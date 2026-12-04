# task_management

Trello風タスク管理アプリ。`backend/`(Spring Boot)と `frontend/`(React + Vite)。概要は [README.md](README.md)、要件は [docs/requirements.md](docs/requirements.md)。

## サーバー起動ルール(必ず守る)

| サーバー | ポート |
|---|---|
| バックエンド | 8080 |
| フロントエンド | 5173 |

- 起動は `node scripts/start-server.mjs backend` / `node scripts/start-server.mjs frontend` だけを使う(手順はスキル [start-servers](.claude/skills/start-servers/SKILL.md))。
- ポートが使用中なら、**そのプロセスを停止して、同じポートで起動する**。別のポートでの一時起動はしない(うまく動かないため)。
- 直接の起動(`gradlew bootRun`、`npm run dev`、`vite`)と、ポートの変更(`--port`、`server.port`、`SERVER_PORT`)はしない。フック [guard-dev-server.mjs](.claude/hooks/guard-dev-server.mjs) が拒否する。拒否されても回避しない。
- ポートを使っているのが Windows のシステムプロセスや Docker の場合は停止せず、利用者に相談する。

このリポジトリは公開されている。
