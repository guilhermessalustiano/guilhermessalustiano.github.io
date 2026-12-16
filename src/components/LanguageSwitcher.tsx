import { useLanguage } from '../i18n/useLanguage.ts'
import { languages } from '../i18n/translations.ts'

function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className="flex rounded-full border border-zinc-200 p-0.5 font-mono text-xs font-medium dark:border-zinc-800"
    >
      {languages.map((lang) => {
        const active = lang === language
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={active}
            className={`cursor-pointer rounded-full px-2.5 py-1 lowercase transition-colors ${
              active
                ? 'bg-accent text-on-accent'
                : 'text-zinc-500 hover:text-accent dark:text-zinc-400'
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
