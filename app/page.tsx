import Navigation from '@/components/sections/Navigation'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Services from '@/components/sections/Services'
import Stats from '@/components/sections/Stats'
import Process from '@/components/sections/Process'
import Portfolio from '@/components/sections/Portfolio'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import TechStack from '@/components/sections/TechStack'
import Testimonials from '@/components/sections/Testimonials'
import Pricing from '@/components/sections/Pricing'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

export default function HomePage() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <Marquee />
      <Services />
      <Stats />
      <Process />
      <Portfolio />
      <WhyChooseUs />
      <TechStack />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
