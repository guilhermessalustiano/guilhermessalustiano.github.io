import { useLanguage } from '../i18n/useLanguage.ts'
import { languages } from '../i18n/translations.ts'

function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className="flex rounded-full border border-neutral-200 p-0.5 text-xs font-medium dark:border-neutral-800"
    >
      {languages.map((lang) => {
        const active = lang === language
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={active}
            className={`cursor-pointer rounded-full px-2.5 py-1 uppercase transition-colors ${
              active
                ? 'bg-accent text-white'
                : 'text-neutral-500 hover:text-accent dark:text-neutral-400'
            }`}
          >
            {lang}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageSwitcher
