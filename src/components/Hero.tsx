import { useLanguage } from '../i18n/useLanguage.ts'
import { social } from '../config/social.ts'
import { ArrowDownIcon, EmailIcon, GitHubIcon } from './icons.tsx'

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 font-mono text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const primaryButton = `${buttonBase} bg-accent text-on-accent hover:bg-accent/85`

const secondaryButton = `${buttonBase} border border-zinc-300 text-zinc-700 hover:border-accent hover:text-accent dark:border-zinc-700 dark:text-zinc-200`

function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="inicio"
      className="grid min-h-[calc(100svh-8rem)] items-center gap-12 page-x py-20 md:grid-cols-[1fr_auto] md:gap-16"
    >
      <div className="max-w-3xl">
        {/* Prompt decorativo com cursor piscando (parado com prefers-reduced-motion) */}
        <p aria-hidden="true" className="font-mono text-sm text-zinc-500 sm:text-base dark:text-zinc-400">
          <span className="text-accent">~/guilherme</span> $ whoami
          <span className="ml-1 text-accent motion-safe:animate-blink">▍</span>
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {t.hero.name}
        </h1>

        <p className="mt-4 font-mono text-accent sm:text-lg">{t.hero.role}</p>

        <p className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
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

      {/* Foto numa "janela": à direita no computador, acima do texto no celular */}
      <figure className="order-first w-52 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 sm:w-60 md:order-none md:w-64 lg:w-80 dark:border-zinc-800 dark:bg-zinc-900">
        <figcaption
          aria-hidden="true"
          className="border-b border-zinc-200 px-3 py-1.5 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
        >
          foto_perfil.jpeg
        </figcaption>
        <img
          src="/images/foto_perfil.jpeg"
          alt={t.hero.photoAlt}
          width={1600}
          height={1600}
          className="aspect-square h-auto w-full object-cover"
        />
      </figure>
    </section>
  )
}

export default Hero
