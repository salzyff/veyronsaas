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
  <div className="min-h-screen flex flex-col bg-midnight text-ivory">
    <SEO
      title="VAYRON Technologies — Digital Technology Partner"
      description="Build a stronger digital future. Websites, e-commerce, intelligent business systems and technology support for ambitious organisations in Nigeria, the UK, the US, Canada and worldwide."
      path="/"
    />
    <Navbar />
    <main className="flex-grow">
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
