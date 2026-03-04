import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Testimonials from "@/components/Testimonials"
import Services from "@/components/Services"
import WhyChooseUs from "@/components/WhyChooseUs"
import PromoBanner from "@/components/PromoBanner"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"
import StickyCallButton from "@/components/StickyCallButton"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <Services />
        <WhyChooseUs />
        <PromoBanner />
        <FAQ />
      </main>
      <Footer />
      <StickyCallButton />
    </>
  )
}
