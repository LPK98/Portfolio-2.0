import type { ComponentType, SVGProps } from 'react'
import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { profile } from './profile'

export interface SocialLink {
  id: 'email' | 'github' | 'linkedin'
  label: string
  /** Visible handle/value, e.g. the email address. */
  display: string
  /** Empty string = not provided yet; UI renders it as unavailable. */
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    display: profile.email,
    href: profile.email ? `mailto:${profile.email}` : '',
    icon: Mail,
  },
  {
    id: 'github',
    label: 'GitHub',
    display: profile.github ? profile.github.replace(/^https?:\/\/(www\.)?/, '') : 'Coming soon',
    href: profile.github,
    icon: GithubIcon,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    display: profile.linkedin ? profile.linkedin.replace(/^https?:\/\/(www\.)?/, '') : 'Coming soon',
    href: profile.linkedin,
    icon: LinkedinIcon,
  },
]

/** Only the links that are filled in. Empty ones are hidden, not shown as disabled. */
export const availableSocialLinks = socialLinks.filter((link) => link.href)
