import { useLanguage } from '../i18n/useLanguage.ts'

type NavProps = {
  id?: string
  className?: string
  vertical?: boolean
  onNavigate?: () => void
}

function Nav({ id, className = '', vertical = false, onNavigate }: NavProps) {
  const { t } = useLanguage()

  const links = [
    { href: '#sobre', label: t.nav.about },
    { href: '#projetos', label: t.nav.projects },
    { href: '#contato', label: t.nav.contact },
  ]

  return (
    <nav id={id} aria-label={t.nav.label} className={className}>
      <ul className={vertical ? 'flex flex-col font-mono text-sm' : 'flex gap-6 font-mono text-sm'}>
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={onNavigate}
              className={`text-zinc-500 transition-colors hover:text-accent focus-visible:text-accent dark:text-zinc-400 ${
                vertical ? 'block py-3' : ''
              }`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav
