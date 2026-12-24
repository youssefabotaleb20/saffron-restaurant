import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Field from './components/Field'
import Menu from './components/Menu'
import Room from './components/Room'
import Reservation from './components/Reservation'
import Footer from './components/Footer'
import PortfolioNotice from './components/PortfolioNotice'

export default function App() {
  return (
    <div id="top">
      <a href="#menu" className="skip-link">Skip to the menu</a>
      <Navbar />
      <main>
        <Hero />
        <Field />
        <Menu />
        <Room />
        <Reservation />
      </main>
      <Footer />
      <PortfolioNotice />
    </div>
  )
}
