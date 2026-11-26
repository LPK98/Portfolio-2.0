import type { ReactNode } from 'react'

interface LinkButtonProps {
  /** Empty string renders nothing, so no dead or broken links ship. */
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  ariaLabel?: string
}

const isExternal = (href: string) => /^https?:\/\//.test(href)

export function LinkButton({ href, children, variant = 'primary', className = '', ariaLabel }: LinkButtonProps) {
  if (!href) return null

  return (
    <a
      href={href}
      className={`btn btn-${variant} ${className}`}
      aria-label={ariaLabel}
      {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
