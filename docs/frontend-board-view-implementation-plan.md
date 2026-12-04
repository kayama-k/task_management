# フロントエンド環境構築 + カンバンボード画面実装

- 状態: **実装済み**([Issue #4](https://github.com/kayama-k/task_management/issues/4))
- 画面要件は [requirements.md](requirements.md)(要件定義書)6、テーブル定義は [database-design.md](database-design.md)、見た目は [screen-design.md](screen-design.md) を参照。

## Context

取得APIの結果を表示する画面がなかったため、React + TypeScript + Vite の環境を新しく作り、タスクをカンバンボード形式で表示する。
当初は `lists` / `cards` の設計のまま画面を作ったが、状態ごとの固定3列と優先度を表示するため、データモデルを `tasks` の1テーブルに変更し、取得APIも `GET /api/tasks` に作り直した。

```
ブラウザ(5173) → Vite(/api を中継) → Spring Boot(8080) → PostgreSQL
```

## スコープ

- Vite + React + TypeScript プロジェクトセットアップ(`/frontend/`)
- Tailwind CSS 設定
- Task型定義、APIクライアント
- ボード画面(3カラム表示: 未着手/作業中/完了)
- タスクカードコンポーネント(タイトル・優先度・期限表示)
- **対象外**: ドラッグ&ドロップ、作成/編集/削除モーダル、並び替え

### 補足(スコープ以外で入れたもの)

- 読み込み中・エラーの表示(画面が白いままになるのを防ぐ)
- 768px以下の縦積み(要件定義書 5.1)
- `/api` の中継(CORS回避)

## 実装手順

1. **Issue・ブランチ**: `feature/#4-frontend-board-view`
2. **Viteプロジェクト生成**: 一時フォルダで `npm create vite@latest frontend -- --template react-ts --no-interactive` を実行し、`frontend/` にコピー(デモ用の画像・CSSは除く)。続けて `npm install -D tailwindcss @tailwindcss/vite`
3. **バックエンド**: `Task` エンティティ(状態・優先度はenum)、Repository → Service → Controller の3層とDTOで `GET /api/tasks` を実装。`data.sql` で6件を投入
4. **フロントエンド**

   | ファイル | 役割 |
   |---|---|
   | `vite.config.ts` | React・Tailwindプラグイン、`/api` → `http://localhost:8080` の中継(CORS設定が不要になる) |
   | `src/types.ts` | `Task` 型。DTO(`TaskResponse`)と同じ形 |
   | `src/api/tasks.ts` | `GET /api/tasks` の呼び出し |
   | `src/App.tsx` | 取得と、読み込み中/エラー/ボードの切り替え |
   | `src/components/Board.tsx` | `status` で3列に分ける |
   | `src/components/Column.tsx` | 1列 |
   | `src/components/TaskCard.tsx` | タイトル、優先度バッジ(高=赤、中=黄、低=青)、期限 |

5. **コミット・PR**

## 起動方法

1. Docker Desktopを起動し、`backend/` で `./gradlew.bat bootRun`(PostgreSQLも起動する)
2. `frontend/` で `npm install` と `npm run dev`
3. http://localhost:5173 を開く

以前の `lists` / `cards` テーブルが残っている環境では、`DROP TABLE cards, lists;` を実行する(残っていても動作には影響しない)。

## 動作確認結果

Chromium系ブラウザ(Playwright)で確認した。以下は実装当初の記録で、その後に見た目とサンプルデータを変更している(現在の見た目は [screen-design.md](screen-design.md))。

- `./gradlew.bat test`、`npm run build`、`npm run lint` が通る
- `GET /api/tasks` が6件を返し、8080への直接アクセスと5173経由で一致。起動を繰り返しても重複しない
- 3列に2件ずつ表示され、優先度の3色と期限が出る。通常表示でコンソールのエラー・警告なし
- 読み込み中、0件(空の3列)、取得失敗(502)のエラー表示(応答を差し替えて確認)
- 画面幅768pxで縦積み、769pxで横並び

## 未確認・既知の課題

- Firefox、Safari、Edgeでの表示は未確認。
- 自動テストはアプリの起動確認のみ。
- エラー時の再試行はブラウザの再読み込み。
- 本番ビルドを配信する場合の `/api` の中継先は未検討(中継は開発サーバーのみ)。
- `data.sql` は起動のたびにサンプルを入れ直す([Issue #3](https://github.com/kayama-k/task_management/issues/3))。
