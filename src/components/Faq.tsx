import { useLanguage } from '../i18n/useLanguage.ts'

// Perguntas frequentes em formato acordeão (abre/fecha com <details> nativo)
function Faq() {
  const { t } = useLanguage()

  return (
    <div className="mt-16">
      <h3 className="font-mono text-sm text-accent">
        <span aria-hidden="true">## </span>
        {t.about.faqTitle}
      </h3>

      <div className="mt-4 space-y-3">
        {t.about.faq.map(({ question, answer }) => (
          <details
            key={question}
            className="group rounded-lg border border-zinc-300 bg-zinc-100/70 transition-colors open:border-accent dark:border-zinc-800 dark:bg-zinc-900 dark:open:border-accent"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-4 font-semibold select-none hover:text-accent focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              {question}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 shrink-0 text-zinc-500 transition-transform duration-200 group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="px-5 pb-5 text-zinc-600 dark:text-zinc-400">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  )
}

export default Faq
