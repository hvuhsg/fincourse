-- Anonymous "users" — created on first visit, identified by an HttpOnly cookie.
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  streak_days INTEGER NOT NULL DEFAULT 0,
  streak_last_day TEXT
);

-- One row per (user, module, lesson). Records lesson completion.
CREATE TABLE lesson_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  lesson_id TEXT NOT NULL,
  completed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, module_id, lesson_id)
);
CREATE INDEX idx_lesson_progress_user ON lesson_progress(user_id);

-- Best score per (user, module) for the module quiz.
CREATE TABLE quiz_scores (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  best_score INTEGER NOT NULL,
  best_total INTEGER NOT NULL,
  best_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, module_id)
);

-- Every exam attempt, plus a denormalized "best" tracker.
CREATE TABLE exam_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  duration_seconds INTEGER NOT NULL,
  per_module_json TEXT NOT NULL,
  taken_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_exam_attempts_user ON exam_attempts(user_id, taken_at DESC);
