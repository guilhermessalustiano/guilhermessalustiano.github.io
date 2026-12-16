import { useLanguage } from '../i18n/useLanguage.ts'
import { projects, type ProjectKey } from '../config/projects.ts'
import { social } from '../config/social.ts'
import { GitHubIcon } from './icons.tsx'

const keys = Object.keys(projects) as ProjectKey[]

function Projects() {
  const { t } = useLanguage()

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-t border-neutral-200 page-x py-24 dark:border-neutral-800"
    >
      <h2
        id="projetos-titulo"
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {t.projects.title}
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
        {t.projects.subtitle}
      </p>

      <ul className="mt-10 grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
        {keys.map((key) => {
          const { repo, stack } = projects[key]
          const { title, description } = t.projects.items[key]

          return (
            <li
              key={key}
              className="flex flex-col rounded-2xl border border-neutral-200 p-6 transition-colors hover:border-accent/40 dark:border-neutral-800 dark:hover:border-accent/50"
            >
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 text-neutral-600 dark:text-neutral-400">
                {description}
              </p>

              {/* Stack */}
              <ul
                aria-label={t.projects.stackLabel}
                className="mt-5 flex flex-wrap gap-2"
              >
                {stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-accent/10 px-3 py-1 text-sm text-accent dark:bg-accent/15 dark:text-blue-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.projects.repo}: ${title}`}
                className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-neutral-700 hover:text-accent dark:text-neutral-300 dark:hover:text-blue-300"
              >
                <GitHubIcon className="size-4" />
                {t.projects.repo}
              </a>
            </li>
          )
        })}
      </ul>

      <a
        href={social.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 font-medium text-accent hover:underline dark:text-blue-300"
      >
        {t.projects.viewAll} →
      </a>
    </section>
  )
}

export default Projects
