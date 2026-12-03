import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the static shell does not request third-party web fonts", async () => {
	const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
	const css = await readFile(new URL("../src/index.css", import.meta.url), "utf8");

	assert.doesNotMatch(html, /fonts\.(?:googleapis|gstatic)\.com/i);
	assert.doesNotMatch(css, /@import\s+url\([^)]*fonts\./i);
	assert.match(css, /--font-sans:\s*system-ui/);
});
