'use client'

// Home follows the visitor journey, one step per section:
//   1. Hero — what we do + main action
//   2. Clients — who trusts us (logos link to client pages)
//   3. Services — choose what you need
//   4. Featured work — proof with numbers, visuals, reviews and prices
//   5. Reviews — social proof (light band for contrast)
//   6. How it works — what happens next
//   7. Contact — take the step
import Hero from '../components/Hero'
import Clients from '../components/Clients'
import Services from '../components/Services'
import FeaturedWork from '../components/FeaturedWork'
import ReviewWall from '../components/ReviewWall'
import HowItWorks from '../components/HowItWorks'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <FeaturedWork />
      <ReviewWall />
      <HowItWorks />
      <Contact />
      <Footer />
    </>
  )
}
