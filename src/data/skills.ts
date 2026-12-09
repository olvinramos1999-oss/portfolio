import type { SkillCategory, Skill, Soft } from "./types";

// Dos niveles, sin porcentajes: "daily" (uso a diario / producción) y "familiar" (experiencia o aprendiendo).
// `icon`: clave de ./icons (simple-icons); sin icono se usa un glifo genérico de la categoría.
// `usedIn`: slugs de proyectos donde se usó.
export const skillCategories: SkillCategory[] = ["languages", "backend", "frontend", "databases", "cloud", "testing", "ai", "tools"];

export const skills: Skill[] = [
  { name: "TypeScript", category: "languages", level: "daily", icon: "typescript" },
  { name: "JavaScript", category: "languages", level: "daily", icon: "javascript" },
  { name: "SQL", category: "languages", level: "daily" },
  { name: "Python", category: "languages", level: "familiar", icon: "python" },
  { name: "Java", category: "languages", level: "familiar", icon: "openjdk" },
  { name: "Node.js", category: "backend", level: "daily", icon: "nodedotjs", usedIn: ["salud"] },
  { name: "Express", category: "backend", level: "daily", icon: "express", usedIn: ["salud"] },
  { name: "Drizzle ORM", category: "backend", level: "daily", icon: "drizzle", usedIn: ["salud"] },
  { name: "Zod", category: "backend", level: "daily", icon: "zod", usedIn: ["salud"] },
  { name: "Spring Boot", category: "backend", level: "familiar", icon: "springboot" },
  { name: "React", category: "frontend", level: "daily", icon: "react", usedIn: ["salud"] },
  { name: "Next.js", category: "frontend", level: "familiar", icon: "nextdotjs", usedIn: ["salud"] },
  { name: "Astro", category: "frontend", level: "familiar", icon: "astro", usedIn: ["nutrimente"] },
  { name: "MySQL", category: "databases", level: "daily", icon: "mysql", usedIn: ["salud"] },
  { name: "MongoDB", category: "databases", level: "familiar", icon: "mongodb", usedIn: ["salud"] },
  { name: "Git", category: "cloud", level: "daily", icon: "git" },
  { name: "Docker", category: "cloud", level: "familiar", icon: "docker" },
  { name: "AWS (EC2)", category: "cloud", level: "familiar" },
  { name: "Postman", category: "testing", level: "daily", icon: "postman", usedIn: ["banca"] },
  { name: "SoapUI", category: "testing", level: "familiar", usedIn: ["banca"] },
  { name: "Playwright", category: "testing", level: "daily", usedIn: ["monitoreo-qa"] },
  { name: "Cypress", category: "testing", level: "familiar", icon: "cypress", usedIn: ["salud"] },
  {
    name: { es: "Integración de LLM", en: "LLM integration" },
    category: "ai",
    level: "daily",
    usedIn: ["transcript-lab"],
  },
  { name: "Vercel AI SDK", category: "ai", level: "daily", icon: "vercel" },
  { name: "Langfuse", category: "ai", level: "daily" },
  { name: "Claude Code", category: "tools", level: "daily", icon: "claude", usedIn: ["nutrimente"] },
  { name: "Codex", category: "tools", level: "daily" },
  { name: "Jira", category: "tools", level: "daily", icon: "jira", usedIn: ["banca"] },
  { name: "Sentry", category: "tools", level: "daily", icon: "sentry", usedIn: ["monitoreo-qa"] },
];

// Además del código: prácticas (vacío a propósito: repetían Experiencia), lo que aprendes y los idiomas
export const soft: Soft = {
  languages: [
    {
      name: { es: "Español", en: "Spanish" },
      level: "native",
      use: { es: "Mi idioma de trabajo.", en: "Native speaker." },
    },
    {
      name: { es: "Inglés", en: "English" },
      level: "B1",
      use: {
        es: "Certificado EF SET, con comprensión auditiva B2. Lo uso a diario con documentación y herramientas de trabajo.",
        en: "EF SET certified, with B2 listening. I use it daily with technical docs and work tools.",
      },
      cert: {
        label: { es: "Ver certificado EF SET", en: "View EF SET certificate" },
        href: "https://cert.efset.org/es/Mktz5Q",
      },
    },
  ],
  practices: [],
  learning: [
    {
      name: "Spring Boot",
      icon: "springboot",
      how: { es: "Con Java, para construir APIs.", en: "With Java, for building APIs." },
    },
  ],
};
