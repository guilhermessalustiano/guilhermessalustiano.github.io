import { useLanguage } from '../i18n/useLanguage.ts'
import { social } from '../config/social.ts'
import { ArrowDownIcon, EmailIcon, GitHubIcon } from './icons.tsx'

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const primaryButton = `${buttonBase} bg-accent text-white hover:bg-accent/85`

const secondaryButton = `${buttonBase} border border-neutral-300 text-neutral-700 hover:border-accent hover:text-accent dark:border-neutral-700 dark:text-neutral-200`

function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="inicio"
      className="grid min-h-[calc(100svh-8rem)] items-center gap-12 page-x py-20 md:grid-cols-[1fr_auto] md:gap-16" 
    >
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {t.hero.greeting}{' '}
          <span className="text-accent">{t.hero.name}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
          {t.hero.description}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projetos" className={primaryButton}>
            {t.hero.projects}
            <ArrowDownIcon className="size-4" />
          </a>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
          <a href="#contato" className={secondaryButton}>
            <EmailIcon className="size-4" />
            {t.hero.contact}
          </a>
        </div>
      </div>

      {/* Foto: à direita no computador, acima do texto no celular */}
      <img
        src="/images/foto_perfil.jpeg"
        alt={t.hero.photoAlt}
        width={1600}
        height={1600}
        className="order-first aspect-square h-auto w-48 rounded-full object-cover ring-4 ring-accent/30 sm:w-60 md:order-none md:w-64 lg:w-80"
      />
    </section>
  )
}

export default Hero
