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
};

const ENV_OVERRIDE_MAP = {
  home: process.env.NEXT_PUBLIC_PAGE_HOME,
  treasury: process.env.NEXT_PUBLIC_PAGE_TESORERIA,
  payments: process.env.NEXT_PUBLIC_PAGE_PAGAMENTI,
  accounts: process.env.NEXT_PUBLIC_PAGE_CONTI,
  invoicing: process.env.NEXT_PUBLIC_PAGE_FATTURAZIONE,
  cards: process.env.NEXT_PUBLIC_PAGE_CARTE,
  'company-setup': process.env.NEXT_PUBLIC_PAGE_APERTURA_AZIENDA,
  guido: process.env.NEXT_PUBLIC_PAGE_AGENTE_AI,
  accountants: process.env.NEXT_PUBLIC_PAGE_COMMERCIALISTI,
  consulting: process.env.NEXT_PUBLIC_PAGE_CONSULTING,
  pricing: process.env.NEXT_PUBLIC_PAGE_PREZZI,
  'about-us': process.env.NEXT_PUBLIC_PAGE_CHI_SIAMO,
  careers: process.env.NEXT_PUBLIC_PAGE_LAVORA_CON_NOI,
  blog: process.env.NEXT_PUBLIC_PAGE_BLOG,
  tools: process.env.NEXT_PUBLIC_PAGE_RISORSE,
};

export function isPageEnabled(key) {
  const envVal = ENV_OVERRIDE_MAP[key];
  if (envVal === 'FALSE' || envVal === 'false') return false;
  if (envVal === 'TRUE' || envVal === 'true') return true;
  return PAGE_CONFIG[key] !== false;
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
];

export const NAV_PAGES = RAW_NAV_PAGES.map((p) => ({
  ...p,
  visible: isPageEnabled(p.key),
}));

export const PAGE_BY_PATH = new Map(
  NAV_PAGES.map((p) => [p.path, p])
);
