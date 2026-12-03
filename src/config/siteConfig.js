const FALLBACK_SITE_URL = "https://www.bizshore.net";
const buildEnv = import.meta.env ?? {};

export const siteConfig = {
	siteName: "BizShore Solutions SAS",
	defaultLocale: "es_CO",
	siteUrl: buildEnv.VITE_SITE_URL || FALLBACK_SITE_URL,
	defaultImage: "/og-image.svg",
	contactEmail: "contacto@bizshore.net",
	formspreeEndpoint: buildEnv.VITE_FORMSPREE_ENDPOINT || "",
	contactFormPrivacyApproved: buildEnv.VITE_CONTACT_FORM_PRIVACY_APPROVED === "true",
};
