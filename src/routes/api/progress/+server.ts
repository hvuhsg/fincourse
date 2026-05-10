import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {
	bumpStreak,
	recordExamAttempt,
	recordLessonComplete,
	recordQuizScore
} from '$lib/server/db/queries';

export const POST: RequestHandler = async ({ request, platform, locals }) => {
	const db = platform?.env?.DB;
	if (!db) throw error(500, 'Database not configured');
	const userId = locals.userId;
	if (!userId) throw error(500, 'No user');

	const body = (await request.json()) as { kind: string; payload: Record<string, unknown> };
	switch (body.kind) {
		case 'lesson': {
			const { modId, lessonId } = body.payload as { modId: string; lessonId: string };
			await recordLessonComplete(db, userId, modId, lessonId);
			const streak = await bumpStreak(db, userId);
			return json({ ok: true, streak });
		}
		case 'quiz': {
			const { modId, score, total } = body.payload as {
				modId: string;
				score: number;
				total: number;
			};
			await recordQuizScore(db, userId, modId, score, total);
			const streak = await bumpStreak(db, userId);
			return json({ ok: true, streak });
		}
		case 'exam': {
			const { score, total, durationSeconds, perModule } = body.payload as {
				score: number;
				total: number;
				durationSeconds: number;
				perModule: Record<string, { right: number; total: number }>;
			};
			await recordExamAttempt(db, userId, score, total, durationSeconds, perModule);
			const streak = await bumpStreak(db, userId);
			return json({ ok: true, streak });
		}
		default:
			throw error(400, 'Unknown kind');
	}
};
