import assert from "node:assert/strict";
import test from "node:test";
import {
	contactFormUnavailableReason,
	isAllowedContactEndpoint,
} from "../src/services/contactEndpoint.js";

test("allows only HTTPS Formspree form endpoints", () => {
	assert.equal(isAllowedContactEndpoint("https://formspree.io/f/abc123"), true);
	assert.equal(isAllowedContactEndpoint("https://formspree.io/f/abc123/"), true);
});

test("rejects destinations and URL features that could redirect personal data", () => {
	for (const endpoint of [
		"http://formspree.io/f/abc123",
		"https://evil.example/f/abc123",
		"https://formspree.io.evil.example/f/abc123",
		"https://formspree.io@evil.example/f/abc123",
		"https://user:pass@formspree.io/f/abc123",
		"https://formspree.io:8443/f/abc123",
		"https://formspree.io/f/abc123?next=https://evil.example",
		"https://formspree.io/f/abc123#fragment",
		"https://formspree.io/anything/abc123",
		"https://formspree.io/f/abc-123",
		" https://formspree.io/f/abc123",
		"",
		null,
	]) {
		assert.equal(isAllowedContactEndpoint(endpoint), false, String(endpoint));
	}
});

test("keeps contact submissions disabled until privacy approval and a valid endpoint exist", () => {
	const endpoint = "https://formspree.io/f/abc123";
	assert.equal(
		contactFormUnavailableReason({ privacyApproved: false, endpoint }),
		"privacy-approval-required",
	);
	assert.equal(
		contactFormUnavailableReason({ privacyApproved: true, endpoint: "" }),
		"missing-endpoint",
	);
	assert.equal(
		contactFormUnavailableReason({ privacyApproved: true, endpoint: "https://evil.example/f/abc123" }),
		"invalid-endpoint",
	);
	assert.equal(contactFormUnavailableReason({ privacyApproved: true, endpoint }), null);
});
