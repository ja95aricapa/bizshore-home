const FORMSPREE_ENDPOINT = /^\/f\/[A-Za-z0-9]+\/?$/;

export function isAllowedContactEndpoint(value) {
	if (typeof value !== "string" || value.trim() !== value || value.length > 200) {
		return false;
	}

	try {
		const endpoint = new URL(value);
		return (
			endpoint.protocol === "https:" &&
			endpoint.hostname === "formspree.io" &&
			endpoint.port === "" &&
			endpoint.username === "" &&
			endpoint.password === "" &&
			endpoint.search === "" &&
			endpoint.hash === "" &&
			FORMSPREE_ENDPOINT.test(endpoint.pathname)
		);
	} catch {
		return false;
	}
}
