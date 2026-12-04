import assert from "node:assert/strict";
import test from "node:test";
import { readLanguagePreference, saveLanguagePreference } from "../src/services/languagePreference.js";

test("restores the saved English language and falls back to Spanish for other values", () => {
	const previousWindow = globalThis.window;
	globalThis.window = { localStorage: { getItem: () => "en" } };
	assert.equal(readLanguagePreference(), "en");
	globalThis.window.localStorage.getItem = () => "fr";
	assert.equal(readLanguagePreference(), "es");
	globalThis.window = previousWindow;
});

test("saves the selected language and tolerates unavailable browser storage", () => {
	const previousWindow = globalThis.window;
	const saved = [];
	globalThis.window = { localStorage: { setItem: (...entry) => saved.push(entry) } };
	saveLanguagePreference("en");
	saveLanguagePreference("es");
	assert.deepEqual(saved, [["bizshore-home-language", "en"], ["bizshore-home-language", "es"]]);
	globalThis.window = { get localStorage() { throw new Error("storage disabled"); } };
	assert.equal(readLanguagePreference(), "es");
	assert.doesNotThrow(() => saveLanguagePreference("en"));
	globalThis.window = previousWindow;
});
