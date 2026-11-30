// Configurazione centralizzata visibilità pagine (equivalente di config.py, versionata su Git).
// Per nascondere una pagina da menu/footer e restituire 404 via URL, imposta false qui
// oppure sovrascrivi in produzione con la corrispondente variabile d'ambiente NEXT_PUBLIC_PAGE_*.

export const PAGE_CONFIG = {
  treasury: true,
  payments: true,
  accounts: true,
  invoicing: true,
  cards: true,
  'company-setup': true,
  guido: true,
  accountants: true,
  consulting: true,
  pricing: true,
  'about-us': true,
  careers: true,
  blog: true,
  tools: true,
};

const ENV_OVERRIDE_MAP = {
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
