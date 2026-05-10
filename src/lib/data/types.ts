import type { LStr } from '$lib/i18n/locale';

export type CardCallout = { title: LStr; body: LStr };

export type IntroCard = {
	type: 'intro';
	emoji?: string;
	title: LStr;
	body?: LStr;
	tags?: LStr[];
};

export type ConceptCard = {
	type: 'concept';
	eyebrow?: LStr;
	title?: LStr;
	body?: LStr;
	formula?: LStr;
	bullets?: LStr[];
	callout?: CardCallout;
	gold?: CardCallout;
	warn?: CardCallout;
};

export type TableCard = {
	type: 'table';
	title?: LStr;
	headers: LStr[];
	rows: LStr[][];
	note?: LStr;
};

export type ExampleStep = { label: LStr; body: LStr; formula?: LStr };

export type ExampleCard = {
	type: 'example';
	title: LStr;
	problem: LStr;
	steps: ExampleStep[];
	answer: LStr;
};

export type NumericPracticeCard = {
	type: 'numericPractice';
	title: LStr;
	body?: LStr;
	label?: LStr;
	answer: number;
	tolerance?: number;
	hint?: LStr;
	prefix?: string;
	suffix?: string;
};

export type MCQuestion = {
	type: 'mc';
	question: LStr;
	choices: LStr[];
	correct: number;
	explanation?: LStr;
};

export type NumericQuestion = {
	type: 'numeric';
	question: LStr;
	answer: number;
	tolerance?: number;
	prefix?: string;
	suffix?: string;
	explanation?: LStr;
};

export type Question = MCQuestion | NumericQuestion;

export type CheckCard = { type: 'check'; q: MCQuestion };

export type InteractiveCard = {
	type: 'interactive';
	title?: LStr;
	widget: string;
};

/** A clickable annotated piece of a formula. Segments referencing this part's id
 *  highlight together and reveal the explanation panel. */
export type FormulaPart = {
	id: string;
	label: LStr;
	body: LStr;
};

/** A user-tweakable input bound to a part id. */
export type FormulaVariable = {
	id: string;
	label?: LStr;
	default: number;
	min: number;
	max: number;
	step: number;
	prefix?: string;
	suffix?: string;
};

/** Equation token: plain text, or a piece tied to a part by id. */
export type FormulaSegment = { text: string; part?: string };

export type FormulaCard = {
	type: 'formula';
	eyebrow?: LStr;
	title: LStr;
	body?: LStr;
	segments: FormulaSegment[];
	parts: FormulaPart[];
	variables?: FormulaVariable[];
	/** Named compute function. Receives variables map → number. */
	compute?: 'fv-compound' | 'growth-factor';
	/** Part id where the live result is shown. */
	outputPart?: string;
	outputPrefix?: string;
	outputSuffix?: string;
	/** Decimal places for the live result. Default: 0 (integer rounding). */
	outputDecimals?: number;
};

export type LessonCard =
	| IntroCard
	| ConceptCard
	| TableCard
	| ExampleCard
	| NumericPracticeCard
	| CheckCard
	| InteractiveCard
	| FormulaCard;

export type Lesson = {
	id: string;
	title: LStr;
	duration: number;
	cards: LessonCard[];
};

export type Flashcard = { front: LStr; back: LStr };

export type Module = {
	id: string;
	short: string;
	title: LStr;
	color: string;
	hours: number;
	examLabel: LStr;
	description: LStr;
	lessons: Lesson[];
	flashcards: Flashcard[];
	quiz: { questions: Question[] };
};

export type ExamQuestion = Question & { module: string };

export type Exam = {
	id: string;
	title: LStr;
	description: LStr;
	passingScore: number;
	recommendedScore: number;
	timeLimitMinutes: number;
	questions: ExamQuestion[];
};
