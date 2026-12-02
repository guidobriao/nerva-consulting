// Which pages exist in the current build.
//
// "restricted" (the default) builds, links and serves only the pages flagged
// `true` in PAGE_CONFIG - this is what production serves on GitHub Pages.
// "full" unlocks every page plus the full home page, and is what `next dev`
// picks up from the committed `.env.development` file.
//
// The value is read by the server components and by the client bundle (header
// and footer visibility), so it must stay a NEXT_PUBLIC_ variable.
const SITE_MODE =
  process.env.NEXT_PUBLIC_SITE_MODE === 'full' ? 'full' : 'restricted';

export const isFullSite = SITE_MODE === 'full';

// Pages enabled outside full mode. Flip a key to `true` to ship it to production.
export const PAGE_CONFIG = {
  home: false,
  treasury: false,
  payments: false,
  accounts: false,
  invoicing: false,
  cards: false,
  'company-setup': false,
  guido: false,
  accountants: false,
  consulting: true,
  pricing: false,
  'about-us': true,
  careers: false,
  blog: false,
  tools: false,
  // Utility routes reached from other pages, not from the header/footer. They
  // stay available in restricted builds so those links keep working.
  journey: true,
  'how-it-works': true,
  'open-positions': true,
  'spontaneous-application': true,
};

export function isPageEnabled(key) {
  if (isFullSite) return true;
  return PAGE_CONFIG[key] === true;
}

const RAW_NAV_PAGES = [
  { key: 'treasury', path: '/treasury/', group: 'features', labels: { en: 'Cash Management', it: 'Tesoreria', pt: 'Tesouraria' } },
  { key: 'payments', path: '/payments/', group: 'features', labels: { en: 'Bill Pay', it: 'Pagamenti', pt: 'Pagamentos' } },
  { key: 'accounts', path: '/accounts/', group: 'features', labels: { en: 'Business Accounts', it: 'Conti Aziendali', pt: 'Contas Empresariais' } },
  { key: 'invoicing', path: '/invoicing/', group: 'features', labels: { en: 'Invoicing', it: 'Fatturazione', pt: 'Faturação' } },
  { key: 'cards', path: '/cards/', group: 'features', labels: { en: 'Corporate Cards', it: 'Carte Aziendali', pt: 'Cartões Empresariais' } },
  { key: 'company-setup', path: '/company-setup/', group: 'features', labels: { en: 'Company Registration', it: 'Apertura nuova impresa', pt: 'Abertura de empresa' } },
  { key: 'guido', path: '/guido/', group: 'features', labels: { en: 'AI Assistant', it: 'Assistente AI', pt: 'Assistente de IA' } },
  { key: 'accountants', path: '/accountants/', group: 'features', labels: { en: 'Accountants', it: 'Commercialisti', pt: 'Contabilistas' } },
  { key: 'consulting', path: '/consulting/', group: 'features', labels: { en: 'Consulting', it: 'Consulting', pt: 'Consulting' } },
  { key: 'pricing', path: '/pricing/', labels: { en: 'Pricing', it: 'Prezzi', pt: 'Preços' } },
  { key: 'about-us', path: '/about-us/', labels: { en: 'About us', it: 'Chi siamo', pt: 'Sobre nós' } },
  { key: 'careers', path: '/careers/', labels: { en: 'Careers', it: 'Lavora con noi', pt: 'Carreiras' } },
  { key: 'blog', path: '/blog/', labels: { en: 'Blog', it: 'Blog', pt: 'Blog' } },
  { key: 'tools', path: '/tools/', labels: { en: 'Tools', it: 'Risorse', pt: 'Recursos' } },

  // Reachable pages that are not part of the header/footer navigation.
  { key: 'journey', path: '/journey/', nav: false, labels: { en: 'Journey', it: 'Percorso', pt: 'Jornada' } },
  { key: 'how-it-works', path: '/how-it-works/', nav: false, labels: { en: 'How it works', it: 'Come funziona', pt: 'Como funciona' } },
  { key: 'open-positions', path: '/open-positions/', nav: false, labels: { en: 'Open positions', it: 'Posizioni aperte', pt: 'Vagas abertas' } },
  { key: 'spontaneous-application', path: '/spontaneous-application/', nav: false, labels: { en: 'Spontaneous application', it: 'Candidatura spontanea', pt: 'Candidatura espontânea' } },
];

export const NAV_PAGES = RAW_NAV_PAGES.map((p) => ({
  ...p,
  visible: isPageEnabled(p.key),
}));

export const PAGE_BY_PATH = new Map(
  NAV_PAGES.map((p) => [p.path, p])
);

// Routes the static export generates. Only enabled pages are emitted, so a
// disabled URL never ships as a 200 soft-404 - GitHub Pages serves its own 404.
export const PAGE_SLUGS = NAV_PAGES.filter((p) => p.visible).map((p) =>
  p.path.slice(1, -1)
);
