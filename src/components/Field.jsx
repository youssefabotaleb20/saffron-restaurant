import { useEffect, useRef } from 'react'
import { clamp, easeInOut, easeOut, lerp, seeded, span, useReducedMotion, useScrollScene } from '../lib/motion'

const COUNT = 150
const PETALS = ['#BBA3E8', '#A98BDD', '#9777D0']

// Both layouts add up to 150: 15 rows of 10, or 12 staggered rows of 13 and 12.
const TALL = { cols: 10, rows: Array(15).fill(10) }
const WIDE = { cols: 13, rows: Array.from({ length: 12 }, (_, i) => (i % 2 ? 12 : 13)) }

/** 150 flowers in loose rows. u and v are 0..1 across the planted area. */
function plant({ cols, rows }) {
  const random = seeded(41)
  const spots = rows.flatMap((n, row) => Array.from({ length: n }, (_, col) => ({ row, col: col + (cols - n) / 2 })))
  return spots.map(({ row, col }) => {
    const angle = random() * Math.PI * 2
    const radius = Math.sqrt(random())
    return {
      u: (col + 0.5 + (random() - 0.5) * 0.36) / cols,
      v: (row + 0.5 + (random() - 0.5) * 0.36) / rows.length,
      turn: random() * Math.PI,
      size: 0.85 + random() * 0.3,
      shade: PETALS[Math.floor(random() * 3)],
      order: col / cols * 0.75 + random() * 0.25,
      heapX: Math.cos(angle) * radius,
      heapY: Math.sin(angle) * radius,
      heapTurn: random() * Math.PI * 2,
    }
  }).sort((a, b) => a.order - b.order)
}

function drawFlower(ctx, x, y, r, f, bloom) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(f.turn - (1 - bloom) * 1.2)
  const reach = r * (0.3 + 0.7 * bloom)
  for (let ring = 0; ring < 2; ring++) {
    ctx.fillStyle = ring ? '#D3C2F3' : f.shade
    for (let k = 0; k < 3; k++) {
      ctx.save()
      ctx.rotate((k * 2 + ring) * Math.PI / 3)
      ctx.beginPath()
      const w = reach * 0.44
      ctx.moveTo(0, 0)
      ctx.bezierCurveTo(-w, -reach * 0.3, -w, -reach * 0.8, 0, -reach)
      ctx.bezierCurveTo(w, -reach * 0.8, w, -reach * 0.3, 0, 0)
      ctx.fill()
      ctx.restore()
    }
  }
  ctx.fillStyle = '#F7B21B'
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.13 * bloom, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function drawThreads(ctx, x, y, r, turn, together) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(turn)
  ctx.beginPath()
  for (let k = 0; k < 3; k++) {
    const a = lerp(k * Math.PI * 2 / 3, k * 0.35, together)
    const cx = Math.cos(a)
    const cy = Math.sin(a)
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(cx * r * 0.5 - cy * r * 0.2, cy * r * 0.5 + cx * r * 0.2, cx * r, cy * r)
  }
  ctx.stroke()
  ctx.restore()
}

