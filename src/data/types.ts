// Tipos del contenido. Los textos traducibles son `Text`: una cadena (igual en los dos idiomas) o { es, en }.
export type Locale = "es" | "en";
export type Text = string | { es: string; en: string };

/** "AAAA-MM" */
export type YearMonth = `${number}-${number}`;

export type Experience = {
  company: Text;
  url?: string;
  role: Text;
  /** Se traduce con i18n: exp.types.<type> */
  type?: "permanent" | "contract" | "fulltime" | "parttime" | "freelance" | "internship";
  /** Se traduce con i18n: exp.modes.<mode> */
  mode?: "remote" | "hybrid" | "onsite";
  start: YearMonth;
  /** Sin `end` = puesto actual */
  end?: YearMonth;
  summary: Text;
  highlights: Text[];
  stack: string[];
  /** Slugs de proyectos destacados relacionados */
  projects?: string[];
};

export type ProjectCover =
  | { kind: "metric"; label: Text; from: string; to: string; tags?: Text[] }
  | { kind: "flow"; label: Text; inputs: Text[]; output: Text; tags?: Text[] }
  | { kind: "checks"; label: Text; items: Text[]; status: Text }
  | { kind: "portals"; label: Text; items: { name: Text; detail?: Text }[] };

export type Project = {
  slug: string;
  title: Text;
  client: Text;
  /** Se traduce con i18n: work.types.<type> */
  type: "web" | "app" | "system" | "landing" | "tool" | "qa";
  role: Text;
  /** Número o rango, p. ej. "2023–2025" */
  year: number | string;
  featured?: boolean;
  summary: Text;
  stack: string[];
  /** Cifras del caso: [valor, etiqueta] */
  metrics?: [value: Text, label: Text][];
  /** Portada tipográfica del escenario (solo destacados) */
  cover?: ProjectCover;
  /** Captura real; si existe, sustituye a la portada */
  image?: { src: string; width: number; height: number };
  links: { case?: string; live?: string; login?: boolean; private?: boolean };
};

export type SkillCategory = "languages" | "backend" | "frontend" | "databases" | "cloud" | "testing" | "ai" | "tools";

export type Skill = {
  name: Text;
  category: SkillCategory;
  level: "daily" | "familiar";
  /** Clave de ./icons */
  icon?: string;
  /** Slugs de proyectos donde se usó */
  usedIn?: string[];
};

export type Soft = {
  practices: { title: Text; detail: Text; proof?: { text: Text; href?: string } }[];
  learning: { name: Text; icon?: string; since?: YearMonth; how: Text }[];
  languages: { name: Text; level: "native" | "C2" | "C1" | "B2" | "B1" | "A2"; use: Text; cert?: { label: Text; href: string } }[];
};

export type About = {
  heading: [text: Text, accent: Text];
  /** 2 párrafos cortos; la cita va entre el primero y el segundo */
  bio: Text[];
  quote: Text;
  qa: { q: Text; a: Text }[];
  facts: { label: Text; value: Text }[];
};

export type Contact = {
  heading: [text: Text, accent: Text];
  intro: Text;
  email: string;
  /** Zona IANA, p. ej. "America/Tegucigalpa" */
  timezone: string;
  availability: { open: boolean; text: Text };
  response: Text;
  links: { label: string; handle: string; href: string }[];
  /** Un PDF por idioma (ruta dentro de public/) */
  cv: { href: Text; meta: Text };
};
