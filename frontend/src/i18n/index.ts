// FMS Internationalization System
export type SupportedLanguage = 'en' | 'am' | 'om' | 'so';

export interface LanguageConfig {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  direction: 'ltr' | 'rtl';
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    direction: 'ltr',
    flag: '🇺🇸',
  },
  {
    code: 'am',
    name: 'Amharic',
    nativeName: 'አማርኛ',
    direction: 'ltr',
    flag: '🇪🇹',
  },
  {
    code: 'om',
    name: 'Oromo',
    nativeName: 'Afaan Oromoo',
    direction: 'ltr',
    flag: '🇪🇹',
  },
  {
    code: 'so',
    name: 'Somali',
    nativeName: 'Soomaali',
    direction: 'ltr',
    flag: '🇸🇴',
  },
];

export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

// Language detection utilities
export const detectLanguage = (): SupportedLanguage => {
  // Check localStorage first
  const stored = localStorage.getItem('fms_language') as SupportedLanguage;
  if (stored && SUPPORTED_LANGUAGES.some(lang => lang.code === stored)) {
    return stored;
  }

  // Check browser language
  const browserLang = navigator.language.split('-')[0];
  const supportedBrowserLang = SUPPORTED_LANGUAGES.find(lang => lang.code === browserLang);
  if (supportedBrowserLang) {
    return supportedBrowserLang.code;
  }

  return DEFAULT_LANGUAGE;
};

export const setLanguage = (language: SupportedLanguage): void => {
  localStorage.setItem('fms_language', language);
  document.documentElement.lang = language;
  document.documentElement.dir = SUPPORTED_LANGUAGES.find(lang => lang.code === language)?.direction || 'ltr';
};
