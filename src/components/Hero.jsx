import { useEffect, useRef } from 'react'
import Crocus, { LIPS, VIEW } from '../art/Crocus'
import { clamp, easeOut, lerp, useReducedMotion } from '../lib/motion'

const NODES = 22
const PINNED = 4
// The petals open and the inner threads grow first (index.css); the ropes carry on from there.
const ROPES_START = 1450
const ROPES_FALL = 1700
// Keep in step with the wide hero layout in index.css.
const WIDE = '(min-width: 720px) and (min-aspect-ratio: 1/1)'

/** Turns a rope into a tapered outline that flares at the tip, like a real saffron thread. */
function outline(points, scale) {
  const left = []
  const right = []
  points.forEach((p, i) => {
    const a = points[Math.max(0, i - 1)]
    const b = points[Math.min(points.length - 1, i + 1)]
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1
    const nx = -(b.y - a.y) / length
    const ny = (b.x - a.x) / length
    const t = i / (points.length - 1)
    const half = scale * (4.5 + 3 * t + 9 * Math.max(0, (t - 0.72) / 0.28) ** 2)
    left.push([p.x + nx * half, p.y + ny * half])
    right.unshift([p.x - nx * half, p.y - ny * half])
  })
  const curve = (side) => side.slice(1).map(([x, y], i) => {
    const [px, py] = side[i]
    return `Q${px.toFixed(1)} ${py.toFixed(1)} ${((px + x) / 2).toFixed(1)} ${((py + y) / 2).toFixed(1)}`
  }).join('')
  // Frilled tip: three small lobes between the two edges.
  const [lx, ly] = left[left.length - 1]
  const [rx, ry] = right[0]
  const end = points[points.length - 1]
  const prev = points[points.length - 2]
  const d = Math.hypot(end.x - prev.x, end.y - prev.y) || 1
  const ox = ((end.x - prev.x) / d) * 13 * scale
  const oy = ((end.y - prev.y) / d) * 13 * scale
  const at = (t, out) => `${(lerp(lx, rx, t) + ox * out).toFixed(1)} ${(lerp(ly, ry, t) + oy * out).toFixed(1)}`
  const frill = `L${lx.toFixed(1)} ${ly.toFixed(1)}Q${at(0.1, 1.3)} ${at(0.33, 0.35)}Q${at(0.5, 1.6)} ${at(0.67, 0.35)}Q${at(0.9, 1.3)} ${at(1, 0)}`
  return `M${left[0][0].toFixed(1)} ${left[0][1].toFixed(1)}${curve(left)}${frill}${curve(right)}Z`
}

