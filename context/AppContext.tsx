
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import type { Language, Currency, Translations } from '../types';
import { TRANSLATIONS } from '../constants';
import { useData } from './DataContext';

// --- App Context (Language & Formatting) ---
interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof TRANSLATIONS) => string;
  dir: 'ltr' | 'rtl';
  currency: Currency;
  formatCurrency: (value: number) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);


// --- Combined Provider ---
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings } = useData();
  const [language, setLanguageState] = useState<Language>('en');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };
  
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  const t = useCallback((key: keyof typeof TRANSLATIONS): string => {
    return String(TRANSLATIONS[key]?.[language] || key);
  }, [language]);

  const currency = settings.currency;

  const formatCurrency = useCallback((value: number): string => {
      try {
        switch (currency) {
            case 'USD':
                return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
            case 'EUR':
                return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value);
            case 'DZD':
                return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD', minimumFractionDigits: 2 }).format(value);
            default:
                return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
        }
      } catch (e) {
        console.error("Currency formatting failed", e);
        return `$${value.toFixed(2)}`; // Fallback
      }
  }, [currency]);


  return (
    <AppContext.Provider value={{ language, setLanguage, t, dir, currency, formatCurrency }}>
        {children}
    </AppContext.Provider>
  );
};

// --- Custom Hooks ---
export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
