import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import About from '@/components/About'
import Services from '@/components/Services'
import ForWhom from '@/components/ForWhom'
import Process from '@/components/Process'
import WhenToContact from '@/components/WhenToContact'
import Why from '@/components/Why'
import AreasTabs from '@/components/AreasTabs'
import CaseStudies from '@/components/CaseStudies'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import RevealInit from '@/components/RevealInit'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Problem />
        <About />
        <Services />
        <ForWhom />
        <Process />
        <WhenToContact />
        <Why />
        <AreasTabs />
        <CaseStudies />
        <Contact />
      </main>
      <Footer />
      <RevealInit />
    </>
  )
}
