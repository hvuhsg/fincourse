import type { Locale } from './locale';

const en = {
	'app.title': 'Investment Advisor — Israel',
	'nav.dashboard': 'Dashboard',
	'nav.streak': '🔥 {n}-day streak',
	'lang.toggle': 'עברית',
	'lang.toggleAria': 'Switch to Hebrew',

	'dash.eyebrow': 'The full ISA license syllabus',
	'dash.title.line1': 'Pass the {hebrew} exams.',
	'dash.title.he': 'יועץ השקעות',
	'dash.title.line2': 'From zero — at your own pace.',
	'dash.sub':
		'Seven modules covering every topic on the Israel Securities Authority license track: foundations, statistics & finance, economics, accounting, securities law & ethics, capital markets, and portfolio management. Bite-sized cards, calculators, scenarios, and a full mock state exam.',
	'dash.progress': 'Your progress',
	'dash.progress.items': '{done} / {total} items',
	'dash.bestExam': 'Best mock-exam score:',
	'dash.modCard.lessons': '{n} lessons',
	'dash.modCard.flashcards': '{n} flashcards',
	'dash.modCard.hours': '~{n}h',
	'dash.modCard.done': '{done} / {total} done · {pct}%',
	'dash.exam.eyebrow': 'The capstone',
	'dash.exam.title': 'Final Mock State Exam',
	'dash.exam.body':
		"40 questions across all 7 modules. 90 minutes, 60% to pass. Take it when you've done the modules — track your progress and weak areas.",
	'dash.exam.cta': 'Start mock exam →',

	'mod.label': 'Module {short} · {exam}',
	'mod.tab.lessons': 'Lessons',
	'mod.tab.flashcards': 'Flashcards',
	'mod.tab.quiz': 'Quiz',
	'mod.progress': 'Module progress',
	'mod.progressDetail': '{done}/{total} lessons · Quiz: {score}',
	'mod.quizNotTaken': 'not taken',
	'mod.lessonStart': 'Start',
	'mod.lessonReview': 'Review',
	'mod.lessonMeta': '{cards} cards · ~{min} min',
	'mod.backToDash': '← Dashboard',

	'lesson.back': '← Back',
	'lesson.continue': 'Continue →',
	'lesson.finish': 'Finish ✓',
	'lesson.checkAnswer': 'Check answer',
	'lesson.correct': '✓ Correct!',
	'lesson.notQuite': '✗ Not quite',
	'lesson.answer': 'Answer:',
	'lesson.answerLabel': 'Your answer',
	'lesson.tryIt': 'Try it',
	'lesson.quickCheck': 'Quick check',
	'lesson.interactive': 'Interactive',
	'lesson.problem': 'Problem:',
	'lesson.revealNext': 'Reveal next step →',
	'lesson.exampleAnswer': 'Answer: {a}',
	'lesson.widgetMissing': 'Widget not found',
	'lesson.correctShort': 'Correct.',
	'lesson.notQuiteShort': 'Not quite.',
	'lesson.close': 'Close',
	'formula.tapHint': 'Tap a part of the equation to unpack what it does.',

	'quiz.eyebrow': 'Module Quiz',
	'quiz.intro': '{n} questions. Pass mark 60%. Take your time.',
	'quiz.submit': 'Submit quiz',
	'quiz.passed': 'Passed ✨',
	'quiz.failed': 'Try again to pass (≥60%)',
	'quiz.retake': 'Retake',
	'quiz.backToModule': '← Back to module',
	'quiz.review': 'Review',
	'quiz.result': 'Quiz Result — {title}',
	'quiz.numericCorrect': '✓ Correct.',
	'quiz.numericAnswer': '✗ Answer: {a}',

	'flash.eyebrow': 'Flashcards',
	'flash.intro': 'Click the card to flip. Drill until you can answer without hesitation.',
	'flash.prev': '← Prev',
	'flash.next': 'Next →',
	'flash.empty': 'No flashcards.',

	'exam.eyebrow': 'Final Mock State Exam',
	'exam.answered': '{n} / {total} answered',
	'exam.submit': 'Submit',
	'exam.submitFull': 'Submit exam',
	'exam.cancel': '← Cancel',
	'exam.passed': '✨ You passed',
	'exam.failed': 'Below the 60% pass mark',
	'exam.dashboard': '← Dashboard',
	'exam.retake': 'Retake'
} as const;

