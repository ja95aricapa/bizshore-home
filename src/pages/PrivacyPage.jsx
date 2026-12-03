import SeoHead from "../seo/SeoHead";

const copy = {
	es: {
		title: "Aviso de privacidad",
		intro: "BizShore Solutions SAS trata los datos que envías por este sitio para responder tu consulta y dar seguimiento a la conversación que inicies.",
		sections: [
			["Responsable y contacto", "El responsable indicado en este sitio es BizShore Solutions SAS, con domicilio informado en Cali, Valle del Cauca, Colombia. Para consultas, actualización, corrección o reclamos sobre tus datos, escribe a contacto@bizshore.net e indica el correo usado en el formulario."],
			["Datos y finalidad", "El formulario solicita nombre, correo electrónico y mensaje. Se usan para identificarte, responder la solicitud y mantener el seguimiento relacionado con ella. No envíes datos sensibles, financieros ni información de terceros que no sea necesaria."],
			["Envío y conservación", "Cuando el formulario está habilitado, los datos se transmiten al servicio Formspree configurado para recibir consultas. También puedes contactar directamente por correo o teléfono. La información se conserva durante el tiempo necesario para atender y documentar la solicitud y luego se elimina, salvo que una obligación legal exija conservarla por más tiempo. La empresa debe confirmar y publicar los plazos concretos y las condiciones del proveedor antes de activar el formulario."],
			["Tus derechos", "Puedes solicitar conocer, actualizar o corregir tus datos, pedir evidencia de la autorización, conocer el uso dado a la información o presentar un reclamo por los canales indicados. La autorización puede revocarse y la supresión solicitarse cuando proceda conforme a la normativa aplicable."],
			["Servicios externos", "El sitio carga tipografías desde Google Fonts. Al visitar las páginas, tu navegador puede conectarse a Google para descargar esos recursos. Este sitio no incorpora herramientas propias de analítica o publicidad en el código revisado."],
		],
		updated: "Borrador de trabajo actualizado el 2 de diciembre de 2026. Requiere validación de la empresa antes de publicar.",
	},
	en: {
		title: "Privacy notice",
		intro: "BizShore Solutions SAS uses the information you submit through this site to answer your inquiry and follow up on the conversation you start.",
		sections: [
			["Controller and contact", "The controller identified on this site is BizShore Solutions SAS, with its stated address in Cali, Valle del Cauca, Colombia. For questions, access, correction, updates, or complaints about your data, write to contacto@bizshore.net and include the email address used in the form."],
			["Data and purpose", "The form asks for your name, email address, and message. They are used to identify you, answer your request, and follow up on it. Do not submit sensitive, financial, or unnecessary third-party information."],
			["Transfers and retention", "When the form is enabled, your data is sent to the configured Formspree service for receiving inquiries. You can also contact us directly by email or phone. Information is kept as long as necessary to handle and document the inquiry, then deleted unless a legal obligation requires longer retention. The company must confirm and publish specific retention periods and provider terms before enabling the form."],
			["Your rights", "You may request access to, correction or updates of your data, evidence of authorization, information about its use, or submit a complaint through the contact channel above. You may withdraw authorization or request deletion where applicable under the governing law."],
			["External services", "The site loads typefaces from Google Fonts. Your browser may connect to Google to download those resources. The reviewed source does not include first-party analytics or advertising tools."],
		],
		updated: "Working draft updated December 2, 2026. Company review is required before publication.",
	},
};

export default function PrivacyPage({ lang }) {
	const page = copy[lang] ?? copy.es;
	return (
		<>
			<SeoHead meta={{ title: page.title, description: page.intro, path: "/privacidad", locale: lang === "es" ? "es_CO" : "en_US" }} />
			<section className='page-hero'>
				<div className='page-hero-copy'>
					<span className='page-hero-eyebrow'>{lang === "es" ? "Datos personales" : "Personal data"}</span>
					<h1>{page.title}</h1>
					<p className='page-subtitle'>{page.intro}</p>
				</div>
			</section>
			<section className='section legal-document'>
				{page.sections.map(([heading, body]) => <article key={heading}>
					<h2>{heading}</h2>
					<p>{body}</p>
				</article>)}
				<p className='legal-document-note'>{page.updated}</p>
			</section>
		</>
	);
}
