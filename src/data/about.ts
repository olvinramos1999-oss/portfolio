import type { About } from "./types";

// Datos del CV y respuestas confirmadas por ti. `quote` se muestra grande entre los dos párrafos de la bio.
export const about: About = {
  heading: [{ es: "Quién hay", en: "A bit" }, { es: "detrás", en: "about me" }],
  bio: [
    {
      es: "Soy Olvin, ingeniero de software en Tegucigalpa, Honduras. Me enfoco en el backend y en automatizar procesos; desde 2023 he trabajado entre el desarrollo y el QA en productos de fintech, salud, seguros y educación.",
      en: "I'm Olvin, a software engineer based in Tegucigalpa, Honduras. I focus on backend work and process automation; since 2023 I've worked across development and QA on fintech, healthcare, insurance and education products.",
    },
    {
      es: "En mi último trabajo, en TCEvaluator, lo apliqué a sistemas con IA.",
      en: "In my last role, at TCEvaluator, I applied that to AI-powered systems.",
    },
  ],
  quote: {
    es: "Venir de QA me hace pensar en cómo puede fallar algo antes de construirlo.",
    en: "Coming from QA, I think about how something can break before I build it.",
  },
  qa: [
    {
      q: { es: "¿Qué problemas disfruto?", en: "What kind of problems do I enjoy?" },
      a: {
        es: "Sobre todo los de backend. Disfruto automatizar procesos que todavía se hacen a mano y buscar una solución creativa cuando la obvia no alcanza.",
        en: "Backend problems, above all. I enjoy automating processes that are still done by hand — and finding a creative solution when the obvious one falls short.",
      },
    },
    {
      q: { es: "¿Cómo es trabajar conmigo?", en: "What's it like to work with me?" },
      a: {
        es: "Como QA en el banco era muy detallista: me aseguraba de probar cada escenario. Como desarrollador me obsesiona que el código esté bien escrito: arquitecturas limpias, patrones de diseño y refactorizar cuando hace falta. En equipo cumplo con lo que me toca, aprendo de los demás y comparto lo que sé.",
        en: "As a QA at the bank I was detail-obsessed and made sure every scenario was tested. As a developer I care a lot about well-written code: clean architecture, design patterns and refactoring when it's needed. On a team, I own my part, learn from others and share what I know.",
      },
    },
    {
      q: { es: "¿Qué estoy buscando?", en: "What am I looking for?" },
      a: {
        es: "Un equipo, grande o pequeño, en remoto o híbrido, donde pueda crecer en backend y en cloud, sobre todo AWS.",
        en: "A team — big or small, remote or hybrid — where I can grow in backend and cloud, especially AWS.",
      },
    },
    {
      q: { es: "¿Y fuera del código?", en: "And outside of code?" },
      a: {
        es: "Viajar siempre que puedo, salir a correr y el gym. Para desconectar: anime y películas de terror y ciencia ficción.",
        en: "Traveling whenever I can, running and the gym. To unwind: anime, horror and sci-fi movies.",
      },
    },
  ],
  facts: [
    { label: { es: "Base", en: "Based in" }, value: "Tegucigalpa, Honduras" },
    { label: { es: "Zona horaria", en: "Time zone" }, value: "GMT−6" },
    {
      label: { es: "Formación", en: "Education" },
      value: { es: "Ing. en Sistemas Computacionales · UNAH, 2023", en: "B.S. in Systems Engineering · UNAH, 2023" },
    },
    {
      label: { es: "Sectores", en: "Industries" },
      value: { es: "Fintech, salud, seguros, educación", en: "Fintech, healthcare, insurance, education" },
    },
    { label: { es: "Modalidad", en: "Work mode" }, value: { es: "Remoto o híbrido", en: "Remote or hybrid" } },
    {
      label: { es: "Busco", en: "Looking for" },
      value: { es: "Backend o ingeniería de software", en: "Backend or software engineering roles" },
    },
  ],
};
