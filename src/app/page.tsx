import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Storytelling from "@/components/sections/Storytelling";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import Packages from "@/components/sections/Packages";
import Portfolio from "@/components/sections/Portfolio";
import Academy from "@/components/sections/Academy";
import Testimonials from "@/components/sections/Testimonials";
import BehindTheScenes from "@/components/sections/BehindTheScenes";
import Statistics from "@/components/sections/Statistics";
import Contact from "@/components/sections/Contact";
import { Component as Footer } from "@/components/ui/flickering-footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col w-full">
        <Hero />
        <Storytelling />
        <WhyChooseUs />
        <Services />
        <Packages />
        <Portfolio />
        <BehindTheScenes />
        <Statistics />
        <Academy />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
