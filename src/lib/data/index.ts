// Course content is now authored as YAML under /content and loaded at build time.
// This file remains the public surface so existing imports keep working.
export { MODULES, EXAM, findModule } from '$lib/content/load';
