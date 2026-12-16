import { useLanguage } from '../i18n/useLanguage.ts'

// Perguntas frequentes em formato acordeão (abre/fecha com <details> nativo)
function Faq() {
  const { t } = useLanguage()

  return (
    <div className="mt-16">
      <h3 className="text-sm font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
        {t.about.faqTitle}
      </h3>

      <div className="mt-4 space-y-3">
        {t.about.faq.map(({ question, answer }) => (
          <details
            key={question}
            className="group rounded-2xl border border-neutral-200 transition-colors open:border-accent/40 dark:border-neutral-800 dark:open:border-accent/50"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold select-none hover:text-accent focus-visible:outline-2 focus-visible:outline-accent dark:hover:text-blue-300 [&::-webkit-details-marker]:hidden">
              {question}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 shrink-0 text-neutral-500 transition-transform duration-200 group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="px-5 pb-5 text-neutral-600 dark:text-neutral-400">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  )
}

export default Faq
