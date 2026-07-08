import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Expertise from './components/Expertise'
import WhyUs from './components/WhyUs'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Realisations from './components/Realisations'
import Stack from './components/Stack'
import Faq from './components/Faq'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Expertise />
        <WhyUs />
        <Process />
        <Testimonials />
        <Realisations />
        <Stack />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
