import assert from "node:assert/strict";
import test from "node:test";
import { siteConfig } from "../src/config/siteConfig.js";
import { submitContactForm } from "../src/services/contactService.js";

test("does not transmit contact data until the privacy gate is approved", async () => {
	const previousEndpoint = siteConfig.formspreeEndpoint;
	const previousApproval = siteConfig.contactFormPrivacyApproved;
	const previousFetch = globalThis.fetch;
	let requests = 0;
	siteConfig.formspreeEndpoint = "https://formspree.io/f/abc123";
	siteConfig.contactFormPrivacyApproved = false;
	globalThis.fetch = async () => {
		requests += 1;
		return { ok: true };
	};

	try {
		const result = await submitContactForm({ name: "Test", email: "test@example.com" });
		assert.deepEqual(result, { ok: false, reason: "privacy-approval-required" });
		assert.equal(requests, 0);
	} finally {
		siteConfig.formspreeEndpoint = previousEndpoint;
		siteConfig.contactFormPrivacyApproved = previousApproval;
		globalThis.fetch = previousFetch;
	}
});

test("sends only to the validated Formspree endpoint after approval", async () => {
	const previousEndpoint = siteConfig.formspreeEndpoint;
	const previousApproval = siteConfig.contactFormPrivacyApproved;
	const previousFetch = globalThis.fetch;
	let request;
	siteConfig.formspreeEndpoint = "https://formspree.io/f/abc123";
	siteConfig.contactFormPrivacyApproved = true;
	globalThis.fetch = async (url, options) => {
		request = { url, options };
		return { ok: true };
	};
	const payload = { name: "Test", privacy_consent: true };

	try {
		assert.deepEqual(await submitContactForm(payload), { ok: true });
		assert.equal(request.url, "https://formspree.io/f/abc123");
		assert.equal(request.options.credentials, "omit");
		assert.deepEqual(JSON.parse(request.options.body), payload);
	} finally {
		siteConfig.formspreeEndpoint = previousEndpoint;
		siteConfig.contactFormPrivacyApproved = previousApproval;
		globalThis.fetch = previousFetch;
	}
});
