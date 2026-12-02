'use client';

import { createContext, useContext, useState } from 'react';
import { isPageEnabled } from '@/config/pages';
import { NAV_PAGES } from '@/config/pages';
import { DEFAULT_LANG, LANG_COOKIE, LANGUAGES, isSupportedLang } from '@/lib/locale';

export { LANGUAGES };

// Menu/footer entries, already resolved against their visibility flags.
export const ALL_PAGES = NAV_PAGES;

const UI_STRINGS = {
  en: { login: 'Log in', getStarted: 'Get started', features: 'Features' },
  it: { login: 'Accedi', getStarted: 'Inizia ora', features: 'Strumenti' },
  pt: { login: 'Entrar', getStarted: 'Começar', features: 'Soluções' },
};

const SiteContext = createContext(null);

export function SiteProvider({ children, initialLang = DEFAULT_LANG }) {
  const [lang, setLang] = useState(isSupportedLang(initialLang) ? initialLang : DEFAULT_LANG);

  function applyLang(code) {
    setLang(code);
    document.documentElement.lang = code;
  }

  function changeLang(code) {
    if (!isSupportedLang(code)) return;
    applyLang(code);
    // Il cookie è ciò che il server legge al render successivo.
    document.cookie = `${LANG_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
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
