import { useEffect, useRef } from 'react'

const SEEN = 'saffron-notice-seen'
// Storage can be blocked (private windows, strict settings); the notice still has to work.
const seen = () => { try { return sessionStorage.getItem(SEEN) } catch { return null } }
const remember = () => { try { sessionStorage.setItem(SEEN, '1') } catch { /* shown again next load */ } }

/** Opens once per visit, after the flower in the hero has finished opening. */
export default function PortfolioNotice() {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (seen()) return
    const timer = setTimeout(() => {
      if (!dialogRef.current.open) dialogRef.current.showModal()
    }, 3200)
    return () => clearTimeout(timer)
  }, [])

  const close = () => dialogRef.current.close()

  return (
    <dialog
      ref={dialogRef}
      className="notice"
      aria-labelledby="notice-title"
      onClose={remember}
      onClick={(e) => e.target === dialogRef.current && close()}
    >
      <div className="notice-body">
        <h2 id="notice-title">This is a portfolio project</h2>
        <p>
          Welcome to Saffron, a concept restaurant website made to show my work in design,
          front-end development and animation.
        </p>
        <p>
          It is <strong>not a real business</strong>. The menu, prices and contact details are made
          up, and the reservation form does not send or save anything.
        </p>
        <div className="notice-actions">
          <button type="button" className="button" onClick={close} autoFocus>Explore the demo</button>
          <a className="link" href="https://youssefabotaleb20.github.io/Portfolio/" target="_blank" rel="noopener noreferrer">View my portfolio</a>
        </div>
        <p className="notice-credit">Designed and developed by Youssef Abotaleb</p>
      </div>
    </dialog>
  )
}
