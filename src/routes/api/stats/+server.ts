import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { loadExamHistory } from '$lib/server/db/queries';

export const GET: RequestHandler = async ({ platform, locals }) => {
	const db = platform?.env?.DB;
	if (!db || !locals.userId) throw error(500, 'Database not available');
	const history = await loadExamHistory(db, locals.userId);
	return json({ history });
};
