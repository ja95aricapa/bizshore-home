# Arquitectura de BizShore Home

## Alcance

Home es un sitio informativo estático de React/Vite. El navegador descarga un
bundle versionado; no hay backend, base de datos ni estado de aplicación en el
servidor. Las variables `VITE_*` se incorporan al bundle y son públicas.

## Componentes y flujo

```mermaid
flowchart LR
  Visitor[Visitante] --> CF[Cloudflare]
  CF --> Tunnel[Cloudflare Tunnel]
  Tunnel --> Caddy[Caddy compartido en bizshore-platform]
  Caddy --> Current[Release estática current]
  Current --> Browser[React SPA / React Router]
  Browser --> Forms[Formspree opcional]
  Dev[Checkout bizshore-home] --> CI[bizshore-devops ci/build]
  CI --> Artifact[dist validado con SHA]
  Artifact --> Deploy[bizshore-devops CLI]
  Deploy --> Host[Importador estático restringido]
  Host --> Current
```

Cloudflare Tunnel y Caddy son capacidades compartidas, propiedad de
`bizshore-platform`. Los dominios `bizshore.net` y `www.bizshore.net` terminan
en el vhost de Home. El controlador `bizshore-devops` valida y transfiere solo
el artefacto estático de Home mediante la cuenta SSH restringida. Cada release
se conserva por SHA y el rollback cambia el enlace `current` a una release
retenida.

El formulario puede enviar a un endpoint público de Formspree configurado en
build. Sin endpoint, la página ofrece el envío por correo directo. Home no
almacena esos envíos ni los procesa en el host.

## Operación y límites

- **Logs de runtime (D23):** Home publica archivos estáticos y no tiene un
  proceso de servidor propio; los `console.log` de scripts de build son salida
  de CI, no telemetría de producción. El vhost actual de Home no habilita logs
  de acceso HTTP: la configuración global de Caddy emite sus propios eventos,
  pero no activa el registro de peticiones por sitio. Caddy, las métricas del
  borde y cualquier cambio de access logs pertenecen a `bizshore-platform`;
  hoy el tráfico de Home se observa con métricas, no con una línea por petición.
  Por eso D23 queda `not_verified` para Home y no se debe inferir cobertura de
  logs de acceso desde el contrato global de Caddy. Si Home incorpora SSR,
  backend o un worker, deberá declarar su fuente en `bizshore.logs.json` y
  validar D23 desde su CI.
- Local: `npm run lint` y `npm run build`; el controlador expone `bizshore-devops ci home`.
- Publicar: `bizshore-devops build home` y `bizshore-devops deploy home` desde un checkout
  limpio en `main` que coincida con GitHub.
- Revertir: `bizshore-devops rollback home <full-sha>` a una release estática retenida.
- Las rutas públicas, Caddy, Tunnel y monitores son cambios de plataforma y se
  gestionan en `bizshore-platform`.
- El bundle es regenerable; no hay datos productivos propios que requieran una
  base de datos o backup de aplicación. La disponibilidad depende de la capa
  compartida de entrada y del almacenamiento de releases.

Los comandos y sus gates están en [DEPLOY.md](DEPLOY.md); la propiedad de la
capa compartida está en el [control plane](https://github.com/ja95aricapa/bizshore-devops/blob/main/docs/CONTROL-PLANE.md).
