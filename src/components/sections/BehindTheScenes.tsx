"use client";

import { motion } from "framer-motion";
import { ImageGallery } from "@/components/ui/carousel-circular-image-gallery";

export default function BehindTheScenes() {
  return (
    <section className="py-32 bg-zinc-950">
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold font-space uppercase tracking-tighter mb-4"
        >
          Behind The Scenes
        </motion.h2>
        <p className="text-gray-400 font-light max-w-xl mx-auto">
          Explore the magic behind the music. From the mixing desk to the live room.
        </p>
      </div>

      <div className="w-full flex justify-center">
        <ImageGallery />
      </div>
    </section>
  );
}
