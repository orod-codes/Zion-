import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SupportedLanguage, SUPPORTED_LANGUAGES, detectLanguage, setLanguage } from './index';
import { en } from './translations/en';
import { am } from './translations/am';

// Import other language translations
// import { om } from './translations/om';
// import { so } from './translations/so';

// Translation type
type Translation = typeof en;

// Available translations
const translations: Record<SupportedLanguage, Translation> = {
  en,
  am,
  // om,
  // so,
};

// I18n Context
interface I18nContextType {
  language: SupportedLanguage;
  setLanguage: (language: SupportedLanguage) => void;
  t: (key: string, params?: Record<string, any>) => string;
  availableLanguages: typeof SUPPORTED_LANGUAGES;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// I18n Provider
interface I18nProviderProps {
  children: ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  const [language, setCurrentLanguage] = useState<SupportedLanguage>(detectLanguage());

  // Update language
  const handleSetLanguage = (newLanguage: SupportedLanguage) => {
    setCurrentLanguage(newLanguage);
    setLanguage(newLanguage);
  };

  // Translation function
  const t = (key: string, params?: Record<string, any>): string => {
    const keys = key.split('.');
    let value: any = translations[language];

    // Navigate through nested keys
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // Fallback to English if key not found
        value = translations.en;
        for (const fallbackKey of keys) {
          if (value && typeof value === 'object' && fallbackKey in value) {
            value = value[fallbackKey];
          } else {
            return key; // Return key if not found in any language
          }
        }
        break;
      }
    }

    // Handle string interpolation
    if (typeof value === 'string' && params) {
      return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
        return params[paramKey] !== undefined ? String(params[paramKey]) : match;
      });
    }

    return typeof value === 'string' ? value : key;
  };

  // Set document language and direction on mount and language change
  useEffect(() => {
    const languageConfig = SUPPORTED_LANGUAGES.find(lang => lang.code === language);
    if (languageConfig) {
      document.documentElement.lang = language;
      document.documentElement.dir = languageConfig.direction;
    }
  }, [language]);

  const value: I18nContextType = {
    language,
    setLanguage: handleSetLanguage,
    t,
    availableLanguages: SUPPORTED_LANGUAGES,
  };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
};

// I18n Hook
export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};

// Higher-order component for class components
export const withI18n = <P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> => {
  return (props: P) => {
    const i18n = useI18n();
    return <Component {...props} i18n={i18n} />;
  };
};
