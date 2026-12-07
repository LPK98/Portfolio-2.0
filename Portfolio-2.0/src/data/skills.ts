// Official technology logos (Devicon), bundled locally so no CDN is needed at runtime.
const logoFiles = import.meta.glob<string>('../assets/tech/*.svg', { eager: true, import: 'default', query: '?url' })

function logo(file: string): string {
  const url = logoFiles[`../assets/tech/${file}.svg`]
  if (!url) throw new Error(`Missing technology logo: src/assets/tech/${file}.svg`)
  return url
}

export interface Skill {
  name: string
  /** URL of the technology's logo. */
  logo: string
  /** Short plain-language role, shown where the layout has room for it. */
  note: string
}

export type SkillGroupId = 'frontend' | 'backend' | 'database' | 'tools'

export interface SkillGroup {
  id: SkillGroupId
  title: string
  description: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Interfaces for web and mobile, built around React.',
    // The first skill sits at the centre of the orbit layout.
    skills: [
      { name: 'React', logo: logo('react'), note: 'UI library' },
      { name: 'TypeScript', logo: logo('typescript'), note: 'Typed JavaScript' },
      { name: 'JavaScript', logo: logo('javascript'), note: 'Language' },
      { name: 'React Native', logo: logo('react'), note: 'Native mobile apps' },
      { name: 'Flutter', logo: logo('flutter'), note: 'Cross-platform apps' },
      { name: 'Tailwind CSS', logo: logo('tailwindcss'), note: 'Utility-first CSS' },
      { name: 'HTML5', logo: logo('html5'), note: 'Markup' },
      { name: 'CSS3', logo: logo('css3'), note: 'Styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'APIs, services and the business logic behind them.',
    // Ordered as language → framework pairs, so related tools sit together.
    skills: [
      { name: 'Java', logo: logo('java'), note: 'Language' },
      { name: 'Spring Boot', logo: logo('spring'), note: 'Java framework' },
      { name: 'Python', logo: logo('python'), note: 'Language' },
      { name: 'FastAPI', logo: logo('fastapi'), note: 'Python API framework' },
      { name: 'Node.js', logo: logo('nodejs'), note: 'JavaScript runtime' },
      { name: 'Express.js', logo: logo('express'), note: 'Node.js framework' },
      { name: 'Laravel', logo: logo('laravel'), note: 'PHP framework' },
    ],
  },
  {
    id: 'database',
    title: 'Database & Storage',
    description: 'Relational, document and realtime data.',
    skills: [
      { name: 'PostgreSQL', logo: logo('postgresql'), note: 'Relational' },
      { name: 'MySQL', logo: logo('mysql'), note: 'Relational' },
      { name: 'MongoDB', logo: logo('mongodb'), note: 'Document store' },
      { name: 'Firebase', logo: logo('firebase'), note: 'Realtime backend' },
      { name: 'Supabase', logo: logo('supabase'), note: 'Postgres backend' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description: 'Shipping, collaborating, designing and working with AI.',
    skills: [
      { name: 'Git', logo: logo('git'), note: 'Version control' },
      { name: 'GitHub', logo: logo('github'), note: 'Code hosting' },
      { name: 'Docker', logo: logo('docker'), note: 'Containers' },
      { name: 'VS Code', logo: logo('vscode'), note: 'Code editor' },
      { name: 'Figma', logo: logo('figma'), note: 'Interface design' },
      { name: 'Postman', logo: logo('postman'), note: 'API testing' },
      { name: 'AWS', logo: logo('aws'), note: 'Cloud hosting' },
      { name: 'ChatGPT', logo: logo('openai'), note: 'AI assistant' },
      { name: 'Claude', logo: logo('claude'), note: 'AI assistant' },
      // Simple Icons has no Leonardo AI icon, so leonardoai.svg is a plain monogram, not their logo.
      { name: 'Leonardo AI', logo: logo('leonardoai'), note: 'AI image generation' },
    ],
  },
]

export const totalSkillCount = skillGroups.reduce((sum, group) => sum + group.skills.length, 0)

export function getSkillGroup(id: SkillGroupId): SkillGroup {
  const group = skillGroups.find((g) => g.id === id)
  if (!group) throw new Error(`Unknown skill group: ${id}`)
  return group
}
