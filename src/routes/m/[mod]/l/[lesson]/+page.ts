import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { findModule } from '$lib/data';

export const load: PageLoad = ({ params }) => {
	const mod = findModule(params.mod);
	if (!mod) throw error(404, 'Module not found');
	const lesson = mod.lessons.find((l) => l.id === params.lesson);
	if (!lesson) throw error(404, 'Lesson not found');
	return { mod, lesson };
};
