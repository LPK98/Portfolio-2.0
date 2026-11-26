import { profile } from '../../data/profile'
import logo from '../../assets/logo.png'

interface LogoProps {
  showName?: boolean
  className?: string
}

/** Neon "LP" logo mark with the brand name; links back to the top of the page. */
export function Logo({ showName = true, className = '' }: LogoProps) {
  return (
    <a href="#home" className={`group inline-flex items-center gap-3 ${className}`} aria-label={`${profile.brandName}, back to top`}>
      {/* The artwork sits on black; `screen` blending drops that black into the dark header. */}
      <img
        src={logo}
        alt=""
        width={175}
        height={120}
        className="h-10 w-auto mix-blend-screen transition-[filter] duration-300 group-hover:drop-shadow-[0_0_10px_rgb(168_85_247/0.7)]"
        decoding="async"
      />
      {showName && (
        <span className="font-display text-lg font-semibold tracking-tight text-white [font-stretch:92%]">
          {profile.brandName}
        </span>
      )}
    </a>
  )
}
