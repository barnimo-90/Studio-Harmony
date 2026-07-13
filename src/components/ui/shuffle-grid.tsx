"use client"

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const ShuffleHero = () => {
  return (
    <section className="w-full px-6 py-32 grid grid-cols-1 lg:grid-cols-2 items-center gap-16 max-w-7xl mx-auto bg-zinc-950">
      <div>
        <span className="block mb-4 text-sm md:text-base text-gray-400 font-medium uppercase tracking-widest font-space">
          Studio Harmony Academy
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold font-space uppercase tracking-tighter text-white leading-tight">
          Learn From <br /> The Masters
        </h2>
        <p className="text-base md:text-lg text-gray-400 my-6 max-w-lg font-light">
          Join our exclusive weekend classes and master the art of music production, audio engineering, and video editing. Get certified and start your creative career.
        </p>
        <button 
          onClick={() => {
            const el = document.querySelector('#contact');
            // @ts-ignore
            if (el && window.lenis) window.lenis.scrollTo(el);
            else if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className={cn(
            "bg-white text-black font-bold uppercase tracking-wider py-4 px-8 rounded-full",
            "transition-all hover:bg-gray-200 active:scale-95",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          )}
        >
          Enroll Now
        </button>
      </div>
      <ShuffleGrid />
    </section>
  );
};

const shuffle = (array: (typeof squareData)[0][]) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

const squareData = [
  { id: 1, src: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=600&auto=format&fit=crop" },
  { id: 2, src: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?q=80&w=600&auto=format&fit=crop" },
  { id: 5, src: "/images/academy-1.jpg" },
  { id: 6, src: "/images/academy-2.jpg" },
  { id: 7, src: "/images/academy-3.jpg" },
  { id: 8, src: "/images/academy-4.jpg" },
  { id: 9, src: "/images/academy-5.jpg" },
  { id: 10, src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600&auto=format&fit=crop" },
  { id: 11, src: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=600&auto=format&fit=crop" },
  { id: 12, src: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=600&auto=format&fit=crop" },
  { id: 13, src: "/images/academy-6.jpg" },
  { id: 15, src: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?q=80&w=600&auto=format&fit=crop" },
];

const generateInitialSquares = () => {
  return squareData.map((sq) => (
    <motion.div
      key={sq.id}
      layout
      transition={{ duration: 1.5, type: "spring" }}
      className="w-full h-full rounded-xl overflow-hidden bg-zinc-900 border border-white/10"
      style={{
        backgroundImage: `url(${sq.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    ></motion.div>
  ));
};

const generateSquares = () => {
  return shuffle([...squareData]).map((sq) => (
    <motion.div
      key={sq.id}
      layout
      transition={{ duration: 1.5, type: "spring" }}
      className="w-full h-full rounded-xl overflow-hidden bg-zinc-900 border border-white/10"
      style={{
        backgroundImage: `url(${sq.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    ></motion.div>
  ));
};

const ShuffleGrid = () => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [squares, setSquares] = useState(generateInitialSquares());

  useEffect(() => {
    // Start shuffling shortly after mount to avoid initial mismatch
    timeoutRef.current = setTimeout(shuffleSquares, 500);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shuffleSquares = () => {
    setSquares(generateSquares());

    timeoutRef.current = setTimeout(shuffleSquares, 3000);
  };

  return (
    <div className="grid grid-cols-4 grid-rows-3 h-[340px] gap-2 lg:h-[450px] lg:gap-3 p-4 rounded-3xl bg-zinc-900/50 border border-white/5 shadow-2xl">
      {squares.map((sq) => sq)}
    </div>
  );
};
