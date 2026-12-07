import type { LucideIcon } from 'lucide-react'
import { Briefcase, GraduationCap } from 'lucide-react'

/**
 * Timeline entries, most recent first.
 * `period`, `location` and `highlights` are optional: empty values are not rendered.
 */
export interface TimelineEntry {
  id: string
  kind: 'Work' | 'Education'
  icon: LucideIcon
  role: string
  organization: string
  period: string
  location: string
  summary: string
  highlights: string[]
}

export const timeline: TimelineEntry[] = [
  {
    id: 'itsfeo',
    kind: 'Work',
    icon: Briefcase,
    role: 'Intern Software Engineer',
    organization: 'ITSFEO Technologies (Pvt) Ltd',
    period: '', // e.g. 'Jan 2026 – Present'
    location: '', // e.g. 'Colombo, Sri Lanka'
    summary:
      'Working with a professional engineering team on production software and contributing across the stack.',
    highlights: [
      // Add specific responsibilities and achievements, for example:
      // 'Built REST endpoints in Laravel for the billing module',
    ],
  },
  {
    id: 'logicveda',
    kind: 'Work',
    icon: Briefcase,
    role: 'Software Development Intern',
    organization: 'LogicVeda',
    period: '',
    location: '',
    summary:
      'Contributed to StockRoom, an inventory management system for Greenkettle Pharmacy Group.',
    highlights: [
      'Coordinated project work and contributed to the system architecture',
      'Worked on integration and the inventory management workflows',
    ],
  },
  {
    id: 'oasis-infobyte',
    kind: 'Work',
    icon: Briefcase,
    role: 'Web Development & Designing Intern',
    organization: 'OASIS INFOBYTE',
    period: '',
    location: '',
    summary: 'Completed the Level 3 (Advanced) web development and design internship.',
    highlights: [],
  },
  {
    id: 'ruhuna',
    kind: 'Education',
    icon: GraduationCap,
    role: 'Bachelor of Computer Science',
    organization: 'University of Ruhuna, Sri Lanka',
    period: '2023 – Present',
    location: '',
    summary:
      'Studying software engineering, algorithms, databases and human-computer interaction, and applying them in full-stack projects.',
    highlights: [],
  },
]
