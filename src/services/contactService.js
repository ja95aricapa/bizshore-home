import { siteConfig } from "../config/siteConfig";
import { isAllowedContactEndpoint } from "./contactEndpoint";

export async function submitContactForm(payload) {
	if (!siteConfig.formspreeEndpoint) {
		return {
			ok: false,
			reason: "missing-endpoint",
		};
	}
	if (!isAllowedContactEndpoint(siteConfig.formspreeEndpoint)) {
		return {
			ok: false,
			reason: "invalid-endpoint",
		};
	}

	let response;
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 15_000);
	try {
		response = await fetch(siteConfig.formspreeEndpoint, {
			method: "POST",
			credentials: "omit",
			signal: controller.signal,
			headers: {
				Accept: "application/json",
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});
	} catch {
		return {
			ok: false,
			reason: "request-failed",
		};
	} finally {
		clearTimeout(timeout);
	}

	if (!response.ok) {
		return {
			ok: false,
			reason: "request-failed",
		};
	}

	return {
		ok: true,
	};
}
