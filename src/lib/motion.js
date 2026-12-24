import { useEffect, useRef, useState } from 'react'

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
export const lerp = (a, b, t) => a + (b - a) * t
/** Progress of v between a and b, clamped to 0..1. */
export const span = (v, a, b) => clamp((v - a) / (b - a))
export const easeOut = (t) => 1 - (1 - t) ** 3
export const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** Small seeded generator, so drawings look scattered but never change between renders. */
export function seeded(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const query = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/**
 * Calls onProgress(0..1) as a tall section scrolls past its pinned stage.
 * The value is smoothed, and the loop stops as soon as it has caught up.
 */
export function useScrollScene(ref, onProgress, enabled = true) {
  const callback = useRef(onProgress)
  callback.current = onProgress

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    let current = null
    let frame = 0

    const target = () => {
      const { top, height } = el.getBoundingClientRect()
      return clamp(-top / Math.max(1, height - window.innerHeight))
    }
    const tick = () => {
      const goal = target()
      current = current === null ? goal : lerp(current, goal, 0.16)
      if (Math.abs(goal - current) < 0.0004) current = goal
      callback.current(current)
      frame = current === goal ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    wake()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
    }
  }, [ref, enabled])
}
