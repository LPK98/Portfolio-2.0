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
    id: 'ruhuna',
    kind: 'Education',
    icon: GraduationCap,
    role: 'Bachelor of Computer Science',
    organization: 'University of Ruhuna, Sri Lanka',
    period: '', // e.g. '2022 – 2026'
    location: '',
    summary:
      'Studying software engineering, algorithms, databases and human-computer interaction, and applying them in full-stack projects.',
    highlights: [],
  },
]
