# フロントエンド環境構築 + ボード画面実装計画

- 状態: **実装済み**([Issue #4](https://github.com/kayama-k/task_management/issues/4))
- 画面要件は [requirements.md](requirements.md)(要件定義書)6、見た目は [screen-design.md](screen-design.md)、読み取りAPIは [task-read-api-implementation-plan.md](task-read-api-implementation-plan.md) を参照。

## Context

バックエンドの取得API `GET /api/lists` は実装済みだったが、結果を表示する画面がなかった(旧フロントエンドは旧Node.js版バックエンド向けで、接続先も項目名も合わない)。フロントエンドは何もない状態とみなし、React + TypeScript + Vite の環境を新しく作り、取得結果をボード画面として表示する。DB設計とバックエンドは変更しない。

```
ブラウザ(5173) → Vite(/api を中継) → Spring Boot(8080) → PostgreSQL
```

## スコープ

- リストごとに1列、カードはタイトル・説明・予定日時バッジ
- 読み込み中・エラー・0件の表示、768px以下は縦積み
- 対象外: 追加・編集・削除、ドラッグ&ドロップ(dnd-kitは未導入)、モーダル、背景切り替え、キーワード検索

## 実装手順

1. **Issue・ブランチ**: `feature/#4-frontend-board-view`
2. **Viteプロジェクト生成**: 一時フォルダで `npm create vite@latest frontend -- --template react-ts --no-interactive` を実行し、`frontend/` にコピー(デモ用の画像・CSSは除く)。続けて `npm install -D tailwindcss @tailwindcss/vite`
3. **ファイル構成**

   | ファイル | 役割 |
   |---|---|
   | `vite.config.ts` | React・Tailwindプラグイン、`/api` → `http://localhost:8080` の中継(CORS設定が不要になる) |
   | `src/types.ts` | APIの応答の型。DTO(`ListResponse` / `CardResponse`)と同じ形 |
   | `src/api/lists.ts` | `GET /api/lists` の呼び出し |
   | `src/App.tsx` | 取得と、読み込み中/エラー/ボードの切り替え |
   | `src/components/Board.tsx` | リストをAPIの順(position順)に並べる。0件の表示 |
   | `src/components/ListColumn.tsx` | 1列 |
   | `src/components/CardItem.tsx` | 1枚のカード |
   | `src/dueDate.ts` | 予定日時の整形と色の判定(超過=赤、24時間以内=橙、それ以外=灰) |

4. **コミット・PR**

## 動作確認結果

Chromium系ブラウザ(Playwright)で確認した。

- `/api/lists` の応答が、8080への直接アクセスと5173経由で一致
- `npm run build`、`npm run lint` が通る
- シードの4列・4カードがAPIの順に表示され、通常表示でコンソールのエラー・警告なし
- バッジの3色(橙と灰はDBを一時的に書き換えて確認し、元に戻した)
- 読み込み中、0件(応答を差し替え)、バックエンド停止時のエラー表示
- 画面幅768pxで縦積み、769pxで横並び

## 未確認・既知の課題

- Firefox、Safari、Edgeでの表示は未確認。
- 自動テストはない。
- エラー時の再試行はブラウザの再読み込み。
- 本番ビルドを配信する場合の `/api` の中継先は未検討(中継は開発サーバーのみ)。
