import type { Handle } from '@sveltejs/kit';
import { ensureUser } from '$lib/server/db/queries';
import { DEFAULT_LOCALE, dirOf, isLocale, type Locale } from '$lib/i18n/locale';

const UID_COOKIE = 'fincourse_uid';
const UID_MAX_AGE = 60 * 60 * 24 * 365 * 2; // 2 years
const LANG_COOKIE = 'fincourse_lang';
const LANG_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function detectLocale(acceptLang: string | null): Locale {
	if (!acceptLang) return DEFAULT_LOCALE;
	const tags = acceptLang.toLowerCase();
	if (tags.includes('he') || tags.includes('iw')) return 'he';
	return 'en';
}

export const handle: Handle = async ({ event, resolve }) => {
	const db = event.platform?.env?.DB;
	const existingUid = event.cookies.get(UID_COOKIE);
	if (db) {
		const id = await ensureUser(db, existingUid);
		event.locals.userId = id;
		if (id !== existingUid) {
			event.cookies.set(UID_COOKIE, id, {
				path: '/',
				httpOnly: true,
				secure: true,
				sameSite: 'lax',
				maxAge: UID_MAX_AGE
			});
		}
	} else {
		event.locals.userId = '';
	}

	// Locale resolution: cookie > Accept-Language > default
	const cookieLang = event.cookies.get(LANG_COOKIE);
	let locale: Locale = DEFAULT_LOCALE;
	if (isLocale(cookieLang)) locale = cookieLang;
	else locale = detectLocale(event.request.headers.get('accept-language'));
	event.locals.locale = locale;

	const dir = dirOf(locale);
	return resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('%lang%', locale).replace('%dir%', dir)
	});
};
