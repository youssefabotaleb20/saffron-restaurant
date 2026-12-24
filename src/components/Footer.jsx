const COLUMNS = [
  { title: 'Restaurant', links: [['Story', '#story'], ['Menu', '#menu'], ['Room', '#room'], ['Reserve a table', '#reserve']] },
  { title: 'This site', links: [['Built by Youssef Abotaleb', 'https://youssefabotaleb20.github.io/Portfolio/'], ['Source code on GitHub', 'https://github.com/youssefabotaleb20/saffron-restaurant']] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-word" lang="ar" dir="rtl" aria-label="Saffron">زعفران</p>
      <div className="footer-row">
        <p className="footer-notice">A portfolio project, not a real restaurant. Bookings are not sent anywhere, and every illustration is drawn in code.</p>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map(([label, href]) => (
                <li key={label}><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
