#!/usr/bin/env node
// Builds sitemap.xml for daydream.butwalhacks.com and works out which page URLs
// changed between two commits (used by .github/workflows/indexnow.yml).
//
//   node scripts/sitemap.js                    write build/sitemap.xml (runs after `vite build`)
//   node scripts/sitemap.js --print            print the sitemap to stdout
//   node scripts/sitemap.js --urls             print every page URL, one per line
//   node scripts/sitemap.js --changed <base> [head]
//                                              print page URLs whose sources changed
//
// Pages come from src/routes (every directory with a +page file; the whole site is
// prerendered). A page's <lastmod> is the last commit date of the files that make it
// up: its own route files, the layouts above it, src/app.html, and everything those
// import through $lib or relative paths. On a shallow clone there is no real history,
// so <lastmod> is left out instead of using the build time.
//
// No dependencies, so the IndexNow workflow can run it without `npm ci`.

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const ORIGIN = 'https://daydream.butwalhacks.com';
const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const ROUTES = 'src/routes';
const BUILD = 'build';
const SHARED = ['src/app.html', 'src/app.css', 'src/app.d.ts'];
const PAGE_FILE = /^\+page\.(svelte|svx|js|ts|server\.js|server\.ts)$/;
const LAYOUT_FILE = /^\+(layout(\.server)?\.(svelte|js|ts)|error\.svelte)$/;

const posix = (p) => p.split(sep).join('/');
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();

function routeDirs(dir = ROUTES) {
	const entries = readdirSync(join(ROOT, dir), { withFileTypes: true });
	const out = entries.some((e) => e.isFile() && PAGE_FILE.test(e.name)) ? [dir] : [];
	for (const e of entries) if (e.isDirectory()) out.push(...routeDirs(`${dir}/${e.name}`));
	return out;
}

const urlFor = (routeDir) => {
	const path = routeDir.slice(ROUTES.length);
	if (/[[(]/.test(path))
		throw new Error(`sitemap.js does not handle dynamic or grouped routes: ${routeDir}`);
	return ORIGIN + (path || '/');
};

// Files imported by `file` through $lib or relative specifiers, followed recursively.
function collectImports(file, seen) {
	if (seen.has(file)) return;
	seen.add(file);
	if (!/\.(svelte|svx|js|ts)$/.test(file)) return;
	const src = readFileSync(join(ROOT, file), 'utf8');
	const specifiers = src.matchAll(/(?:from\s*|import\s*\(?\s*)['"]([^'"]+)['"]/g);
	for (const [, spec] of specifiers) {
		let base;
		if (spec.startsWith('$lib/') || spec === '$lib') base = 'src/lib' + spec.slice(4);
		else if (spec.startsWith('.')) base = posix(join(dirname(file), spec));
		else continue;
		const hit = ['', '.js', '.ts', '.svelte', '/index.js', '/index.ts']
			.map((ext) => base + ext)
			.find((p) => existsSync(join(ROOT, p)) && statSync(join(ROOT, p)).isFile());
		if (hit) collectImports(hit, seen);
	}
}

function pageSources(routeDir) {
	const files = new Set();
	const own = readdirSync(join(ROOT, routeDir), { withFileTypes: true })
		.filter((e) => e.isFile())
		.map((e) => `${routeDir}/${e.name}`);
	const layouts = [];
	for (let dir = routeDir; ; dir = posix(dirname(dir))) {
		for (const e of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
			if (e.isFile() && LAYOUT_FILE.test(e.name)) layouts.push(`${dir}/${e.name}`);
		}
		if (dir === ROUTES) break;
	}
	for (const f of [...own, ...layouts, ...SHARED.filter((f) => existsSync(join(ROOT, f)))]) {
		collectImports(f, files);
	}
	return [...files].sort();
}

function pages() {
	return routeDirs()
		.map((dir) => ({ dir, url: urlFor(dir), sources: pageSources(dir) }))
		.sort((a, b) => a.url.localeCompare(b.url));
}

function lastmod(sources) {
	if (git('rev-parse', '--is-shallow-repository') === 'true') return null;
	const date = git('log', '-1', '--format=%cI', '--', ...sources);
	return date ? new Date(date).toISOString().replace(/\.\d{3}Z$/, 'Z') : null;
}

function sitemap() {
	const urls = pages().map(({ url, sources }) => {
		const mod = lastmod(sources);
		return `  <url>\n    <loc>${url}</loc>\n${mod ? `    <lastmod>${mod}</lastmod>\n` : ''}  </url>`;
	});
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		'</urlset>',
		''
	].join('\n');
}

// The prerendered output must match the routes found above, so no page is missed.
function checkBuild() {
	const html = [];
	const walk = (dir) => {
		for (const e of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
			const p = `${dir}/${e.name}`;
			if (e.isDirectory()) walk(p);
			else if (e.name.endsWith('.html') && p !== `${BUILD}/404.html`) html.push(p);
		}
	};
	walk(BUILD);
	const built = html
		.map(
			(p) => ORIGIN + ('/' + relative(BUILD, p)).replace(/(\/index)?\.html$/, '').replace(/^$/, '/')
		)
		.map((u) => (u === ORIGIN ? ORIGIN + '/' : u))
		.sort();
	const listed = pages().map((p) => p.url);
	const missing = built.filter((u) => !listed.includes(u));
	const extra = listed.filter((u) => !built.includes(u));
	if (missing.length || extra.length) {
		throw new Error(
			`sitemap does not match build output.\n  built but not listed: ${missing.join(', ') || '-'}\n  listed but not built: ${extra.join(', ') || '-'}`
		);
	}
}

function changed(base, head = 'HEAD') {
	const files = git('diff', '--name-only', `${base}..${head}`, '--').split('\n').filter(Boolean);
	const all = pages();
	const hit = new Set();
	for (const p of all) if (p.sources.some((s) => files.includes(s))) hit.add(p.url);

	// A changed source file no page claims (e.g. an unused or new shared module) could
	// still affect what gets built, so resubmit everything rather than miss a page.
	const claimed = new Set(all.flatMap((p) => p.sources));
	if (files.some((f) => f.startsWith('src/') && !claimed.has(f) && existsSync(join(ROOT, f)))) {
		all.forEach((p) => hit.add(p.url));
	}

	// Pages removed since base: let search engines recrawl them and see the 404.
	const before = git('ls-tree', '-r', '--name-only', base, '--', ROUTES).split('\n');
	for (const f of before) {
		const name = f.slice(f.lastIndexOf('/') + 1);
		if (PAGE_FILE.test(name) && !existsSync(join(ROOT, f))) hit.add(urlFor(posix(dirname(f))));
	}
	return [...hit].sort();
}

const [mode, ...args] = process.argv.slice(2);
if (mode === '--print') process.stdout.write(sitemap());
else if (mode === '--urls')
	console.log(
		pages()
			.map((p) => p.url)
			.join('\n')
	);
else if (mode === '--changed') {
	if (!args[0]) throw new Error('usage: sitemap.js --changed <base> [head]');
	const urls = changed(args[0], args[1]);
	if (urls.length) console.log(urls.join('\n'));
} else if (!mode) {
	checkBuild();
	writeFileSync(join(ROOT, BUILD, 'sitemap.xml'), sitemap());
	console.log(`Wrote ${BUILD}/sitemap.xml (${pages().length} pages)`);
} else throw new Error(`unknown option ${mode}`);
