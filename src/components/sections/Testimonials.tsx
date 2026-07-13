"use client";

import { motion } from "framer-motion";
import { Testimonial } from "@/components/ui/design-testimonial";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-zinc-950 relative overflow-hidden border-t border-white/5 pt-16">
      <div className="container mx-auto px-6 mb-8 text-center md:text-left md:px-12 xl:px-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold font-space uppercase tracking-tighter mb-4 text-white">
            Client Stories
          </h2>
          <p className="text-gray-400 font-light max-w-xl">
            Don&apos;t just take our word for it. Hear what creators say about us.
          </p>
        </motion.div>
      </div>

      <Testimonial />
    </section>
  );
}
