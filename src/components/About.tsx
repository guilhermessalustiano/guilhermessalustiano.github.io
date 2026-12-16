import { useLanguage } from '../i18n/useLanguage.ts'
import { skills, type SkillGroup } from '../config/skills.ts'
import Faq from './Faq.tsx'

const groups = Object.keys(skills) as SkillGroup[]

function About() {
  const { t } = useLanguage()

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="border-t border-neutral-200 page-x py-24 dark:border-neutral-800"
    >
      <h2
        id="sobre-titulo"
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {t.about.title}
      </h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Descrição */}
        <div className="space-y-4 text-lg text-neutral-600 dark:text-neutral-400">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* Stacks e habilidades */}
        <div>
          <h3 className="text-sm font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
            {t.about.skillsTitle}
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {groups.map((group) => (
              <div
                key={group}
                className="rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800"
              >
                <h4 className="font-semibold">{t.about.groups[group]}</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {skills[group].map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-accent/10 px-3 py-1 text-sm text-accent dark:bg-accent/15 dark:text-blue-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Perguntas frequentes */}
      <Faq />
    </section>
  )
}

export default About
