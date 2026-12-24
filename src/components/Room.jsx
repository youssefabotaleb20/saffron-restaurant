import { useRef } from 'react'
import { clamp, lerp, seeded, span, useReducedMotion, useScrollScene } from '../lib/motion'

const random = seeded(77)
const BUILDINGS = Array.from({ length: 26 }, (_, i) => ({ x: i * 58 - 20, w: 44 + random() * 26, h: 34 + random() * 74 }))
const WINDOWS = BUILDINGS.flatMap((b) => Array.from({ length: 5 }, () => ({
  x: b.x + 6 + random() * (b.w - 16), y: 520 - 10 - random() * (b.h - 18), on: random(),
})))
const STARS = Array.from({ length: 60 }, () => ({ x: random() * 1440, y: 290 + random() * 150, r: 0.8 + random() * 1.4 }))
const GLINTS = Array.from({ length: 46 }, () => ({ x: random() * 1440, y: 532 + random() * 120, w: 14 + random() * 50 }))

const arch = (x) => `M${x} 670 V470 A170 170 0 0 1 ${x + 340} 470 V670Z`
const ARCHES = [100, 550, 1000]

function Palm({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0 C-6 -40 2 -80 4 -112 L10 -112 C8 -76 4 -40 6 0Z" />
      {[-160, -128, -92, -52, -18, 12, 190].map((a) => <path key={a} transform={`translate(7 -112) rotate(${a})`} d="M0 0 C18 -14 42 -12 60 8 C40 0 20 2 0 6Z" />)}
    </g>
  )
}

function Felucca({ boatRef, s }) {
  return (
    <g ref={boatRef}>
      <g transform={`scale(${s})`}>
        <path d="M-44 0 C-30 14 34 14 50 -4 L44 -2 H-40Z" fill="#241038" />
        <path d="M-6 -2 L4 -116 C34 -78 44 -40 40 -10Z" fill="#FFF3DC" />
        <path d="M-10 0 L6 -122" stroke="#241038" strokeWidth="3" />
      </g>
    </g>
  )
}

function Table({ x, s = 1 }) {
  return (
    <g transform={`translate(${x} 900) scale(${s})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`} fill="var(--chair)">
          <path d="M150 20 V-150 C150 -172 192 -172 192 -150 V20 H180 V-60 H162 V20Z" />
          <path d="M118 -64 H192 V-48 H118Z" />
        </g>
      ))}
      <path d="M-128 -104 H128 L146 20 H-146Z" fill="var(--cloth)" />
      <path d="M-128 -104 H128 L132 -78 C100 -66 70 -90 34 -76 C0 -64 -40 -90 -74 -76 C-100 -66 -118 -76 -132 -78Z" fill="var(--cloth-light)" />
      <g fill="#FFFFFF" stroke="#D9CCF0" strokeWidth="2"><ellipse cx="-74" cy="-106" rx="38" ry="6" /><ellipse cx="74" cy="-106" rx="38" ry="6" /></g>
      <path d="M-24 -150 C-24 -128 -12 -128 -12 -126 V-110 H-20 V-106 H0 V-110 H-8 V-126 C-8 -128 4 -128 4 -150Z" transform="translate(-14 0)" fill="#FFF" opacity=".55" />
      <rect x="12" y="-136" width="11" height="30" rx="2" fill="#FFF3DC" />
      <g className="flame"><path d="M17.500 -160 C27 -148 24 -137 17.500 -137 C11 -137 8 -148 17.500 -160Z" fill="#F7B21B" /><path d="M17.500 -150 C22 -144 20 -138 17.500 -138 C15 -138 13 -144 17.500 -150Z" fill="#FFF3DC" /></g>
    </g>
  )
}

function Lamp({ x, y, order }) {
  return (
    <g className="lamp" style={{ '--order': order }}>
      <path className="cord-long" d={`M${x} -900 C${x + 3} -200 ${x - 3} 0 ${x} ${y}`} stroke="#C92614" strokeWidth="6" fill="none" />
      <g className="cord-short"><path d={`M${x} 262 V${y}`} stroke="#C92614" strokeWidth="6" /><circle cx={x} cy="262" r="9" fill="#C92614" /></g>
      <circle className="lamp-halo" cx={x} cy={y + 60} r="230" fill="url(#halo)" />
      <path className="lamp-shade" d={`M${x - 12} ${y} H${x + 12} C${x + 22} ${y + 18} ${x + 62} ${y + 30} ${x + 66} ${y + 66} H${x - 66} C${x - 62} ${y + 30} ${x - 22} ${y + 18} ${x - 12} ${y}Z`} />
      <ellipse className="lamp-mouth" cx={x} cy={y + 66} rx="66" ry="9" />
    </g>
  )
}

