"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HeaderLogo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-4 left-4 md:top-6 md:left-6 z-50 pointer-events-auto"
    >
      <Link href="/" className="block">
        <div className="relative h-10 md:h-12 w-48 md:w-56 overflow-hidden transition-transform hover:scale-105 duration-300">
          <Image
            src="/logo.png"
            alt="Studio Harmony"
            fill
            className="object-contain object-left"
            priority
          />
        </div>
      </Link>
    </motion.div>
  );
}
