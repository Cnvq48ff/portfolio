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
    { when: "2024 – 2026", es: { t: "Tecnología en Criminalística", w: "Universidad Sergio Arboleda", d: "Énfasis en forense digital, delitos informáticos y cadena de custodia." }, en: { t: "Criminalistics Technology", w: "Universidad Sergio Arboleda", d: "Focus on digital forensics, cybercrime and chain of custody." } },
    { when: "2024", es: { t: "Analista de datos", w: "Cyberabogado, 1 mes", d: "Análisis y organización de la información de casos para soporte legal, y elaboración de reportes y bitácoras técnicas." }, en: { t: "Data analyst", w: "Cyberabogado, 1 month", d: "Analysis and organization of case information for legal support, plus technical reports and logs." } },
    { when: "2021 – 2025", es: { t: "Formación complementaria", w: "SENA y Progenios", d: "Controles de seguridad, redes, auditoría informática, protección de datos e ISO 27001." }, en: { t: "Additional training", w: "SENA and Progenios", d: "Security controls, networking, IT auditing, data protection and ISO 27001." } },
  ];

  const TOOLS = [
    { es: "Forense", en: "Forensics", items: ["Autopsy", "Volatility", "FTK Imager", "Wireshark"] },
    { es: "SOC y SIEM", en: "SOC & SIEM", items: ["Splunk", "Elastic", "Wazuh", "Sysmon"] },
    { es: "Marcos", en: "Frameworks", items: ["MITRE ATT&CK", "Cyber Kill Chain", "NIST", "ISO 27001"] },
    { es: "Sistemas", en: "Systems", items: ["Linux", "Windows", "Bash", "PowerShell", "Python"] },
  ];

  /* ============================ TEXTOS EN INGLÉS ============================ */
  const EN = {
    "skip": "Skip to content", "theme.blue": "Blue", "theme.red": "Red",
    "nav.method": "Method", "nav.cases": "Cases", "nav.training": "Training", "nav.path": "Background", "nav.contact": "Contact",
    "hero.where": "Bogotá, Colombia. Open to internships and a first role.",
    "hero.role": "SOC analyst and digital forensics in training",
    "hero.lead": "I come from criminalistics, so I treat an incident like a scene. I preserve the evidence, document every step and write conclusions another analyst can reproduce and a lawyer can defend.",
    "hero.target": "Looking for:", "hero.roles": "SOC Analyst Tier 1/2, junior DFIR analyst, or an incident response internship.",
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
    "foot.made": "Hand-built static site: no trackers, no cookies, strict content security policy.",
  };
  const UI = {
    es: {
      all: "Todos", soc: "SOC", dfir: "DFIR", legal: "Legal", tools: "Herramientas", infra: "Infraestructura",
      done: "Finalizado", live: "En uso", wip: "En curso", plan: "Planeado",
      lab: "Laboratorio", own: "Propio", academic: "Académico", work: "Laboral",
      q: "Pregunta", how: "Método", found: "Hallazgo", why: "Por qué importa",
      see: "Ver más", verify: "Verificar", cdone: "Obtenida", cwip: "En preparación", cplan: "Planeada",
      email: "Correo", cv: "Hoja de vida en PDF", pending: "Pronto agregaré correo y LinkedIn. Mientras tanto, encuéntrame en GitHub.",
    },
    en: {
      all: "All", soc: "SOC", dfir: "DFIR", legal: "Legal", tools: "Tools", infra: "Infrastructure",
      done: "Completed", live: "In use", wip: "In progress", plan: "Planned",
      lab: "Lab", own: "Personal", academic: "Academic", work: "Work",
      q: "Question", how: "Method", found: "Finding", why: "Why it matters",
      see: "Read more", verify: "Verify", cdone: "Earned", cwip: "Preparing", cplan: "Planned",
      email: "Email", cv: "Résumé (PDF)", pending: "Email and LinkedIn coming soon. Meanwhile, find me on GitHub.",
    },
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
    document.querySelectorAll(".meter i[data-w]").forEach((i) => (i.style.width = i.dataset.w + "%"));
    $("certs").innerHTML = CERTS.map((c) => {
      const v = safeUrl(c.verify);
      return `<tr><th scope="row">${esc(c[lang])}${v ? ` <a href="${esc(v)}" rel="noopener">${esc(t.verify)}</a>` : ""}</th>
        <td><span class="status s-${c.state === "done" ? "done" : c.state}">${esc(t["c" + c.state])}</span> <span class="note">${esc(c.note[lang])}</span></td></tr>`;
    }).join("");
    $("timeline").innerHTML = TIMELINE.map((x) => `<li><p class="when">${esc(x.when)}</p><h3>${esc(x[lang].t)}</h3><p class="w">${esc(x[lang].w)}</p><p>${esc(x[lang].d)}</p></li>`).join("");
    $("tools").innerHTML = TOOLS.map((g) => `<div><h4>${esc(g[lang])}</h4><p>${g.items.map(esc).join(", ")}</p></div>`).join("");

    const L = [];
    if (CONTACT.email) L.push(`<li class="mail"><a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li>`);
    for (const [k, label] of [["linkedin", "LinkedIn"], ["github", "GitHub"], ["telegram", "Telegram"], ["signal", "Signal"], ["tryhackme", "TryHackMe"], ["letsdefend", "LetsDefend"]]) {
      const u = safeUrl(CONTACT[k]); if (!u) continue;
      const note = CONTACT[k + "Note"];
      L.push(`<li${note ? ' class="noted"' : ""}><a href="${esc(u)}" rel="noopener me">${label}</a>${note ? `<span class="note">${esc(note[lang])}</span>` : ""}</li>`);
    }
    const cv = safeUrl(CONTACT.cv); if (cv) L.push(`<li><a href="${esc(cv)}">${esc(t.cv)}</a></li>`);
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
    renderFeature(); renderCases(); renderRest();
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

  $("lang").addEventListener("click", () => {
    lang = lang === "en" ? "es" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    applyLang();
  });
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filter = b.dataset.f; renderCases();
  });
  $("year").textContent = new Date().getFullYear();
  applyLang();
}
