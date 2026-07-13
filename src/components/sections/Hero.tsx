"use client";

import { motion } from "framer-motion";

import LightRays from "@/components/ui/LightRays";

import GradientText from "@/components/ui/GradientText";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Cinematic Light Rays */}
      <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none" />
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.05}
          distortion={0.05}
          pulsating={true}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <GradientText
            colors={["#e2e8f0", "#94a3b8", "#e2e8f0", "#94a3b8", "#e2e8f0"]}
            animationSpeed={4}
            showBorder={false}
            className="text-sm sm:text-base md:text-lg tracking-[0.4em] font-medium mb-6 uppercase"
          >
            STUDIO HARMONY
          </GradientText>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter font-space leading-[1.1] md:leading-[0.9] text-white mb-2">
            Where Creativity <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600 block md:inline mt-2 md:mt-0">
              Meets Production
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-6 md:mt-8 text-lg md:text-xl text-gray-300 max-w-2xl font-light"
        >
          Destiny of Multimedia Dreams
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <button 
            onClick={() => {
              const el = document.querySelector('#contact');
              // @ts-ignore
              if (el && window.lenis) window.lenis.scrollTo(el);
              else if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
          >
            Book a Session
          </button>
          <button 
            onClick={() => {
              const el = document.querySelector('#services');
              // @ts-ignore
              if (el && window.lenis) window.lenis.scrollTo(el);
              else if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold uppercase tracking-wider hover:bg-white/10 transition-colors"
          >
            Explore Services
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center z-10"
      >
        <span className="text-xs uppercase tracking-widest text-white/50 mb-2 font-space">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-white absolute top-0"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
