import { ArrowUpRight } from 'lucide-react'
import { about, type CreativeInterestId } from '../../../data/profile'
import { Reveal } from '../../ui/Reveal'

// Divider lines between cells for 1, 2 and 4 columns.
const CELL_BORDERS = ['', 'border-t sm:border-l sm:border-t-0', 'border-t lg:border-l lg:border-t-0', 'border-t sm:border-l lg:border-t-0']

// SVG parts that move on hover rotate and scale around their own centre.
const PART = 'origin-center [transform-box:fill-box] transition-[rotate,translate,scale] duration-700 ease-out-expo'

/**
 * Creative interests as one glass strip split into cells, each with a small
 * drawing that comes alive when hovered or tapped.
 */
export function CreativeSide() {
  return (
    <div>
      <h3 className="font-display text-2xl font-bold tracking-tight [font-stretch:90%] sm:text-[1.75rem]">Beyond development</h3>

      <Reveal className="mt-8">
        <ul className="glass grid overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-4">
          {about.creative.map((item, i) => (
            <li
              key={item.id}
              className={`group relative border-lilac/10 p-6 transition-colors duration-500 hover:bg-violet/[0.07] active:bg-violet/[0.07] sm:p-7 ${CELL_BORDERS[i % CELL_BORDERS.length]}`}
            >
              <svg aria-hidden="true" viewBox="0 0 120 80" className="mb-5 h-16 w-auto overflow-visible text-lilac sm:h-20">
                <Illustration id={item.id} />
              </svg>
              <h4 className="font-display text-lg font-bold [font-stretch:92%]">{item.title}</h4>
              <p className="mt-1 text-sm text-mist">{item.text}</p>
              {item.link && (
                // The ::after layer stretches the link over the whole panel, so any click on it opens the page.
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  // The panel title keeps links with the same wording (e.g. two Behance links) distinguishable.
                  aria-label={`${item.title}: ${item.link.label} (opens in a new tab)`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-lilac transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-white"
                >
                  {item.link.label}
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}

function Illustration({ id }: { id: CreativeInterestId }) {
  switch (id) {
    // Aperture inside a viewfinder; the blades turn on hover.
    case 'photography': {
      const blades = Array.from({ length: 6 }, (_, k) => {
        const a = (k * Math.PI) / 3
        const b = a + Math.PI / 3
        return `M${60 + 13 * Math.cos(a)} ${40 + 13 * Math.sin(a)} L${60 + 28 * Math.cos(b)} ${40 + 28 * Math.sin(b)}`
      })
      return (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M24 12 v-6 h8 M96 12 v-6 h-8 M24 68 v6 h8 M96 68 v6 h-8" opacity="0.6" />
          <circle cx="60" cy="40" r="28" />
          <g className={`${PART} group-hover:rotate-[60deg] group-active:rotate-[60deg]`}>
            {blades.map((d) => (
              <path key={d} d={d} />
            ))}
            <circle cx="60" cy="40" r="13" fill="rgb(168 85 247 / 0.3)" />
          </g>
        </g>
      )
    }
    // Wireframe with a cursor that heads for the button.
    case 'uiux':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <rect x="20" y="8" width="80" height="62" rx="7" />
          <line x1="20" y1="20" x2="100" y2="20" opacity="0.5" />
          <rect x="29" y="28" width="26" height="20" rx="4" fill="rgb(168 85 247 / 0.3)" />
          <line x1="62" y1="31" x2="90" y2="31" />
          <line x1="62" y1="39" x2="82" y2="39" opacity="0.6" />
          <rect x="29" y="55" width="30" height="8" rx="4" fill="rgb(217 70 239 / 0.55)" stroke="none" />
          <path
            d="M80 50 l0 15 l4 -4 l3 6 l3 -1.5 l-3 -6 l5.5 0 z"
            fill="#fff"
            stroke="none"
            className={`${PART} group-hover:-translate-x-6 group-hover:translate-y-1 group-active:-translate-x-6`}
          />
        </g>
      )
    // Overlapping shapes that pull apart.
    case 'graphic':
      return (
        <g stroke="currentColor" strokeWidth="1.4">
          <circle
            cx="50"
            cy="42"
            r="20"
            fill="rgb(168 85 247 / 0.3)"
            className={`${PART} group-hover:-translate-x-2 group-active:-translate-x-2`}
          />
          <rect
            x="58"
            y="30"
            width="28"
            height="28"
            rx="4"
            fill="rgb(217 70 239 / 0.22)"
            className={`${PART} group-hover:translate-x-2 group-hover:rotate-12 group-active:translate-x-2`}
          />
          <path
            d="M66 8 l14 22 h-28 z"
            fill="rgb(192 132 252 / 0.2)"
            strokeLinejoin="round"
            className={`${PART} group-hover:-translate-y-1.5 group-active:-translate-y-1.5`}
          />
        </g>
      )
    // Code brackets with a spark.
    case 'creative-tech':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M42 24 l-16 16 l16 16" />
          <path d="M78 24 l16 16 l-16 16" />
          <path d="M66 20 l-12 40" opacity="0.6" />
          <path
            d="M92 6 q1.5 7 8 8 q-6.5 1 -8 8 q-1.5 -7 -8 -8 q6.5 -1 8 -8 z"
            fill="rgb(217 70 239 / 0.6)"
            stroke="none"
            className={`${PART} group-hover:rotate-90 group-hover:scale-125 group-active:scale-125`}
          />
          <circle cx="24" cy="66" r="2" fill="currentColor" stroke="none" opacity="0.6" />
        </g>
      )
  }
}
