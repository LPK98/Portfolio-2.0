import medibillCover from '../assets/projects/medibill-dashboard.png'
import petcareCover from '../assets/projects/petcare.jpg'
import edulogCover from '../assets/projects/edulog.jpg'
import chatmeCover from '../assets/projects/chatme.jpg'
import burgerTheoryCover from '../assets/projects/burger-theory.jpg'
import teamforgeCover from '../assets/projects/teamforge.jpg'
import crimelinkCover from '../assets/projects/crimelink-analyzer.jpg'
import ultraGymCover from '../assets/projects/ultra-gym.jpg'
import petcareDesktopVideo from '../assets/projects/Petcare/DesktopApp.mp4'
import petcareMobileVideo from '../assets/projects/Petcare/MobileApp.mp4'
import petcareOwner from '../assets/projects/Petcare/User.webp'
import petcareDoctor from '../assets/projects/Petcare/Doctor.webp'
import petcareHospital from '../assets/projects/Petcare/Hospital.png'
import petcareAdmin from '../assets/projects/Petcare/admin.png'
import chatmeVideo from '../assets/projects/ChatMe/ChatMe.mp4'
import medibillVideo from '../assets/projects/MediBill/MediBill.mp4'
import edulogAttendance from '../assets/projects/EduLog/EduLog1.png'
import edulogGrades from '../assets/projects/EduLog/EduLog2.png'
import edulogReports from '../assets/projects/EduLog/EduLog3.png'
// Redacted copy: phone, date of birth, email and address are pixelated. The original is EduLog4.png.
import edulogPdfReport from '../assets/projects/EduLog/EduLog4-redacted.png'
import edulogAnalytics from '../assets/projects/EduLog/EduLog5.png'
// 95 MB: works, but should be compressed before deploying (see the note in the Burger Theory entry).
import burgerTheoryVideo from '../assets/projects/Burger/Burger.mp4'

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
 *
 * `gallery`: optional screenshots and demo videos. When present, the card's
 * cover opens a viewer. Items show in the order listed; the first one opens
 * selected.
 *
 * `repos`: for projects split across several repositories. Each one gets its
 * own labelled GitHub link on the card.
 */
export type ProjectMotif = 'network' | 'layers' | 'radar' | 'pulse' | 'chat' | 'gradebook'

export interface GalleryItem {
  kind: 'image' | 'video'
  src: string
  title: string
}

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
  gallery?: GalleryItem[]
  repos?: { label: string; url: string }[]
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
    image: teamforgeCover,
    repos: [{ label: 'View repository', url: 'https://github.com/LPK98/TeamForge' }],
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
    image: burgerTheoryCover,
    // TODO: replace Burger.mp4 with a compressed copy (2:19 at 1516×720; aim for 15–20 MB, H.264).
    gallery: [{ kind: 'video', src: burgerTheoryVideo, title: 'App demo' }],
    repos: [{ label: 'View repository', url: 'https://github.com/LPK98/Burger_Theory' }],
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
    image: crimelinkCover,
    repos: [{ label: 'View repository', url: 'https://github.com/LPK98/CrimelinkAnalyzer_App' }],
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
    image: petcareCover,
    gallery: [
      { kind: 'video', src: petcareDesktopVideo, title: 'Desktop app demo' },
      { kind: 'video', src: petcareMobileVideo, title: 'Mobile app demo' },
      { kind: 'image', src: petcareOwner, title: 'Pet owner login' },
      { kind: 'image', src: petcareDoctor, title: 'Doctor portal' },
      { kind: 'image', src: petcareHospital, title: 'Hospital portal' },
      { kind: 'image', src: petcareAdmin, title: 'Admin portal' },
    ],
    repos: [
      { label: 'Desktop', url: 'https://github.com/LPK98/PetCare_Desktop' },
      { label: 'Mobile', url: 'https://github.com/LPK98/PetCare_Mobile' },
      { label: 'Backend', url: 'https://github.com/LPK98/PetCare_Backend' },
    ],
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
    image: chatmeCover,
    repos: [{ label: 'View repository', url: 'https://github.com/LPK98/ChatMe' }],
    gallery: [{ kind: 'video', src: chatmeVideo, title: 'App demo' }],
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
    repos: [{ label: 'View repository', url: 'https://github.com/LPK98/Hospital-bill-system' }],
    gallery: [{ kind: 'video', src: medibillVideo, title: 'App demo' }],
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
    image: edulogCover,
    repos: [{ label: 'View repository', url: 'https://github.com/LPK98/Edulog' }],
    gallery: [
      { kind: 'image', src: edulogAttendance, title: 'Mark attendance' },
      { kind: 'image', src: edulogGrades, title: 'Add grades' },
      { kind: 'image', src: edulogReports, title: 'Grade reports' },
      { kind: 'image', src: edulogPdfReport, title: 'PDF student report' },
      { kind: 'image', src: edulogAnalytics, title: 'Analytics & charts' },
    ],
  },
  {
    id: 'ultra-gym',
    name: 'ULTRA Gym Website',
    tagline: 'Responsive gym website',
    description:
      'A responsive website for a gym with a bold, dark visual identity and sections for membership plans, facilities, programs and trainers.',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    githubUrl: '',
    liveUrl: 'https://gym-n4vc.vercel.app',
    image: ultraGymCover,
    repos: [{ label: 'View repository', url: 'https://github.com/LPK98/Gym' }],
  },
]
