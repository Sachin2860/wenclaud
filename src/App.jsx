import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Services from './sections/Services'
import WhyChooseUs from './sections/WhyChooseUs'
import Process from './sections/Process'
import Portfolio from './sections/Portfolio'
import Pricing from './sections/Pricing'
import Testimonials from './sections/Testimonials'
import About from './sections/About'
import Contact from './sections/Contact'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
