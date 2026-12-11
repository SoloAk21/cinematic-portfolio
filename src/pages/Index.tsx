import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Clients from "@/components/Clients";
import Work from "@/components/Work";
import About from "@/components/About";
import Services from "@/components/Services";
import BehindTheScenes from "@/components/BehindTheScenes";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import QuickChat from "@/components/QuickChat";
import { useReveal } from "@/hooks/useReveal";

export default function Index() {
  useReveal();
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Clients />
        <Services />
        <BehindTheScenes />
        <Contact />
      </main>
      <Footer />
      <QuickChat />
    </>
  );
}
