# BizShore Home Site

Sitio web corporativo informativo para BizShore Solutions SAS, desarrollado con React y Vite.

## Arquitectura e integración BizShore

Home es una SPA estática: React y React Router producen `dist/`, que el
controlador `bizshore` publica como una release identificada por SHA. No tiene
API propia ni datos de runtime. Cloudflare Tunnel lleva `bizshore.net` y
`www.bizshore.net` al Caddy compartido de `bizshore-platform`, que sirve el
symlink `current` del sitio. Las rutas, TLS y servicios compartidos pertenecen
a `bizshore-platform`; build, publicación y rollback pertenecen a
[`bizshore-devops`](https://github.com/ja95aricapa/bizshore-devops).

Consulta [arquitectura y límites](ARCHITECTURE.md), [publicación y rollback](DEPLOY.md)
y el [contrato de lifecycle de BizShore](https://github.com/ja95aricapa/bizshore-devops/blob/main/docs/LIFECYCLE.md).

## Requisitos

- Node.js 20+
- npm 10+

## Ejecutar localmente

1. Instala dependencias:

   npm install

2. Crea el archivo de entorno local ignorado por Git:

   cp .env.example .env

3. Ejecuta en desarrollo:

   npm run dev

## Variables de entorno

- VITE_SITE_URL: URL publica del sitio (ejemplo: <https://www.bizshore.net>)
- VITE_FORMSPREE_ENDPOINT: endpoint de Formspree para el formulario de contacto
- VITE_CONTACT_FORM_PRIVACY_APPROVED: debe ser `true` solo después de confirmar y publicar el aviso, los plazos de conservación y las condiciones del proveedor

El formulario queda deshabilitado y ofrece correo directo si falta el endpoint o el indicador de aprobación legal no es exactamente `true`.
El cliente solo envía datos a una URL HTTPS con formato `https://formspree.io/f/<id>`; una URL distinta
se rechaza sin transmitir el formulario. El identificador no es secreto y la URL queda pública en el bundle.
El formulario usa el campo `_gotcha` de Formspree como honeypot y validacion nativa del navegador; limita
el spam automatizado basico, pero la restriccion del dominio de origen y los filtros avanzados se configuran
en el panel del formulario de Formspree.
El formulario requiere consentimiento explícito y enlaza `/privacidad`. Revisa
[`docs/PRIVACIDAD-VALIDACION-PENDIENTE.md`](docs/PRIVACIDAD-VALIDACION-PENDIENTE.md) antes de publicar:
la empresa debe confirmar los datos del responsable, los plazos y las condiciones del proveedor. El indicador de aprobación no reemplaza esa revisión ni completa los datos faltantes.
Estas variables son configuración pública de compilación, no secretos. El
despliegue publica solo el bundle estático; el servidor no requiere ni lee un
`.env` para servirlo. Si se mantiene una copia privada de `.env` en el host, es
solo referencia de recuperación para reconstruir `dist/`; mantén sus valores de
compilación de producción iguales a los del `.env` local.

La copia host-side de `.env` solo sirve como referencia para reconstruir el
bundle: ni Caddy ni el publicador estático la leen al servir la release. Los
valores `VITE_*` se incorporan al JavaScript de `dist/` y son públicos. El
inventario de nombres, consumidores y estado de compilación está en
`bizshore-platform/ops/VARIABLES-HOME.md`.

## Calidad

- Lint: npm run lint
- Pruebas unitarias: npm test
- Build: npm run build

## Despliegue

Bizshore Home publica únicamente el bundle estático `dist/` mediante el CLI
local `bizshore` de `bizshore-devops`; un `git push` no despliega el sitio.
GitHub se conserva como remoto de código, sin Actions ni Releases en el flujo
de publicación. El procedimiento está en [DEPLOY.md](DEPLOY.md) y en el
backlog de la plataforma. La configuración compartida de Caddy, Cloudflare
Tunnel y demás aplicaciones pertenece a `bizshore-platform`.

## SEO e indexacion

El proyecto incluye:

- SEO por pagina (title, description, og, twitter, canonical, robots meta)
- Sitemap en public/sitemap.xml
- Robots en public/robots.txt
- Archivo para indexadores LLM en public/llms.txt
- Imagen OG por defecto en public/og-image.svg

## Rutas

- /
- /servicios
- /contactenos
- /privacidad
- /servicios/diagnostico-software (ruta publica no visible en menu)
