import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Menu from './components/Menu'
import Specials from './components/Specials'
import Stats from './components/Stats'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Events from './components/Events'
import Visit from './components/Visit'
import Reservation from './components/Reservation'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Menu />
        <Specials />
        <Stats />
        <Gallery />
        <Reviews />
        <Events />
        <Visit />
        <Reservation />
      </main>
      <Footer />
    </>
  )
}
