import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import Portfolio from "@/components/Portfolio"
import Team from "@/components/Team"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-background via-[#1a2332] to-background">
        {/* Hero Section - Main Landing */}
        <Hero />

        {/* Services Section - What We Offer */}
        <Services />

        

        {/* Portfolio Section - Showcase Projects */}
        <Portfolio />

        {/* Team Section - Meet The Developers */}
        <Team />

        {/* CTA Section - Call To Action */}
        <CTA />
      </main>

      <Footer />
    </>
  )
}
