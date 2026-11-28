import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Home } from "@/pages/Home";
import { Services } from "@/pages/Services";
import { Work } from "@/pages/Work";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Privacy } from "@/pages/Privacy";
import { Terms } from "@/pages/Terms";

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
            <div className="min-h-screen flex items-center justify-center bg-midnight text-ivory">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-2">Page not found</h1>
                <p className="text-slate-400 mb-6">
                  The page you are looking for does not exist.
                </p>
                <a
                  href="/"
                  className="text-champagne hover:text-ivory underline"
                >
                  Return to homepage
                </a>
              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;

export { APP_TITLE, APP_DESCRIPTION, PAGE_META };
