import type { Experience } from "./types";

// Del CV y confirmado por ti. Las fechas son "AAAA-MM"; sin `end` = puesto actual.
// `projects`: slugs de proyectos destacados; el detalle vive allí, aquí solo el resultado.
export const experienceUpdated = "2026-12";

export const experience: Experience[] = [
  {
    company: "TCEvaluator",
    role: { es: "Ingeniero de software", en: "Software Engineer" },
    type: "contract",
    start: "2026-04",
    end: "2026-11",
    summary: {
      es: "Backend, QA e IA para TCE Analyst, una plataforma que extrae datos de expedientes académicos.",
      en: "Backend, QA and AI for TCE Analyst, a platform that extracts data from academic transcripts.",
    },
    highlights: [
      {
        es: "Contribuí al backend (Node.js, Express, MySQL) con refactorizaciones y mejoras en consultas a la base de datos.",
        en: "Contributed to the backend (Node.js, Express, MySQL) through refactoring and database query improvements.",
      },
      {
        es: "Subí la precisión de extracción de datos del ~70 % al 94 % y reduje un 25 % el coste de IA comparando modelos de OpenAI, Gemini y Anthropic.",
        en: "Raised data extraction accuracy from ~70% to 94% and cut AI costs by 25% by comparing OpenAI, Gemini and Anthropic models.",
      },
      {
        es: "Automaticé las pruebas end-to-end del flujo principal con Playwright y las uní al monitoreo de Sentry; detectaron ~20 fallos antes de producción.",
        en: "Automated end-to-end tests for the core flow with Playwright and tied them into Sentry monitoring; they caught ~20 bugs before production.",
      },
    ],
    stack: [
      "Node.js",
      "Express",
      "Drizzle ORM",
      "Zod",
      "OpenAI",
      "Gemini",
      "Anthropic",
      "Vercel AI SDK",
      "Langfuse",
      "Playwright",
      "Sentry",
      "React",
      "MySQL",
    ],
    projects: ["transcript-lab", "monitoreo-qa"],
  },
  {
    company: { es: "Ficohsa (vía OE System)", en: "Ficohsa (via OE System)" },
    role: { es: "Oficial Sénior de QA", en: "Senior QA Engineer" },
    type: "permanent",
    start: "2025-02",
    end: "2026-04",
    summary: { es: "QA de sistemas bancarios críticos.", en: "QA for business-critical banking systems." },
    highlights: [
      {
        es: "Certifiqué de punta a punta la apertura de cuentas de ahorro (Appian) y el refinanciamiento de créditos, con más de 100 casos de prueba.",
        en: "Certified the savings account opening system (Appian) and the credit refinancing flow end to end, across 100+ test cases.",
      },
      {
        es: "Probé integraciones API con Postman y SoapUI, validé datos en AS400, analicé logs de OIC y desplegué cambios en ambientes de prueba.",
        en: "Tested API integrations with Postman and SoapUI, validated data in AS400, analyzed OIC logs and deployed changes to test environments.",
      },
      {
        es: "Monitoreo diario, gestión de incidencias en Jira y regresiones en cada despliegue quincenal; reporté ~50 defectos.",
        en: "Daily monitoring, Jira incident management and regression testing on every two-week release; reported ~50 defects.",
      },
    ],
    stack: ["Appian", "AS400", "Postman", "SoapUI", "OIC", "Jira"],
    projects: ["banca"],
  },
  {
    company: "Ingeniería Digital",
    role: { es: "Desarrollador Junior", en: "Junior Developer" },
    type: "permanent",
    start: "2023-03",
    end: "2025-02",
    summary: { es: "Desarrollo y QA de productos web para clientes de salud y seguros.", en: "Web development and QA for healthcare and insurance clients." },
    highlights: [
      {
        es: "Desarrollé desde cero el sitio web corporativo de la empresa, frontend y backend.",
        en: "Built the company website from scratch, frontend and backend.",
      },
      {
        es: "Desarrollé y mantuve, en equipo, el backend del portal de pacientes de Red Medicatel, con una arquitectura modular organizada por funcionalidad sobre MySQL y MongoDB.",
        en: "Developed and maintained, as part of the team, the backend of the Red Medicatel patient portal: a modular, feature-based architecture on MySQL and MongoDB.",
      },
      {
        es: "Hice QA en plataformas de salud y seguros —Red Medicatel, Asegurame (Honduras y Costa Rica) y el cotizador de SISA (El Salvador)—, validando funcionalidades y flujos de negocio.",
        en: "Ran QA across healthcare and insurance platforms — Red Medicatel, Asegurame (Honduras and Costa Rica) and SISA's quote portal (El Salvador) — validating features and business workflows.",
      },
      {
        es: "Probé los portales de pacientes, médicos y empresas, validando cada funcionalidad según el rol de usuario.",
        en: "Tested the patient, doctor and corporate portals, validating each feature by user role.",
      },
    ],
    stack: ["Node.js", "Express", "Drizzle ORM", "Zod", "MySQL", "MongoDB", "React", "Next.js", "Cypress"],
    projects: ["salud"],
  },
];
