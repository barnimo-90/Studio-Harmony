"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ShinyText from "@/components/ui/ShinyText";

const stats = [
  { label: "Songs Recorded", value: 1500, suffix: "+" },
  { label: "Artists Worked", value: 500, suffix: "+" },
  { label: "Videos Produced", value: 300, suffix: "+" },
  { label: "Years Experience", value: 20, suffix: "" },
];

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
  const [count, setCount] = useState(from);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (!inView) return;

    let start: number | null = null;
    let animationFrame: number;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * (to - from) + from));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      }
    };

    animationFrame = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count}</span>;
}

export default function Statistics() {
  return (
    <section className="py-24 bg-background border-y border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="text-4xl sm:text-5xl lg:text-7xl font-black font-space mb-2">
                <Counter from={0} to={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-sm md:text-base font-light uppercase tracking-widest text-transparent">
                <ShinyText text={stat.label} color="#9ca3af" shineColor="#d97706" speed={3} />
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
