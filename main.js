{
  /* ======================= DATOS QUE EDITAS TÚ =======================
     Deja vacío lo que no quieras mostrar. Nunca pongas teléfono, dirección
     ni documento de identidad: este sitio es público. */
  const CONTACT = {
    email: "cnvq3036@proton.me",
    linkedin: "https://www.linkedin.com/in/cristian-vaca-quiroga-44b29a3a4",
    github: "https://github.com/Cnvq48ff",
    githubNote: { es: "Hack It Sec, cuenta de contenido de ciberseguridad que fundé", en: "Hack It Sec, the cybersecurity content account I founded" },
    telegram: "",                               // "https://t.me/usuario" (sin mostrar el número)
    signal: "",                                 // enlace de nombre de usuario de Signal (sin mostrar el número)
    tryhackme: "",                              // perfil público de TryHackMe
    letsdefend: "",                             // perfil público de LetsDefend
    cv: "",                                     // PDF dentro del sitio, p. ej. "cv-cristian-vaca.pdf"
  };

  /* Estados: done = finalizado · live = en uso · wip = en curso · plan = planeado
     kind: lab (laboratorio autorizado) · own (proyecto propio) · academic (académico) · work (laboral) */
  const FEATURE = {
    status: "done", kind: "academic", year: "2026",
    es: {
      t: "Preservación y validación probatoria de la evidencia digital en fraudes por suplantación en Colombia",
      sum: "Trabajo de grado (documento investigativo en normas APA) de la Tecnología en Criminalística, Universidad Sergio Arboleda.",
      q: "¿Se preservó la evidencia digital de forma que pudiera probar el fraude ante una autoridad?",
      how: "Revisión documental de tres casos públicos: la Sentencia T-360 de 2022, consultas de la Liga de Consumidores UPB Montería (2019–2021) y un estudio del sector telecomunicaciones (Beltrán Meléndez et al., 2024), contrastados con la Ley 527 de 1999, la Ley 2157 de 2021 y la Ley 2573 de 2026.",
      found: "En ningún caso se documentaron hashes, imágenes forenses ni cadena de custodia, y la coincidencia biométrica por sí sola no bastó para probar la autenticidad.",
      why: "Muestra el hueco entre la técnica y el proceso legal, que es justo donde un analista con formación en criminalística aporta.",
    },
    en: {
      t: "Preservation and evidentiary validation of digital evidence in identity-theft fraud in Colombia",
      sum: "Degree research paper (APA style) for the Criminalistics Technology program at Universidad Sergio Arboleda.",
      q: "Was the digital evidence preserved in a way that could prove the fraud before an authority?",
      how: "Document review of three public cases: Constitutional Court ruling T-360/2022, consumer-league queries at UPB Montería (2019–2021) and a telecom-sector study (Beltrán Meléndez et al., 2024), checked against Laws 527/1999, 2157/2021 and 2573/2026.",
      found: "No case documented hashes, forensic images or chain of custody, and a biometric match alone did not prove authenticity.",
      why: "It exposes the gap between technique and legal process, which is exactly where an analyst trained in criminalistics adds value.",
    },
    tools: [{ es: "Revisión documental", en: "Document review" }, { es: "Prueba electrónica", en: "Electronic evidence" }, { es: "Cadena de custodia", en: "Chain of custody" }, "APA"],
    link: "",
  };

  /* Proyecto principal: bloque con imagen, antes del trabajo de grado */
  const SHOW = {
    status: "live", kind: "own", year: "2026",
    es: { t: "Pilas con eso", sum: "Página gratuita que revisa mensajes sospechosos en Colombia.", d: "Pegas un mensaje o un enlace y muestra qué parece fraude o extorsión, incluso una letra cirílica escondida en la dirección de un banco. Las reglas corren en el navegador. La opinión de la IA es opcional, recibe el texto enmascarado y no puede bajar un riesgo.", d2: "Incluye Anzuelo, una herramienta de consola que saca IOCs de correos y SMS y los relaciona con MITRE ATT&CK.", alt: "Mensaje falso de un banco bajo una luz violeta. Brillan la amenaza de bloqueo, la petición de datos y el enlace, con una letra «o» marcada aparte." },
    en: { t: "Pilas con eso", sum: "A free site that checks suspicious messages in Colombia.", d: "Paste a message or link and it shows what looks like fraud or extortion, even a Cyrillic letter hidden in a bank's address. The rules run in the browser. The AI opinion is optional, gets masked text and can never lower a risk.", d2: "It includes Anzuelo, a command-line tool that extracts IOCs from emails and texts and maps them to MITRE ATT&CK.", alt: "A fake bank text under violet light. The threat, the request for data and the link glow, with one letter o marked on its own." },
    tools: ["JavaScript", "Python", "MITRE ATT&CK", "OWASP LLM Top 10", "Cloudflare Workers"],
    img: "pilas-con-eso.webp", lamp: true, link: "https://pilasconeso.pages.dev", repo: "https://github.com/Cnvq48ff/anzuelo",
  };

  const CASES = [
    {
      tag: "soc", status: "wip", kind: "lab",
      es: { t: "Investigaciones de alertas en LetsDefend", d: "Alertas simuladas de un SOC resueltas de principio a fin: SOC138 (archivo XLS sospechoso), análisis dinámico de malware, documentos maliciosos y el reto MSHTML. Cada una cierra con veredicto, IOCs y decisión de escalar o no." },
      en: { t: "Alert investigations on LetsDefend", d: "Simulated SOC alerts worked end to end: SOC138 (suspicious XLS file), dynamic malware analysis, malicious documents and the MSHTML challenge. Each ends with a verdict, IOCs and an escalate-or-close decision." },
      tools: ["Triage", { es: "Análisis de malware", en: "Malware analysis" }, "IOCs", "MITRE ATT&CK"], link: "",
    },
    {
      tag: "soc", status: "wip", kind: "lab",
      es: { t: "Notas de investigación SOC Level 1", d: "Ruta SAL1 de TryHackMe: EDR, SIEM, Splunk, triage y reporte de alertas. Publico la metodología con ejemplos propios, nunca respuestas ni flags." },
      en: { t: "SOC Level 1 investigation notes", d: "TryHackMe's SAL1 path: EDR, SIEM, Splunk, alert triage and reporting. I publish the method with my own examples, never answers or flags." },
      tools: ["Splunk", "SPL", "EDR", "SIEM"], link: "",
    },
    {
      tag: "tools", status: "live", kind: "own",
      es: { t: "Importador de cursos a Obsidian", d: "Userscript que convierte rooms de TryHackMe y lecciones de LetsDefend y HTB Academy en notas Markdown con metadatos e imágenes locales, y solo adjunta la captura de las respuestas cuando todas están correctas." },
      en: { t: "Course-to-Obsidian importer", d: "Userscript that turns TryHackMe rooms and LetsDefend / HTB Academy lessons into Markdown notes with metadata and local images, attaching the answers screenshot only once every answer is correct." },
      tools: ["JavaScript", "REST API", "Markdown"], link: "",
    },
    {
      tag: "tools", status: "live", kind: "own",
      es: { t: "Guías de Hack It", d: "Guías gratis y paso a paso de mi canal de ciberseguridad en español: reconocer enlaces falsos, crear contraseñas fuertes, proteger un servidor SSH y usar CyberChef, entre otras." },
      en: { t: "Hack It guides", d: "Free step-by-step guides from my Spanish-language cybersecurity channel: spotting fake links, creating strong passwords, hardening an SSH server and using CyberChef, among others." },
      tools: [{ es: "Divulgación", en: "Security awareness" }, { es: "Defensa", en: "Defense" }, "GitHub Pages"], link: "https://hackitsec.github.io",
    },
    {
      tag: "tools", status: "live", kind: "own",
      es: { t: "Simulacros de inglés tipo iTEP", d: "Quince exámenes de práctica no oficiales con calificación automática. Gramática, lectura y escucha se califican en el navegador; escritura y habla, con un modelo de IA en la nube." },
      en: { t: "iTEP-style English practice tests", d: "Fifteen unofficial practice exams with automatic grading. Grammar, reading and listening are graded in the browser; writing and speaking by a cloud AI model." },
      tools: ["JavaScript", "TypeScript", "Cloudflare Workers", "Whisper"], link: "https://cnvq48ff.github.io/itep-simulacros/",
    },
    {
      tag: "infra", status: "live", kind: "own",
      es: { t: "Homelab con superficie de ataque mínima", d: "NAS con OpenMediaVault, Docker y Syncthing, y servicios en un Android con Termux supervisados por runit. Nada queda expuesto a internet: acceso remoto solo por VPN, firewall limitado a la red local y paneles con token, PIN y límite de intentos." },
      en: { t: "Homelab with a minimal attack surface", d: "NAS on OpenMediaVault with Docker and Syncthing, plus services on an Android phone with Termux supervised by runit. Nothing is exposed to the internet: remote access only over VPN, firewall scoped to the LAN, and panels protected with a token, PIN and attempt limits." },
      tools: ["Linux", "UFW", "VPN", "Docker", "runit"], link: "",
    },
    {
      tag: "infra", status: "live", kind: "own",
      es: { t: "Este sitio", d: "Sitio estático sin dependencias de terceros, con política de seguridad de contenido estricta, HSTS, bloqueo de iframes y DNS y certificado gestionados en Cloudflare. Se despliega solo desde GitHub." },
      en: { t: "This website", d: "Static site with no third-party dependencies, a strict content security policy, HSTS, iframe blocking, and DNS and certificate managed on Cloudflare. It deploys automatically from GitHub." },
      tools: ["CSP", "HSTS", "Cloudflare Pages", "Git"], link: "https://github.com/Cnvq48ff/portfolio",
    },
    {
      tag: "dfir", status: "plan", kind: "lab",
      es: { t: "Caso DFIR completo sobre un dataset público", d: "Imagen de disco en Autopsy, memoria en Volatility, línea de tiempo, IOCs e informe pericial en español con registro de custodia y lo que la evidencia no permite afirmar." },
      en: { t: "Full DFIR case on a public dataset", d: "Disk image in Autopsy, memory in Volatility, timeline, IOCs and a forensic report in Spanish with a custody log and what the evidence cannot establish." },
      tools: ["Autopsy", "Volatility", "FTK Imager"], link: "",
    },
    {
      tag: "soc", status: "plan", kind: "lab",
      es: { t: "Laboratorio de detección con Wazuh y Sysmon", d: "Endpoint Windows enviando eventos de Sysmon a Wazuh, ataques controlados desde Kali y cada detección documentada con su técnica ATT&CK, sus falsos positivos y el ajuste de la regla." },
      en: { t: "Detection lab with Wazuh and Sysmon", d: "Windows endpoint shipping Sysmon events to Wazuh, controlled attacks from Kali, and each detection documented with its ATT&CK technique, false positives and rule tuning." },
      tools: ["Wazuh", "Sysmon", "Kali"], link: "",
    },
    {
      tag: "legal", status: "plan", kind: "own",
      es: { t: "Guía de preservación de evidencia para víctimas", d: "Continuación del trabajo de grado: cómo guardar capturas, mensajes y extractos sin dañar su valor probatorio, con plantillas de registro de custodia." },
      en: { t: "Evidence preservation guide for victims", d: "Follow-up to my degree research paper: how to keep screenshots, messages and statements without damaging their evidentiary value, with custody-log templates." },
      tools: [{ es: "Cadena de custodia", en: "Chain of custody" }, { es: "Plantillas", en: "Templates" }], link: "",
    },
  ];

  // pct: solo si conoces el avance real; si no, null
  const PATHS = [
    { org: "TryHackMe", pct: 50, es: { n: "SOC Level 1 (SAL1)", d: "Blue Team Introduction completado. En curso: Core SOC Solutions y SOC Team Internals." }, en: { n: "SOC Level 1 (SAL1)", d: "Blue Team Introduction completed. In progress: Core SOC Solutions and SOC Team Internals." } },
    { org: "LetsDefend", pct: null, es: { n: "SOC Analyst Path", d: "Completados: Security Solutions, Malicious Document Analysis, Dynamic Malware Analysis y el reto MSHTML. En curso: Network Log Analysis." }, en: { n: "SOC Analyst Path", d: "Completed: Security Solutions, Malicious Document Analysis, Dynamic Malware Analysis and the MSHTML challenge. In progress: Network Log Analysis." } },
    { org: "LetsDefend", pct: null, es: { n: "DFIR Path", d: "Discos duros y sistemas de archivos; fundamentos de sistemas de archivos en Windows." }, en: { n: "DFIR Path", d: "Hard disks and file systems; Windows file system fundamentals." } },
    { org: "Hack The Box", pct: null, es: { n: "SOC Analyst Path (CDSA)", d: "Manejo de incidentes, monitoreo y SIEM, registros de eventos de Windows y threat hunting con Elastic." }, en: { n: "SOC Analyst Path (CDSA)", d: "Incident handling, monitoring and SIEM, Windows event logs and threat hunting with Elastic." } },
  ];

  // state: done = obtenida · wip = en preparación · plan = planeada. verify: URL pública de verificación
  const CERTS = [
    { state: "wip", verify: "", es: "TryHackMe SOC Level 1 (SAL1)", en: "TryHackMe SOC Level 1 (SAL1)", note: { es: "Voucher adquirido", en: "Voucher purchased" } },
    { state: "plan", verify: "", es: "HTB Certified Defensive Security Analyst (CDSA)", en: "HTB Certified Defensive Security Analyst (CDSA)", note: { es: "Después de SAL1", en: "After SAL1" } },
    { state: "done", verify: "", es: "Auditoría Informática (SENA)", en: "IT Auditing (SENA)", note: { es: "2025", en: "2025" } },
    { state: "done", verify: "", es: "Protección de Datos e ISO 27001 (Progenios)", en: "Data Protection and ISO 27001 (Progenios)", note: { es: "2025", en: "2025" } },
    { state: "done", verify: "", es: "Redes y Seguridad (SENA)", en: "Networks and Security (SENA)", note: { es: "2023", en: "2023" } },
    { state: "done", verify: "", es: "Controles y Seguridad Informática (SENA)", en: "IT Security Controls (SENA)", note: { es: "2021", en: "2021" } },
  ];

  const TIMELINE = [
    { when: "2024 – 2026", es: { t: "Tecnología en Criminalística (énfasis en informática forense)", w: "Universidad Sergio Arboleda", d: "Énfasis en forense digital, delitos informáticos, fraude digital y cadena de custodia." }, en: { t: "Criminalistics Technology (digital forensics focus)", w: "Universidad Sergio Arboleda", d: "Focus on digital forensics, cybercrime, digital fraud and chain of custody." } },
    { when: "2021 – 2025", es: { t: "Formación en TI", w: "SENA y Progenios", d: "Controles de seguridad, redes, auditoría informática, protección de datos e ISO 27001." }, en: { t: "IT training", w: "SENA and Progenios", d: "Security controls, networking, IT auditing, data protection and ISO 27001." } },
  ];

  const TOOLS = [
    { es: "Forense", en: "Forensics", items: ["Autopsy", "Volatility", "FTK Imager", "Wireshark"] },
    { es: "SOC y SIEM", en: "SOC & SIEM", items: ["Splunk", "Elastic", "Wazuh", "Sysmon", "VirusTotal"] },
    { es: "Redes y GRC (en formación)", en: "Network & GRC (learning)", items: ["Firewalls", "IDS/IPS", "VPN", "ISO 27001", "Ley 1581 (habeas data)"] },
    { es: "Marcos", en: "Frameworks", items: ["MITRE ATT&CK", "Cyber Kill Chain", "NIST"] },
    { es: "Sistemas", en: "Systems", items: ["Linux", "Windows", "Bash", "PowerShell", "Python"] },
  ];

  /* ============================ TEXTOS EN INGLÉS ============================ */
  const EN = {
    "skip": "Skip to content", "theme.blue": "Blue", "theme.red": "Red",
    "nav.method": "Method", "nav.cases": "Cases", "nav.training": "Training", "nav.path": "Background", "nav.contact": "Contact",
    "hero.where": "Bogotá, Colombia. Open to internships and a first role.",
    "hero.role": "SOC analyst, digital forensics and fraud investigation, in training",
    "hero.lead": "I come from criminalistics, so I treat an incident like a scene. I preserve the evidence, document every step and write conclusions another analyst can reproduce and a lawyer can defend.",
    "hero.target": "Looking for:", "hero.roles": "SOC Analyst Tier 1/2, junior DFIR analyst, digital fraud analyst, or an incident response internship.",
    "hero.cta1": "See cases", "hero.cta2": "Write to me",
    "method.title": "How I work a case", "method.intro": "The same order a chain of custody demands. If a step isn't documented, the finding doesn't count.",
    "m1.t": "Detect", "m1.d": "SIEM alert triage, endpoint, network and web log review, and mapping to MITRE ATT&CK.",
    "m2.t": "Preserve", "m2.d": "Forensic image, SHA-256 hash before and after, and a record of who held the evidence and when.",
    "m3.t": "Analyze", "m3.d": "Timeline, disk and memory artifacts, IOCs, and benign explanations ruled out one by one.",
    "m4.t": "Report", "m4.d": "A report in Spanish or English: what happened, on what evidence, what remains unconfirmed and what to do next.",
    "cases.title": "Cases and projects", "cases.intro": "My own work, authorized labs or academic work. Every entry shows its real status and never publishes answers from training platforms.",
    "training.title": "Hands-on training", "training.intro": "Paths with labs and alert investigations, plus certifications with their status and a verification link when one exists.",
    "training.paths": "Paths in progress", "training.certs": "Certifications", "certs.name": "Certification", "certs.state": "Status",
    "path.title": "Background", "tools.title": "Tools I use", "lang.title": "Languages",
    "lang.d": "Native Spanish. English B2: I read technical documentation and write reports.",
    "contact.title": "Let's talk", "contact.intro": "If your team needs someone who documents carefully and doesn't skip steps, write to me. I reply in Spanish or English.",
    "foot.made": "Hand-built static site: no cookies and no tracking, only an anonymous visit count, with a strict content security policy.",
  };
  const UI = {
    es: {
      all: "Todos", soc: "SOC", dfir: "DFIR", legal: "Legal", tools: "Herramientas", infra: "Infraestructura",
      done: "Finalizado", live: "En uso", wip: "En curso", plan: "Planeado",
      lab: "Laboratorio", own: "Propio", academic: "Académico", work: "Laboral",
      q: "Pregunta", how: "Método", found: "Hallazgo", why: "Por qué importa",
      open: "Usar la página", code: "Ver el código", see: "Ver más", step: "Paso", of: "de", verify: "Verificar", cdone: "Obtenida", cwip: "En preparación", cplan: "Planeada",
      email: "Correo", copy: "Copiar", copied: "Copiado", cv: "Hoja de vida en PDF", pending: "Pronto agregaré correo y LinkedIn. Mientras tanto, encuéntrame en GitHub.",
    },
    en: {
      all: "All", soc: "SOC", dfir: "DFIR", legal: "Legal", tools: "Tools", infra: "Infrastructure",
      done: "Completed", live: "In use", wip: "In progress", plan: "Planned",
      lab: "Lab", own: "Personal", academic: "Academic", work: "Work",
      q: "Question", how: "Method", found: "Finding", why: "Why it matters",
      open: "Open the site", code: "View the code", see: "Read more", step: "Step", of: "of", verify: "Verify", cdone: "Earned", cwip: "Preparing", cplan: "Planned",
      email: "Email", copy: "Copy", copied: "Copied", cv: "Résumé (PDF)", pending: "Email and LinkedIn coming soon. Meanwhile, find me on GitHub.",
    },
  };

  /* Logos oficiales (Simple Icons, monocromos para seguir el color del tema) y sobre de correo propio */
  const ICONS = {
    email: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>`,
    github: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
    signal: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0q-.934 0-1.83.139l.17 1.111a11 11 0 0 1 3.32 0l.172-1.111A12 12 0 0 0 12 0M9.152.34A12 12 0 0 0 5.77 1.742l.584.961a10.8 10.8 0 0 1 3.066-1.27zm5.696 0-.268 1.094a10.8 10.8 0 0 1 3.066 1.27l.584-.962A12 12 0 0 0 14.848.34M12 2.25a9.75 9.75 0 0 0-8.539 14.459c.074.134.1.292.064.441l-1.013 4.338 4.338-1.013a.62.62 0 0 1 .441.064A9.7 9.7 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25m-7.092.068a12 12 0 0 0-2.59 2.59l.909.664a11 11 0 0 1 2.345-2.345zm14.184 0-.664.909a11 11 0 0 1 2.345 2.345l.909-.664a12 12 0 0 0-2.59-2.59M1.742 5.77A12 12 0 0 0 .34 9.152l1.094.268a10.8 10.8 0 0 1 1.269-3.066zm20.516 0-.961.584a10.8 10.8 0 0 1 1.27 3.066l1.093-.268a12 12 0 0 0-1.402-3.383M.138 10.168A12 12 0 0 0 0 12q0 .934.139 1.83l1.111-.17A11 11 0 0 1 1.125 12q0-.848.125-1.66zm23.723.002-1.111.17q.125.812.125 1.66c0 .848-.042 1.12-.125 1.66l1.111.172a12.1 12.1 0 0 0 0-3.662M1.434 14.58l-1.094.268a12 12 0 0 0 .96 2.591l-.265 1.14 1.096.255.36-1.539-.188-.365a10.8 10.8 0 0 1-.87-2.35m21.133 0a10.8 10.8 0 0 1-1.27 3.067l.962.584a12 12 0 0 0 1.402-3.383zm-1.793 3.848a11 11 0 0 1-2.345 2.345l.664.909a12 12 0 0 0 2.59-2.59zm-19.959 1.1L.357 21.48a1.8 1.8 0 0 0 2.162 2.161l1.954-.455-.256-1.095-1.953.455a.675.675 0 0 1-.81-.81l.454-1.954zm16.832 1.769a10.8 10.8 0 0 1-3.066 1.27l.268 1.093a12 12 0 0 0 3.382-1.402zm-10.94.213-1.54.36.256 1.095 1.139-.266c.814.415 1.683.74 2.591.961l.268-1.094a10.8 10.8 0 0 1-2.35-.869zm3.634 1.24-.172 1.111a12.1 12.1 0 0 0 3.662 0l-.17-1.111q-.812.125-1.66.125a11 11 0 0 1-1.66-.125"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  };
  const CARD = {
    email: { es: "Correo", en: "Email", sub: { es: "La forma más rápida de contactarme", en: "The fastest way to reach me" } },
    linkedin: { es: "LinkedIn", en: "LinkedIn", handle: "Cristian Vaca Quiroga", sub: { es: "Perfil profesional", en: "Professional profile" } },
    github: { es: "GitHub", en: "GitHub" },
    telegram: { es: "Telegram", en: "Telegram", sub: { es: "Mensaje directo", en: "Direct message" } },
    signal: { es: "Signal", en: "Signal", sub: { es: "Mensaje cifrado", en: "Encrypted message" } },
  };

  /* ================================ RENDER ================================ */
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^(https:\/\/|mailto:|[\w-]+\.pdf$)/.test(u || "") ? u : "");
  const ES = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => (ES[el.dataset.i18n] = el.textContent));

  let lang = "es";
  try { lang = localStorage.getItem("lang") || ((navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es"); } catch (e) {}
  if (lang !== "en") lang = "es";
  let filter = "all";

  const tl = (arr) => arr.map((x) => esc(typeof x === "string" ? x : x[lang])).join(", ");
  const badge = (t, st, kind) => `<span class="status s-${st}">${esc(t[st])}</span>${kind ? `<span class="kind">${esc(t[kind])}</span>` : ""}`;

  // Lámpara en bucle sobre la imagen del proyecto (tiempos en styles.css). Solo adorno: sin animación queda la imagen fija.
  const LAMP = `<span class="lamp" aria-hidden="true"><img class="lp-o" src="pilas-o.webp" alt="">${[1, 2, 3].map((n) => `<img class="lp-m lp-m${n}" src="pilas-sin-marcas.webp" alt="">`).join("")}<img class="lp-day" src="pilas-dia.webp" alt=""><span class="lp-tube"></span></span>`;

  function renderShow() {
    const t = UI[lang], c = SHOW[lang];
    $("show").innerHTML = `
      <a class="sh-img" href="${esc(safeUrl(SHOW.link))}" rel="noopener"><img src="${esc(SHOW.img)}" width="1280" height="640" alt="${esc(c.alt)}">${SHOW.lamp ? LAMP : ""}</a>
      <div class="sh-head">
        <p class="f-meta">${badge(t, SHOW.status, SHOW.kind)}<span class="kind">${esc(SHOW.year)}</span></p>
        <h3>${esc(c.t)}</h3>
        <p class="sh-sum">${esc(c.sum)}</p>
        <p class="sh-links"><a class="btn primary" href="${esc(safeUrl(SHOW.link))}" rel="noopener">${esc(t.open)}</a> <a class="btn" href="${esc(safeUrl(SHOW.repo))}" rel="noopener">${esc(t.code)}</a></p>
      </div>
      <div class="sh-body"><p>${esc(c.d)}</p><p>${esc(c.d2)}</p><p class="e-tools">${tl(SHOW.tools)}</p></div>`;
  }

  function renderFeature() {
    const t = UI[lang], c = FEATURE[lang], url = safeUrl(FEATURE.link);
    $("feature").innerHTML = `
      <div class="f-head">
        <p class="f-meta">${badge(t, FEATURE.status, FEATURE.kind)}<span class="kind">${esc(FEATURE.year)}</span></p>
        <h3>${esc(c.t)}</h3>
        <p class="f-sum">${esc(c.sum)}</p>
        <p class="e-tools">${tl(FEATURE.tools)}</p>
        ${url ? `<a class="more" href="${esc(url)}" rel="noopener">${esc(t.see)}</a>` : ""}
      </div>
      <dl class="f-body">
        <div><dt>${esc(t.q)}</dt><dd>${esc(c.q)}</dd></div>
        <div><dt>${esc(t.how)}</dt><dd>${esc(c.how)}</dd></div>
        <div class="key"><dt>${esc(t.found)}</dt><dd>${esc(c.found)}</dd></div>
        <div><dt>${esc(t.why)}</dt><dd>${esc(c.why)}</dd></div>
      </dl>`;
  }

  function renderCases() {
    const t = UI[lang];
    const tags = ["all", ...new Set(CASES.map((p) => p.tag))];
    $("filters").innerHTML = tags.map((k) => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${esc(t[k])}</button>`).join("");
    $("ledger").innerHTML = CASES.filter((p) => filter === "all" || p.tag === filter).map((p) => {
      const c = p[lang], url = safeUrl(p.link);
      return `<li class="entry e-${p.status}">
        <p class="e-meta">${badge(t, p.status, p.kind)}</p>
        <div class="e-main">
          <h3>${url ? `<a href="${esc(url)}" rel="noopener">${esc(c.t)}</a>` : esc(c.t)}</h3>
          <p>${esc(c.d)}</p>
        </div>
        <p class="e-tools">${tl(p.tools)}</p>
      </li>`;
    }).join("");
  }

  function renderRest() {
    const t = UI[lang];
    $("paths").innerHTML = PATHS.map((p) => `<li>
        <p class="p-top"><strong>${esc(p[lang].n)}</strong> <span>${esc(p.org)}</span></p>
        <p>${esc(p[lang].d)}</p>
        ${p.pct != null ? `<div class="meter" role="progressbar" aria-label="${esc(p[lang].n)}" aria-valuenow="${Number(p.pct)}" aria-valuemin="0" aria-valuemax="100"><i data-w="${Number(p.pct)}"></i></div>` : ""}
      </li>`).join("");
    document.querySelectorAll(".meter i[data-w]").forEach((i) => { if (!document.documentElement.classList.contains("anim") || i.closest(".in")) i.style.width = i.dataset.w + "%"; });
    $("certs").innerHTML = CERTS.map((c) => {
      const v = safeUrl(c.verify);
      return `<tr><th scope="row">${esc(c[lang])}${v ? ` <a href="${esc(v)}" rel="noopener">${esc(t.verify)}</a>` : ""}</th>
        <td><span class="status s-${c.state === "done" ? "done" : c.state}">${esc(t["c" + c.state])}</span> <span class="note">${esc(c.note[lang])}</span></td></tr>`;
    }).join("");
    $("timeline").innerHTML = TIMELINE.map((x) => `<li><p class="when">${esc(x.when)}</p><h3>${esc(x[lang].t)}</h3><p class="w">${esc(x[lang].w)}</p><p>${esc(x[lang].d)}</p></li>`).join("");
    $("tools").innerHTML = TOOLS.map((g) => `<div><h4>${esc(g[lang])}</h4><p>${g.items.map(esc).join(", ")}</p></div>`).join("");

    const L = [];
    const handleOf = (k, u) => k === "email" ? CONTACT.email : (CARD[k].handle || "@" + u.replace(/\/+$/, "").split("/").pop());
    const keys = ["email", "linkedin", "github", "telegram", "signal"].filter((k) => k === "email" ? CONTACT.email : safeUrl(CONTACT[k]));
    keys.forEach((k, i) => {
      const c = CARD[k], u = k === "email" ? "mailto:" + CONTACT.email : safeUrl(CONTACT[k]);
      const sub = CONTACT[k + "Note"] || c.sub;
      const ext = k === "email" ? "" : ' rel="noopener me"';
      L.push(`<li class="card c-${k}">
        <span class="c-icon">${ICONS[k]}</span>
        <p class="c-label"><span class="c-no">${String(i + 1).padStart(2, "0")}</span>${esc(c[lang])}</p>
        <a class="c-link" href="${esc(u)}"${ext}>${esc(handleOf(k, u))}</a>
        ${sub ? `<p class="c-sub">${esc(sub[lang])}</p>` : ""}
        ${k === "email" ? `<button class="c-copy" type="button" data-copy="${esc(CONTACT.email)}">${esc(t.copy)}</button>` : '<span class="c-arrow" aria-hidden="true">↗</span>'}
      </li>`);
    });
    const cv = safeUrl(CONTACT.cv); if (cv) L.push(`<li class="card c-cv"><p class="c-label">PDF</p><a class="c-link" href="${esc(cv)}">${esc(t.cv)}</a><span class="c-arrow" aria-hidden="true">↓</span></li>`);
    if (!CONTACT.email && !CONTACT.linkedin) L.push(`<li class="pending">${esc(t.pending)}</li>`);
    $("links").innerHTML = L.join("");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = lang === "en" && EN[k] ? EN[k] : ES[k];
    });
    $("lang").textContent = lang === "en" ? "ES" : "EN";
    renderShow(); renderFeature(); renderCases(); renderRest();
    if (typeof paintThemeButton === "function") paintThemeButton();
  }

  // Tema: rojo y negro (por defecto) o azul y negro
  const ROOT = document.documentElement;
  function paintThemeButton() {
    const azul = ROOT.dataset.theme === "azul";
    const key = azul ? "theme.red" : "theme.blue";
    const label = lang === "en" ? EN[key] : (azul ? "Rojo" : "Azul");
    const icon = $("favicon");
    if (icon) {
      icon.dataset.base = icon.dataset.base || icon.getAttribute("href");
      icon.setAttribute("href", azul ? icon.dataset.base.replace("favicon.svg", "favicon-azul.svg") : icon.dataset.base);
    }
    const b = $("theme");
    b.querySelector("span").textContent = label;
    b.setAttribute("aria-label", lang === "en" ? `Switch to ${label.toLowerCase()} and black` : `Cambiar a ${label.toLowerCase()} y negro`);
  }
  $("theme").addEventListener("click", () => {
    const azul = ROOT.dataset.theme !== "azul";
    if (azul) ROOT.dataset.theme = "azul"; else delete ROOT.dataset.theme;
    try { localStorage.setItem("tema", azul ? "azul" : "rojo"); } catch (e) {}
    paintThemeButton();
  });

  $("links").addEventListener("click", (e) => {
    const b = e.target.closest(".c-copy"); if (!b) return;
    const done = () => { b.textContent = UI[lang].copied; b.classList.add("ok"); setTimeout(() => { b.textContent = UI[lang].copy; b.classList.remove("ok"); }, 1800); };
    const legacy = () => {
      const ta = document.createElement("textarea");
      ta.value = b.dataset.copy; ta.setAttribute("readonly", ""); ta.className = "sr-copy";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (err) {}
      ta.remove(); if (ok) done(); else window.location.href = "mailto:" + b.dataset.copy;
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(b.dataset.copy).then(done, legacy); else legacy();
  });

  $("lang").addEventListener("click", () => {
    lang = lang === "en" ? "es" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    applyLang();
  });
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filter = b.dataset.f; renderCases();
  });

  /* Rastro de huella al desplazarse: posición, giro, barrido del escáner y minucias.
     Las minucias son terminaciones de cresta reales de huella.svg (coordenadas 600 × 760). */
  (() => {
    const trail = $("trail"), fig = $("trail-fig"), hero = $("inicio");
    if (!trail || !fig) return;
    const MINUCIAS = [[331.7, 423.4], [249.5, 397.0], [334.5, 305.6], [221.6, 496.5], [402.3, 536.4], [177.8, 313.4], [458.2, 490.8], [351.4, 644.1]];
    const marks = MINUCIAS.map(([x, y], i) => {
      const m = document.createElement("span");
      m.className = "mz";
      m.style.left = (x / 600 * 100) + "%";
      m.style.top = (y / 760 * 100) + "%";
      m.dataset.n = String(i + 1).padStart(2, "0");
      fig.appendChild(m);
      return m;
    });
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v) => Math.min(1, Math.max(0, v));
    let queued = false;
    function frame() {
      queued = false;
      const y = window.scrollY, vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const p = clamp(y / max);
      const heroH = hero ? hero.offsetHeight : vh;
      const on = clamp((y - heroH * 0.35) / (heroH * 0.5));
      const st = trail.style;
      st.setProperty("--on", on.toFixed(3));
      if (!quiet.matches) {
        st.setProperty("--rot", (-8 + p * 34).toFixed(2) + "deg");
        st.setProperty("--sway", (Math.sin(p * Math.PI * 3) * 6).toFixed(2));
        st.setProperty("--rise", (-p * 9).toFixed(2));
        st.setProperty("--zoom", (1 + p * 0.1).toFixed(3));
        st.setProperty("--scan", (((y / vh) * 0.8) % 1 * 100).toFixed(1) + "%");
      }
      marks.forEach((m, i) => m.classList.toggle("on", on > 0.5 && p >= (i + 1) / (marks.length + 1)));
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    frame();
  })();


  /* ===================== ANIMACIONES LIGADAS AL SCROLL ===================== */
  (() => {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 981px)");
    const root = document.documentElement;
    const top = document.querySelector(".top");
    const setTopH = () => root.style.setProperty("--top-h", (top ? top.offsetHeight : 0) + "px");
    setTopH();

    /* --- Método: el paso activo sigue el desplazamiento --- */
    const sec = $("metodo"), chain = sec && sec.querySelector(".chain"), now = $("chain-now");
    const steps = chain ? [...chain.children] : [];
    let lastStep = -1;
    function method() {
      if (!chain) return;
      const vh = window.innerHeight;
      let p;
      if (sec.classList.contains("pinned")) {
        const r = sec.getBoundingClientRect();
        p = -r.top / Math.max(1, r.height - vh);
      } else {
        const r = chain.getBoundingClientRect();
        p = (vh * 0.62 - r.top) / Math.max(1, r.height);
      }
      p = Math.min(1, Math.max(0, p));
      const k = Math.min(steps.length - 1, Math.floor(p * steps.length));
      chain.style.setProperty("--fill", ((k + Math.min(1, (p * steps.length) - k)) / steps.length).toFixed(3));
      if (k !== lastStep) {
        lastStep = k;
        steps.forEach((li, i) => { li.classList.toggle("active", i === k); li.classList.toggle("done", i < k); });
        if (now) {
          const t = UI[lang], h = steps[k].querySelector("h3");
          now.innerHTML = `<span>${esc(t.step)} ${k + 1} ${esc(t.of)} ${steps.length}</span> ${esc(h ? h.textContent : "")}`;
          now.classList.remove("swap"); void now.offsetWidth; now.classList.add("swap");
        }
      }
    }
    function layout() {
      setTopH();
      if (sec) sec.classList.toggle("pinned", wide.matches && !quiet.matches);
      lastStep = -1; method();
    }

    /* --- Barra de lectura y menú activo --- */
    const bar = $("readbar");
    const links = [...document.querySelectorAll(".nav a[href^='#']")];
    const targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    function chrome() {
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${(window.scrollY / max).toFixed(4)})`;
      const mark = window.innerHeight * 0.35;
      let cur = null;
      targets.forEach((t) => { if (t.getBoundingClientRect().top <= mark) cur = t; });
      links.forEach((a) => a.classList.toggle("here", cur && a.getAttribute("href") === "#" + cur.id));
    }

    let queued = false;
    const tick = () => { queued = false; method(); chrome(); };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", () => { layout(); queue(); });
    wide.addEventListener("change", layout); quiet.addEventListener("change", layout);
    $("lang").addEventListener("click", () => { lastStep = -1; method(); });
    layout(); chrome();

    /* --- Aparición escalonada al entrar en pantalla --- */
    if (quiet.matches || !("IntersectionObserver" in window)) return;
    root.classList.add("anim");
    const SEL = [".head h2", ".head p", ".chain li", ".chain-now", ".feature", ".filters", ".entry", ".paths li", ".certs tbody tr",
      ".timeline", ".timeline li", ".tools > div", ".sub", ".langs", ".contact h2", ".contact > p", ".card"].join(",");
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll(".meter i[data-w]").forEach((i) => (i.style.width = i.dataset.w + "%"));
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    function arm(scope) {
      scope.querySelectorAll(SEL).forEach((el) => {
        if (el.classList.contains("rv")) return;
        el.classList.add("rv");
        const sibs = [...el.parentElement.children].filter((c) => c.matches(SEL));
        el.style.setProperty("--d", Math.min(sibs.indexOf(el), 8) * 70 + "ms");
        io.observe(el);
      });
    }
    arm(document);
    new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) arm(n.parentElement || document); })))
      .observe($("main"), { childList: true, subtree: true });
  })();

  $("year").textContent = new Date().getFullYear();
  applyLang();
}

// Cuenta una visita: solo envía la dirección de la página. Sin cookies, sin identificar a nadie, sin guardar nada aquí.
// No suma si recargas o si vienes de otra página de este mismo sitio.
(() => {
  const entrada = performance.getEntriesByType("navigation")[0];
  if (navigator.webdriver || (entrada && entrada.type !== "navigate")) return;
  if (document.referrer.startsWith(location.origin + "/")) return;
  fetch("https://contador-visitas.zack51485154.workers.dev/", { method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, referrerPolicy: "origin", body: location.pathname }).catch(() => {});
})();
