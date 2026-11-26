import type { ProjectMotif } from '../../data/projects'

interface ProjectCoverProps {
  name: string
  motif?: ProjectMotif
  image?: string
  screenshot?: string
}

/**
 * Project thumbnail, in order of precedence:
 * - `image`: shown full-bleed.
 * - `screenshot`: a real app screenshot framed as a window on the purple backdrop.
 * - `motif`: an abstract cover drawn on the same backdrop.
 */
export function ProjectCover({ motif, name, image, screenshot }: ProjectCoverProps) {
  // SVG ids must be unique per cover type; screenshot covers have no motif.
  const key = motif ?? 'screenshot'
  return (
    // 16:10 on phones (unchanged), a slimmer 16:9 from tablet up. Drawn covers use
    // `slice` and the screenshot is a bleeding window, so both crop cleanly.
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.06] bg-ink md:aspect-video">
      {image ? (
        <img
          src={image}
          alt={`Screenshot of ${name}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
      ) : (
        <div className="relative h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
          <svg aria-hidden="true" viewBox="0 0 400 250" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id={`bg-${key}`} cx="70%" cy="30%" r="80%">
                <stop offset="0" stopColor="#3b1764" />
                <stop offset="0.55" stopColor="#140a22" />
                <stop offset="1" stopColor="#08060d" />
              </radialGradient>
              <linearGradient id={`stroke-${key}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#c084fc" />
                <stop offset="1" stopColor="#d946ef" />
              </linearGradient>
              <filter id={`glow-${key}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="400" height="250" fill={`url(#bg-${key})`} />
            <g stroke="rgb(192 132 252 / 0.06)">
              {Array.from({ length: 9 }, (_, i) => (
                <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="250" />
              ))}
              {Array.from({ length: 6 }, (_, i) => (
                <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} />
              ))}
            </g>
            {motif && <Motif motif={motif} />}
            {/* window chrome */}
            <g opacity="0.7">
              <circle cx="20" cy="18" r="3.5" fill="#d946ef" />
              <circle cx="32" cy="18" r="3.5" fill="#a855f7" />
              <circle cx="44" cy="18" r="3.5" fill="#6b5a80" />
            </g>
          </svg>

          {screenshot && (
            <>
              {/* The window bleeds off the right and bottom edges, like a peek into the app. */}
              <div className="absolute left-[8%] top-[15%] w-[96%] overflow-hidden rounded-tl-xl border border-lilac/30 shadow-[0_0_44px_-10px_rgb(168_85_247/0.6)]">
                <img src={screenshot} alt={`Screenshot of ${name}`} loading="lazy" decoding="async" className="block w-full" />
              </div>
              {/* Settles the bright screenshot into the dark card. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            </>
          )}
        </div>
      )}
    </div>
  )
}

function Motif({ motif }: { motif: ProjectMotif }) {
  const stroke = `url(#stroke-${motif})`
  const glow = `url(#glow-${motif})`

  switch (motif) {
    // TeamForge: people connected through shared work
    case 'network': {
      const nodes: [number, number, number][] = [
        [200, 125, 14],
        [110, 80, 8],
        [300, 70, 9],
        [90, 180, 7],
        [305, 185, 8],
        [205, 40, 6],
        [200, 210, 6],
        [40, 120, 5],
        [360, 125, 5],
      ]
      const edges = [
        [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [2, 8], [1, 5], [2, 5], [3, 6], [4, 6], [4, 8], [3, 7],
      ]
      return (
        <g filter={glow}>
          {edges.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="rgb(192 132 252 / 0.45)" strokeWidth="1" />
          ))}
          {nodes.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i === 0 ? '#d946ef' : '#1b1129'} stroke={stroke} strokeWidth="1.5" />
          ))}
        </g>
      )
    }
    // Burger Theory: stacked layers of a storefront / order
    case 'layers':
      return (
        <g filter={glow} fill="none" stroke={stroke} strokeWidth="1.6">
          <path d="M120 105 Q200 40 280 105 Z" fill="rgb(168 85 247 / 0.18)" />
          <rect x="112" y="115" width="176" height="14" rx="7" fill="rgb(217 70 239 / 0.25)" />
          <path d="M108 140 q11 -10 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0" />
          <rect x="116" y="152" width="168" height="18" rx="9" fill="rgb(192 132 252 / 0.2)" />
          <rect x="120" y="180" width="160" height="22" rx="11" fill="rgb(168 85 247 / 0.14)" />
          <g stroke="rgb(192 132 252 / 0.5)" strokeWidth="1">
            <rect x="300" y="60" width="70" height="46" rx="8" />
            <line x1="310" y1="76" x2="352" y2="76" />
            <line x1="310" y1="88" x2="340" y2="88" />
            <rect x="30" y="150" width="60" height="58" rx="8" />
            <line x1="40" y1="168" x2="78" y2="168" />
            <line x1="40" y1="180" x2="66" y2="180" />
            <line x1="40" y1="192" x2="72" y2="192" />
          </g>
        </g>
      )
    // CrimeLink Analyzer: radar sweep over linked data points
    case 'radar':
      return (
        <g filter={glow}>
          <g fill="none" stroke="rgb(192 132 252 / 0.35)" strokeWidth="1">
            <circle cx="200" cy="128" r="30" />
            <circle cx="200" cy="128" r="62" />
            <circle cx="200" cy="128" r="94" />
            <line x1="200" y1="20" x2="200" y2="236" />
            <line x1="92" y1="128" x2="308" y2="128" />
          </g>
          <path d="M200 128 L200 34 A94 94 0 0 1 282 82 Z" fill="rgb(217 70 239 / 0.25)" stroke={stroke} strokeWidth="1.2" />
          <g stroke="rgb(217 70 239 / 0.6)" strokeWidth="1" strokeDasharray="3 3">
            <line x1="236" y1="70" x2="158" y2="96" />
            <line x1="158" y1="96" x2="232" y2="178" />
          </g>
          {[
            [236, 70],
            [158, 96],
            [232, 178],
            [140, 170],
            [262, 120],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i < 3 ? 4 : 2.5} fill={i < 3 ? '#d946ef' : '#c084fc'} />
          ))}
        </g>
      )
    // PetCare: health pulse with a paw mark
    case 'pulse':
      return (
        <g filter={glow}>
          <path
            d="M20 150 H130 l14 -34 l18 70 l20 -98 l18 86 l12 -24 H380"
            fill="none"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <g fill="rgb(192 132 252 / 0.85)" transform="translate(300 62)">
            <ellipse cx="0" cy="18" rx="15" ry="12" />
            <ellipse cx="-17" cy="-2" rx="6" ry="8" />
            <ellipse cx="-6" cy="-12" rx="6" ry="8" />
            <ellipse cx="7" cy="-12" rx="6" ry="8" />
            <ellipse cx="18" cy="-2" rx="6" ry="8" />
          </g>
          <g fill="none" stroke="rgb(192 132 252 / 0.4)">
            <rect x="40" y="185" width="90" height="34" rx="10" />
            <circle cx="58" cy="202" r="7" />
            <line x1="72" y1="198" x2="118" y2="198" />
            <line x1="72" y1="207" x2="104" y2="207" />
          </g>
        </g>
      )
    // ChatMe: a phone conversation with text, a voice message, a shared photo and a new-message alert
    case 'chat':
      return <ChatMotif stroke={stroke} glow={glow} />
    // EduLog: attendance register, GPA ring, grade distribution and a PDF report
    case 'gradebook':
      return <GradebookMotif stroke={stroke} glow={glow} />
  }
}

const VOICE_WAVE = [4, 8, 12, 6, 10, 14, 7, 11, 5, 8]

function ChatMotif({ stroke, glow }: { stroke: string; glow: string }) {
  const incoming = { fill: '#1b1129', stroke: 'rgb(192 132 252 / 0.45)', strokeWidth: 1 }
  return (
    <g>
      <defs>
        <linearGradient id="chat-out" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a855f7" />
          <stop offset="1" stopColor="#d946ef" />
        </linearGradient>
      </defs>

      {/* someone typing */}
      <g filter={glow}>
        <rect x="40" y="70" width="70" height="34" rx="17" fill="rgb(168 85 247 / 0.12)" stroke="rgb(192 132 252 / 0.5)" />
        <path d="M58 103 l-10 13 l20 -9" fill="rgb(168 85 247 / 0.12)" stroke="rgb(192 132 252 / 0.5)" strokeLinejoin="round" />
        <circle cx="62" cy="87" r="3.2" fill="#c084fc" />
        <circle cx="75" cy="87" r="3.2" fill="#c084fc" opacity="0.7" />
        <circle cx="88" cy="87" r="3.2" fill="#c084fc" opacity="0.4" />
      </g>

      {/* shared photo */}
      <g fill="none" stroke="rgb(192 132 252 / 0.45)" strokeWidth="1">
        <rect x="46" y="150" width="68" height="50" rx="8" fill="rgb(27 17 41 / 0.8)" />
        <path d="M54 192 l16 -18 l11 11 l9 -8 l16 15 z" fill="rgb(168 85 247 / 0.35)" stroke="none" />
        <circle cx="100" cy="163" r="4.5" fill="rgb(217 70 239 / 0.7)" stroke="none" />
      </g>

      {/* phone */}
      <g filter={glow}>
        <rect x="150" y="28" width="100" height="240" rx="16" fill="#120b1d" stroke={stroke} strokeWidth="1.6" />
        <rect x="184" y="35" width="32" height="5" rx="2.5" fill="rgb(192 132 252 / 0.3)" />
        <circle cx="166" cy="57" r="7" fill="url(#chat-out)" />
        <line x1="178" y1="54" x2="214" y2="54" stroke="rgb(192 132 252 / 0.6)" strokeWidth="3" strokeLinecap="round" />
        <line x1="178" y1="62" x2="198" y2="62" stroke="rgb(192 132 252 / 0.3)" strokeWidth="2" strokeLinecap="round" />
        <line x1="150" y1="72" x2="250" y2="72" stroke="rgb(192 132 252 / 0.15)" />

        <rect x="158" y="82" width="60" height="16" rx="8" {...incoming} />
        <rect x="186" y="104" width="56" height="16" rx="8" fill="url(#chat-out)" />
        <rect x="158" y="126" width="46" height="16" rx="8" {...incoming} />

        {/* voice message */}
        <rect x="176" y="150" width="66" height="22" rx="11" fill="url(#chat-out)" />
        <path d="M186 156 l8 5 l-8 5 z" fill="#fff" />
        {VOICE_WAVE.map((h, i) => (
          <line
            key={i}
            x1={200 + i * 3.8}
            y1={161 - h / 2}
            x2={200 + i * 3.8}
            y2={161 + h / 2}
            stroke="rgb(255 255 255 / 0.85)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}

        <rect x="158" y="210" width="68" height="18" rx="9" fill="none" stroke="rgb(192 132 252 / 0.35)" />
        <circle cx="237" cy="219" r="8" fill="url(#chat-out)" />
        <path d="M233 219 h7 m-3 -3 l3 3 l-3 3" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* new message alert */}
      <g filter={glow}>
        <rect x="286" y="56" width="88" height="40" rx="10" fill="#1b1129" stroke="rgb(192 132 252 / 0.5)" />
        <circle cx="303" cy="76" r="9" fill="url(#chat-out)" />
        <line x1="318" y1="70" x2="362" y2="70" stroke="rgb(192 132 252 / 0.6)" strokeWidth="3" strokeLinecap="round" />
        <line x1="318" y1="82" x2="346" y2="82" stroke="rgb(192 132 252 / 0.3)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="372" cy="58" r="5" fill="#d946ef" />
      </g>

      {/* conversation members */}
      <g fill="#1b1129" stroke={stroke} strokeWidth="1.4">
        <circle cx="300" cy="172" r="11" />
        <circle cx="318" cy="172" r="11" />
        <circle cx="336" cy="172" r="11" />
      </g>
      <circle cx="345" cy="180" r="3.5" fill="#c084fc" />
    </g>
  )
}

// Present, Late or Absent per lesson, read left to right.
const REGISTER = 'PPLPPPAPPPPPPLPAPPPP'
// Grade counts A–E from the app's demo analytics.
const GRADE_COUNTS = [31, 22, 9, 2, 8]

function GradebookMotif({ stroke, glow }: { stroke: string; glow: string }) {
  const gpaCircumference = 2 * Math.PI * 30
  const maxCount = Math.max(...GRADE_COUNTS)
  return (
    <g>
      {/* attendance register */}
      <g filter={glow}>
        <rect x="36" y="44" width="150" height="172" rx="12" fill="rgb(27 17 41 / 0.7)" stroke="rgb(192 132 252 / 0.35)" />
        <line x1="50" y1="62" x2="110" y2="62" stroke="rgb(192 132 252 / 0.6)" strokeWidth="3" strokeLinecap="round" />
        <line x1="50" y1="72" x2="84" y2="72" stroke="rgb(192 132 252 / 0.3)" strokeWidth="2" strokeLinecap="round" />
        {REGISTER.split('').map((status, i) => {
          const x = 50 + (i % 5) * 26
          const y = 86 + Math.floor(i / 5) * 26
          if (status === 'P') return <rect key={i} x={x} y={y} width="20" height="20" rx="5" fill="rgb(168 85 247 / 0.55)" stroke="#c084fc" />
          if (status === 'L')
            return <rect key={i} x={x} y={y} width="20" height="20" rx="5" fill="rgb(217 70 239 / 0.15)" stroke="#d946ef" strokeDasharray="3 2" />
          return <rect key={i} x={x} y={y} width="20" height="20" rx="5" fill="none" stroke="rgb(192 132 252 / 0.25)" />
        })}
      </g>
      <g fontSize="7" fill="#a8a0b5">
        <rect x="50" y="196" width="7" height="7" rx="2" fill="rgb(168 85 247 / 0.55)" />
        <text x="60" y="202">Present</text>
        <rect x="92" y="196" width="7" height="7" rx="2" fill="none" stroke="#d946ef" strokeDasharray="2 1" />
        <text x="102" y="202">Late</text>
        <rect x="126" y="196" width="7" height="7" rx="2" fill="none" stroke="rgb(192 132 252 / 0.4)" />
        <text x="136" y="202">Absent</text>
      </g>

      {/* GPA ring */}
      <g filter={glow}>
        <circle cx="262" cy="92" r="30" fill="none" stroke="rgb(192 132 252 / 0.15)" strokeWidth="7" />
        <circle
          cx="262"
          cy="92"
          r="30"
          fill="none"
          stroke={stroke}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${gpaCircumference * 0.77} ${gpaCircumference}`}
          transform="rotate(-90 262 92)"
        />
      </g>
      <text x="262" y="95" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">
        3.08
      </text>
      <text x="262" y="106" textAnchor="middle" fontSize="7" fill="#a8a0b5">
        GPA
      </text>

      {/* PDF report */}
      <g filter={glow}>
        <path d="M318 50 h30 l14 14 v44 h-44 z" fill="#1b1129" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M348 50 v14 h14" fill="none" stroke={stroke} strokeWidth="1.2" />
        <line x1="326" y1="74" x2="346" y2="74" stroke="rgb(192 132 252 / 0.4)" strokeWidth="2" strokeLinecap="round" />
        <line x1="326" y1="81" x2="352" y2="81" stroke="rgb(192 132 252 / 0.4)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <text x="340" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="#c084fc">
        PDF
      </text>

      {/* grade distribution */}
      <line x1="214" y1="214" x2="372" y2="214" stroke="rgb(192 132 252 / 0.3)" />
      {GRADE_COUNTS.map((count, i) => {
        const h = (count / maxCount) * 62
        const x = 222 + i * 30
        return (
          <g key={i}>
            <rect x={x} y={214 - h} width="18" height={h} rx="4" fill={stroke} opacity={1 - i * 0.12} filter={glow} />
            <text x={x + 9} y="226" textAnchor="middle" fontSize="8" fill="#a8a0b5">
              {'ABCDE'[i]}
            </text>
          </g>
        )
      })}
    </g>
  )
}
