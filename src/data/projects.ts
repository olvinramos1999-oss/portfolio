import type { Project } from "./types";

// `featured`: aparece en el escenario fijo; el resto va a "Más proyectos".
// Cuando escribas un caso de estudio, añade `links.case` y aparecerá "Leer el caso".
// Transcript Lab y el QA de TCE Analyst: producto cancelado, no se enlaza su landing.
// Certificación bancaria: sistema interno del banco, sin enlaces ni capturas.
export const projects: Project[] = [
  {
    slug: "salud",
    title: { es: "Portal de pacientes de Red Medicatel", en: "Red Medicatel patient portal" },
    client: { es: "Red Medicatel (vía Ingeniería Digital)", en: "Red Medicatel (via Ingeniería Digital)" },
    type: "web",
    role: { es: "Frontend, backend y QA", en: "Frontend, backend & QA" },
    year: 2024,
    featured: true,
    summary: {
      es: "Red Medicatel es una red médica digital de Honduras con portales para pacientes, médicos y empresas. En el equipo de backend trabajé en los módulos de historial médico, agenda y reserva de citas por especialidad, y también participé en el frontend y en el QA del portal.",
      en: "Red Medicatel is a digital healthcare network in Honduras with portals for patients, doctors and companies. On the backend team I worked on the medical history, schedule and specialty-based booking modules, and also contributed to the portal's frontend and QA.",
    },
    stack: ["Node.js", "Express", "Drizzle ORM", "Zod", "MySQL", "MongoDB", "React", "Next.js"],
    cover: {
      kind: "portals",
      label: { es: "Red médica digital · Honduras", en: "Digital healthcare network · Honduras" },
      items: [
        {
          name: { es: "Pacientes", en: "Patients" },
          detail: { es: "Historial · agenda · citas por especialidad", en: "History · schedule · booking by specialty" },
        },
        { name: { es: "Médicos", en: "Doctors" } },
        { name: { es: "Empresas", en: "Companies" } },
      ],
    },
    links: { live: "https://mi.redmedicatel.com/login", login: true },
  },
  {
    slug: "transcript-lab",
    title: "Transcript Lab",
    client: "TCEvaluator · TCE Analyst",
    type: "tool",
    role: { es: "Desarrollo e IA", en: "Development & AI" },
    year: 2026,
    featured: true,
    summary: {
      es: "TCE Analyst extrae datos de expedientes académicos para equipos de convalidación de créditos en EE. UU. Para elegir modelo y prompts con datos y no por intuición, construí un banco de pruebas que compara proveedores sobre los mismos documentos y clasifica los errores de extracción y de OCR por formato.",
      en: "TCE Analyst extracts data from academic transcripts for US transfer credit teams. To choose models and prompts with data rather than gut feeling, I built a test bench that compares providers on the same documents and classifies extraction and OCR errors by format.",
    },
    stack: ["OpenAI", "Gemini", "Anthropic", "OCR"],
    metrics: [
      ["−25%", { es: "coste de procesamiento con IA", en: "AI processing cost" }],
      ["3", { es: "proveedores de IA comparados", en: "AI providers compared" }],
    ],
    cover: {
      kind: "metric",
      label: { es: "Precisión de extracción", en: "Extraction accuracy" },
      from: "~70%",
      to: "94%",
      tags: ["OpenAI", "Gemini", "Anthropic"],
    },
    links: {},
  },
  {
    slug: "monitoreo-qa",
    title: { es: "QA automatizado de TCE Analyst", en: "Automated QA for TCE Analyst" },
    client: "TCEvaluator · TCE Analyst",
    type: "tool",
    role: { es: "QA y automatización", en: "QA & automation" },
    year: 2026,
    featured: true,
    summary: {
      es: "Para detectar regresiones en el flujo principal del producto, automaticé con Playwright la evaluación completa, de la creación al cierre, y reuní en un módulo del portal administrativo los fallos de las pruebas y los errores de Sentry, con un resumen diario por correo.",
      en: "To catch regressions in the product's core flow, I automated the full evaluation with Playwright, from creation to completion, and brought test failures and Sentry errors together in an admin-portal module, with a daily email summary.",
    },
    metrics: [
      ["~10", { es: "escenarios E2E", en: "E2E scenarios" }],
      ["~20", { es: "fallos detectados antes de producción", en: "bugs caught before production" }],
    ],
    stack: ["Playwright", "Sentry"],
    cover: {
      kind: "flow",
      label: { es: "QA automatizado", en: "Automated QA" },
      inputs: [{ es: "Playwright · E2E", en: "Playwright · E2E" }, "Sentry"],
      output: { es: "Módulo de QA", en: "QA module" },
      tags: [{ es: "Informe diario por correo", en: "Daily email report" }],
    },
    links: {},
  },
  {
    slug: "banca",
    title: { es: "Certificación de flujos bancarios", en: "Banking workflow certification" },
    client: { es: "Ficohsa (vía OE System)", en: "Ficohsa (via OE System)" },
    type: "qa",
    role: { es: "Oficial Sénior de QA", en: "Senior QA Engineer" },
    year: 2025,
    featured: true,
    summary: {
      es: "En un banco, ningún flujo sale a producción sin una certificación con evidencia. Para cada flujo diseñé la matriz de casos, creé cuentas de prueba reales para personas jurídicas y comerciantes individuales y documenté la evidencia de cada ejecución; después, regresiones en cada despliegue.",
      en: "At a bank, no workflow ships without evidence-backed certification. For each flow I designed the test matrix, created real test accounts for legal entities and sole proprietors and documented evidence for every run, then ran regressions on every release.",
    },
    metrics: [
      ["100+", { es: "casos de prueba", en: "test cases" }],
      ["~50", { es: "defectos reportados", en: "defects reported" }],
      [{ es: "15 días", en: "2 weeks" }, { es: "ciclo de regresión", en: "regression cycle" }],
    ],
    stack: ["Appian", "AS400", "Postman", "SoapUI", "Jira"],
    cover: {
      kind: "checks",
      label: { es: "Flujos certificados de punta a punta", en: "Workflows certified end to end" },
      items: [
        { es: "Apertura de cuentas de ahorro", en: "Savings account opening" },
        { es: "Refinanciamiento de créditos", en: "Credit refinancing" },
      ],
      status: { es: "Certificado", en: "Certified" },
    },
    links: { private: true },
  },
  {
    slug: "nutrimente",
    title: "NutriMente",
    client: { es: "Proyecto propio", en: "Independent project" },
    type: "landing",
    role: { es: "Diseño y desarrollo", en: "Design & development" },
    year: 2026,
    summary: { es: "Sitio informativo para una nutricionista en Tegucigalpa.", en: "An informational site for a nutritionist in Tegucigalpa." },
    stack: ["Astro", "Claude Code"],
    links: { live: "https://nutrimentehn.com/" },
  },
  {
    slug: "asegurame",
    title: "Asegurame",
    client: { es: "Asegurame (vía Ingeniería Digital)", en: "Asegurame (via Ingeniería Digital)" },
    type: "qa",
    role: "QA",
    year: "2023–2025",
    summary: {
      es: "Plataforma para cotizar y contratar seguros en línea, en Honduras y Costa Rica.",
      en: "A platform to quote and buy insurance online in Honduras and Costa Rica.",
    },
    stack: [],
    links: { live: "https://www.asegurame.hn/" },
  },
  {
    slug: "sisa",
    title: { es: "Cotizador en línea de SISA", en: "SISA online insurance quotes" },
    client: { es: "SISA, El Salvador (vía Ingeniería Digital)", en: "SISA, El Salvador (via Ingeniería Digital)" },
    type: "qa",
    role: "QA",
    year: "2023–2025",
    summary: {
      es: "Portal de una aseguradora salvadoreña para cotizar y contratar seguros en línea.",
      en: "A Salvadoran insurer's portal to quote and buy insurance online.",
    },
    stack: [],
    links: { live: "https://cotiza.sisa.com.sv/" },
  },
];
