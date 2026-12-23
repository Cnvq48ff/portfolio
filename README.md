# Portafolio · Cristian Vaca (SOC / DFIR)

Sitio estático publicado en https://vacadfir.dpdns.org (Cloudflare Pages, despliegue automático desde `main`).

## Editar contenido
Todo el contenido está al inicio de `main.js`:
- `CONTACT`: correo, LinkedIn, GitHub, TryHackMe, LetsDefend y PDF de la hoja de vida. Vacío = no se muestra.
- `FEATURE`: el caso destacado (pregunta, método, hallazgo, por qué importa).
- `CASES`: registro de casos. `status`: done, live, wip, plan. `kind`: lab, own, academic, work.
- `PATHS`, `CERTS` (con `verify` = enlace público de verificación), `TIMELINE`, `TOOLS`.
- Los textos fijos en inglés están en `EN`; los de la interfaz en `UI`.

## Publicar
`./publicar.sh` (commit + push). Cloudflare despliega en menos de un minuto.

## Diseño
Concepto: fuente de luz alterna (ALS) de laboratorio forense. Dos temas: rojo y negro (por defecto) y azul y negro, con el botón junto al de idioma (se recuerda en el navegador; `theme.js` lo aplica antes de pintar). Ámbar = solo lo que está en curso.
Tipografías Archivo y Literata alojadas en `fonts/` (SIL Open Font License).

## Seguridad
- `_headers`: CSP estricta (solo recursos del propio sitio y el contador de visitas, sin estilos ni scripts en línea), HSTS, anti-iframe, nosniff, Referrer-Policy, Permissions-Policy.
- Sin fuentes externas, cookies ni rastreo. Solo un contador propio que suma visitas por día, sin datos de quien entra.
- No publicar teléfono, dirección, documento de identidad, ni respuestas o flags de plataformas de entrenamiento.

## Licencia
El código está bajo la [licencia MIT](LICENSE): puedes usarlo, modificarlo y compartirlo si conservas el aviso de derechos y el texto de la licencia. Se entrega sin garantía.

La licencia **no** cubre mis datos personales, los textos sobre mi formación y mi trabajo, ni la imagen `og-image.jpg`: si reutilizas el sitio, cámbialos por los tuyos.
Las letras Archivo y Literata tienen su propia licencia, la SIL Open Font License ([Archivo](fonts/OFL-Archivo.txt), [Literata](fonts/OFL-Literata.txt)).
