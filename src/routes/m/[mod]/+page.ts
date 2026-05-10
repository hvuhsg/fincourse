import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { findModule } from '$lib/data';

export const load: PageLoad = ({ params }) => {
	const mod = findModule(params.mod);
	if (!mod) throw error(404, 'Module not found');
	return { mod };
};
