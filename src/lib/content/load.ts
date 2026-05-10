import yaml from 'js-yaml';
import type { Module, Exam, Lesson, Flashcard, Question } from '$lib/data/types';
import {
	lessonSchema,
	flashcardsSchema,
	quizSchema,
	moduleMetaSchema,
	examSchema
} from './schema';

// All YAML content is co-located under /content at the project root.
// `import.meta.glob` with `?raw` bundles each file's text at build time —
// no Vite plugin needed.
const lessonFiles = import.meta.glob('/content/modules/*/lessons/*.yaml', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;
const moduleFiles = import.meta.glob('/content/modules/*/module.yaml', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;
const flashcardFiles = import.meta.glob('/content/modules/*/flashcards.yaml', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;
const quizFiles = import.meta.glob('/content/modules/*/quiz.yaml', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;
const examFiles = import.meta.glob('/content/exam.yaml', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

/** Pull the module slug ("m0-foundations") out of a content file path. */
function moduleSlug(path: string): string {
	const m = path.match(/\/content\/modules\/([^/]+)\//);
	if (!m) throw new Error(`bad content path: ${path}`);
	return m[1];
}

function parseYaml(path: string, raw: string): unknown {
	try {
		return yaml.load(raw);
	} catch (err) {
		throw new Error(`YAML parse error in ${path}: ${(err as Error).message}`);
	}
}

function buildModule(slug: string): Module {
	const modulePath = Object.keys(moduleFiles).find((p) => moduleSlug(p) === slug);
	if (!modulePath) throw new Error(`missing module.yaml for ${slug}`);
	const meta = moduleMetaSchema.parse(parseYaml(modulePath, moduleFiles[modulePath]));

	const lessons: Lesson[] = Object.entries(lessonFiles)
		.filter(([p]) => moduleSlug(p) === slug)
		.sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
		.map(([p, raw]) => lessonSchema.parse(parseYaml(p, raw)) as Lesson);

	const flashcardEntry = Object.entries(flashcardFiles).find(([p]) => moduleSlug(p) === slug);
	const flashcards: Flashcard[] = flashcardEntry
		? (flashcardsSchema.parse(parseYaml(flashcardEntry[0], flashcardEntry[1])) as Flashcard[])
		: [];

	const quizEntry = Object.entries(quizFiles).find(([p]) => moduleSlug(p) === slug);
	const quiz: { questions: Question[] } = quizEntry
		? (quizSchema.parse(parseYaml(quizEntry[0], quizEntry[1])) as { questions: Question[] })
		: { questions: [] };

	return { ...meta, lessons, flashcards, quiz } as Module;
}

function loadModules(): Module[] {
	const slugs = Array.from(new Set(Object.keys(moduleFiles).map(moduleSlug))).sort((a, b) =>
		a.localeCompare(b, undefined, { numeric: true })
	);
	return slugs.map(buildModule);
}

function loadExam(): Exam {
	const entry = Object.entries(examFiles)[0];
	if (!entry) throw new Error('missing /content/exam.yaml');
	return examSchema.parse(parseYaml(entry[0], entry[1])) as Exam;
}

export const MODULES: Module[] = loadModules();
export const EXAM: Exam = loadExam();

export function findModule(id: string): Module | undefined {
	return MODULES.find((m) => m.id === id);
}
