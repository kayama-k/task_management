# task_management
Task Management Project

## Task Board (トレロ風タスク管理アプリ)

デスクトップのブラウザで使う、Trello風のタスク管理Webアプリ(演習)です。

詳細な要件は [docs/requirements.md](docs/requirements.md)(要件定義書)、前提となる依頼者ニーズは [docs/needs-analysis.md](docs/needs-analysis.md)(要求分析書)、技術スタックの詳細は [docs/tech-stack.md](docs/tech-stack.md)(技術構成書)、データベースの詳細設計は [docs/database-design.md](docs/database-design.md)(データベース設計書)、見た目の詳細は [docs/screen-design.md](docs/screen-design.md)(スクリーンデザイン)、タスク読み取りAPI(`GET /api/lists`)の実装計画・動作確認記録は [docs/task-read-api-implementation-plan.md](docs/task-read-api-implementation-plan.md)(タスク読み取りAPI実装計画)、ボード画面の実装計画・動作確認記録は [docs/frontend-board-view-implementation-plan.md](docs/frontend-board-view-implementation-plan.md) を参照してください。

### 機能
- リスト(列)の作成・リネーム・削除
- カードの作成・編集・削除
- カードへの予定日時(いつやるか)の任意設定(タスクごとにON/OFF可能。予定日時を過ぎている・24時間以内は色分け表示)
- ドラッグ&ドロップでカードをリスト内・リスト間で移動
- 背景のカスタマイズ(プリセットカラー、またはローカル画像のアップロード。ウィンドウサイズに追従してフィット表示)

> **状態**: 上記は目標の機能一覧です。現在の実装は**表示(読み取り)のみ**で、`GET /api/lists` で取得したリストとカードをボード画面に表示します(予定日時の色分けを含む)。作成・編集・削除、ドラッグ&ドロップ、背景のカスタマイズは未実装です。全機能の動きは `docs/mockup.html`(プロトタイプ、バックエンド不要)で確認できます。

### 技術構成
| 層 | 技術 | 状態 |
|---|---|---|
| フロントエンド | React + TypeScript + Vite + Tailwind CSS(ドラッグ&ドロップは [@dnd-kit](https://dndkit.com/) の予定) | ボードの表示のみ実装 |
| バックエンド | Java + Spring Boot + Gradle | `GET /api/lists` のみ実装 |
| DB | PostgreSQL(Docker) | 接続確認済み、テーブル・JPAエンティティ作成済み([設計書](docs/database-design.md)) |

### セットアップと起動

**バックエンド**(必要環境: JDK 25以上。Gradleは同梱のWrapperを使うため別途インストール不要。PostgreSQLはDockerで自動起動するため、事前にDocker Desktop等を起動しておいてください)
```bash
cd task_management/backend
./gradlew.bat bootRun   # Windows。macOS/Linuxは ./gradlew bootRun
```
Spring BootのDocker Compose連携(`compose.yaml`)により、`bootRun` 実行時にPostgreSQLコンテナが自動的に起動し、アプリ終了時に停止します(Docker側で明示的に用意する必要はありません)。起動後、`GET http://localhost:8080/api/lists` でテストデータが返ります(実装済みのエンドポイントはこれだけで、他のパスは404です)。テストデータは起動のたびに投入し直されます。

**フロントエンド**(必要環境: Node.js。動作確認はNode 24系)
```bash
cd task_management/frontend
npm install
npm run dev
```
バックエンドを起動した状態で、ブラウザで http://localhost:5173 を開くとボードが表示されます。`/api` への呼び出しは開発サーバーがバックエンド(8080)へ中継します。型チェックとビルドは `npm run build`、静的解析は `npm run lint` です。

**プロトタイプ**(バックエンド不要ですぐ試せる版): [docs/mockup.html](docs/mockup.html) をブラウザで直接開いてください。データはブラウザの `localStorage` に保存されます。

### データの保存先
- タスクデータ: PostgreSQLの `lists`/`cards` テーブル。書き込みAPIが未実装のため、現時点ではアプリから保存することはできません
- 背景設定(色・画像): ブラウザのローカルストレージに保存する仕様(未実装)
- プロトタイプ(`docs/mockup.html`)のデータ: ブラウザの `localStorage`(上記アプリ本体とは別管理)

### ディレクトリ構成
```
task_management/
├── docs/
│   ├── requirements.md      # 要件定義書
│   ├── needs-analysis.md    # 要求分析書
│   ├── tech-stack.md        # 技術構成書
│   ├── database-design.md   # データベース設計書
│   ├── screen-design.md     # スクリーンデザイン
│   └── mockup.html          # 動作するプロトタイプ(バックエンド不要)
├── backend/             # Spring Boot バックエンド
│   ├── build.gradle
│   ├── compose.yaml     # PostgreSQL(Docker Compose、bootRunで自動起動)
│   ├── gradlew / gradlew.bat
│   └── src/main/java/com/taskmanagement/backend/
│       ├── BackendApplication.java
│       ├── controller/ service/ repository/ dto/  # GET /api/lists
│       └── entity/                                # JPAエンティティ(TaskList, Card)
└── frontend/            # React + TypeScript (Vite) アプリ
    ├── vite.config.ts   # Tailwind、/api の中継
    └── src/
        ├── App.tsx       # 取得と画面状態の切り替え
        ├── api/lists.ts  # バックエンドAPIの呼び出し
        ├── types.ts      # APIの応答の型
        ├── dueDate.ts    # 予定日時の整形と色の判定
        └── components/
            ├── Board.tsx
            ├── ListColumn.tsx
            └── CardItem.tsx
```
