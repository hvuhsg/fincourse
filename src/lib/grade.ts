import type { Question } from './data/types';

export function gradeQuestion(q: Question, ans: any): boolean {
	if (q.type === 'numeric') {
		const v = parseFloat(String(ans ?? '').replace(/,/g, ''));
		return !isNaN(v) && Math.abs(v - q.answer) <= (q.tolerance ?? 0.5);
	}
	return ans === q.correct;
}