const he: Record<keyof typeof en, string> = {
	'app.title': 'יועץ השקעות — ישראל',
	'nav.dashboard': 'לוח בקרה',
	'nav.streak': '🔥 רצף {n} ימים',
	'lang.toggle': 'EN',
	'lang.toggleAria': 'Switch to English',

	'dash.eyebrow': 'מערך הלימוד המלא לרישיון יועץ השקעות',
	'dash.title.line1': 'עברו את מבחני {hebrew}.',
	'dash.title.he': 'יועץ ההשקעות',
	'dash.title.line2': 'מאפס — בקצב שלכם.',
	'dash.sub':
		'שבעה מודולים המכסים את כל נושאי מסלול הרישוי של רשות ניירות ערך: יסודות, סטטיסטיקה ומימון, כלכלה, חשבונאות, דיני ניירות ערך ואתיקה, שוקי הון וניהול תיקים. כרטיסיות קצרות, מחשבונים, תרחישים, ומבחן הדמיה מלא.',
	'dash.progress': 'ההתקדמות שלך',
	'dash.progress.items': '{done} / {total} פריטים',
	'dash.bestExam': 'התוצאה הטובה ביותר במבחן ההדמיה:',
	'dash.modCard.lessons': '{n} שיעורים',
	'dash.modCard.flashcards': '{n} כרטיסיות',
	'dash.modCard.hours': '~{n} שעות',
	'dash.modCard.done': '{done} / {total} הושלמו · {pct}%',
	'dash.exam.eyebrow': 'הציון הסופי',
	'dash.exam.title': 'מבחן הדמיה — מבחן הרישוי',
	'dash.exam.body':
		'40 שאלות מכל 7 המודולים. 90 דקות, 60% לעבירה. בצעו אותו לאחר השלמת המודולים — מעקב התקדמות וזיהוי תחומים חלשים.',
	'dash.exam.cta': 'התחל מבחן הדמיה ←',

	'mod.label': 'מודול {short} · {exam}',
	'mod.tab.lessons': 'שיעורים',
	'mod.tab.flashcards': 'כרטיסיות',
	'mod.tab.quiz': 'מבחן',
	'mod.progress': 'התקדמות במודול',
	'mod.progressDetail': '{done}/{total} שיעורים · מבחן: {score}',
	'mod.quizNotTaken': 'לא בוצע',
	'mod.lessonStart': 'התחל',
	'mod.lessonReview': 'סקירה',
	'mod.lessonMeta': '{cards} כרטיסיות · ~{min} דק׳',
	'mod.backToDash': 'חזרה ללוח הבקרה ←',

	'lesson.back': 'חזרה ←',
	'lesson.continue': 'המשך ←',
	'lesson.finish': 'סיום ✓',
	'lesson.checkAnswer': 'בדוק תשובה',
	'lesson.correct': '✓ נכון!',
	'lesson.notQuite': '✗ לא מדויק',
	'lesson.answer': 'תשובה:',
	'lesson.answerLabel': 'התשובה שלך',
	'lesson.tryIt': 'נסה',
	'lesson.quickCheck': 'בדיקה מהירה',
	'lesson.interactive': 'אינטראקטיבי',
	'lesson.problem': 'בעיה:',
	'lesson.revealNext': 'חשוף את השלב הבא ←',
	'lesson.exampleAnswer': 'תשובה: {a}',
	'lesson.widgetMissing': 'הווידג׳ט לא נמצא',
	'lesson.correctShort': 'נכון.',
	'lesson.notQuiteShort': 'לא מדויק.',
	'lesson.close': 'סגור',
	'formula.tapHint': 'לחצו על חלק מהמשוואה כדי להבין מה הוא עושה.',

	'quiz.eyebrow': 'מבחן מודול',
	'quiz.intro': '{n} שאלות. ציון מעבר 60%. אין הגבלת זמן.',
	'quiz.submit': 'הגש מבחן',
	'quiz.passed': 'עברת ✨',
	'quiz.failed': 'נסה שוב לעבור (≥60%)',
	'quiz.retake': 'נסה שוב',
	'quiz.backToModule': 'חזרה למודול ←',
	'quiz.review': 'סקירה',
	'quiz.result': 'תוצאת מבחן — {title}',
	'quiz.numericCorrect': '✓ נכון.',
	'quiz.numericAnswer': '✗ תשובה: {a}',

	'flash.eyebrow': 'כרטיסיות',
	'flash.intro': 'לחצו על הכרטיסייה כדי להפוך. תרגלו עד שתענו ללא היסוס.',
	'flash.prev': 'הקודמת ←',
	'flash.next': 'הבאה ←',
	'flash.empty': 'אין כרטיסיות.',

	'exam.eyebrow': 'מבחן הדמיה — מבחן הרישוי',
	'exam.answered': '{n} / {total} נענו',
	'exam.submit': 'הגש',
	'exam.submitFull': 'הגש מבחן',
	'exam.cancel': 'ביטול ←',
	'exam.passed': 'עברת בהצלחה ✨',
	'exam.failed': 'מתחת לציון מעבר 60%',
	'exam.dashboard': 'לוח בקרה ←',
	'exam.retake': 'נסה שוב'
};

const dict: Record<Locale, Record<string, string>> = { en, he };

export type StringKey = keyof typeof en;

export function t(key: StringKey, locale: Locale, params?: Record<string, string | number>): string {
	let s = dict[locale]?.[key] ?? en[key] ?? key;
	if (params) {
		for (const [k, v] of Object.entries(params)) {
			s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(v));
		}
	}
	return s;
}
