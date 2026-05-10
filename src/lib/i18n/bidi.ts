// Bidi-safe HTML rendering for mixed-script (Hebrew + LTR math/code) strings.
//
// Strategy:
// 1. Split the RAW text by Hebrew runs (no escaping yet — escaping `"` to
//    `&quot;` first would let the wrap step shred the HTML entity).
// 2. In each non-Hebrew chunk, locate the first/last alphanumeric and
//    extend outward over code-binding punctuation (`=+-*/^()[]{}<>%`).
// 3. Emit `escapeHtml(prefix) + <bdi> + escapeHtml(LTR-run) + </bdi> +
//    escapeHtml(suffix)` so HTML escaping happens on real text slices.
//
// Sentence punctuation (`.`, `,`, `;`, `:`, `!`, `?`, whitespace) stays
// outside the wrap so it remains attached to the surrounding Hebrew flow,
// which is the correct typography for Hebrew sentences.

const HTML_ESCAPE: Record<string, string> = {
	'<': '&lt;',
	'>': '&gt;',
	'&': '&amp;',
	'"': '&quot;',
	"'": '&#39;'
};

function escapeHtml(s: string): string {
	return s.replace(/[<>&"']/g, (c) => HTML_ESCAPE[c]);
}

const HEBREW_SPLIT = /([֐-׿]+)/;
// Alnum includes Latin letters, Arabic digits, and the Unicode super /
// subscript digits + signs that appear in finance formulas (xⁿ, 1.05⁻²⁰).
const ALNUM = /[A-Za-z0-9²³¹⁰-₟]/;
const BIND_LEFT = '=+-*/^([{<';
const BIND_RIGHT = '=+-*/^)]}>%';

export function bidiHTML(text: string | undefined | null): string {
	if (!text) return '';
	const parts = text.split(HEBREW_SPLIT);
	return parts
		.map((part, i) => {
			// Hebrew runs (odd indices) just need escaping.
			if (i % 2 === 1) return escapeHtml(part);
			let first = -1;
			let last = -1;
			for (let j = 0; j < part.length; j++) {
				if (ALNUM.test(part[j])) {
					if (first === -1) first = j;
					last = j;
				}
			}
			if (first === -1) return escapeHtml(part);
			while (first > 0 && BIND_LEFT.includes(part[first - 1])) first--;
			while (last < part.length - 1 && BIND_RIGHT.includes(part[last + 1])) last++;
			return (
				escapeHtml(part.slice(0, first)) +
				'<bdi dir="ltr">' +
				escapeHtml(part.slice(first, last + 1)) +
				'</bdi>' +
				escapeHtml(part.slice(last + 1))
			);
		})
		.join('');
}
