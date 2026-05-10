import type { LayoutServerLoad } from './$types';
import { loadSnapshot } from '$lib/server/db/queries';

export const load: LayoutServerLoad = async ({ platform, locals }) => {
	const db = platform?.env?.DB;
	const locale = locals.locale;
	if (!db || !locals.userId) {
		return {
			locale,
			snapshot: {
				lessons: {},
				quizzes: {},
				exam: {},
				streak: { days: 0, last: null }
			}
		};
	}
	return { locale, snapshot: await loadSnapshot(db, locals.userId) };
};
