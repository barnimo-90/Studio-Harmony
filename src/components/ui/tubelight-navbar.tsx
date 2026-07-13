"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import ShapeGrid from "./ShapeGrid"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          const matchingItem = items.find(item => item.url === id);
          if (matchingItem) {
            setActiveTab(matchingItem.name);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    items.forEach((item) => {
      if (item.url.startsWith('#')) {
        const element = document.querySelector(item.url);
        if (element) observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <div
      className={cn(
        "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6 pointer-events-none",
        className,
      )}
    >
      <div className="flex items-center gap-3 bg-zinc-950/40 border border-white/10 backdrop-blur-xl py-1 px-1 rounded-full shadow-2xl relative overflow-hidden pointer-events-auto">
        {/* ShapeGrid as a cinematic background behind the navbar */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none mix-blend-screen">
          <ShapeGrid 
            speed={0.2} 
            squareSize={20}
            direction='diagonal' 
            borderColor='rgba(255, 255, 255, 0.1)'
            hoverFillColor='rgba(255, 255, 255, 0.2)'
            shape='hexagon' 
            hoverTrailAmount={0} 
          />
        </div>

        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={(e) => {
                if (item.url.startsWith('#')) {
                  e.preventDefault();
                  setActiveTab(item.name);
                  const target = document.querySelector(item.url);
                  // @ts-ignore
                  if (target && window.lenis) {
                    // @ts-ignore
                    window.lenis.scrollTo(target);
                  } else if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                } else {
                  setActiveTab(item.name);
                }
              }}
              className={cn(
                "relative cursor-pointer text-sm font-semibold px-6 py-2 rounded-full transition-colors z-10",
                "text-white/60 hover:text-white",
                isActive && "text-white",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-white/5 rounded-full -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-t-full">
                    <div className="absolute w-12 h-6 bg-white/20 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-white/20 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-white/20 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </a>
          )
        })}
      </div>
    </div>
  )
}
