# Portafolio · Cristian Vaca (DFIR / SOC)

Sitio estático: `index.html`, `styles.css`, `main.js`. Sin backend, sin base de datos, sin cookies.

## Editar contenido
Todo está al inicio de `main.js`:
- `CONTACT`: correo, GitHub, LinkedIn, TryHackMe y ruta al PDF de la hoja de vida (vacío = no se muestra).
- `PROJECTS`: cada proyecto con `status` (`ok` publicado, `wip` en curso, `plan` planeado), textos ES/EN, etiquetas y `link`.
- `PATHS`, `CERTS`, `SKILLS`: formación, certificaciones y herramientas.
Los textos fijos en inglés están en el objeto `EN`.

## Publicar en Cloudflare Pages (gratis, 24/7)
1. Crea un repositorio en GitHub (p. ej. `portfolio`) y sube estos archivos.
2. En Cloudflare: Workers & Pages → Create → Pages → Connect to Git → elige el repo.
3. Framework preset: **None**. Build command: vacío. Output directory: `/`.
4. Deploy. Queda en `https://<proyecto>.pages.dev`. Un dominio propio es opcional.

## Seguridad
- `_headers` aplica CSP estricta (solo scripts propios, sin estilos en línea), HSTS, anti-iframe, `nosniff`, `Referrer-Policy` y `Permissions-Policy`.
  Compruébalo en https://securityheaders.com y https://observatory.mozilla.org.
- No hay servidor que comprometer: lo que se protege son las cuentas. Activa 2FA (app o llave) en GitHub y Cloudflare.
- En GitHub: rama `main` protegida y Dependabot activado (aunque no hay dependencias).
- No publiques teléfono, dirección ni documento de identidad. Para el correo usa uno dedicado.
- Writeups: sin flags ni respuestas de rooms activos.
