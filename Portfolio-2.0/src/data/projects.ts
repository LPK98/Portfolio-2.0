import medibillCover from '../assets/projects/medibill-dashboard.png'

/**
 * Featured projects.
 *
 * Cover options, in order of precedence:
 * - `image`: a full-bleed cover image. Put files in /public/projects and use
 *   e.g. '/projects/teamforge.webp'.
 * - `screenshot`: a real 16:10 app screenshot, shown as a window on the
 *   themed purple backdrop so it matches the drawn covers.
 * - `motif`: a drawn cover that hints at what the project does.
 *
 * `githubUrl` / `liveUrl`: leave as '' until you have a real link. The
 * buttons are shown as unavailable rather than pointing somewhere broken.
 */
export type ProjectMotif = 'network' | 'layers' | 'radar' | 'pulse' | 'chat' | 'gradebook'

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  tech: string[]
  githubUrl: string
  liveUrl: string
  image?: string
  screenshot?: string
  motif?: ProjectMotif
}

export const projects: Project[] = [
  {
    id: 'teamforge',
    name: 'TeamForge',
    tagline: 'Freelancer collaboration platform',
    description:
      'A full-stack platform that connects freelancers and clients, with shared project spaces, communication and workflow management in one place.',
    tech: ['React', 'TypeScript', 'Laravel', 'PostgreSQL'],
    githubUrl: '',
    liveUrl: '',
    motif: 'network',
  },
  {
    id: 'burger-theory',
    name: 'Burger Theory',
    tagline: 'Restaurant ordering & management platform',
    description:
      'A restaurant platform with a modern customer storefront, online food ordering and a comprehensive admin dashboard for menus and orders.',
    tech: ['React', 'Laravel', 'PostgreSQL', 'Stripe'],
    githubUrl: '',
    liveUrl: '',
    motif: 'layers',
  },
  {
    id: 'crimelink-analyzer',
    name: 'CrimeLink Analyzer',
    tagline: 'Crime investigation data intelligence system',
    description:
      'An investigation platform featuring call record analysis, facial recognition, safety zone visualization and investigative data management.',
    tech: ['React', 'Spring Boot', 'Python', 'FastAPI', 'PostgreSQL'],
    githubUrl: '',
    liveUrl: '',
    motif: 'radar',
  },
  {
    id: 'petcare',
    name: 'PetCare',
    tagline: 'Pet care management application',
    description:
      'A pet management platform for pet profiles, health information and reminders, with related services available across mobile and web.',
    tech: ['Flutter', 'React', 'Azure Functions', 'Azure SQL'],
    githubUrl: '',
    liveUrl: '',
    motif: 'pulse',
  },
  {
    id: 'chatme',
    name: 'ChatMe',
    tagline: 'Real-time mobile chat app',
    description:
      'A cross-platform chat app with email sign-in and messages that update in real time, plus image sharing and recorded voice messages.',
    tech: ['React Native', 'Expo', 'Firebase'],
    githubUrl: '',
    liveUrl: '',
    motif: 'chat',
  },
  {
    id: 'medibill',
    name: 'MediBill',
    tagline: 'Hospital billing management system',
    description:
      'A hospital billing system for managing patients, doctors and services, creating itemised bills and tracking payments, with separate portals for admins, receptionists, doctors and patients.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    githubUrl: '',
    liveUrl: '',
    // A full scene (monitor in a hospital office), so it fills the cover rather than being framed as a window.
    image: medibillCover,
  },
  {
    id: 'edulog',
    name: 'EduLog',
    tagline: 'Student attendance & grade tracker',
    description:
      'A school management system where teachers mark attendance and enter grades, and students follow their GPA, attendance and downloadable PDF reports.',
    tech: ['React', 'Spring Boot', 'Java', 'MySQL'],
    githubUrl: '',
    liveUrl: '',
    motif: 'gradebook',
  },
]
