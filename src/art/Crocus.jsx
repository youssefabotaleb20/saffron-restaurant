// Crocus sativus, the saffron crocus. Every petal is one path that grows up
// from the throat (0,0) and is rotated open by CSS (see .petal in index.css).
const PETAL = 'M0 0 C-34 -60 -104 -170 -84 -274 C-72 -334 -28 -368 0 -392 C28 -368 72 -334 84 -274 C104 -170 34 -60 0 0Z'
const SHADE = 'M0 0 C34 -60 104 -170 84 -274 C72 -334 28 -368 0 -392 C22 -300 30 -130 0 0Z'
const VEINS = [
  'M0 -10 C-3 -120 -2 -250 0 -366',
  'M-3 -30 C-24 -120 -34 -230 -20 -330',
  'M3 -30 C24 -120 34 -230 20 -330',
  'M-8 -50 C-48 -130 -66 -210 -54 -288',
  'M8 -50 C48 -130 66 -210 54 -288',
]

// angle: where the petal rests once open. size: length against a full petal.
const BACK = [
  { angle: 2, size: 1, fill: '#A98BDD' },
  { angle: -39, size: 0.98, fill: '#9C7BD5' },
  { angle: 41, size: 0.98, fill: '#9C7BD5' },
]
const SIDES = [
  { angle: -76, size: 0.93, fill: '#BBA3E8' },
  { angle: 78, size: 0.93, fill: '#BBA3E8' },
]
const FRONT = [
  { angle: -21, size: 0.56, fill: '#C9B5EF' },
  { angle: 23, size: 0.54, fill: '#C2ACEC' },
]

/** Where the three threads leave the flower, in the SVG's own units. */
export const VIEW = { width: 840, height: 760 }
export const THROAT = { x: 420, y: 470 }
export const LIPS = [
  [[318, 236], [286, 216], [254, 222], [234, 250]],
  [[432, 176], [446, 146], [476, 140], [496, 166]],
  [[528, 244], [560, 220], [592, 224], [612, 252]],
]

function Petal({ angle, size, fill, order }) {
  return (
    <g className="petal" style={{ '--open': `${angle}deg`, '--shut': `${angle * 0.12}deg`, '--order': order }}>
      <g transform={`scale(${size})`}>
        <path d={PETAL} fill={fill} />
        <path d={SHADE} fill="#6F4DB4" opacity=".2" />
        <g fill="none" stroke="#5B369F" strokeWidth="2.4" strokeLinecap="round" opacity=".5">
          {VEINS.map((d) => <path key={d} d={d} />)}
        </g>
      </g>
    </g>
  )
}

export default function Crocus({ svgRef, className }) {
  const at = `translate(${THROAT.x} ${THROAT.y})`
  return (
    <svg ref={svgRef} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} className={className} aria-hidden="true">
      <path d="M420 760 C416 660 414 560 420 462" fill="none" stroke="#D9CCF4" strokeWidth="26" strokeLinecap="round" />
      <path d="M426 760 C423 660 421 560 426 470" fill="none" stroke="#8E6CCB" strokeWidth="7" opacity=".6" />
      <g transform={at}>
        {BACK.map((p, i) => <Petal key={p.angle} {...p} order={i} />)}
        {SIDES.map((p, i) => <Petal key={p.angle} {...p} order={i + 2} />)}
      </g>
      <g className="stamens" fill="#FFD23F" stroke="#E08A00" strokeWidth="2">
        <rect x="372" y="262" width="17" height="86" rx="8" transform="rotate(-14 380 348)" />
        <rect x="412" y="246" width="17" height="92" rx="8" transform="rotate(3 420 340)" />
        <rect x="454" y="264" width="17" height="86" rx="8" transform="rotate(17 462 350)" />
      </g>
      <g className="styles" fill="none" stroke="#C92614" strokeWidth="9" strokeLinecap="round">
        {LIPS.map(([lip, next]) => (
          <path
            key={lip[0]}
            pathLength="1"
            d={`M420 450 C420 380 ${lip[0] * 2 - next[0]} ${lip[1] * 2 - next[1] + 40} ${lip[0]} ${lip[1]}`}
          />
        ))}
      </g>
      <g transform={at}>
        {FRONT.map((p, i) => <Petal key={p.angle} {...p} order={i + 4} />)}
      </g>
    </svg>
  )
}
