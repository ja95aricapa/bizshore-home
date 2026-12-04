const LANGUAGE_STORAGE_KEY = "bizshore-home-language";

/** Restore the visitor's language choice without making storage availability a requirement. */
export function readLanguagePreference() {
	try {
		return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en" ? "en" : "es";
	} catch {
		return "es";
	}
}

/** Persist an explicit language choice when browser storage is available. */
export function saveLanguagePreference(language) {
	try {
		window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language === "en" ? "en" : "es");
	} catch {
		// The current page can still use the selected language until it is closed.
	}
}
