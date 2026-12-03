import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { content } from "../src/content/siteContent.js";
import { routes } from "../src/config/routes.js";

const dist = path.resolve("dist");
const siteUrl = (process.env.VITE_SITE_URL || "https://www.bizshore.net").replace(/\/+$/, "");
const pages = [
	{ path: routes.home, seo: content.es.seo.home },
	{ path: routes.homeAlias, canonicalPath: routes.home, seo: content.es.seo.home },
	{ path: routes.services, seo: content.es.seo.services },
	{ path: routes.contact, seo: content.es.seo.contact },
	{ path: routes.privacy, seo: content.es.seo.privacy },
	{ path: routes.landing, seo: content.es.seo.landing },
];

function escapeHtml(value) {
	return String(value).replace(/[&<>"']/g, (character) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#39;",
	})[character]);
}

function escapeRegExp(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function setMeta(html, attribute, key, value) {
	const matcher = new RegExp(`<meta\\s+[^>]*\\b${attribute}=["']${escapeRegExp(key)}["'][^>]*>`, "i");
	const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`;
	if (matcher.test(html)) return html.replace(matcher, tag);
	return html.replace("</head>", `  ${tag}\n</head>`);
}

function setCanonical(html, url) {
	const matcher = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
	const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
	if (matcher.test(html)) return html.replace(matcher, tag);
	return html.replace("</head>", `  ${tag}\n</head>`);
}

function applyMetadata(template, { pagePath, canonicalPath = pagePath, seo, robots = "index, follow" }) {
	const title = `${seo.title} | BizShore Solutions SAS`;
	const canonical = canonicalPath ? `${siteUrl}${canonicalPath}` : null;
	const image = `${siteUrl}/og-image.svg`;
	let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
	for (const [attribute, key, value] of [
		["name", "description", seo.description],
		["name", "robots", robots],
		["property", "og:title", title],
		["property", "og:description", seo.description],
		["property", "og:type", "website"],
		["property", "og:url", canonical || `${siteUrl}/404.html`],
		["property", "og:image", image],
		["property", "og:locale", "es_CO"],
		["name", "twitter:title", title],
		["name", "twitter:description", seo.description],
		["name", "twitter:image", image],
	]) {
		html = setMeta(html, attribute, key, value);
	}
	return canonical ? setCanonical(html, canonical) : html;
}

const template = await readFile(path.join(dist, "index.html"), "utf8");
for (const page of pages) {
	const output = page.path === "/"
		? path.join(dist, "index.html")
		: path.join(dist, page.path.slice(1), "index.html");
	await mkdir(path.dirname(output), { recursive: true });
	await writeFile(output, applyMetadata(template, {
		pagePath: page.path,
		canonicalPath: page.canonicalPath || page.path,
		seo: page.seo,
	}));
	const html = await readFile(output, "utf8");
	const expectedCanonical = `${siteUrl}${page.canonicalPath || page.path}`;
	const expectedTitle = `${page.seo.title} | BizShore Solutions SAS`;
	const checks = [
		`<title>${escapeHtml(expectedTitle)}</title>`,
		`<meta name="description" content="${escapeHtml(page.seo.description)}" />`,
		`<meta name="robots" content="index, follow" />`,
		`<meta property="og:url" content="${escapeHtml(expectedCanonical)}" />`,
		`<meta property="og:title" content="${escapeHtml(expectedTitle)}" />`,
		`<meta property="og:image" content="${escapeHtml(`${siteUrl}/og-image.svg`)}" />`,
		`<link rel="canonical" href="${escapeHtml(expectedCanonical)}" />`,
	];
	if (checks.some((check) => !html.includes(check))) {
		throw new Error(`SEO metadata verification failed for ${page.path}`);
	}
}
console.log(`Generated and checked static SEO metadata for ${pages.length} routes.`);

const notFoundHtml = applyMetadata(template, {
	pagePath: null,
	seo: content.es.seo.notFound,
	robots: "noindex, nofollow",
}).replace(
	'<div id="root"></div>',
	`<div id="root"><main><h1>${escapeHtml(content.es.notFound.title)}</h1><p>${escapeHtml(content.es.notFound.subtitle)}</p><a href="/">${escapeHtml(content.es.notFound.primary)}</a></main></div>`,
);
await writeFile(path.join(dist, "404.html"), notFoundHtml);
const checkedNotFound = await readFile(path.join(dist, "404.html"), "utf8");
if (!checkedNotFound.includes('content="noindex, nofollow"') || !checkedNotFound.includes(`<h1>${escapeHtml(content.es.notFound.title)}</h1>`)) {
	throw new Error("SEO metadata verification failed for the 404 page");
}
console.log("Generated and checked the static noindex 404 document.");
