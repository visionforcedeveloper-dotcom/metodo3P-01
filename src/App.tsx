import { StickyCta } from "./components/StickyCta";
import { DemoFlow } from "./sections/DemoFlow";
import { Discovery } from "./sections/Discovery";
import { Faq } from "./sections/Faq";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Identification } from "./sections/Identification";
import { Method3P } from "./sections/Method3P";
import { Modules } from "./sections/Modules";
import { Offer } from "./sections/Offer";
import { Testimonials } from "./sections/Testimonials";

/** Página única — Campanha 01 (mães). */
export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <main>
        <Identification />
        <Discovery />
        <Method3P />
        <DemoFlow />
        <Modules />
        <Testimonials />
        <Offer />
        <Faq />
      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