export default function Room() {
  const sectionRef = useRef(null)
  const sunRef = useRef(null)
  const boats = [useRef(null), useRef(null)]
  const reduced = useReducedMotion()

  const paint = (p) => {
    const style = sectionRef.current.style
    style.setProperty('--dusk', span(p, 0.05, 0.5).toFixed(3))
    style.setProperty('--night', span(p, 0.42, 0.85).toFixed(3))
    style.setProperty('--lamps', span(p, 0.5, 0.8).toFixed(3))
    sunRef.current.setAttribute('transform', `translate(${lerp(620, 600, p)} ${lerp(392, 600, clamp(p / 0.6))})`)
    boats[0].current.setAttribute('transform', `translate(${lerp(560, 860, p)} 590)`)
    boats[1].current.setAttribute('transform', `translate(${lerp(1330, 1060, p)} 556)`)
  }
  useScrollScene(sectionRef, paint, !reduced)

  return (
    <section
      id="room"
      ref={sectionRef}
      className={`room ${reduced ? 'is-still' : ''}`}
      style={{ '--dusk': reduced ? 1 : 0, '--night': reduced ? 1 : 0, '--lamps': reduced ? 1 : 0 }}
    >
      <div className="room-stage">
        <svg viewBox="0 0 1440 900" role="img" aria-label="The dining room at dusk: three tall arched windows over the Nile, with feluccas, palms and the Cairo Tower">
          <defs>
            <linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CC7E8" /><stop offset=".6" stopColor="#FCE3A6" /></linearGradient>
            <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4FA8" /><stop offset=".38" stopColor="#E8604A" /><stop offset=".62" stopColor="#FBC04A" /></linearGradient>
            <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E0A33" /><stop offset=".62" stopColor="#47307F" /></linearGradient>
            <radialGradient id="halo"><stop offset="0" stopColor="#FFD877" stopOpacity=".62" /><stop offset=".45" stopColor="#FFC445" stopOpacity=".2" /><stop offset="1" stopColor="#FFC445" stopOpacity="0" /></radialGradient>
          </defs>

          <rect y="270" width="1440" height="420" fill="url(#day)" />
          <rect y="270" width="1440" height="420" fill="url(#dusk)" className="is-dusk" />
          <rect y="270" width="1440" height="420" fill="url(#night)" className="is-night" />
          <g fill="#FFF" className="is-night">{STARS.map((s) => <circle key={s.x} cx={s.x} cy={s.y} r={s.r} />)}</g>
          <circle ref={sunRef} r="38" fill="#FFF0B5" transform="translate(600 600)" />

          <g className="skyline">
            {BUILDINGS.map((b) => <rect key={b.x} x={b.x} y={520 - b.h} width={b.w} height={b.h} />)}
            <path d="M774 520 L784 352 H806 L816 520Z" />
            <path d="M784 356 L770 330 H820 L806 356Z M782 330 L786 314 H804 L808 330Z M793 314 V276 H797 V314Z" />
            <Palm x={690} y={522} s={0.95} /><Palm x={652} y={522} s={0.7} /><Palm x={210} y={522} s={1} /><Palm x={1250} y={522} s={0.9} /><Palm x={1290} y={522} s={0.7} /><Palm x={900} y={522} s={0.6} />
          </g>
          <g className="tower-lattice" fill="none" strokeWidth="1.6">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${783 - i * 1.2} ${362 + i * 19} L${807 + (i + 1) * 1.2} ${381 + i * 19} M${807 + i * 1.2} ${362 + i * 19} L${783 - (i + 1) * 1.2} ${381 + i * 19}`} />)}
          </g>
          <g className="is-night">
            {WINDOWS.map((w) => w.on > 0.35 && <rect key={w.x} x={w.x} y={w.y} width="4" height="6" fill="#FFD36B" />)}
            <circle cx="795" cy="276" r="4" fill="#FF6A4D" />
          </g>

          <rect y="520" width="1440" height="170" fill="#7FB7CF" />
          <rect y="520" width="1440" height="170" fill="#E58A4E" className="is-dusk" />
          <rect y="520" width="1440" height="170" fill="#2B1C5E" className="is-night" />
          <g className="glints">{GLINTS.map((g) => <rect key={g.x} x={g.x} y={g.y} width={g.w} height="2.500" rx="1" />)}</g>
          <Felucca boatRef={boats[1]} s={0.72} />
          <Felucca boatRef={boats[0]} s={1.05} />

          <path className="wall" fillRule="evenodd" d={`M-1800 -900 H3240 V900 H-1800Z ${ARCHES.map(arch).join(' ')}`} />
          <g className="frames" fill="none" strokeWidth="12">
            {ARCHES.map((x) => <path key={x} d={arch(x)} />)}
          </g>
          <g className="frames" fill="none" strokeWidth="5">
            {ARCHES.map((x) => <path key={x} d={`M${x + 113} 670 V${470 - 160} M${x + 227} 670 V${470 - 160} M${x} 470 H${x + 340}`} />)}
          </g>
          {ARCHES.map((x) => <rect key={x} className="sill" x={x - 22} y="668" width="384" height="18" rx="4" />)}
          <rect className="floor" x="-1800" y="812" width="5040" height="90" />
          <Table x={270} s={0.96} /><Table x={1170} s={0.96} /><Table x={720} />
          <Lamp x={270} y={330} order={0} /><Lamp x={720} y={330} order={1} /><Lamp x={1170} y={330} order={2} />
        </svg>
        <div className="room-copy">
          <h2>The room faces the river</h2>
          <p>Come at six in summer and watch the light go. When it does, we light the lamps.</p>
        </div>
      </div>
    </section>
  )
}
