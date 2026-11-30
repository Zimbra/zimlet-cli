#!/usr/bin/env node
/**
 * Finds names of slots, data hooks and shared-module items (hooks, components, utilities, constants) that a page
 * of the Zimlet developer guide writes in backticks without linking to their reference entry, and optionally adds the
 * link. It enforces "Linking named reference items" in .agents/rules/write-doc.md (section 2).
 *
 * Index of names:
 *   - slots and data hooks: the links of reference/slots/all-slots.adoc (written as `slot::<name>`, and `messageProcessors:<name>` for data hooks);
 *   - shared modules: each `[#id]` heading of a page under reference/shims/ whose text is one identifier, or a library name.
 * A name that two entries share is ambiguous and is never linked. Names in SKIP_NAMES are common words and are never linked.
 *
 * A mention is linked only the first time it appears in a page, and only when the page has no link to that entry yet.
 * Code blocks, headings, anchors, existing links and the page that owns the entry are left alone.
 *
 * Usage: node .agents/scripts/link-reference-items.mjs [--fix] [page.adoc ...]
 *
 * With no page, every page under documentation/modules/ROOT/pages is checked. Without --fix it writes nothing and
 * exits 1 when a mention is unlinked. Exit code 2 on a usage error.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PAGES = path.join(ROOT, 'documentation/modules/ROOT/pages');
const ALL_SLOTS = 'reference/slots/all-slots.adoc';

const SKIP_NAMES = new Set([
	'array', 'branch', 'breakpoints', 'clipboard', 'errorMessage', 'faultCode', 'intl', 'settings', 'supportedMimes',
	'Areas', 'Members', 'Next step', 'Props', 'Returns', 'Signature', 'Usage notes'
]);

const args = process.argv.slice(2);
const fix = args.includes('--fix');
const given = args.filter(a => a !== '--fix');
if (given.some(a => a.startsWith('-'))) {
	console.error('Usage: link-reference-items.mjs [--fix] [page.adoc ...]');
	process.exit(2);
}

function walk(dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
		const full = path.join(dir, e.name);
		return e.isDirectory() ? walk(full) : e.name.endsWith('.adoc') ? [full] : [];
	});
}

const pageId = file => path.relative(PAGES, file).split(path.sep).join('/');

// target: { page, id }, keyed by the text that a mention uses
function buildIndex(files) {
	const byName = new Map();
	const add = (name, page, id) => {
		if (!byName.has(name)) byName.set(name, []);
		byName.get(name).push({ page, id });
	};

	const allSlots = fs.readFileSync(path.join(PAGES, ALL_SLOTS), 'utf8').split('\n');
	allSlots.forEach((line, i) => {
		const m = /xref:([^#[]+)#([^[]+)\[`([^`]+)`\]/.exec(line);
		if (!m || m[3].includes('<')) return;
		const isHook = /^Data hook\./.test(allSlots[i + 1] || '');
		if (isHook && !m[3].includes(':')) return;
		add(isHook ? m[3] : `slot::${m[3]}`, m[1], m[2]);
	});

	for (const file of files) {
		const page = pageId(file);
		if (!page.startsWith('reference/shims/')) continue;
		const lines = fs.readFileSync(file, 'utf8').split('\n');
		lines.forEach((line, i) => {
			const id = /^\[#([\w-]+)\]$/.exec(line);
			const heading = id && /^=+ (.+)$/.exec(lines[i + 1] || '');
			if (!heading) return;
			const name = heading[1].replace(/ \(version \d+\)$/, '');
			if (/^[A-Za-z_][\w./-]*$/.test(name)) add(name, page, id[1]);
		});
	}

	const index = new Map();
	for (const [name, targets] of byName) {
		const unique = new Set(targets.map(t => `${t.page}#${t.id}`));
		if (unique.size === 1 && !SKIP_NAMES.has(name)) index.set(name, targets[0]);
	}
	return index;
}

// Text that must not change: existing links, passthroughs and URLs.
const PROTECTED = /xref:[^\s[]*\[[^\]]*\]|<<[^>]*>>|link:[^\s[]*\[[^\]]*\]|https?:\/\/[^\s[]*(\[[^\]]*\])?|pass:\w*\[[^\]]*\]|image:+[^\s[]*\[[^\]]*\]/g;
const SPAN = /`([^`\n]+)`/g;

function mentionName(text) {
	const call = /^([A-Za-z_][\w]*)\([^`]*\)$/.exec(text);
	if (call) return call[1];
	const tag = /^<([A-Za-z_]\w*)(\s[^`]*)?\/?>$/.exec(text);
	if (tag) return tag[1];
	return text;
}

function process_(file, index) {
	const page = pageId(file);
	if (page === ALL_SLOTS) return { changed: false, found: [] };
	const source = fs.readFileSync(file, 'utf8');
	const linked = new Set([...source.matchAll(/xref:([^#[\s]+)(?:#([^[\s]+))?\[/g)].map(m => `${m[1]}#${m[2]}`));
	const done = new Set();
	const found = [];
	let fence = null;

	const lines = source.split('\n').map((line, n) => {
		const delim = /^(-{4,}|\.{4,}|\+{4,}|`{3,})\s*$/.exec(line);
		if (delim) {
			fence = fence === null ? delim[1][0] : fence === delim[1][0] ? null : fence;
			return line;
		}
		if (fence !== null) return line;
		if (/^(=+ |\[|:\w[\w-]*:|include::|image::|\/\/|\|===)/.test(line)) return line;

		const parts = [];
		let last = 0;
		for (const m of line.matchAll(PROTECTED)) {
			parts.push({ text: line.slice(last, m.index), edit: true }, { text: m[0], edit: false });
			last = m.index + m[0].length;
		}
		parts.push({ text: line.slice(last), edit: true });

		let changed = false;
		const out = parts.map(part => {
			if (!part.edit) return part.text;
			return part.text.replace(SPAN, (whole, text) => {
				const target = index.get(mentionName(text));
				if (!target || target.page === page) return whole;
				const key = `${target.page}#${target.id}`;
				if (linked.has(key) || done.has(key)) return whole;
				done.add(key);
				found.push(`${page}:${n + 1}: ${whole} -> ${target.page}#${target.id}`);
				changed = true;
				return `xref:${target.page}#${target.id}[${whole}]`;
			});
		});
		return changed ? out.join('') : line;
	});

	const result = lines.join('\n');
	if (fix && result !== source) fs.writeFileSync(file, result);
	return { changed: result !== source, found };
}

const all = walk(PAGES);
const index = buildIndex(all);
const files = given.length ? given.map(f => path.resolve(f)) : all;
let count = 0;
for (const file of files) {
	for (const line of process_(file, index).found) {
		console.log(line);
		count++;
	}
}
console.log(`${count} unlinked reference item${count === 1 ? '' : 's'}${fix ? ' linked' : ''}.`);
process.exit(count && !fix ? 1 : 0);
