import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import TransformationSlider from '@/components/TransformationSlider'
import ProductSelector from '@/components/ProductSelector'
import Benefits from '@/components/Benefits'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TransformationSlider />
      <ProductSelector />
      <Benefits />
      <Testimonials />
      <Footer />
    </main>
  )
}
