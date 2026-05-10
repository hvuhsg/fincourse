export type Locale = 'en' | 'he';

export const LOCALES: Locale[] = ['en', 'he'];
export const DEFAULT_LOCALE: Locale = 'en';

export type LStr = string | { en: string; he?: string };

/**
 * Pick the right localized string from an LStr value.
 * Strings pass through (treated as English). Objects use the requested
 * locale, falling back to English.
 */
export function tx(value: LStr | undefined | null, locale: Locale): string {
	if (value == null) return '';
	if (typeof value === 'string') return value;
	return value[locale] ?? value.en ?? '';
}

export function isRTL(locale: Locale): boolean {
	return locale === 'he';
}

export function dirOf(locale: Locale): 'rtl' | 'ltr' {
	return isRTL(locale) ? 'rtl' : 'ltr';
}

export function isLocale(x: unknown): x is Locale {
	return x === 'en' || x === 'he';
}
