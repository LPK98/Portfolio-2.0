import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useRef } from 'react'
import avatar640 from '../../../assets/avatar-640.webp'
import avatar1024 from '../../../assets/avatar.webp'
import { about, profile } from '../../../data/profile'

// Each role chip floats against a different edge of the frame. Phones keep the
// chips inside the column; the single-column `sm` layout and wide desktops let
// them hang over the edge; the narrow side-by-side `md` layout keeps them close.
const CHIP_PLACEMENT = [
  'right-0 top-[10%] sm:-right-10 md:-right-3 lg:-right-10',
  'left-0 top-[44%] sm:-left-12 md:-left-3 lg:-left-6 xl:-left-12',
  'right-0 bottom-[22%] sm:-right-8 md:-right-2 lg:-right-8',
]

/** Four L-shaped corner marks, like a camera viewfinder. */
function Viewfinder({ className, size }: { className: string; size: string }) {
  const corner = `absolute ${size} border-lilac/70`
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <span className={`${corner} left-0 top-0 rounded-tl-md border-l border-t`} />
      <span className={`${corner} right-0 top-0 rounded-tr-md border-r border-t`} />
      <span className={`${corner} bottom-0 left-0 rounded-bl-md border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 rounded-br-md border-b border-r`} />
    </div>
  )
}

/**
 * Head-and-shoulders view of the hero avatar, framed like a camera viewfinder
 * (a nod to photography). It reuses the hero's image file, so the browser has
 * it cached already, and crops it with CSS. The image drifts slightly against
 * the scroll for a gentle parallax.
 */
export function Portrait() {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-22, 22])

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[24rem] px-6 sm:px-10 md:px-0 lg:max-w-[26rem]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-lilac/20 bg-[radial-gradient(circle_at_50%_28%,#3b1764,#140a22_58%,#08060d)] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]">
        {/* The avatar is full-length (2:3); 146% width and a -24% offset frame the head and shoulders. */}
        <motion.img
          style={{ y }}
          src={avatar1024}
          srcSet={`${avatar640} 640w, ${avatar1024} 1024w`}
          sizes="(min-width: 1024px) 620px, 560px"
          width={1024}
          height={1536}
          alt={`Portrait of ${profile.name}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute left-[-24%] top-[1%] w-[146%] max-w-none select-none"
        />

        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <Viewfinder className="inset-4" size="size-7" />
        {/* focus point on the face */}
        <Viewfinder className="left-[52%] top-[17%] size-[24%] -translate-1/2 opacity-80" size="size-2.5" />

        <div className="absolute inset-x-6 bottom-6">
          <p className="font-display text-lg font-semibold leading-tight">{profile.name}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-mist">
            <MapPin aria-hidden="true" className="size-3.5" />
            {profile.location}
          </p>
        </div>
      </div>

      <ul aria-label="Roles">
        {about.roles.map((role, i) => (
          <li key={role} className={`absolute ${CHIP_PLACEMENT[i % CHIP_PLACEMENT.length]}`}>
            <span
              className="animate-float glass glass-blur flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-sm"
              style={{ animationDelay: `${i * -1.7}s` }}
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-neon shadow-[0_0_8px_#d946ef]" />
              {role}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
