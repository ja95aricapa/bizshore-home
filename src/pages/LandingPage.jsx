import { Link } from "react-router-dom";
import { routes } from "../config/routes";
import SeoHead from "../seo/SeoHead";

/** Renders the diagnosis landing page and routes its primary action to the web contact form.
 * @param {{ copy: object, lang: string }} props Localized page copy and the active language.
 * @returns {JSX.Element} Search metadata, diagnosis offer, contact action, and process steps.
 */
function LandingPage({ copy, lang }) {
	return (
		<>
			<SeoHead
				meta={{
					title: copy.seo.landing.title,
					description: copy.seo.landing.description,
					path: routes.landing,
					locale: lang === "es" ? "es_CO" : "en_US",
				}}
			/>

			<div className='landing-shell reveal-up'>
				<section className='landing-card'>
					<figure className='landing-media'>
						<img
							src='/images/ITPro-IT-Solution-Divi-Child-Theme-Image-27.jpg'
							width='1024'
							height='683'
							alt={lang === 'es' ? 'Consultoría personalizada para transformación digital' : 'Personalized consulting for digital transformation'}
							loading='lazy'
						/>
					</figure>

					<div className='landing-card-body'>
						<p className='badge landing-badge'>{copy.landing.eyebrow}</p>
						<h1>{copy.landing.title}</h1>
						<p className='page-subtitle'>{copy.landing.subtitle}</p>

						<ul className='landing-list'>
							{copy.landing.bullets.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>

						<div className='landing-actions'>
							<Link className='btn btn-primary' to={routes.contact}>
								{copy.landing.cta}
							</Link>
						</div>

						<p className='landing-note'>{copy.landing.disclaimer}</p>
					</div>
				</section>
			</div>

			<section className='section reveal-up delay-1'>
				<header className='section-heading'>
					<span className='section-eyebrow'>{copy.landing.processEyebrow}</span>
					<h2>{copy.landing.processTitle}</h2>
					<p className='page-subtitle'>{copy.landing.processIntro}</p>
				</header>

				<div className='process-grid'>
					{copy.landing.processSteps.map((step, index) => (
						<article key={step.title} className='process-step'>
							<span className='process-step-num' aria-hidden='true'>
								{String(index + 1).padStart(2, "0")}
							</span>
							<h3>{step.title}</h3>
							<p>{step.description}</p>
						</article>
					))}
				</div>
			</section>
		</>
	);
}

export default LandingPage;
