'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { isPageEnabled } from '@/config/pages';

export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
];

function envVisible(envName) {
  return process.env[envName] !== 'FALSE';
}

const RAW_PAGES = [
  { key: 'treasury', path: '/treasury/', group: 'features', env: 'NEXT_PUBLIC_PAGE_TESORERIA', labels: { en: 'Cash Management', it: 'Tesoreria', pt: 'Tesouraria' } },
  { key: 'payments', path: '/payments/', group: 'features', env: 'NEXT_PUBLIC_PAGE_PAGAMENTI', labels: { en: 'Bill Pay', it: 'Pagamenti', pt: 'Pagamentos' } },
  { key: 'accounts', path: '/accounts/', group: 'features', env: 'NEXT_PUBLIC_PAGE_CONTI', labels: { en: 'Business Accounts', it: 'Conti aziendali', pt: 'Contas Empresariais' } },
  { key: 'invoicing', path: '/invoicing/', group: 'features', env: 'NEXT_PUBLIC_PAGE_FATTURAZIONE', labels: { en: 'Invoicing', it: 'Fatturazione', pt: 'Faturação' } },
  { key: 'cards', path: '/cards/', group: 'features', env: 'NEXT_PUBLIC_PAGE_CARTE', labels: { en: 'Corporate Cards', it: 'Carte aziendali', pt: 'Cartões Empresariais' } },
  { key: 'company-setup', path: '/company-setup/', group: 'features', env: 'NEXT_PUBLIC_PAGE_APERTURA_AZIENDA', labels: { en: 'Company Registration', it: 'Apertura nuova impresa', pt: 'Abertura de empresa' } },
  { key: 'guido', path: '/guido/', group: 'features', env: 'NEXT_PUBLIC_PAGE_AGENTE_AI', labels: { en: 'AI Assistant', it: 'Assistente AI', pt: 'Assistente de IA' } },
  { key: 'accountants', path: '/accountants/', group: 'features', env: 'NEXT_PUBLIC_PAGE_COMMERCIALISTI', labels: { en: 'Accountants', it: 'Commercialisti', pt: 'Contabilistas' } },
  { key: 'consulting', path: '/consulting/', group: 'features', env: 'NEXT_PUBLIC_PAGE_CONSULTING', labels: { en: 'Consulting', it: 'Consulting', pt: 'Consulting' } },
  { key: 'journey', path: '/journey/', env: 'NEXT_PUBLIC_PAGE_JOURNEY', labels: { en: 'Journey', it: 'Journey', pt: 'Journey' } },
  { key: 'pricing', path: '/pricing/', env: 'NEXT_PUBLIC_PAGE_PREZZI', labels: { en: 'Pricing', it: 'Prezzi', pt: 'Preços' } },
  { key: 'about-us', path: '/about-us/', env: 'NEXT_PUBLIC_PAGE_CHI_SIAMO', labels: { en: 'About us', it: 'Chi siamo', pt: 'Sobre nós' } },
  { key: 'careers', path: '/careers/', env: 'NEXT_PUBLIC_PAGE_LAVORA_CON_NOI', labels: { en: 'Careers', it: 'Lavora con noi', pt: 'Carreiras' } },
  { key: 'blog', path: '/blog/', env: 'NEXT_PUBLIC_PAGE_BLOG', labels: { en: 'Blog', it: 'Blog', pt: 'Blog' } },
  { key: 'tools', path: '/tools/', env: 'NEXT_PUBLIC_PAGE_RISORSE', labels: { en: 'Tools', it: 'Risorse', pt: 'Recursos' } },
];

export const ALL_PAGES = RAW_PAGES.map((p) => ({ ...p, visible: isPageEnabled(p.key) }));

const UI_STRINGS = {
  en: { login: 'Log in', getStarted: 'Get started', features: 'Features' },
  it: { login: 'Accedi', getStarted: 'Inizia ora', features: 'Strumenti' },
  pt: { login: 'Entrar', getStarted: 'Começar', features: 'Soluções' },
};

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('nerva_lang');
      if (savedLang && LANGUAGES.some((l) => l.code === savedLang)) setLang(savedLang);
    } catch {}
  }, []);

  function changeLang(code) {
    setLang(code);
    try { localStorage.setItem('nerva_lang', code); } catch {}
  }

  const currentFlag = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const t = UI_STRINGS[lang] || UI_STRINGS.en;

  return (
    <SiteContext.Provider value={{ lang, changeLang, currentFlag, t }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
