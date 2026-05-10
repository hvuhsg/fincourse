import { invalidateAll } from '$app/navigation';
import type { Module } from './data/types';
import type { Snapshot } from './server/db/queries';

export function moduleProgress(snap: Snapshot, mod: Module) {
	const lessonCount = mod.lessons.length;
	const lessonsDone = mod.lessons.filter((l) => !!snap.lessons[mod.id]?.[l.id]).length;
	const quiz = snap.quizzes[mod.id];
	const itemsTotal = lessonCount + 1;
	const itemsDone = lessonsDone + (quiz && quiz.score / quiz.total >= 0.6 ? 1 : 0);
	return {
		lessonsDone,
		lessonCount,
		itemsDone,
		itemsTotal,
		pct: Math.round((itemsDone / itemsTotal) * 100),
		quiz
	};
}

export function totalProgress(snap: Snapshot, modules: Module[]) {
	let done = 0,
		total = 0;
	for (const m of modules) {
		const p = moduleProgress(snap, m);
		done += p.itemsDone;
		total += p.itemsTotal;
	}
	return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
}

export function isLessonComplete(snap: Snapshot, modId: string, lessonId: string) {
	return !!snap.lessons[modId]?.[lessonId];
}

async function post(kind: string, payload: unknown) {
	try {
		const res = await fetch('/api/progress', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ kind, payload })
		});
		if (!res.ok) return null;
		return (await res.json()) as { ok: boolean; streak?: { days: number; last: string } };
	} catch {
		return null;
	}
}

export async function markLesson(modId: string, lessonId: string) {
	await post('lesson', { modId, lessonId });
	await invalidateAll();
}

export async function submitQuiz(modId: string, score: number, total: number) {
	await post('quiz', { modId, score, total });
	await invalidateAll();
}

export async function submitExam(
	score: number,
	total: number,
	durationSeconds: number,
	perModule: Record<string, { right: number; total: number }>
) {
	await post('exam', { score, total, durationSeconds, perModule });
	await invalidateAll();
}
