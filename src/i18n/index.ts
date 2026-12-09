// i18n ligero: textos de interfaz en es.json / en.json; el contenido lleva { es, en } en cada archivo de datos.
import es from "./es.json";
import en from "./en.json";
import type { Locale, Text, YearMonth } from "../data/types";

export const locales: Locale[] = ["es", "en"];
export const defaultLocale: Locale = "es";
const dicts = { es, en } as const;

/** Ruta de inicio de cada idioma: "/" y "/en/" */
export const homePath = (lang: Locale) => (lang === defaultLocale ? "/" : `/${lang}/`);

const get = (obj: unknown, key: string): unknown =>
  key.split(".").reduce<unknown>((o, k) => (o == null ? o : (o as Record<string, unknown>)[k]), obj);

/** Funciones ligadas a un idioma: t() para la interfaz, L() para el contenido */
export function useI18n(lang: Locale) {
  /** t("exp.intro") o t("work.visitOf", { title }); si falta en inglés, cae al español */
  function t(key: string, vars?: Record<string, string>): string {
    const v = get(dicts[lang], key) ?? get(dicts.es, key) ?? key;
    if (typeof v !== "string") return String(v);
    return vars ? v.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "") : v;
  }
  /** Para claves que son listas, p. ej. títulos [texto, acento] o plurales [singular, plural] */
  function tl(key: string): string[] {
    const v = get(dicts[lang], key) ?? get(dicts.es, key);
    return Array.isArray(v) ? (v as string[]) : [String(v)];
  }
  /** L("texto") o L({ es, en }) */
  const L = (v: Text): string => (typeof v === "string" ? v : (v[lang] ?? v.es));

  const toDate = (ym: YearMonth) => { const [y, m] = ym.split("-").map(Number); return new Date(y, m - 1, 1); };
  const monthFmt = new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" });
  /** "abr 2026" / "Apr 2026" */
  const fmtYM = (ym: YearMonth) => monthFmt.format(toDate(ym)).replace(".", "");

  return { lang, t, tl, L, fmtYM, toDate };
}
