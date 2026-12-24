import { useEffect, useRef, useState } from 'react'
import Plate from '../art/plates'

const COURSES = [
  { title: 'Starters', dishes: [
    { id: 'bruschetta', name: 'Saffron Bruschetta', desc: 'Toasted sourdough, heirloom tomatoes, burrata, aged balsamic', price: 185 },
    { id: 'bisque', name: 'Bisque du Jour', desc: 'Roasted lobster bisque, cream, cognac, croutons', price: 220 },
    { id: 'salad', name: 'Heritage Salad', desc: 'Wild arugula, roasted figs, candied walnuts, pomegranate', price: 160 },
  ] },
  { title: 'Mains', dishes: [
    { id: 'wagyu', name: 'Wagyu Tenderloin', desc: 'A5 wagyu, truffle butter, seasonal vegetables, red wine jus', price: 890 },
    { id: 'seabass', name: 'Sea Bass Royale', desc: 'Pan-seared sea bass, saffron risotto, lemon beurre blanc, capers', price: 540 },
    { id: 'harvest', name: 'Garden Harvest', desc: "Roasted seasonal vegetables, quinoa tabbouleh, za'atar tahini", price: 320 },
  ] },
  { title: 'Desserts', dishes: [
    { id: 'tart', name: 'Lemon Tart', desc: 'Citrus curd, Swiss meringue, pistachio shortbread', price: 145 },
    { id: 'dome', name: 'Dark Chocolate Dome', desc: 'Valrhona 72%, salted caramel core, gold leaf', price: 175 },
    { id: 'pannacotta', name: 'Rose Panna Cotta', desc: 'Rosewater vanilla cream, strawberry coulis, rose petals', price: 130 },
  ] },
]
const ALL = COURSES.flatMap((c) => c.dishes)

export default function Menu() {
  const [active, setActive] = useState('seabass')
  const listRef = useRef(null)
  const dish = ALL.find((d) => d.id === active)

  // On phones the plate stays pinned above the list and follows the dish being read.
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 899px)')
    let observer
    const watch = () => {
      observer?.disconnect()
      if (!phone.matches) return
      observer = new IntersectionObserver((entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(hit.target.dataset.dish)
      }, { rootMargin: '-64% 0px -35% 0px' })
      listRef.current.querySelectorAll('[data-dish]').forEach((el) => observer.observe(el))
    }
    watch()
    phone.addEventListener('change', watch)
    return () => { observer?.disconnect(); phone.removeEventListener('change', watch) }
  }, [])

  return (
    <section id="menu" className="menu">
      <div className="menu-table">
        <div className="menu-plate"><Plate dish={dish.id} name={dish.name} /></div>
      </div>
      <div className="menu-list" ref={listRef}>
        <h2>The menu</h2>
        {COURSES.map((course) => (
          <div key={course.title} className="course">
            <h3>{course.title}</h3>
            <ul>
              {course.dishes.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    data-dish={d.id}
                    className="dish"
                    aria-pressed={active === d.id}
                    onClick={() => setActive(d.id)}
                    onFocus={() => setActive(d.id)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(d.id)}
                  >
                    <span className="dish-name">
                      {d.name}
                      <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8 C24 1 40 13 66 7 S110 2 134 8 S176 11 198 5" /></svg>
                    </span>
                    <span className="dish-price">EGP {d.price}</span>
                    <span className="dish-desc">{d.desc}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
