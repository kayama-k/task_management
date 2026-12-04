-- GET /api/tasks の動作確認用テストデータ(状態ごとに2件)。
-- 固定ID(3001-3006)に対して DELETE → INSERT するため、./gradlew bootRun を
-- 何度実行してもデータが重複しない(再実行安全)。

DELETE FROM tasks WHERE id IN (3001, 3002, 3003, 3004, 3005, 3006);

INSERT INTO tasks (id, title, status, priority, due_date) VALUES
    (3001, 'ログイン画面の作成', 'todo', 'high', '2027-03-15'),
    (3002, 'README更新', 'todo', 'low', NULL),
    (3003, 'API設計書の作成', 'in_progress', 'medium', '2027-03-10'),
    (3004, 'データベース設計', 'in_progress', 'high', '2027-03-08'),
    (3005, '環境構築', 'done', 'medium', '2027-03-01'),
    (3006, '技術スタック選定', 'done', 'high', '2027-02-28');

-- 将来の書き込みAPI実装後、アプリ生成のidがseed用の固定idと衝突しないようにする。
SELECT setval(pg_get_serial_sequence('tasks', 'id'), COALESCE((SELECT MAX(id) FROM tasks), 1));
