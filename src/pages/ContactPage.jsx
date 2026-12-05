import { useEffect, useRef, useState } from "react";
import { routes } from "../config/routes";
import { siteConfig } from "../config/siteConfig";
import SeoHead from "../seo/SeoHead";
import { contactFormUnavailableReason } from "../services/contactEndpoint";
import { submitContactForm } from "../services/contactService";

/** Renders the public contact form and keeps submission feedback in the user's focus context.
 * @param {{ copy: object, lang: string }} props Localized page copy and active language.
 * @returns {JSX.Element} Contact page content.
 */
function ContactPage({ copy, lang }) {
	const [status, setStatus] = useState("idle");
	const statusMessageRef = useRef(null);
	const formUnavailableReason = contactFormUnavailableReason({
		privacyApproved: siteConfig.contactFormPrivacyApproved,
		endpoint: siteConfig.formspreeEndpoint,
	});

	useEffect(() => {
		if (["success", "missing-endpoint", "invalid-endpoint", "request-failed"].includes(status)) {
			statusMessageRef.current?.focus();
		}
	}, [status]);

	const handleSubmit = async (event) => {
		event.preventDefault();
		const form = event.currentTarget;

		if (status === "submitting" || !form.reportValidity()) {
			return;
		}

		if (formUnavailableReason) {
			setStatus(formUnavailableReason);
			return;
		}

		const formData = new FormData(form);
		const honeypot = String(formData.get("_gotcha") || "");

		if (honeypot.trim().length > 0) {
			setStatus("success");
			form.reset();
			return;
		}

		const payload = {
			name: formData.get("name"),
			email: formData.get("email"),
			message: formData.get("message"),
			source: "bizshore-home-contact-page",
			privacy_consent: formData.get("privacy_consent") === "on",
			_gotcha: honeypot,
		};

		setStatus("submitting");
		const result = await submitContactForm(payload);

		if (result.ok) {
			setStatus("success");
			form.reset();
			return;
		}

		setStatus(result.reason);
	};

	return (
		<>
			<SeoHead
				meta={{
					title: copy.seo.contact.title,
					description: copy.seo.contact.description,
					path: routes.contact,
					locale: lang === "es" ? "es_CO" : "en_US",
				}}
			/>

			<section className='page-hero reveal-up'>
				<div className='page-hero-copy'>
					<span className='page-hero-eyebrow'>{copy.contact.eyebrow}</span>
					<h1>{copy.contact.title}</h1>
					<p className='page-subtitle'>{copy.contact.subtitle}</p>
				</div>
			</section>

			<section className='section reveal-up delay-1'>
				<div className='contact-layout'>
					<aside className='contact-card'>
						<figure className='contact-media'>
							<img
								src='/images/ITPro-IT-Solution-Divi-Child-Theme-Image-19.jpg'
								width='1024'
								height='683'
								alt={lang === 'es' ? 'Equipo de BizShore colaborando en una oficina' : 'BizShore team collaborating in an office'}
								loading='lazy'
							/>
						</figure>

						<header className='contact-card-head'>
							<span className='contact-card-eyebrow'>
								{copy.contact.cardEyebrow}
							</span>
							<h3>BizShore Solutions SAS</h3>
						</header>

						<ul className='contact-list'>
							{copy.contact.details.map((detail) => (
								<li key={detail.label}>
									<span className='contact-list-label'>{detail.label}</span>
									{detail.href ? (
										<a
											href={detail.href}
											target={
												detail.href.startsWith("http") ? "_blank" : undefined
											}
											rel={
												detail.href.startsWith("http") ? "noreferrer" : undefined
											}
										>
											{detail.value}
										</a>
									) : (
										<strong>{detail.value}</strong>
									)}
								</li>
							))}
						</ul>
					</aside>

					<form className='contact-form' onSubmit={handleSubmit} aria-busy={status === "submitting"}>
						<header className='contact-form-head'>
							<span className='contact-form-eyebrow'>
								{copy.contact.form.eyebrow}
							</span>
							<h3>{copy.contact.form.title}</h3>
							<p className='contact-form-intro'>{copy.contact.form.intro}</p>
						</header>
						{formUnavailableReason && (
							<div className='form-state form-warning' role='status'>
								<p>{formUnavailableReason === "privacy-approval-required"
									? copy.contact.form.privacyApprovalMissing
									: formUnavailableReason === "invalid-endpoint"
										? copy.contact.form.endpointInvalid
										: copy.contact.form.endpointMissing}</p>
								<a href={`mailto:${siteConfig.contactEmail}`}>
									{copy.contact.form.directEmail}
								</a>
							</div>
						)}

						<div className='form-row'>
							<div className='form-field'>
								<label htmlFor='name'>{copy.contact.form.name}</label>
								<input
									id='name'
									name='name'
									type='text'
									autoComplete='name'
									maxLength={120}
									placeholder={copy.contact.form.namePlaceholder}
								disabled={Boolean(formUnavailableReason) || status === "submitting"}
									required
								/>
							</div>
							<div className='form-field'>
								<label htmlFor='email'>{copy.contact.form.email}</label>
								<input
									id='email'
									name='email'
									type='email'
									autoComplete='email'
									maxLength={254}
									placeholder={copy.contact.form.emailPlaceholder}
								disabled={Boolean(formUnavailableReason) || status === "submitting"}
									required
								/>
							</div>
						</div>

						<div className='form-field'>
							<label htmlFor='message'>{copy.contact.form.message}</label>
							<textarea
								id='message'
								name='message'
								rows='5'
								maxLength={5000}
								placeholder={copy.contact.form.messagePlaceholder}
							disabled={Boolean(formUnavailableReason) || status === "submitting"}
								required
							/>
						</div>

						<input
							className='hidden-field'
							type='text'
							name='_gotcha'
							tabIndex='-1'
							autoComplete='off'
							aria-hidden='true'
							disabled={Boolean(formUnavailableReason) || status === "submitting"}
						/>

						<div className='privacy-consent'>
							<input id='privacy-consent' type='checkbox' name='privacy_consent' disabled={Boolean(formUnavailableReason) || status === "submitting"} required />
							<span>
								<label htmlFor='privacy-consent'>
									{lang === "es" ? "Autorizo el tratamiento de mis datos para atender esta consulta y confirmo que leí el" : "I authorize the use of my data to respond to this inquiry and confirm that I have read the"}
								</label>{" "}
								<a href='/privacidad'>{lang === "es" ? "aviso de privacidad" : "privacy notice"}</a>.
							</span>
						</div>

						<div className='form-actions'>
							<button
								type='submit'
								className='btn btn-primary'
								disabled={Boolean(formUnavailableReason) || status === "submitting"}
							>
								{status === "submitting"
									? copy.contact.form.submitting
									: copy.contact.form.submit}
							</button>
							<p className='form-note'>{copy.contact.form.note}</p>
						</div>
						{status === "submitting" && (
							<p className='form-state form-submitting' role='status'>
								{copy.contact.form.submitting}
							</p>
						)}

						{status === "success" && (
							<p ref={statusMessageRef} className='form-state form-success' role='status' tabIndex={-1}>
								{copy.contact.form.success}
							</p>
						)}
						{status === "missing-endpoint" && (
							<p ref={statusMessageRef} className='form-state form-warning' role='status' tabIndex={-1}>
								{copy.contact.form.endpointMissing}
							</p>
						)}
						{status === "invalid-endpoint" && (
							<p ref={statusMessageRef} className='form-state form-warning' role='status' tabIndex={-1}>
								{copy.contact.form.endpointInvalid}
							</p>
						)}
						{status === "request-failed" && (
							<p ref={statusMessageRef} className='form-state form-error' role='alert' tabIndex={-1}>
								{copy.contact.form.error}
							</p>
						)}

						{(status === "missing-endpoint" || status === "invalid-endpoint" || status === "request-failed") && (
							<a
								className='btn btn-ghost'
								href={`mailto:${siteConfig.contactEmail}`}
							>
								{copy.contact.form.directEmail}
							</a>
						)}
					</form>
				</div>
			</section>
		</>
	);
}

export default ContactPage;
