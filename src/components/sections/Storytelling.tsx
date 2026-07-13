"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Storytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section id="story" ref={containerRef} style={{ position: "relative" }} className="py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4 font-space">Our Story</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-space leading-tight mb-6">
                Crafting Sonic & Visual Masterpieces
              </h3>
              <p className="text-base sm:text-lg text-gray-400 mb-6 font-light leading-relaxed">
                Studio Harmony was born out of a passion for storytelling. We realized that artists, brands, and creators needed a single sanctuary where their ideas could be nurtured from conception to final cut.
              </p>
              <p className="text-base sm:text-lg text-gray-400 font-light leading-relaxed">
                Equipped with state-of-the-art technology and a team of visionary creatives, we transcend the traditional boundaries of production.
              </p>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 relative h-[350px] sm:h-[450px] md:h-[600px] mt-12 lg:mt-0 block">
            <motion.div
              style={{ y: y1 }}
              className="absolute top-0 right-0 w-[80%] md:w-[60%] h-[70%] z-10"
            >
              <Image
                src="https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?q=80&w=2070&auto=format&fit=crop"
                alt="Mixing console"
                fill
                className="object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>
            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-0 left-0 w-[70%] md:w-[55%] h-[60%] z-20"
            >
              <Image
                src="/images/studio-setup.jpg"
                alt="Video production"
                fill
                className="object-cover rounded-2xl shadow-2xl border-4 border-background"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
