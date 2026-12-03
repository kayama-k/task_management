# データベース設計書

Trello風タスク管理アプリ(架空案件)のデータベース設計書。対象は `backend/`(Java + Spring Boot + Spring Data JPA)が接続する PostgreSQL データベース。

機能要件・API仕様は [requirements.md](requirements.md)(要件定義書)、依頼者ニーズの背景は [needs-analysis.md](needs-analysis.md)(要求分析書)を参照。

## 1. 概要

| 項目 | 内容 |
|---|---|
| RDBMS | PostgreSQL 17(`postgres:17-alpine`) |
| 実行環境(開発時) | Docker Compose(`backend/compose.yaml`。`./gradlew bootRun` 時に自動起動・停止) |
| テーブル定義の管理方法 | Spring Data JPA(Hibernate)のエンティティクラスから自動生成(`spring.jpa.hibernate.ddl-auto=update`) |
| DB名 / ユーザー | `taskmanagement` / `taskmanagement` |

> **状態**: テーブル(`tasks`)とJPAエンティティは作成済み。APIは読み取り(`GET /api/tasks`)のみ実装済みで、作成・更新・削除は未実装(次段階)。動作確認用のテストデータは `backend/src/main/resources/data.sql` で投入している。

## 2. ER図

テーブルは `tasks` の1つだけ。ボードの列(未着手 / 作業中 / 完了)はテーブルではなく、`status` の値で表す。

```mermaid
erDiagram
    TASKS {
        bigint id PK
        varchar title
        varchar status
        varchar priority
        date due_date "任意"
    }
```

## 3. テーブル定義

### 3.1 tasks

| カラム | 型 | 制約 | 備考 |
|---|---|---|---|
| id | bigint | PRIMARY KEY, identity(自動採番) | 列内の表示順にも使う(昇順) |
| title | varchar(255) | NOT NULL | タスク名 |
| status | varchar(20) | NOT NULL | 状態。下表の値 |
| priority | varchar(10) | NOT NULL | 優先度。下表の値 |
| due_date | date | NULL可 | 期限(日付のみ)。未設定なら`NULL` |

### 3.2 値の定義

| カラム | 値 | 画面の表示 |
|---|---|---|
| status | `todo` | 未着手 |
| status | `in_progress` | 作業中 |
| status | `done` | 完了 |
| priority | `high` | 高(赤) |
| priority | `medium` | 中(黄) |
| priority | `low` | 低(青) |

DBとAPIのJSONは上記の小文字の値を使う。値はJavaのenumで制限し、DBにもHibernateが生成するCHECK制約(`tasks_status_check`、`tasks_priority_check`)が付く。`ddl-auto=update` は既存の制約を更新しないため、値の種類を増やすときは制約の作り直しが必要。

## 4. JPAエンティティとの対応

| テーブル | クラス | ファイル(`backend/src/main/java/com/taskmanagement/backend/entity/`) |
|---|---|---|
| tasks | `Task` | `Task.java` |
| (status の値) | `TaskStatus` | `TaskStatus.java`(DBの値との変換を含む) |
| (priority の値) | `TaskPriority` | `TaskPriority.java`(同上) |

## 5. 命名・型に関する補足

- `spring.jpa.hibernate.ddl-auto=update` は開発時の簡易運用であり、スキーマが安定した段階でFlywayなどのマイグレーションツールへの切り替えを検討する。
- `ddl-auto=update` は使わなくなったテーブルを削除しない。以前の `lists` / `cards` テーブルが残っている開発環境では、手動で `DROP TABLE cards, lists;` を実行する。

## 6. 動作確認方法

専用の確認用APIは設けていない(方針: 余計なエンドポイントを持たない)。以下の方法で確認する。

```bash
cd backend
./gradlew bootRun   # compose.yamlのPostgreSQLが自動起動し、起動時にテーブルが作成/更新される

# 別ターミナルから、コンテナに直接接続してスキーマを確認
docker exec backend-postgres-1 psql -U taskmanagement -d taskmanagement -c "\d tasks"
```
