import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Home } from "@/pages/Home";
import { Services } from "@/pages/Services";
import { Work } from "@/pages/Work";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Privacy } from "@/pages/Privacy";
import { Terms } from "@/pages/Terms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const APP_TITLE = "VAYRON Technologies";
const APP_DESCRIPTION =
  "VAYRON Technologies is a technology partner helping businesses improve their digital presence and operations through websites, e-commerce systems, custom software, business automation and ongoing technical support.";

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: `VAYRON Technologies — Digital Technology Partner`,
    description:
      "Build a stronger digital future. Websites, e-commerce, intelligent business systems and technology support for businesses in Nigeria, the UK, the US, Canada and worldwide.",
  },
  "/services": {
    title: `Services — ${APP_TITLE}`,
    description:
      "Digital experiences, e-commerce solutions, intelligent business systems and technology support. See what VAYRON Technologies can build for your business.",
  },
  "/work": {
    title: `Work — ${APP_TITLE}`,
    description:
      "Selected projects from VAYRON Technologies. Concept demonstrations are labelled honestly; verified client work is added as engagements are confirmed.",
  },
  "/about": {
    title: `About — ${APP_TITLE}`,
    description:
      "About VAYRON Technologies: a technology partner helping businesses improve their digital presence and operations.",
  },
  "/contact": {
    title: `Contact — ${APP_TITLE}`,
    description:
      "Start a project with VAYRON Technologies. Send us your enquiry with project type, budget range and details.",
  },
  "/privacy": {
    title: `Privacy Policy — ${APP_TITLE}`,
    description:
      "How VAYRON Technologies collects, uses and protects information you submit through the contact form.",
  },
  "/terms": {
    title: `Terms of Use — ${APP_TITLE}`,
    description:
      "Terms of use for the VAYRON Technologies website and enquiry process.",
  },
};

export const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-ivory text-midnight">
              <Navbar />
              <main className="container-section flex min-h-[70vh] flex-col items-center justify-center py-36 text-center">
                <span className="label">
                  <span className="label-tick" />
                  Error 404
                </span>
                <h1 className="mt-8 text-h1 font-extrabold tracking-tight">
                  Page not found
                </h1>
                <p className="mt-6 max-w-md text-body text-midnight/65">
                  The page you are looking for does not exist or has moved.
                </p>
                <a
                  href="/"
                  className="ulink mt-10 font-heading text-[11px] font-bold uppercase tracking-[0.2em]"
                >
                  Return to homepage
                </a>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;

export { APP_TITLE, APP_DESCRIPTION, PAGE_META };
