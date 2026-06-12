import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import TransformationSlider from '@/components/TransformationSlider'
import ProductSelector from '@/components/ProductSelector'
import Benefits from '@/components/Benefits'
import Testimonials from '@/components/Testimonials'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import StickyBuyBar from '@/components/StickyBuyBar'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TransformationSlider />
      <ProductSelector />
      <Benefits />
      <Testimonials />
      <FinalCTA />
      <Footer />
      <StickyBuyBar />
    </main>
  )
}
