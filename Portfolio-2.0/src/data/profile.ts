/**
 * Personal details used across the site.
 *
 * Fields left as empty strings are treated as "not provided yet": the UI hides
 * or disables the related link instead of rendering a broken one. Fill them in
 * when you are ready and everything updates automatically.
 */
export const profile = {
  name: 'P.L. Pushpakumaran',
  shortName: 'Pushpakumaran',
  /** Name shown beside the logo mark in the navbar and footer. */
  brandName: 'Lal Pushpakumara',
  initials: 'LP',
  title: 'Full-Stack Developer',
  secondaryTitle: 'UI/UX Designer & Creative Developer',
  location: 'Sri Lanka',
  education: 'Bachelor of Computer Science, University of Ruhuna',

  heroIntro:
    'I design and build modern web applications end to end, from interfaces people enjoy using to the APIs and databases that keep them running. I care about solving real problems with clean code and thoughtful design.',

  email: 'lalpushpakumara575@gmail.com',
  /** e.g. 'https://github.com/your-username' (empty = shown as "coming soon") */
  github: '',
  /** e.g. 'https://www.linkedin.com/in/your-profile' (empty = shown as "coming soon") */
  linkedin: 'https://www.linkedin.com/in/lal-pushpakumaran',

  /** Downloadable CV. The file lives in /public; replace it there to update. */
  cv: {
    url: `${import.meta.env.BASE_URL}Lal_Pushpakumaran_CV.pdf`,
    fileName: 'Lal_Pushpakumaran_CV.pdf',
  },
}

/** A short statement; `highlight` (an exact substring of `text`) is set in purple. */
export interface StoryLine {
  text: string
  highlight?: string
}

export type CreativeInterestId = 'photography' | 'uiux' | 'graphic' | 'creative-tech'

/** Shared by the UI/UX Design and Graphic Design panels. */
const BEHANCE_URL = 'https://www.behance.net/lalpushpakumara'

export interface CreativeInterest {
  id: CreativeInterestId
  title: string
  text: string
  /** Optional outside link; the whole panel becomes clickable. */
  link?: { label: string; url: string }
}

/** Content for the "Beyond the Code" (About) section. */
export const about = {
  roles: ['Full-Stack Developer', 'UI/UX Designer', 'Creative Developer'],

  /** Opening statement, set large. */
  lead: {
    text: "I'm a Computer Science undergraduate at the University of Ruhuna, Sri Lanka, and a full-stack developer.",
    highlight: 'full-stack developer',
  } satisfies StoryLine,

  story: [
    {
      text: 'It started with curiosity about how websites work. Now I own products from the first sketch to the deployed build.',
      highlight: 'first sketch to the deployed build',
    },
    {
      text: 'I move comfortably between React on the frontend and Laravel, Spring Boot or FastAPI on the backend.',
    },
    {
      text: 'Photography taught me composition and light. Both find their way into the interfaces I build.',
      highlight: 'composition and light',
    },
    {
      text: 'What drives me is turning a messy, real-world problem into a product that feels simple to use.',
      highlight: 'feels simple to use',
    },
  ] satisfies StoryLine[],

  /**
   * Shown beside the project and technology counts (those two are calculated
   * from your data). Update whenever you like.
   */
  experienceHighlight: {
    value: 'Intern',
    label: 'Software engineering at ITSFEO Technologies',
  },

  /**
   * "My journey" chapters that aren't already in the Experience timeline
   * (education and the internship are read from there). No dates are shown
   * because none are recorded yet; add `period` values in experience.ts.
   */
  buildingChapter: {
    title: 'Full-stack applications',
    summary: 'Collaboration, commerce, investigation, healthcare, education and chat products, built for web and mobile.',
  },
  growingChapter: {
    title: 'Creative developer',
    organization: 'Still growing',
    summary: 'Bringing UI/UX design, graphic design and photography into every product I build.',
  },

  creative: [
    {
      id: 'photography',
      title: 'Photography',
      text: 'Composition and light, learned behind a camera.',
      link: {
        label: 'LPK Photography on Facebook',
        url: 'https://www.facebook.com/people/LPK-Photography/61569267628384/',
      },
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      text: 'Interfaces planned around the people who use them.',
      link: { label: 'See my work on Behance', url: BEHANCE_URL },
    },
    {
      id: 'graphic',
      title: 'Graphic Design',
      text: 'Type, color and layout, on screen and off it.',
      link: { label: 'See my work on Behance', url: BEHANCE_URL },
    },
    { id: 'creative-tech', title: 'Creative Technology', text: 'The space where code and design meet.' },
  ] satisfies CreativeInterest[] as CreativeInterest[],
}
