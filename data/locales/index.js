import { en } from "./en.js";
import { ptBR } from "./pt-BR.js";

export const locales = { en, "pt-BR": ptBR };
export const supportedLocales = Object.keys(locales);
export const defaultLocale = "en";

export function localeForPath(path) {
  const prefix = path.split("/")[1]?.toLowerCase();
  return ({ "pt-br": "pt-BR", pt: "pt-BR", fr: "fr", de: "de", es: "es" })[prefix] || defaultLocale;
}

export function localePrefix(locale) {
  return locale === "pt-BR" ? "/pt-br" : "";
}

export function messagesForPath(path) {
  return locales[localeForPath(path)] || locales[defaultLocale];
}
