import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Services from '@/components/Services'
import Skills from '@/components/Skills'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <div className="mughal-bg-overlay" aria-hidden="true" />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <Services />
          <Skills />
          <Pricing />
        </main>
        <Footer />
      </div>
    </>
  )
}