export default function Field() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const plotRef = useRef(null)
  const panRef = useRef(null)
  const countRef = useRef(null)
  const gramsRef = useRef(null)
  const needleRef = useRef(null)
  const scene = useRef({ progress: 0, flowers: [], width: 0, height: 0 })
  const reduced = useReducedMotion()

  const paint = (progress) => {
    const s = scene.current
    s.progress = progress
    if (!s.width) return
    const ctx = canvasRef.current.getContext('2d')
    const { plot, pan, cell } = s
    ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0)
    ctx.clearRect(0, 0, s.width, s.height)
    ctx.lineCap = 'round'
    let picked = 0

    const moving = []
    s.flowers.forEach((f, i) => {
      const order = i / COUNT
      const x = plot.x + f.u * plot.w
      const y = plot.y + f.v * plot.h
      const r = cell * 0.56 * f.size
      const bloom = easeOut(span(progress, order * 0.24 - 0.06, order * 0.24 + 0.1))
      const flight = span(progress, 0.36 + order * 0.4, 0.5 + order * 0.4)
      if (flight >= 1) picked++
      ctx.globalAlpha = 1 - 0.62 * span(flight, 0, 0.5)
      drawFlower(ctx, x, y, r, f, bloom)
      if (bloom > 0.3) moving.push({ f, x, y, r: r * 0.62 * bloom, flight })
    })

    ctx.globalAlpha = 1
    ctx.strokeStyle = '#E8432B'
    ctx.lineWidth = Math.max(1.6, cell * 0.055)
    moving.forEach(({ f, x, y, r, flight }) => {
      const t = easeInOut(flight)
      const tx = pan.x + f.heapX * pan.r * 0.6
      const ty = pan.y - (1 - Math.hypot(f.heapX, f.heapY)) * pan.r * 0.34 + f.heapY * pan.r * 0.05
      const lift = Math.sin(t * Math.PI) * -Math.min(140, s.height * 0.16)
      drawThreads(ctx, lerp(x, tx, t), lerp(y, ty, t) + lift, lerp(r, Math.max(8, pan.r * 0.15), t), lerp(f.turn, f.heapTurn + 4, t), t)
    })

    countRef.current.textContent = picked
    gramsRef.current.textContent = (picked / COUNT).toFixed(2)
    needleRef.current.style.transform = `rotate(${lerp(-58, 58, picked / COUNT)}deg)`
  }

  useScrollScene(sectionRef, paint, !reduced)

  useEffect(() => {
    const canvas = canvasRef.current
    const measure = () => {
      const s = scene.current
      const stage = canvas.parentElement.getBoundingClientRect()
      const plot = plotRef.current.getBoundingClientRect()
      const pan = panRef.current.getBoundingClientRect()
      const layout = plot.width > plot.height * 0.85 ? WIDE : TALL
      s.dpr = clamp(window.devicePixelRatio || 1, 1, 2)
      s.width = stage.width
      s.height = stage.height
      canvas.width = Math.round(stage.width * s.dpr)
      canvas.height = Math.round(stage.height * s.dpr)
      s.plot = { x: plot.left - stage.left, y: plot.top - stage.top, w: plot.width, h: plot.height }
      s.pan = { x: pan.left - stage.left + pan.width / 2, y: pan.top - stage.top + pan.height * 0.17, r: pan.width / 2 }
      s.cell = Math.min(plot.width / layout.cols, plot.height / layout.rows.length)
      if (s.layout !== layout) { s.layout = layout; s.flowers = plant(layout) }
      paint(reduced ? 1 : s.progress)
    }
    measure()
    const sizes = new ResizeObserver(measure)
    sizes.observe(canvas.parentElement)
    sizes.observe(panRef.current)
    return () => sizes.disconnect()
  }, [reduced])

  return (
    <>
      <section id="story" ref={sectionRef} className={`field ${reduced ? 'is-still' : ''}`}>
        <div className="field-stage">
          <canvas ref={canvasRef} aria-hidden="true" />
          <div className="field-copy">
            <h2>It takes about 150 flowers to make one gram</h2>
            <p>Each crocus gives three threads. They are picked by hand on the morning the flower opens.</p>
            <div className="scale" role="img" aria-label="150 flowers, 450 threads, one gram of saffron">
              <svg ref={panRef} viewBox="0 0 220 150" className="scale-art">
                <path d="M6 24 C30 62 190 62 214 24Z" fill="#E09A0C" />
                <ellipse cx="110" cy="24" rx="104" ry="15" fill="#F7B21B" />
                <ellipse cx="110" cy="25" rx="92" ry="10" fill="#C98605" />
                <path d="M100 52 H120 V74 H100Z" fill="#C98605" />
                <path d="M44 146 C44 100 70 72 110 72 C150 72 176 100 176 146Z" fill="#F7B21B" />
                <path d="M70 134 A42 42 0 0 1 150 134Z" fill="#FFF4D6" />
                <path ref={needleRef} className="needle" d="M108 134 L110 99 L112 134Z" fill="#C92614" />
              </svg>
              <p className="scale-read">
                <span><b ref={countRef}>0</b> flowers</span>
                <span><b ref={gramsRef}>0.00</b> grams</span>
              </p>
            </div>
          </div>
          <div ref={plotRef} className="field-plot" />
        </div>
      </section>
      <section className="kitchen">
        <p className="kitchen-lead">So we use it carefully, and we never hide it.</p>
        <div className="kitchen-body">
          <p>Good food starts with good relationships: with our farmers, with our neighbours in Zamalek, and with the traditions we cook from.</p>
          <p>The rest of the plate follows the season. The menu is short, it changes with the market, and everything on it is cooked to order.</p>
        </div>
      </section>
    </>
  )
}
