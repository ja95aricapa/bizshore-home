# Security review — bizshore-home

## Scope and exposure

This repository builds a static React/Vite public site. It has no application API, database, account system, payment
flow, AI model, administrator route, or file upload. The contact page sends user-entered name, email, message, and
consent to a configured Formspree endpoint; it is disabled unless the privacy approval flag and a narrowly validated
HTTPS Formspree endpoint are present.

## Controls verified in source

- `src/services/contactEndpoint.js` accepts only HTTPS `formspree.io/f/<id>` URLs with no credentials, port, query,
  or fragment. `contactService.js` omits browser credentials, applies a 15-second timeout, and returns a generic
  failure instead of exposing provider response details.
- Contact fields have browser-side required, type, and length constraints. A honeypot absorbs filled submissions.
  The consent checkbox is required in the UI. The policy approval flag remains false by default and is a build-time
  gate, not a server authorization control.
- React renders content as text; the source has no `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or upload handler.
  External links opened in a new tab use `rel="noreferrer"`.
- Since there is no server, IDOR, server-side RBAC, SQL injection, payment verification, brute-force login, and server
  side persistence recovery do not apply to this component. Abuse controls for the public form (rate limiting,
  spam filtering, retention and deletion) must be enforced by Formspree or a server-side form relay, not trusted to
  this static client.

## Residual items

- Before enabling Formspree, configure and verify the named endpoint, data controller, retention period, provider
  terms, and deletion process. The build flag is not proof of those external settings. No submission was sent in
  this review.
- The static app's effective CSP, security headers, Cloudflare rules, and dependency integrity are controlled by
  the shared platform and build pipeline; repository inspection cannot prove the deployed edge policy.
- Static source cannot keep a Formspree endpoint secret. The endpoint identifier must be treated as public and
  protected with provider-side spam/rate controls.

## Verification

Reviewed contact submission, endpoint validation, privacy gating, link handling, and React rendering paths. Local
test/build commands are recorded separately by CI; no production endpoint or user data was used for this review.
