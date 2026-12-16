import { useLanguage } from '../i18n/useLanguage.ts'
import { projects, type ProjectKey } from '../config/projects.ts'
import { social } from '../config/social.ts'
import SectionHeading from './SectionHeading.tsx'

const keys = Object.keys(projects) as ProjectKey[]

function Projects() {
  const { t } = useLanguage()

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-t border-zinc-200 page-x py-24 dark:border-zinc-800"
    >
      <SectionHeading
        id="projetos-titulo"
        kicker={t.projects.kicker}
        title={t.projects.title}
      />
      <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        {t.projects.subtitle}
      </p>

      <ul className="mt-10 grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
        {keys.map((key) => {
          const { repo, stack } = projects[key]
          const { title, description } = t.projects.items[key]

          return (
            <li
              key={key}
              className="flex flex-col rounded-lg border border-zinc-300 bg-zinc-100/70 p-6 transition-colors hover:border-accent dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-accent"
            >
              <p aria-hidden="true" className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {t.projects.path}
                {key}
              </p>
              <h3 className="mt-1 text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 text-zinc-600 dark:text-zinc-400">
                {description}
              </p>

              {/* Stack em uma linha de texto */}
              <p className="mt-5 font-mono text-sm text-zinc-600 dark:text-zinc-400">
                <span className="sr-only">{t.projects.stackLabel}: </span>
                <span aria-hidden="true" className="text-accent">
                  stack:{' '}
                </span>
                {stack.join(' · ')}
              </p>

              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.projects.repo}: ${title}`}
                className="mt-6 self-start font-mono text-sm font-medium text-accent hover:underline"
              >
                → {t.projects.repo}
              </a>
            </li>
          )
        })}
      </ul>

      <a
        href={social.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 font-mono text-sm font-medium text-accent hover:underline"
      >
        → {t.projects.viewAll}
      </a>
    </section>
  )
}

export default Projects
