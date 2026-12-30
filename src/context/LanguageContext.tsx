import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { translations, languageDirection } from '@/i18n/translations';
import type { Language, Translations, Direction } from '@/i18n/translations';

interface LanguageContextValue {
  language: Language;
  direction: Direction;
  t: Translations;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      direction: languageDirection[language],
      t: translations[language],
      toggleLanguage: () => setLanguage((lang) => (lang === 'en' ? 'ar' : 'en')),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
