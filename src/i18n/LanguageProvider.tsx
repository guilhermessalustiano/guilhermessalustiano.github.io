import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext } from './LanguageContext.ts'
import {
  htmlLang,
  languages,
  translations,
  type Language,
} from './translations.ts'

const STORAGE_KEY = 'lang'

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (languages.includes(saved as Language)) return saved as Language
  } catch {
    // localStorage indisponível: usa o padrão
  }
  return 'pt'
}

function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = htmlLang[language]
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // ignora
    }
  }, [language])

  return (
    <LanguageContext
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext>
  )
}

export default LanguageProvider