export default function Hero() {
  const heroRef = useRef(null)
  const flowerRef = useRef(null)
  const ledeRef = useRef(null)
  const ropeRefs = useRef([])
  const reduced = useReducedMotion()

  useEffect(() => {
    const hero = heroRef.current
    const flower = flowerRef.current
    const pointer = { x: -999, y: -999, vx: 0, vy: 0 }
    let box = null
    let ropes = []
    let frame = 0
    let started = 0
    let last = 0
    let visible = true

    const measure = () => {
      const h = hero.getBoundingClientRect()
      const f = flower.getBoundingClientRect()
      const scale = f.width / VIEW.width
      // On phones and upright tablets the copy sits under the wordmark, so the threads stop above it.
      const phone = !window.matchMedia(WIDE).matches
      const floor = phone ? ledeRef.current.offsetTop - 14 : h.height
      box = { top: f.top - h.top, left: f.left - h.left, scale, floor, pull: phone ? 0 : 0.55, height: h.height }
    }
    const pin = ([x, y]) => ({ x: box.left + x * box.scale, y: box.top + y * box.scale })

    const build = () => {
      measure()
      ropes = LIPS.map((lip) => {
        const anchors = lip.map(pin)
        const tail = anchors[PINNED - 1]
        const nodes = Array.from({ length: NODES }, (_, i) => {
          const p = anchors[i] ?? { x: tail.x, y: tail.y + (i - PINNED + 1) * 2 }
          return { x: p.x, y: p.y, px: p.x, py: p.y }
        })
        return { anchors, nodes }
      })
    }

    // How far each thread hangs: it grows once the flower is open, then is pulled down by scrolling.
    const lengthOf = (i, grown, scrolled) => {
      const reach = (box.pull ? [0.92, 1.12, 0.8] : [0.84, 0.97, 0.7])[i]
      const room = box.floor - ropes[i].anchors[PINNED - 1].y
      return room * reach * (grown + scrolled * box.pull)
    }

    const step = (time, grown, scrolled) => {
      ropes.forEach((rope, i) => {
        const { nodes, anchors } = rope
        const gap = lengthOf(i, grown, scrolled) / (NODES - PINNED)
        nodes.forEach((n, j) => {
          if (j < PINNED) { n.x = n.px = anchors[j].x; n.y = n.py = anchors[j].y; return }
          const breeze = Math.sin(time / 1400 + i * 2.1 + j * 0.16) * 0.035
          let vx = (n.x - n.px) * 0.965 + breeze
          let vy = (n.y - n.py) * 0.965 + 0.42
          const dx = n.x - pointer.x
          const dy = n.y - pointer.y
          const near = 1 - Math.hypot(dx, dy) / 110
          if (near > 0) {
            vx += clamp(pointer.vx, -40, 40) * near * 0.09
            vy += clamp(pointer.vy, -40, 40) * near * 0.05
          }
          n.px = n.x; n.py = n.y
          n.x += vx; n.y += vy
        })
        for (let k = 0; k < 14; k++) {
          for (let j = PINNED; j < NODES; j++) {
            const a = nodes[j - 1]
            const b = nodes[j]
            const dx = b.x - a.x
            const dy = b.y - a.y
            const d = Math.hypot(dx, dy) || 0.001
            const off = (d - gap) / d
            const share = j === PINNED ? 0 : 0.5
            a.x += dx * off * share; a.y += dy * off * share
            b.x -= dx * off * (1 - share); b.y -= dy * off * (1 - share)
          }
        }
      })
      pointer.vx *= 0.8
      pointer.vy *= 0.8
    }

    // shown: how much of each thread is out of the flower, 0..1.
    const draw = (shown) => ropes.forEach((rope, i) => {
      const count = Math.round(shown * NODES)
      ropeRefs.current[i]?.setAttribute('d', count < 2 ? '' : outline(rope.nodes.slice(0, count), Math.max(0.62, box.scale)))
    })

    const tick = (now) => {
      if (!started) started = now
      const grown = easeOut(clamp((now - started - ROPES_FALL) / 1700))
      const scrolled = clamp(window.scrollY / box.height)
      // Fixed steps, so the threads move the same on 60 Hz and 120 Hz screens.
      const steps = clamp(Math.round((now - (last || now)) / 8.33), 1, 5)
      last = now
      for (let s = 0; s < steps; s++) step(now, Math.max(0.02, grown), scrolled)
      draw(clamp((now - started - ROPES_START) / (ROPES_FALL - ROPES_START)))
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (reduced || frame || !visible || document.hidden) return
      last = 0
      frame = requestAnimationFrame(tick)
    }
    const settle = () => {
      build()
      for (let s = 0; s < 500; s++) step(0, 1, 0)
      draw(1)
    }

    let size = ''
    const onResize = () => {
      // Phones fire resize when the address bar hides; only a new width needs a rebuild.
      if (size === `${hero.clientWidth}x${hero.clientHeight}`) return
      size = `${hero.clientWidth}x${hero.clientHeight}`
      if (reduced) settle()
      else build()
    }
    const onMove = (e) => {
      const h = hero.getBoundingClientRect()
      const x = e.clientX - h.left
      const y = e.clientY - h.top
      if (pointer.x > -900) { pointer.vx = x - pointer.x; pointer.vy = y - pointer.y }
      pointer.x = x
      pointer.y = y
    }

    onResize()
    const sizes = new ResizeObserver(onResize)
    sizes.observe(hero)
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() }, { rootMargin: '0px 0px 60% 0px' })
    seen.observe(hero)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', wake)
    wake()
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [reduced])

  return (
    <section ref={heroRef} className="hero">
      <Crocus svgRef={flowerRef} className="hero-flower" />
      <h1 className="hero-word">Saffron</h1>
      <svg className="hero-threads" aria-hidden="true">
        {LIPS.map((_, i) => <path key={i} ref={(el) => { ropeRefs.current[i] = el }} />)}
      </svg>
      <div ref={ledeRef} className="hero-lede">
        <p>A Mediterranean kitchen in Zamalek, cooking with the red threads of one small flower.</p>
        <div className="hero-actions">
          <a href="#reserve" className="button">Reserve a table</a>
          <a href="#menu" className="link">See the menu</a>
        </div>
      </div>
      <p className="hero-hours">Dinner, Tuesday to Sunday<br />6:00 PM to 11:30 PM</p>
    </section>
  )
}
