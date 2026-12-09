import type { Contact } from "./types";

// timezone: IANA; es tu hora (la de la cabecera y Contacto), no la del visitante.
// response: ajústalo a lo que de verdad cumples.
// GitHub: el perfil aún está vacío; añádelo a `links` cuando tenga actividad visible
//   { label: "GitHub", handle: "@olvinramos1999-oss", href: "https://github.com/olvinramos1999-oss" }
export const contact: Contact = {
  heading: [
    { es: "¿Buscas a alguien para tu equipo?", en: "Hiring for your team?" },
    { es: "Hablemos.", en: "Let's talk." },
  ],
  intro: {
    es: "Cuéntame el puesto, el equipo y la modalidad, y te envío lo que necesites para avanzar: CV, detalles de un proyecto o una llamada.",
    en: "Tell me about the role, the team and the setup, and I'll send whatever helps you move forward: my CV, project details or a call.",
  },
  email: "olvin.ramos1999@gmail.com",
  timezone: "America/Tegucigalpa",
  availability: { open: true, text: { es: "Disponible para empezar ya", en: "Available to start now" } },
  response: { es: "Respondo en 1–2 días laborables", en: "I reply within 1–2 business days" },
  links: [
    {
      label: "LinkedIn",
      handle: "Olvin Mauricio Ramos Zavala",
      href: "https://www.linkedin.com/in/olvin-mauricio-ramos-zavala-a0278a212",
    },
  ],
  cv: {
    href: { es: "/cv/olvin-ramos-cv-es.pdf", en: "/cv/olvin-ramos-cv-en.pdf" },
    meta: { es: "PDF · 64 KB", en: "PDF · 62 KB" },
  },
};
