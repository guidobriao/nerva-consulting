// Costanti di localizzazione condivise tra server e client.
// Il cookie è la fonte di verità: viene scritto dal browser quando l'utente
// cambia lingua e letto dal server al render, così l'HTML arriva già tradotto.

export const LANG_COOKIE = 'nerva_lang';
export const DEFAULT_LANG = 'en';

export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
];

export function isSupportedLang(value) {
  return LANGUAGES.some((l) => l.code === value);
}