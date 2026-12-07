import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Cards from './components/Cards'
import Favorites from './components/Cards'
import Features from './components/Features'
import CTA from "./components/CTA"
import Footer from './components/Footer'
function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <About/>
      <Cards/>
      <Favorites/>
      <Features/>
      <CTA/>
      <Footer/>
    </>
  )
}

export default App