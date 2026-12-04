import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = readFileSync(new URL("../src/index.css", import.meta.url), "utf8");

function declarationBlock(selector) {
	const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const match = css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`));
	assert.ok(match, `Missing CSS rule for ${selector}`);
	return match[1];
}

function declarations(block) {
	return Object.fromEntries(
		[...block.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
	);
}

function rootTokens() {
	const tokens = {};
	for (const [, name, value] of declarationBlock(":root").matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
		tokens[name] = value.trim();
	}
	return tokens;
}

function parseColor(value, tokens) {
	const tokenReference = value.match(/^var\((--[\w-]+)\)$/);
	const resolved = tokenReference ? tokens[tokenReference[1]] : tokens[value] ?? value;
	assert.ok(resolved, `Undefined CSS color token: ${value}`);
	const hex = resolved.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
	if (hex) {
		const expanded = hex[1].length === 3 ? [...hex[1]].map((digit) => digit + digit).join("") : hex[1];
		return [...expanded.matchAll(/[\da-f]{2}/gi)].map(([pair]) => Number.parseInt(pair, 16) / 255).concat(1);
	}
	const rgba = resolved.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
	assert.ok(rgba, `Unsupported CSS color: ${resolved}`);
	return [Number(rgba[1]) / 255, Number(rgba[2]) / 255, Number(rgba[3]) / 255, rgba[4] == null ? 1 : Number(rgba[4])];
}

function composite(foreground, background) {
	const alpha = foreground[3];
	return [0, 1, 2].map((channel) => foreground[channel] * alpha + background[channel] * (1 - alpha)).concat(1);
}

function luminance([red, green, blue]) {
	const linear = [red, green, blue].map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
	return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(foreground, background) {
	const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
	return (lighter + 0.05) / (darker + 0.05);
}

function opaqueColor(color, fallback) {
	return color[3] === 1 ? color : composite(color, fallback);
}

test("critical Home text colors retain WCAG AA contrast on declared theme surfaces", () => {
	const tokens = rootTokens();
	const white = parseColor("#ffffff", tokens);
	const gradientEnd = parseColor("#e7f0ea", tokens);
	const pairs = [
		["body text", "--text", gradientEnd],
		["strong text", "--ink-strong", gradientEnd],
		["muted text on white", "--muted", white],
		["muted text on the darkest page gradient stop", "--muted", gradientEnd],
		["accent text on white", "--accent-strong", white],
	];

	for (const [label, foreground, background] of pairs) {
		assert.ok(contrast(parseColor(foreground, tokens), background) >= 4.5, `${label} falls below 4.5:1`);
	}
});

test("primary CTA text and keyboard focus indicator contrast against their surfaces", () => {
	const tokens = rootTokens();
	const white = parseColor("#ffffff", tokens);
	for (const stop of ["--accent-strong", "--accent-alt-strong"]) {
		assert.ok(contrast(white, parseColor(stop, tokens)) >= 4.5, `white CTA text falls below 4.5:1 on ${stop}`);
	}
	for (const background of [white, parseColor("#e7f0ea", tokens)]) {
		assert.ok(contrast(parseColor("--accent-alt-strong", tokens), background) >= 3, "focus indicator falls below 3:1");
	}
});

test("contact feedback text retains contrast on cards over white and page-gradient surfaces", () => {
	const tokens = rootTokens();
	const white = parseColor("#ffffff", tokens);
	const gradientEnd = parseColor("#e7f0ea", tokens);
	const cardSurfaces = [
		opaqueColor(parseColor("--surface-strong", tokens), white),
		opaqueColor(parseColor("--surface-strong", tokens), gradientEnd),
	];
	for (const selector of [".form-success", ".form-warning", ".form-error"]) {
		const rule = declarations(declarationBlock(selector));
		for (const surface of cardSurfaces) {
			const foreground = opaqueColor(parseColor(rule.color, tokens), surface);
			const background = opaqueColor(parseColor(rule.background, tokens), surface);
			assert.ok(contrast(foreground, background) >= 4.5, `${selector} text falls below 4.5:1`);
		}
	}
});
