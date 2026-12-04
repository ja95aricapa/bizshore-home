import { NavLink, Outlet } from "react-router-dom";
import { routes } from "../config/routes";
import { siteConfig } from "../config/siteConfig";

const currentYear = new Date().getFullYear();

function SiteLayout({ lang, setLang, copy }) {
	return (
		<div className='site-shell'>
			<a className='skip-link' href='#main-content'>
				{lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
			</a>
			<header className='site-header'>
				<div className='brand-wrap'>
					<p className='eyebrow'>{copy.location}</p>
					<NavLink className='brand' to={routes.home}>
						<span className='brand-dot' aria-hidden='true' />
						{copy.brand}
					</NavLink>
				</div>

				<div className='header-actions'>
					<nav aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}>
						<ul className='menu'>
							<li>
								<NavLink to={routes.home} end>
									{copy.nav.home}
								</NavLink>
							</li>
							<li>
								<NavLink to={routes.services}>{copy.nav.services}</NavLink>
							</li>
							<li>
								<NavLink to={routes.contact}>{copy.nav.contact}</NavLink>
							</li>
						</ul>
					</nav>

					<button
						type='button'
						className='lang-toggle'
						onClick={() => setLang(lang === "es" ? "en" : "es")}
						aria-label={lang === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish"}
					>
						<span lang={lang === "es" ? "en" : "es"}>{lang === "es" ? "EN" : "ES"}</span>
					</button>
				</div>
			</header>

			<main id='main-content' tabIndex='-1'>
				<Outlet />
			</main>

			<footer className='site-footer'>
				<div className='footer-grid'>
					<div className='footer-brand'>
						<h4>{copy.brand}</h4>
						<p>{copy.footer.tagline}</p>
					</div>

					<div className='footer-col'>
						<h5>{copy.footer.navTitle}</h5>
						<ul>
							<li>
								<NavLink to={routes.home}>{copy.nav.home}</NavLink>
							</li>
							<li>
								<NavLink to={routes.services}>{copy.nav.services}</NavLink>
							</li>
							<li>
								<NavLink to={routes.contact}>{copy.nav.contact}</NavLink>
							</li>
							<li>
								<NavLink to={routes.privacy}>{copy.nav.privacy}</NavLink>
							</li>
						</ul>
					</div>

					<div className='footer-col'>
						<h5>{copy.footer.contactTitle}</h5>
						<ul>
							<li>
								<a href={`mailto:${siteConfig.contactEmail}`}>
									{siteConfig.contactEmail}
								</a>
							</li>
							<li>
								<a href='tel:+573187519090'>+57 318 751 9090</a>
							</li>
							<li>{copy.location}</li>
						</ul>
					</div>
				</div>

				<div className='footer-bottom'>
					<span>
						© {currentYear} {copy.brand}. {copy.footer.rights}
					</span>
					<nav className='footer-social' aria-label={lang === 'es' ? 'Canales de contacto' : 'Contact options'}>
						<a href={`mailto:${siteConfig.contactEmail}`}>
							Email
						</a>
						<a href='tel:+573187519090'>
							{lang === 'es' ? 'Teléfono' : 'Phone'}
						</a>
						<a
							href={`https://wa.me/573187519090`}
							target='_blank'
							rel='noreferrer'
						>
							WhatsApp
						</a>
					</nav>
				</div>
			</footer>
		</div>
	);
}

export default SiteLayout;
