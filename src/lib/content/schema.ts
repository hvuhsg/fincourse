import { z } from 'zod';

/** Bilingual string. Either a plain string (treated as English) or an object with locale keys. */
const lstr = z.union([
	z.string(),
	z.object({ en: z.string(), he: z.string().optional() })
]);

const callout = z.object({ title: lstr, body: lstr });

// ── Card schemas ────────────────────────────────────────────────

const introCard = z.object({
	type: z.literal('intro'),
	emoji: z.string().optional(),
	title: lstr,
	body: lstr.optional(),
	tags: z.array(lstr).optional()
});

const conceptCard = z.object({
	type: z.literal('concept'),
	eyebrow: lstr.optional(),
	title: lstr.optional(),
	body: lstr.optional(),
	formula: lstr.optional(),
	bullets: z.array(lstr).optional(),
	callout: callout.optional(),
	gold: callout.optional(),
	warn: callout.optional()
});

const tableCard = z.object({
	type: z.literal('table'),
	title: lstr.optional(),
	headers: z.array(lstr),
	rows: z.array(z.array(lstr)),
	note: lstr.optional()
});

const exampleStep = z.object({ label: lstr, body: lstr, formula: lstr.optional() });

const exampleCard = z.object({
	type: z.literal('example'),
	title: lstr,
	problem: lstr,
	steps: z.array(exampleStep),
	answer: lstr
});

const numericPracticeCard = z.object({
	type: z.literal('numericPractice'),
	title: lstr,
	body: lstr.optional(),
	label: lstr.optional(),
	answer: z.number(),
	tolerance: z.number().optional(),
	hint: lstr.optional(),
	prefix: z.string().optional(),
	suffix: z.string().optional()
});

const mcQuestion = z.object({
	type: z.literal('mc'),
	question: lstr,
	choices: z.array(lstr),
	correct: z.number().int(),
	explanation: lstr.optional()
});

const numericQuestion = z.object({
	type: z.literal('numeric'),
	question: lstr,
	answer: z.number(),
	tolerance: z.number().optional(),
	prefix: z.string().optional(),
	suffix: z.string().optional(),
	explanation: lstr.optional()
});

const question = z.union([mcQuestion, numericQuestion]);

const checkCard = z.object({ type: z.literal('check'), q: mcQuestion });

const interactiveCard = z.object({
	type: z.literal('interactive'),
	title: lstr.optional(),
	widget: z.string()
});

const formulaPart = z.object({ id: z.string(), label: lstr, body: lstr });
const formulaVariable = z.object({
	id: z.string(),
	label: lstr.optional(),
	default: z.number(),
	min: z.number(),
	max: z.number(),
	step: z.number(),
	prefix: z.string().optional(),
	suffix: z.string().optional()
});
const formulaSegment = z.object({ text: z.string(), part: z.string().optional() });

const formulaCard = z.object({
	type: z.literal('formula'),
	eyebrow: lstr.optional(),
	title: lstr,
	body: lstr.optional(),
	segments: z.array(formulaSegment),
	parts: z.array(formulaPart),
	variables: z.array(formulaVariable).optional(),
	compute: z.enum(['fv-compound', 'growth-factor']).optional(),
	outputPart: z.string().optional(),
	outputPrefix: z.string().optional(),
	outputSuffix: z.string().optional(),
	outputDecimals: z.number().int().optional()
});

const lessonCard = z.discriminatedUnion('type', [
	introCard,
	conceptCard,
	tableCard,
	exampleCard,
	numericPracticeCard,
	checkCard,
	interactiveCard,
	formulaCard
]);

// ── Top-level shapes ────────────────────────────────────────────

export const lessonSchema = z.object({
	id: z.string(),
	title: lstr,
	duration: z.number(),
	cards: z.array(lessonCard)
});

export const flashcardSchema = z.object({ front: lstr, back: lstr });
export const flashcardsSchema = z.array(flashcardSchema);

export const quizSchema = z.object({ questions: z.array(question) });

export const moduleMetaSchema = z.object({
	id: z.string(),
	short: z.string(),
	title: lstr,
	color: z.string(),
	hours: z.number(),
	examLabel: lstr,
	description: lstr
});

const examQuestion = z.union([
	mcQuestion.extend({ module: z.string() }),
	numericQuestion.extend({ module: z.string() })
]);

export const examSchema = z.object({
	id: z.string(),
	title: lstr,
	description: lstr,
	passingScore: z.number(),
	recommendedScore: z.number(),
	timeLimitMinutes: z.number(),
	questions: z.array(examQuestion)
});

export type ParsedLesson = z.infer<typeof lessonSchema>;
export type ParsedModuleMeta = z.infer<typeof moduleMetaSchema>;
export type ParsedExam = z.infer<typeof examSchema>;
