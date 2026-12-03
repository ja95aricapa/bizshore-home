import { siteConfig } from "../config/siteConfig.js";
import { contactFormUnavailableReason } from "./contactEndpoint.js";

export async function submitContactForm(payload) {
	const unavailableReason = contactFormUnavailableReason({
		privacyApproved: siteConfig.contactFormPrivacyApproved,
		endpoint: siteConfig.formspreeEndpoint,
	});
	if (unavailableReason) {
		return {
			ok: false,
			reason: unavailableReason,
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
