import { error, redirect, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { isLocale } from '$lib/i18n/locale';

const LANG_COOKIE = 'fincourse_lang';
const MAX_AGE = 60 * 60 * 24 * 365;

function setLangCookie(cookies: Parameters<RequestHandler>[0]['cookies'], lang: string) {
	cookies.set(LANG_COOKIE, lang, {
		path: '/',
		httpOnly: false,
		secure: true,
		sameSite: 'lax',
		maxAge: MAX_AGE
	});
}

// GET /api/locale?to=he&back=/m/m0  — redirects back, sets cookie.
// Used by no-JS link toggles.
export const GET: RequestHandler = ({ url, cookies }) => {
	const to = url.searchParams.get('to');
	if (!isLocale(to)) throw error(400, 'invalid locale');
	const back = url.searchParams.get('back') || '/';
	setLangCookie(cookies, to);
	throw redirect(303, back);
};

// POST { locale: 'he' } — for JS-based switching with invalidate.
export const POST: RequestHandler = async ({ request, cookies }) => {
	const body = (await request.json()) as { locale?: string };
	if (!isLocale(body.locale)) throw error(400, 'invalid locale');
	setLangCookie(cookies, body.locale);
	return json({ ok: true, locale: body.locale });
};
