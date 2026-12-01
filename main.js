{
  /* ======================= DATOS QUE EDITAS TÚ ======================= */
  // Deja vacío lo que no quieras mostrar. No pongas teléfono ni dirección.
  const CONTACT = {
    email: "",        // p. ej. "cristian.vaca@proton.me"
    github: "",       // p. ej. "https://github.com/usuario"
    linkedin: "",     // p. ej. "https://www.linkedin.com/in/usuario"
    tryhackme: "",    // perfil público de TryHackMe
    cv: "",           // ruta a un PDF dentro del sitio, p. ej. "cv-cristian-vaca.pdf"
  };

  // status: ok = publicado · done = finalizado · wip = en curso · plan = planeado
  const PROJECTS = [
    {
      tag: "legal", status: "done",
      es: { t: "Proyecto de grado: evidencia digital en fraudes por suplantación", d: "Artículo científico y trabajo de grado (APA) sobre la preservación y validación probatoria de la evidencia digital en fraudes cotidianos en Colombia. Analicé casos públicos, como la Sentencia T-360 de 2022, frente a la Ley 527 de 1999, la Ley 2157 de 2021 y la Ley 2573 de 2026. Hallazgo central: en ningún caso se documentaron hashes, imágenes forenses ni cadena de custodia, y la coincidencia biométrica no bastó para probar autenticidad." },
      en: { t: "Degree project: digital evidence in identity-theft fraud", d: "Scientific article and degree paper (APA) on the preservation and evidentiary validation of digital evidence in everyday fraud in Colombia. I analyzed public cases, such as Constitutional Court ruling T-360/2022, against Laws 527/1999, 2157/2021 and 2573/2026. Key finding: no case documented hashes, forensic images or chain of custody, and a biometric match alone did not prove authenticity." },
      chips: ["Revisión documental", "Prueba electrónica", "Cadena de custodia", "APA"], link: "",
    },
    {
      tag: "tools", status: "ok",
      es: { t: "Importador de cursos a Obsidian", d: "Userscript que convierte rooms de TryHackMe (vía su API) y lecciones de LetsDefend y HTB Academy en notas Markdown con metadatos, imágenes locales y preguntas listas para responder. Automatiza la toma de notas para concentrarme en el análisis." },
      en: { t: "Course-to-Obsidian importer", d: "Userscript that turns TryHackMe rooms (via its API) and LetsDefend / HTB Academy lessons into Markdown notes with metadata, local images and questions ready to answer. Automates note-taking so the time goes to analysis." },
      chips: ["JavaScript", "REST API", "Markdown", "Obsidian"], link: "",
    },
    {
      tag: "soc", status: "wip",
      es: { t: "Writeups SOC Level 1", d: "Apuntes y writeups de la ruta SAL1 de TryHackMe: EDR, SIEM, Splunk, triage y reporte de alertas. Sin flags ni respuestas, centrados en la metodología." },
      en: { t: "SOC Level 1 writeups", d: "Notes and writeups from TryHackMe's SAL1 path: EDR, SIEM, Splunk, alert triage and reporting. No flags or answers, focused on methodology." },
      chips: ["Splunk", "EDR", "SIEM", "Triage"], link: "",
    },
    {
      tag: "dfir", status: "plan",
      es: { t: "Caso DFIR de principio a fin", d: "Investigación completa sobre un dataset público: imagen de disco con Autopsy, memoria con Volatility, línea de tiempo, IOCs e informe pericial en español con cadena de custodia." },
      en: { t: "End-to-end DFIR case", d: "Full investigation on a public dataset: disk image in Autopsy, memory in Volatility, timeline, IOCs and a forensic report in Spanish with chain of custody." },
      chips: ["Autopsy", "Volatility", "FTK Imager", "Timeline"], link: "",
    },
    {
      tag: "soc", status: "plan",
      es: { t: "Laboratorio Wazuh + Sysmon", d: "Endpoint Windows con Sysmon enviando a Wazuh, ataques controlados desde Kali y detecciones documentadas con su técnica MITRE ATT&CK, falsos positivos y ajuste de reglas." },
      en: { t: "Wazuh + Sysmon lab", d: "Windows endpoint with Sysmon shipping to Wazuh, controlled attacks from Kali and documented detections with their MITRE ATT&CK technique, false positives and rule tuning." },
      chips: ["Wazuh", "Sysmon", "MITRE ATT&CK", "Kali"], link: "",
    },
    {
      tag: "legal", status: "plan",
      es: { t: "Guía de preservación de evidencia para víctimas", d: "Continuación de mi proyecto de grado: una guía sencilla para que una persona sin formación técnica preserve capturas, mensajes y extractos sin dañar su valor probatorio, con plantillas de registro de custodia y de informe técnico." },
      en: { t: "Evidence preservation guide for victims", d: "Follow-up to my degree project: a plain guide so non-technical victims can preserve screenshots, messages and statements without damaging their evidentiary value, with custody-log and technical-report templates." },
      chips: ["Cadena de custodia", "Informe pericial"], link: "",
    },
  ];

  // pct: solo si conoces el avance real; si no, déjalo en null
  const PATHS = [
    { org: "TryHackMe", pct: 50, es: { n: "SOC Level 1 (SAL1)", d: "Blue Team Introduction completado; en curso: Core SOC Solutions y SOC Team Internals. Voucher del examen adquirido." }, en: { n: "SOC Level 1 (SAL1)", d: "Blue Team Introduction completed; in progress: Core SOC Solutions and SOC Team Internals. Exam voucher purchased." } },
    { org: "LetsDefend", pct: null, es: { n: "SOC Analyst Path", d: "Fundamentos SOC, soluciones de seguridad, phishing, ataques web, MITRE ATT&CK, análisis de malware y documentos maliciosos." }, en: { n: "SOC Analyst Path", d: "SOC fundamentals, security solutions, phishing, web attacks, MITRE ATT&CK, malware and malicious document analysis." } },
    { org: "LetsDefend", pct: null, es: { n: "DFIR Path", d: "Discos duros y sistemas de archivos, fundamentos de sistemas de archivos en Windows." }, en: { n: "DFIR Path", d: "Hard disks and file systems, Windows file system fundamentals." } },
    { org: "Hack The Box", pct: null, es: { n: "SOC Analyst Path (CDSA)", d: "Incident Handling, monitoreo y SIEM, Windows Event Logs, threat hunting con Elastic, Linux." }, en: { n: "SOC Analyst Path (CDSA)", d: "Incident handling, security monitoring and SIEM, Windows event logs, threat hunting with Elastic, Linux." } },
  ];

  const CERTS = [
    { es: "TryHackMe SOC Level 1 (SAL1)", en: "TryHackMe SOC Level 1 (SAL1)", when: { es: "Examen próximo", en: "Exam upcoming" } },
    { es: "HTB Certified Defensive Security Analyst (CDSA)", en: "HTB Certified Defensive Security Analyst (CDSA)", when: { es: "Después de SAL1", en: "After SAL1" } },
    { es: "Auditoría Informática — SENA", en: "IT Auditing — SENA", when: { es: "2025", en: "2025" } },
    { es: "Ley de Protección de Datos e ISO 27001 — Progenios", en: "Data Protection Law & ISO 27001 — Progenios", when: { es: "2025", en: "2025" } },
    { es: "Redes y Seguridad — SENA", en: "Networks and Security — SENA", when: { es: "2023", en: "2023" } },
    { es: "Controles y Seguridad Informática — SENA", en: "IT Security Controls — SENA", when: { es: "2021", en: "2021" } },
  ];

  const SKILLS = [
    { es: "Forense digital", en: "Digital forensics", items: ["Autopsy", "Volatility", "FTK Imager", "Wireshark"] },
    { es: "SOC y SIEM", en: "SOC & SIEM", items: ["Splunk", "Wazuh", "ELK / KQL", "Sysmon", "Triage"] },
    { es: "Marcos", en: "Frameworks", items: ["MITRE ATT&CK", "Cyber Kill Chain", "NIST", "ISO 27001"] },
    { es: "Sistemas y scripting", en: "Systems & scripting", items: ["Linux (Arch, Kali)", "Windows", "Bash", "PowerShell", "Python"] },
  ];

  /* ============================ TEXTOS EN INGLÉS ============================ */
  const EN = {
    "skip": "Skip to content",
    "nav.focus": "Focus", "nav.projects": "Projects", "nav.training": "Training", "nav.exp": "Experience", "nav.contact": "Contact",
    "hero.kicker": "Bogotá, Colombia · Criminalistics · Cybersecurity",
    "hero.role": "SOC analyst and digital forensics in training",
    "hero.lead": "I investigate incidents the way a crime scene is investigated: preserved evidence, documented chain of custody and conclusions that hold up in court. I study Criminalistics Technology and I'm preparing for SOC Tier 1/2 and DFIR roles.",
    "hero.cta1": "See projects", "hero.cta2": "Get in touch", "hero.hash": "How I document every piece of evidence: acquisition, hash, analysis and report.",
    "svg.tag": "EVIDENCE · E-001", "svg.title": "Chain of custody", "svg.r1": "Acquisition", "svg.r2": "Integrity", "svg.r3": "Analysis", "svg.r4": "Report", "svg.r4v": "Legal support",
    "focus.title": "Digital forensics is also a legal process",
    "focus.intro": "My background joins technical cybersecurity with criminalistics and law. That changes how I work: every finding must be reproducible and every step defensible.",
    "focus.p1.t": "Detect", "focus.p1.d": "SIEM alert triage, endpoint and web log analysis, phishing and C2 detection, mapping to MITRE ATT&CK and the Cyber Kill Chain.",
    "focus.p2.t": "Preserve", "focus.p2.d": "Forensic image acquisition, hash-based integrity checks and digital chain-of-custody management from seizure to report.",
    "focus.p3.t": "Explain", "focus.p3.d": "Clear technical reports in Spanish and English (B2), written so an analyst can reproduce them and a lawyer can follow them.",
    "projects.title": "Projects", "projects.intro": "Documented hands-on work. Each project shows its real status.",
    "training.title": "Hands-on training and certifications", "training.paths": "Paths in progress", "training.certs": "Certifications", "training.edu": "Education",
    "edu.t": "Criminalistics Technology", "edu.d": "Focus on digital forensics, cybercrime and chain of custody. Degree project: preservation and evidentiary validation of digital evidence in identity-theft fraud in Colombia.",
    "exp.title": "Experience", "exp.role": "Digital Forensic Analyst · Cyberabogado", "exp.len": "1 month",
    "exp.l1": "Forensic analysis of devices and disk image acquisition in real cases.",
    "exp.l2": "Extraction and preservation of digital evidence following chain-of-custody protocols.",
    "exp.l3": "Technical reports and logs written for legal support.",
    "skills.title": "Tools",
    "contact.title": "Let's talk", "contact.intro": "I'm looking for an internship or a first role as a junior SOC or DFIR analyst. I reply in Spanish or English.",
    "foot.made": "Static site, no trackers or cookies.",
  };
  const UI = {
    es: { all: "Todos", soc: "SOC", dfir: "DFIR", legal: "Legal", tools: "Herramientas", ok: "Publicado", done: "Finalizado", wip: "En curso", plan: "Planeado", see: "Ver proyecto", pending: "Enlaces de contacto por agregar", email: "Correo", cv: "Hoja de vida (PDF)" },
    en: { all: "All", soc: "SOC", dfir: "DFIR", legal: "Legal", tools: "Tools", ok: "Published", done: "Completed", wip: "In progress", plan: "Planned", see: "View project", pending: "Contact links coming soon", email: "Email", cv: "Résumé (PDF)" },
  };

  /* ================================ RENDER ================================ */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^(https:\/\/|mailto:|[\w-]+\.pdf$)/.test(u) ? u : "");
  const ES = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => (ES[el.dataset.i18n] = el.textContent));

  let lang = "es";
  try {
    const saved = localStorage.getItem("lang");
    lang = saved || ((navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es");
  } catch (e) {}
  if (lang !== "en") lang = "es";
  let filter = "all";

  function renderProjects() {
    const t = UI[lang];
    const tags = ["all", ...new Set(PROJECTS.map((p) => p.tag))];
    document.getElementById("filters").innerHTML = tags
      .map((k) => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${esc(t[k])}</button>`).join("");
    document.getElementById("cards").innerHTML = PROJECTS
      .filter((p) => filter === "all" || p.tag === filter)
      .map((p) => {
        const c = p[lang], url = safeUrl(p.link || "");
        return `<article class="card">
          <span class="status ${p.status}">${esc(t[p.status])}</span>
          <h3>${esc(c.t)}</h3>
          <p>${esc(c.d)}</p>
          ${url ? `<a href="${esc(url)}" rel="noopener">${esc(t.see)} →</a>` : ""}
          <div class="meta">${p.chips.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        </article>`;
      }).join("");
  }

  function renderRest() {
    const t = UI[lang];
    document.getElementById("paths").innerHTML = PATHS.map((p) => `<li class="path">
        <div class="path-top"><span class="path-name">${esc(p[lang].n)}</span><span class="path-org">${esc(p.org)}${p.pct != null ? " · " + p.pct + "%" : ""}</span></div>
        <p>${esc(p[lang].d)}</p>
        ${p.pct != null ? `<div class="meter" role="progressbar" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><i data-w="${Number(p.pct)}"></i></div>` : ""}
      </li>`).join("");
    document.querySelectorAll(".meter i[data-w]").forEach((i) => (i.style.width = i.dataset.w + "%"));
    document.getElementById("certs").innerHTML = CERTS.map((c) => `<li class="cert"><span>${esc(c[lang])}</span><span>${esc(c.when[lang])}</span></li>`).join("");
    document.getElementById("skills").innerHTML = SKILLS.map((s) => `<div class="skillset"><h3>${esc(s[lang])}</h3><ul>${s.items.map((i) => `<li class="chip">${esc(i)}</li>`).join("")}</ul></div>`).join("");

    const L = [];
    if (CONTACT.email) L.push(`<a href="mailto:${esc(CONTACT.email)}">${esc(t.email)}: ${esc(CONTACT.email)}</a>`);
    for (const [k, label] of [["github", "GitHub"], ["linkedin", "LinkedIn"], ["tryhackme", "TryHackMe"]]) {
      const u = safeUrl(CONTACT[k]); if (u) L.push(`<a href="${esc(u)}" rel="noopener me">${label}</a>`);
    }
    const cv = safeUrl(CONTACT.cv); if (cv) L.push(`<a href="${esc(cv)}">${esc(t.cv)}</a>`);
    document.getElementById("links").innerHTML = L.length ? L.join("") : `<span class="pending">${esc(t.pending)}</span>`;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = lang === "en" && EN[k] ? EN[k] : ES[k];
    });
    const b = document.getElementById("lang");
    b.textContent = lang === "en" ? "ES" : "EN";
    renderProjects(); renderRest();
  }

  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "en" ? "es" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    applyLang();
  });
  document.getElementById("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filter = b.dataset.f; renderProjects();
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  applyLang();
}
