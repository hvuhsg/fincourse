import type { D1Database } from '@cloudflare/workers-types';

function generateId(): string {
	const bytes = new Uint8Array(18);
	crypto.getRandomValues(bytes);
	return Array.from(bytes, (b) => b.toString(36).padStart(2, '0'))
		.join('')
		.slice(0, 24);
}

export async function ensureUser(db: D1Database, userId: string | undefined): Promise<string> {
	if (userId) {
		const row = await db
			.prepare('SELECT id FROM users WHERE id = ?')
			.bind(userId)
			.first<{ id: string }>();
		if (row) {
			await db.prepare('UPDATE users SET last_seen = CURRENT_TIMESTAMP WHERE id = ?').bind(userId).run();
			return row.id;
		}
	}
	const id = generateId();
	await db.prepare('INSERT INTO users (id) VALUES (?)').bind(id).run();
	return id;
}

export type Snapshot = {
	lessons: Record<string, Record<string, true>>;
	quizzes: Record<string, { score: number; total: number; at: number }>;
	exam: {
		best?: { score: number; total: number; at: number };
		last?: { score: number; total: number; at: number };
	};
	streak: { days: number; last: string | null };
};

export async function loadSnapshot(db: D1Database, userId: string): Promise<Snapshot> {
	const [user, lessons, quizzes, examBest, examLast] = await Promise.all([
		db
			.prepare('SELECT streak_days, streak_last_day FROM users WHERE id = ?')
			.bind(userId)
			.first<{ streak_days: number; streak_last_day: string | null }>(),
		db
			.prepare('SELECT module_id, lesson_id FROM lesson_progress WHERE user_id = ?')
			.bind(userId)
			.all<{ module_id: string; lesson_id: string }>(),
		db
			.prepare('SELECT module_id, best_score, best_total, best_at FROM quiz_scores WHERE user_id = ?')
			.bind(userId)
			.all<{ module_id: string; best_score: number; best_total: number; best_at: string }>(),
		db
			.prepare(
				'SELECT score, total, taken_at FROM exam_attempts WHERE user_id = ? ORDER BY (CAST(score AS REAL) / total) DESC, taken_at DESC LIMIT 1'
			)
			.bind(userId)
			.first<{ score: number; total: number; taken_at: string }>(),
		db
			.prepare(
				'SELECT score, total, taken_at FROM exam_attempts WHERE user_id = ? ORDER BY taken_at DESC LIMIT 1'
			)
			.bind(userId)
			.first<{ score: number; total: number; taken_at: string }>()
	]);

	const lessonMap: Snapshot['lessons'] = {};
	for (const row of lessons.results ?? []) {
		(lessonMap[row.module_id] ??= {})[row.lesson_id] = true;
	}
	const quizMap: Snapshot['quizzes'] = {};
	for (const row of quizzes.results ?? []) {
		quizMap[row.module_id] = {
			score: row.best_score,
			total: row.best_total,
			at: Date.parse(row.best_at)
		};
	}
	return {
		lessons: lessonMap,
		quizzes: quizMap,
		exam: {
			best: examBest
				? { score: examBest.score, total: examBest.total, at: Date.parse(examBest.taken_at) }
				: undefined,
			last: examLast
				? { score: examLast.score, total: examLast.total, at: Date.parse(examLast.taken_at) }
				: undefined
		},
		streak: { days: user?.streak_days ?? 0, last: user?.streak_last_day ?? null }
	};
}

export async function recordLessonComplete(
	db: D1Database,
	userId: string,
	moduleId: string,
	lessonId: string
) {
	await db
		.prepare(
			'INSERT OR IGNORE INTO lesson_progress (user_id, module_id, lesson_id) VALUES (?, ?, ?)'
		)
		.bind(userId, moduleId, lessonId)
		.run();
}

export async function recordQuizScore(
	db: D1Database,
	userId: string,
	moduleId: string,
	score: number,
	total: number
) {
	const prev = await db
		.prepare('SELECT best_score, best_total FROM quiz_scores WHERE user_id = ? AND module_id = ?')
		.bind(userId, moduleId)
		.first<{ best_score: number; best_total: number }>();
	const isBetter = !prev || score / total > prev.best_score / prev.best_total;
	if (isBetter) {
		await db
			.prepare(
				`INSERT INTO quiz_scores (user_id, module_id, best_score, best_total, best_at)
				 VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
				 ON CONFLICT(user_id, module_id) DO UPDATE SET
					 best_score = excluded.best_score,
					 best_total = excluded.best_total,
					 best_at = excluded.best_at`
			)
			.bind(userId, moduleId, score, total)
			.run();
	}
}

export async function recordExamAttempt(
	db: D1Database,
	userId: string,
	score: number,
	total: number,
	durationSeconds: number,
	perModule: Record<string, { right: number; total: number }>
) {
	const id = generateId();
	await db
		.prepare(
			`INSERT INTO exam_attempts (id, user_id, score, total, duration_seconds, per_module_json)
			 VALUES (?, ?, ?, ?, ?, ?)`
		)
		.bind(id, userId, score, total, durationSeconds, JSON.stringify(perModule))
		.run();
	return id;
}

export async function bumpStreak(db: D1Database, userId: string): Promise<{ days: number; last: string }> {
	const today = new Date().toISOString().slice(0, 10);
	const user = await db
		.prepare('SELECT streak_days, streak_last_day FROM users WHERE id = ?')
		.bind(userId)
		.first<{ streak_days: number; streak_last_day: string | null }>();
	let days = user?.streak_days ?? 0;
	const last = user?.streak_last_day ?? null;
	if (last === today) return { days, last: today };
	const yesterday = new Date();
	yesterday.setUTCDate(yesterday.getUTCDate() - 1);
	const ystr = yesterday.toISOString().slice(0, 10);
	days = last === ystr ? days + 1 : 1;
	await db
		.prepare('UPDATE users SET streak_days = ?, streak_last_day = ? WHERE id = ?')
		.bind(days, today, userId)
		.run();
	return { days, last: today };
}

export type ExamHistoryRow = {
	id: string;
	score: number;
	total: number;
	durationSeconds: number;
	perModule: Record<string, { right: number; total: number }>;
	takenAt: string;
};

export async function loadExamHistory(db: D1Database, userId: string): Promise<ExamHistoryRow[]> {
	const rows = await db
		.prepare(
			`SELECT id, score, total, duration_seconds, per_module_json, taken_at
			 FROM exam_attempts WHERE user_id = ? ORDER BY taken_at DESC LIMIT 25`
		)
		.bind(userId)
		.all<{
			id: string;
			score: number;
			total: number;
			duration_seconds: number;
			per_module_json: string;
			taken_at: string;
		}>();
	return (rows.results ?? []).map((r) => ({
		id: r.id,
		score: r.score,
		total: r.total,
		durationSeconds: r.duration_seconds,
		perModule: JSON.parse(r.per_module_json),
		takenAt: r.taken_at
	}));
}
