import { isIndexableAniimo, hasLocalizedDetail } from "../../src/lib/routes.js";

// Explicit topic peers. Unmatched translations keep only their own language;
// a localized article is never paired with an unrelated English homepage.
const groups = [
  { en: '/', fr: '/fr/aniimo-jeu/', de: '/de/aniimo-spiel/' },
  { en: '/release-date/', 'pt-BR': '/pt-br/aniimo-data-de-lancamento/', fr: '/fr/aniimo-date-de-sortie/', de: '/de/wann-kommt-aniimo/', es: '/es/aniimo-fecha-de-lanzamiento/' },
  { en: '/download/', 'pt-BR': '/pt-br/aniimo-download/', fr: '/fr/aniimo-telecharger/', de: '/de/aniimo-herunterladen/', es: '/es/aniimo-descargar/' },
  { en: '/codes/', 'pt-BR': '/pt-br/aniimo-codigos/', fr: '/fr/aniimo-codes/', de: '/de/aniimo-codes/', es: '/es/aniimo-codigos/' },
  { en: '/topics/aniimo-official-website/', 'pt-BR': '/pt-br/aniimo-site-oficial/', fr: '/fr/aniimo-site-officiel/', de: '/de/aniimo-offizielle-website/', es: '/es/aniimo-sitio-oficial/' },
  { en: '/topics/aniimo-controller-support/', 'pt-BR': '/pt-br/aniimo-controle/', de: '/de/aniimo-controller-support/' },
  { en: '/aniimo/', 'pt-BR': '/pt-br/aniimo/' },
  { en: '/map/', 'pt-BR': '/pt-br/aniimo-mapa/' },
  { en: '/rewards/', 'pt-BR': '/pt-br/aniimo-recompensas/' },
  { en: '/platforms/mobile/', 'pt-BR': '/pt-br/aniimo-mobile/' },
];

export function localeAlternatesForRoute(route, locale) {
  const path = route.path;
  let group = groups.find(peers => Object.values(peers).includes(path));
  if (route.detail && isIndexableAniimo(route.detail) && hasLocalizedDetail(route.detail) && ['aniimo', 'localized-aniimo'].includes(route.type)) {
    group = { en: `/aniimo/${route.detail.id}/`, 'pt-BR': `/pt-br/aniimo/${route.detail.id}/` };
  }
  if (!group) return [{ lang: locale, href: path }];
  return [...Object.entries(group).map(([lang, href]) => ({ lang, href })), { lang: 'x-default', href: group.en }];
}
