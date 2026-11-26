import { motion, useReducedMotion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import avatar640 from '../../assets/avatar-640.webp'
import avatar1024 from '../../assets/avatar.webp'
import { profile } from '../../data/profile'

/**
 * The hero centrepiece: the 3D avatar standing on its neon platform, with an
 * ambient glow, slow orbit rings and a floating glass name card. The image is
 * never cropped: it keeps its 2:3 ratio and uses object-contain.
 *
 * On phones the name card sits below the figure so it never covers it; from
 * `sm` upward it floats beside the avatar.
 */
export function AvatarStage() {
  const reduceMotion = useReducedMotion()
  const float = reduceMotion
    ? undefined
    : { y: [0, -14, 0], transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' as const } }

  return (
    <div className="relative mx-auto flex flex-col items-center">
      <div className="relative isolate aspect-[2/3] w-[min(74vw,360px)] sm:w-[min(62vw,440px)] lg:h-[min(84svh,780px)] lg:w-auto 2xl:h-[min(86svh,900px)]">
        {/* ambient glow */}
        <div
          aria-hidden="true"
          className="animate-pulse-glow absolute left-1/2 top-[38%] -z-10 aspect-square w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(168_85_247/0.42)_0%,rgb(217_70_239/0.14)_38%,transparent_68%)] blur-2xl"
        />

        {/* orbit rings */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="animate-orbit absolute left-1/2 top-[40%] -z-10 w-[118%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
        >
          <circle cx="200" cy="200" r="190" fill="none" stroke="rgb(192 132 252 / 0.22)" strokeWidth="0.8" strokeDasharray="2 7" />
          <circle cx="200" cy="10" r="3.5" fill="#d946ef" style={{ filter: 'drop-shadow(0 0 6px #d946ef)' }} />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="animate-orbit-reverse absolute left-1/2 top-[40%] -z-10 w-[88%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
        >
          <circle cx="200" cy="200" r="190" fill="none" stroke="rgb(168 85 247 / 0.3)" strokeWidth="0.8" />
          <circle cx="10" cy="200" r="2.5" fill="#c084fc" style={{ filter: 'drop-shadow(0 0 6px #c084fc)' }} />
          <circle cx="390" cy="200" r="2" fill="#c084fc" opacity="0.7" />
        </svg>

        {/* floor glow under the platform */}
        <div
          aria-hidden="true"
          className="absolute bottom-[1%] left-1/2 -z-10 h-[8%] w-[80%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgb(217_70_239/0.55),transparent_70%)] blur-xl"
        />

        <motion.div className="h-full w-full" animate={float}>
          <img
            src={avatar1024}
            srcSet={`${avatar640} 640w, ${avatar1024} 1024w`}
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 440px, 74vw"
            width={1024}
            height={1536}
            alt={`3D avatar of ${profile.name} in a black suit and purple tie, standing on a glowing neon platform`}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="h-full w-full select-none object-contain drop-shadow-[0_30px_60px_rgb(8_6_13/0.8)]"
          />
        </motion.div>
      </div>

      {/* floating name card */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 -mt-2 sm:absolute sm:bottom-[19%] sm:left-[-12%] sm:mt-0 lg:left-[-22%]"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="glass glow-border rounded-2xl px-5 py-3.5 text-left sm:py-4"
        >
          <p className="font-display text-base font-bold leading-tight text-white sm:text-lg">{profile.name}</p>
          <p className="mt-0.5 text-xs font-semibold text-lilac sm:text-sm">{profile.title}</p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-mist">
            <MapPin aria-hidden="true" className="size-3.5" />
            {profile.location}
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
