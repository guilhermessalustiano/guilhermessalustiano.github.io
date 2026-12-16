import { useLanguage } from '../i18n/useLanguage.ts'
import { skills, type SkillGroup } from '../config/skills.ts'
import Faq from './Faq.tsx'
import SectionHeading from './SectionHeading.tsx'

const groups = Object.keys(skills) as SkillGroup[]

function About() {
  const { t } = useLanguage()

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="border-t border-zinc-200 page-x py-24 dark:border-zinc-800"
    >
      <SectionHeading id="sobre-titulo" kicker={t.about.kicker} title={t.about.title} />

      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Descrição */}
        <div className="space-y-4 text-lg text-zinc-600 dark:text-zinc-400">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* Stacks e habilidades: lista em texto, um grupo por linha */}
        <div>
          <h3 className="font-mono text-sm text-accent">
            <span aria-hidden="true">## </span>
            {t.about.skillsTitle}
          </h3>

          <dl className="mt-6 space-y-5">
            {groups.map((group) => (
              <div key={group}>
                <dt className="font-mono text-sm text-zinc-500 lowercase dark:text-zinc-400">
                  <span aria-hidden="true"># </span>
                  {t.about.groups[group]}
                </dt>
                <dd className="mt-1 text-zinc-800 dark:text-zinc-200">
                  {skills[group].join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Perguntas frequentes */}
      <Faq />
    </section>
  )
}

export default About
