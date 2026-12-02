// Single source of truth for the site's pages.
//
// One ordered array drives everything: routing, env-based visibility and the
// menu/footer definitions. The previous version declared the same pages in four
// separate places (PAGE_CONFIG, ENV_OVERRIDE_MAP, PATH_TO_KEY, RAW_PAGES),
// which is how `perla` ended up enabled in three of them and missing from the
// fourth.
//
// `env` values must stay written out literally: this module is imported by a
// Client Component, and Next only inlines `process.env.NEXT_PUBLIC_*` when the
// reference is static. A computed lookup such as `process.env[name]` would
// silently resolve to undefined in the browser bundle.
//
// To hide a page from the menu/footer and turn its URL into a 404, either set
// `enabled: false` here or override it in production with the matching
// NEXT_PUBLIC_PAGE_* variable.

export const PAGES = [
  // Platform features, in menu order.
  { key: 'treasury', path: '/treasury/', group: 'features', env: 'NEXT_PUBLIC_PAGE_TESORERIA', labels: { en: 'Cash Management', it: 'Tesoreria', pt: 'Tesouraria' } },
  { key: 'payments', path: '/payments/', group: 'features', env: 'NEXT_PUBLIC_PAGE_PAGAMENTI', labels: { en: 'Bill Pay', it: 'Pagamenti', pt: 'Pagamentos' } },
  { key: 'accounts', path: '/accounts/', group: 'features', env: 'NEXT_PUBLIC_PAGE_CONTI', labels: { en: 'Business Accounts', it: 'Conti aziendali', pt: 'Contas Empresariais' } },
  { key: 'invoicing', path: '/invoicing/', group: 'features', env: 'NEXT_PUBLIC_PAGE_FATTURAZIONE', labels: { en: 'Invoicing', it: 'Fatturazione', pt: 'Faturação' } },
  { key: 'cards', path: '/cards/', group: 'features', env: 'NEXT_PUBLIC_PAGE_CARTE', labels: { en: 'Corporate Cards', it: 'Carte aziendali', pt: 'Cartões Empresariais' } },
  { key: 'company-setup', path: '/company-setup/', group: 'features', env: 'NEXT_PUBLIC_PAGE_APERTURA_AZIENDA', labels: { en: 'Company Registration', it: 'Apertura nuova impresa', pt: 'Abertura de empresa' } },
  { key: 'guido', path: '/guido/', group: 'features', env: 'NEXT_PUBLIC_PAGE_AGENTE_AI', labels: { en: 'AI Assistant', it: 'Assistente AI', pt: 'Assistente de IA' } },
  { key: 'accountants', path: '/accountants/', group: 'features', env: 'NEXT_PUBLIC_PAGE_COMMERCIALISTI', labels: { en: 'Accountants', it: 'Commercialisti', pt: 'Contabilistas' } },
  { key: 'consulting', path: '/consulting/', group: 'features', env: 'NEXT_PUBLIC_PAGE_CONSULTING', labels: { en: 'Consulting', it: 'Consulting', pt: 'Consulting' } },

  // Remaining top-level menu entries, in menu order.
  { key: 'journey', path: '/journey/', env: 'NEXT_PUBLIC_PAGE_JOURNEY', labels: { en: 'Journey', it: 'Journey', pt: 'Journey' } },
  { key: 'pricing', path: '/pricing/', env: 'NEXT_PUBLIC_PAGE_PREZZI', labels: { en: 'Pricing', it: 'Prezzi', pt: 'Preços' } },
  { key: 'about-us', path: '/about-us/', env: 'NEXT_PUBLIC_PAGE_CHI_SIAMO', labels: { en: 'About us', it: 'Chi siamo', pt: 'Sobre nós' } },
  { key: 'careers', path: '/careers/', env: 'NEXT_PUBLIC_PAGE_LAVORA_CON_NOI', labels: { en: 'Careers', it: 'Lavora con noi', pt: 'Carreiras' } },
  { key: 'blog', path: '/blog/', env: 'NEXT_PUBLIC_PAGE_BLOG', labels: { en: 'Blog', it: 'Blog', pt: 'Blog' } },
  { key: 'tools', path: '/tools/', env: 'NEXT_PUBLIC_PAGE_RISORSE', labels: { en: 'Tools', it: 'Risorse', pt: 'Recursos' } },

  // Routable pages that do not appear in the menu or footer.
  { key: 'how-it-works', path: '/how-it-works/', env: 'NEXT_PUBLIC_PAGE_HOW_IT_WORKS' },
  { key: 'open-positions', path: '/open-positions/', env: 'NEXT_PUBLIC_PAGE_OPEN_POSITIONS' },
  { key: 'spontaneous-application', path: '/spontaneous-application/', env: 'NEXT_PUBLIC_PAGE_SPONTANEOUS_APPLICATION' },
];

// Static env lookup table, keyed by page key. See the note above on why the
// process.env.* references cannot be generated dynamically.
const ENV_OVERRIDES = {
  treasury: process.env.NEXT_PUBLIC_PAGE_TESORERIA,
  payments: process.env.NEXT_PUBLIC_PAGE_PAGAMENTI,
  accounts: process.env.NEXT_PUBLIC_PAGE_CONTI,
  invoicing: process.env.NEXT_PUBLIC_PAGE_FATTURAZIONE,
  cards: process.env.NEXT_PUBLIC_PAGE_CARTE,
  'company-setup': process.env.NEXT_PUBLIC_PAGE_APERTURA_AZIENDA,
  guido: process.env.NEXT_PUBLIC_PAGE_AGENTE_AI,
  accountants: process.env.NEXT_PUBLIC_PAGE_COMMERCIALISTI,
  consulting: process.env.NEXT_PUBLIC_PAGE_CONSULTING,
  journey: process.env.NEXT_PUBLIC_PAGE_JOURNEY,
  pricing: process.env.NEXT_PUBLIC_PAGE_PREZZI,
  'about-us': process.env.NEXT_PUBLIC_PAGE_CHI_SIAMO,
  careers: process.env.NEXT_PUBLIC_PAGE_LAVORA_CON_NOI,
  blog: process.env.NEXT_PUBLIC_PAGE_BLOG,
  tools: process.env.NEXT_PUBLIC_PAGE_RISORSE,
  'how-it-works': process.env.NEXT_PUBLIC_PAGE_HOW_IT_WORKS,
  'open-positions': process.env.NEXT_PUBLIC_PAGE_OPEN_POSITIONS,
  'spontaneous-application': process.env.NEXT_PUBLIC_PAGE_SPONTANEOUS_APPLICATION,
};

export function isPageEnabled(key) {
  const envValue = ENV_OVERRIDES[key];
  if (envValue === 'TRUE' || envValue === 'true') return true;
  if (envValue === 'FALSE' || envValue === 'false') return false;
  const page = PAGES.find((p) => p.key === key);
  return page ? page.enabled !== false : false;
}

export const PAGE_BY_PATH = new Map(PAGES.map((p) => [p.path, p]));

// Menu/footer entries: the pages that carry labels. The array order is the
// order rendered in the header and footer.
export const NAV_PAGES = PAGES.filter((p) => p.labels).map((p) => ({
  ...p,
  visible: isPageEnabled(p.key),
}));
