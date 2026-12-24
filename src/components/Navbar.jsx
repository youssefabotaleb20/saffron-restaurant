import { useEffect, useRef, useState } from 'react'

const LINKS = [['Story', '#story'], ['Menu', '#menu'], ['Room', '#room']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current.focus()
    }
    const wide = window.matchMedia('(min-width: 720px)')
    const onWide = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className={`nav ${scrolled || open ? 'is-solid' : ''}`}>
      <nav aria-label="Main" className="nav-bar">
        <a href="#top" className="nav-mark" onClick={() => setOpen(false)}>Saffron</a>
        <ul className="nav-links">
          {LINKS.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
        <a href="#reserve" className="nav-reserve">Reserve a table</a>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </nav>
      <div id="nav-sheet" className="nav-sheet" hidden={!open}>
        {[...LINKS, ['Reserve a table', '#reserve']].map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
    </header>
  )
}
