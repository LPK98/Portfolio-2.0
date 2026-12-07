import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, sectionIds } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { LinkedinIcon } from '../ui/BrandIcons'
import { Logo } from '../ui/Logo'

export function Navbar() {
  const active = useActiveSection(sectionIds)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: Escape closes, body scroll locks, closes when growing to desktop.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onDesktop = () => desktop.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onDesktop)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onDesktop)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3">
      <div className="shell">
        {/* On desktop the bar bleeds into the gutter so the logo lines up with the page content. */}
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 lg:-mx-5 ${
            scrolled || open ? 'glass glass-blur' : 'border border-transparent bg-transparent'
          }`}
        >
          <Logo />

          {/* Right margin pulls the links in from the bar's edge on desktop. */}
          <ul className="hidden items-center gap-1 lg:mr-16 lg:flex xl:mr-28 2xl:mr-40">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-mist hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full border border-lilac/30 bg-violet/15 shadow-[0_0_18px_-4px_rgb(168_85_247/0.7)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
            {profile.linkedin && (
              <li className="ml-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  title="LinkedIn"
                  className="grid size-10 place-items-center rounded-full border border-lilac/25 bg-white/[0.03] text-mist transition-colors duration-300 hover:border-lilac hover:bg-violet/15 hover:text-white"
                >
                  <LinkedinIcon aria-hidden="true" className="size-[1.1rem]" />
                </a>
              </li>
            )}
          </ul>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border border-lilac/20 text-white transition-colors hover:border-lilac/50 hover:bg-violet/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              key="menu-overlay"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 -z-10 bg-ink/75 backdrop-blur-sm lg:hidden"
            />
          )}
          {open && (
            <motion.div
              key="menu-panel"
              id="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="glass glass-blur mt-2 rounded-2xl bg-ink-2/95 p-3 lg:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? 'true' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg font-semibold transition-colors ${
                        active === link.id ? 'bg-violet/15 text-white' : 'text-mist hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.label}
                      {active === link.id && (
                        <span aria-hidden="true" className="size-2 rounded-full bg-neon shadow-[0_0_10px_#d946ef]" />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center gap-3 rounded-xl border-t border-white/[0.06] px-4 py-3.5 font-semibold text-mist transition-colors hover:bg-white/5 hover:text-white"
                >
                  <LinkedinIcon aria-hidden="true" className="size-5 text-lilac" />
                  Connect on LinkedIn
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
