"use client";

import { motion } from "framer-motion";
import FeatureCarousel from "@/components/ui/feature-carousel";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-zinc-950">
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold font-space uppercase tracking-tighter mb-4">
            Featured Work
          </h2>
          <p className="text-gray-400 font-light max-w-xl mx-auto">
            A glimpse into our recent premium productions across various domains.
          </p>
        </motion.div>
      </div>

      <FeatureCarousel />
    </section>
  );
}
