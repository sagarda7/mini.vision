import en, { type Content } from "./en";
import ne from "./ne";

export const languages = ["en", "ne"] as const;
export type Lang = (typeof languages)[number];
export type { Content };

const dictionaries: Record<Lang, Content> = { en, ne };

export const isLang = (v: unknown): v is Lang => languages.includes(v as Lang);
export const getContent = (lang: Lang): Content => dictionaries[lang];
