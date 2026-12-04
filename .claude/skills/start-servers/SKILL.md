---
name: start-servers
description: このプロジェクト(task_management)のバックエンド(8080)とフロントエンド(5173)を、指定のポートで起動・再起動する手順とルール。「サーバーを起動して」「再起動して」「動作確認したい」「画面を開いて」「localhost:5173 を開いて」「APIを叩いて確認して」のように、動いているサーバーが必要な作業では、起動を明示されていなくても必ず使う。ポート競合(Port already in use、EADDRINUSE、Port 8080 was already in use)が出たときも使う。
---

# サーバーの起動

## ルール

| サーバー | ポート |
|---|---|
| バックエンド(Spring Boot) | 8080 |
| フロントエンド(Vite) | 5173 |

ポートが使用中なら、**使っているプロセスを停止して、同じポートで起動する**。一時的にでも別のポートでは起動しない。画面の `/api` 中継先は 8080 固定で、動作確認の URL も 5173 を前提にしているため、番号がずれるとうまく動かない。

## 起動

Docker Desktop が起動していることを確認する(PostgreSQL はバックエンドの起動時に自動で立ち上がる)。

リポジトリのルートから、2つをそれぞれバックグラウンドで実行する。停止処理と起動はスクリプトが行う。

```bash
node scripts/start-server.mjs backend
node scripts/start-server.mjs frontend
```

`gradlew bootRun`、`npm run dev`、`vite` の直接実行や、`--port`、`server.port`、`SERVER_PORT` の指定はフックが拒否する。拒否されたら、回避せずに上のスクリプトを使う。

## 起動の確認

バックエンドは起動に時間がかかる。次の両方が 200 を返すまで待ってから、起動できたと報告する。

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8080/api/tasks
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5173/api/tasks
```

ブラウザで開くよう頼まれたら、確認後に開く(PowerShell: `Start-Process "http://localhost:5173"`)。

## 停止しない例外

スクリプトは、ポートを使っているのが Windows のシステムプロセスや Docker の場合は停止せずに終了する。OS や DB まで落ちるため。表示されたプロセス名を利用者に伝えて相談する。

PostgreSQL の 5432 はこのルールの対象外(Docker が管理する)。

## 補足

- バックグラウンドタスクを停止しても、Vite などの子プロセスが残りポートを掴み続けることがある。スクリプトを再実行すれば停止される。
- 起動していたはずのサーバーのタスクが失敗扱いで終了した場合は、再実行で停止されたものかもしれない。出力を確認する。
