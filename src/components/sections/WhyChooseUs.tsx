"use client";

import { motion } from "framer-motion";
import MagicBento from "@/components/ui/MagicBento";

const features = [
  { label: "01", title: "Professional Equipment", description: "Top-tier microphones, cameras, and editing suites." },
  { label: "02", title: "Experienced Team", description: "Award-winning producers and directors." },
  { label: "03", title: "Fast Delivery", description: "Quick turnaround without compromising quality." },
  { label: "04", title: "Affordable Packages", description: "Premium production for any budget." },
  { label: "05", title: "Creative Direction", description: "We help you realize your vision." },
  { label: "06", title: "High Quality Output", description: "Cinematic grade results guaranteed." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 relative bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-space uppercase tracking-tighter mb-4"
          >
            Why Choose Studio Harmony
          </motion.h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">
            We are not just a studio; we are your creative partners.
          </p>
        </div>

        <MagicBento 
          cards={features} 
          glowColor="255, 255, 255"
          particleCount={15}
          enableTilt={true}
          enableMagnetism={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          clickEffect={true}
          textAutoHide={false}
        />
      </div>
    </section>
  );
}
