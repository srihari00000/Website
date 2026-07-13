import Hero from "@/components/section/Hero";
import About from "@/components/section/About";
import Showcase from "@/components/section/Showcase";
import Testimonials from "@/components/section/Testimonials";
import Pricing from "@/components/section/Pricing";
import Contact from "@/components/section/Contact";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Showcase />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}
