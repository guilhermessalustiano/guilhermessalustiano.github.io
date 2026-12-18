import { useState } from 'react'
import Nav from './Nav.tsx'
import ThemeToggle from './ThemeToggle.tsx'
import LanguageSwitcher from './LanguageSwitcher.tsx'
import { CloseIcon, MenuIcon } from './icons.tsx'
import { useLanguage } from '../i18n/useLanguage.ts'

function Header() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuLabel = menuOpen ? t.nav.closeMenu : t.nav.openMenu

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-300 bg-zinc-100/90 page-x backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/90">
      <div className="flex items-center justify-between gap-4 py-4">
        <a href="/" aria-label={t.hero.name} className="font-mono text-lg font-semibold">
          <span className="text-accent">~/</span>guilherme
        </a>

        {/* Nav horizontal: só a partir de telas médias */}
        <Nav className="hidden md:block" />

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          {/* Botão do menu: só no celular */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuLabel}
            title={menuLabel}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="grid size-9 cursor-pointer place-items-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-accent md:hidden dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Nav vertical: só no celular, quando o menu está aberto */}
      {menuOpen && (
        <Nav
          id="menu-mobile"
          vertical
          onNavigate={() => setMenuOpen(false)}
          className="border-t border-zinc-300 pb-2 md:hidden dark:border-zinc-700"
        />
      )}
    </header>
  )
}

export default Header
