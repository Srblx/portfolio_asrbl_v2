import { createContext } from 'react'

export type Language = 'fr' | 'en'

export type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
  t: (key: string) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
