export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact Me' },
] as const

export type SectionId = (typeof navLinks)[number]['id']

export const sectionIds: SectionId[] = navLinks.map((link) => link.id)
