import { useEffect, useState } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
  { label: 'Resume', href: '/Arav_Narwal_Resume.pdf', external: true },
]

const linkProps = (external) =>
  external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4 md:px-8">
        <a href="#hero" className="text-base font-medium text-text hover:text-sea">
          Arav Narwal
        </a>

        <ul className="hidden items-center gap-5 lg:flex">
          {links.map(({ label, href, external }) => (
            <li key={href}>
              <a
                href={href}
                {...linkProps(external)}
                className="text-sm text-muted hover:text-sea"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-1 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`block h-px w-5 bg-text ${menuOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
          <span className={`block h-px w-5 bg-text ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-5 bg-text ${menuOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-border bg-bg lg:hidden">
          <ul className="px-6 py-2">
            {links.map(({ label, href, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...linkProps(external)}
                  onClick={closeMenu}
                  className="block py-3 text-sm text-muted hover:text-sea"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
