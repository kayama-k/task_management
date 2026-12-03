-- GET /api/tasks の動作確認用テストデータ(状態ごとに2件)。
-- 固定ID(3001-3006)に対して DELETE → INSERT するため、./gradlew bootRun を
-- 何度実行してもデータが重複しない(再実行安全)。

DELETE FROM tasks WHERE id IN (3001, 3002, 3003, 3004, 3005, 3006);

INSERT INTO tasks (id, title, status, priority, due_date) VALUES
    (3001, '[Seed] 画面設計を確認する', 'todo', 'high', '2026-12-10'),
    (3002, '[Seed] テスト方針を決める', 'todo', 'low', NULL),
    (3003, '[Seed] 取得APIの結果を表示する', 'in_progress', 'high', '2026-12-07'),
    (3004, '[Seed] 資料を更新する', 'in_progress', 'medium', NULL),
    (3005, '[Seed] 開発環境を用意する', 'done', 'medium', '2026-11-30'),
    (3006, '[Seed] DBの接続を確認する', 'done', 'low', NULL);

-- 将来の書き込みAPI実装後、アプリ生成のidがseed用の固定idと衝突しないようにする。
SELECT setval(pg_get_serial_sequence('tasks', 'id'), COALESCE((SELECT MAX(id) FROM tasks), 1));
