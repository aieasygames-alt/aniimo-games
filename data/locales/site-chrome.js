const en = {
  code: 'en', brand: 'Independent guides',
  nav: {},
  description: 'Independent Aniimo guides using official public sources and clearly labeled verification notes.',
  information: 'Site information',
  footer: ['About', 'Editorial Policy', 'Sources', 'Contact', 'Privacy', 'Terms', 'Privacy choices'],
  updated: 'Last updated', destinationNote: '',
};
const copy = {
  'pt-BR': {
    code: 'pt-BR', brand: 'Guias independentes',
    nav: { Database: 'Pokédex (EN)', Map: 'Mapa (EN)', 'Guide Hub': 'Guias (EN)', Mechanics: 'Mecânicas (EN)', 'Launch Hub': 'Atualizações (EN)', Codes: 'Códigos (EN)', 'Site Index': 'Índice (EN)' },
    description: 'Guias independentes de Aniimo, com fontes oficiais e limites de verificação identificados.',
    information: 'Informações do site',
    footer: ['Sobre', 'Política editorial', 'Fontes', 'Contato', 'Privacidade', 'Termos', 'Opções de privacidade'],
    updated: 'Última atualização', destinationNote: 'EN indica uma página em inglês. As políticas e o contato abaixo também estão em inglês.',
  },
  es: {
    code: 'es', brand: 'Guías independientes',
    nav: { Database: 'Criaturas (EN)', Map: 'Mapa (EN)', 'Guide Hub': 'Guías (EN)', Mechanics: 'Mecánicas (EN)', 'Launch Hub': 'Actualizaciones (EN)', Codes: 'Códigos (EN)', 'Site Index': 'Índice (EN)' },
    description: 'Guías independientes de Aniimo con fuentes oficiales y límites de verificación identificados.',
    information: 'Información del sitio',
    footer: ['Acerca del sitio', 'Política editorial', 'Fuentes', 'Contacto', 'Privacidad', 'Términos', 'Opciones de privacidad'],
    updated: 'Última actualización', destinationNote: 'EN indica una página en inglés. Las políticas y el contacto de abajo también están en inglés.',
  },
};
export const siteChromeForLocale = locale => copy[locale] || en;
