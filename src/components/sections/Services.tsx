"use client";

import { motion } from "framer-motion";
import FlowingMenu from "@/components/ui/FlowingMenu";

const services = [
  { link: "#", text: "Song Recording", image: "https://images.unsplash.com/photo-1516280440502-a2fc9979b2ce?q=80&w=1000" }, // Studio mic
  { link: "#", text: "Mixing & Mastering", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1000" }, // Mixing console
  { link: "#", text: "Music Video Production", image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1000" }, // Film camera on set
  { link: "#", text: "YouTube Video Production", image: "https://images.unsplash.com/photo-1585241936939-bf859a72d174?q=80&w=1000" }, // Video editing
  { link: "#", text: "Podcast Recording", image: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?q=80&w=1000" }, // Podcast mic
  { link: "#", text: "Voice Over", image: "https://images.unsplash.com/photo-1629851606552-8b63e9fbc7da?q=80&w=1000" }, // Mic with pop shield
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative bg-background">
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4 font-space">Expertise</h2>
          <h3 className="text-3xl sm:text-4xl md:text-6xl font-bold font-space uppercase tracking-tighter">Our Services</h3>
        </motion.div>
      </div>

      <div className="w-full h-[400px] md:h-[600px] lg:h-[800px] relative border-y border-white/10">
        <FlowingMenu 
          items={services} 
          bgColor="transparent" 
          borderColor="rgba(255, 255, 255, 0.1)"
          marqueeBgColor="#ffffff"
          marqueeTextColor="#09090b"
          textColor="#ffffff"
        />
      </div>
    </section>
  );
}
