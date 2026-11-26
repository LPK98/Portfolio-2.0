import { ArrowUp } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { profile } from '../../data/profile'
import { availableSocialLinks } from '../../data/socials'
import { Logo } from '../ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-lilac/10 pt-16">
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-neon/70 to-transparent"
      />
      <div className="shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-mist">
            {profile.title} and {profile.secondaryTitle}, building modern web products from {profile.location}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 text-sm font-semibold text-white">Quick links</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-mist transition-colors hover:text-lilac">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold text-white">Connect</h2>
          <ul className="flex gap-3">
            {availableSocialLinks.map((link) => {
              const Icon = link.icon
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    title={link.label}
                    className="grid size-11 place-items-center rounded-xl border border-lilac/20 bg-white/[0.03] text-mist transition-colors duration-300 hover:border-lilac hover:text-white"
                    {...(link.id === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="shell mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-7 text-sm text-mist sm:flex-row">
        <p>
          &copy; {year} {profile.name}. All rights reserved.
        </p>
        <p>
          Designed &amp; Developed with <span role="img" aria-label="love">❤️</span> by {profile.shortName}
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full border border-lilac/20 px-4 py-2 text-white/80 transition-colors hover:border-lilac hover:text-white"
        >
          <ArrowUp aria-hidden="true" className="size-4" />
          Back to top
        </a>
      </div>
    </footer>
  )
}
