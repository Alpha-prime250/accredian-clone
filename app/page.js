import Navbar from '@/app/components/Navbar'
import Hero from '@/app/components/Hero'
import Stats from '@/app/components/Stats'
import Clients from '@/app/components/Clients'
import AccredianEdge from '@/app/components/AccredianEdge'
import CatSection from '@/app/components/CatSection'
import HowItWorks from '@/app/components/HowItWorks'
import Faqs from '@/app/components/Faqs'
import Testimonials from '@/app/components/Testimonials'
import EnquireForm from '@/app/components/EnquireForm'
import Footer from '@/app/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Clients />
        <AccredianEdge />
        <CatSection />
        <HowItWorks />
        <Faqs />
        <Testimonials />
        <EnquireForm />
      </main>
      <Footer />
    </>
  )
}
