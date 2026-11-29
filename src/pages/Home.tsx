import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { SEO } from "@/components/ui/SEO";

export const Home = () => (
  <div className="min-h-screen bg-ivory text-midnight">
    <SEO
      title="VAYRON Technologies — Digital Technology Partner"
      description="Websites, e-commerce, custom software and intelligent systems for ambitious organisations in Nigeria, the United Kingdom, the United States, Canada and worldwide."
      path="/"
    />
    <Navbar />
    <main>
      <Hero />
      <ServicesOverview />
      <HowWeWork />
      <WhyChoose />
      <PortfolioPreview />
      <FAQ />
      <CTA />
    </main>
    <Footer />
  </div>
);