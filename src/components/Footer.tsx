import { useEffect, useState, type ReactNode } from 'react'
import { useLanguage } from '../i18n/useLanguage.ts'
import { social } from '../config/social.ts'
import { EmailIcon, GitHubIcon, LinkedInIcon } from './icons.tsx'

const year = new Date().getFullYear()

function SocialLink({
  href,
  label,
  icon,
  external = true,
}: {
  href: string
  label: string
  icon: ReactNode
  external?: boolean
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="grid size-10 place-items-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-accent focus-visible:text-accent dark:text-neutral-400 dark:hover:bg-neutral-800"
    >
      {icon}
    </a>
  )
}

// Copia o e-mail; sem a API de área de transferência, abre o cliente de e-mail
function CopyEmailButton() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(social.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${social.email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="cursor-pointer rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-600 transition-colors hover:border-accent hover:text-accent dark:border-neutral-700 dark:text-neutral-300"
    >
      {/* Anunciado por leitores de tela quando muda para "copiado" */}
      <span aria-live="polite">{copied ? t.footer.copied : t.footer.copyEmail}</span>
    </button>
  )
}

function Footer() {
  const { t } = useLanguage()

  return (
    <footer
      id="contato"
      aria-labelledby="contato-titulo"
      className="flex flex-col items-center gap-4 border-t border-neutral-200 py-16 text-center text-sm text-neutral-600 page-x dark:border-neutral-800 dark:text-neutral-400"
    >
      <h2
        id="contato-titulo"
        className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100"
      >
        {t.footer.cta}
      </h2>
      <p className="max-w-xl text-base">{t.footer.ctaText}</p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${social.email}`}
          className="text-base font-medium text-neutral-900 hover:text-accent dark:text-neutral-100"
        >
          {social.email}
        </a>
        <CopyEmailButton />
      </div>

      <ul aria-label={t.footer.social} className="flex gap-2">
        <li>
          <SocialLink href={social.linkedin} label="LinkedIn" icon={<LinkedInIcon />} />
        </li>
        <li>
          <SocialLink href={social.github} label="GitHub" icon={<GitHubIcon />} />
        </li>
        <li>
          <SocialLink
            href={`mailto:${social.email}`}
            label={t.footer.email}
            icon={<EmailIcon />}
            external={false}
          />
        </li>
      </ul>

      <div className="mt-6">
        <p className="font-semibold text-neutral-900 dark:text-neutral-100">{t.footer.name}</p>
        <p>{t.footer.role}</p>
        <p className="mt-2">
          © {year} {t.footer.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}

export default Footer
