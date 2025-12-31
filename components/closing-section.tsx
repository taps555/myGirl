"use client";

import { motion } from "framer-motion";

export function ClosingSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen w-full bg-background flex items-center justify-center"
    >
      <div className="absolute inset-0 gradient-overlay pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 text-center space-y-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight">
            LOVE U SOMUCH SAYANGKU
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-4 pt-8"
        >
          <p className="text-primary text-lg font-serif italic">Tertanda</p>
          <p className="text-foreground font-serif text-2xl">
            Trio Adhi Pamungkas S
          </p>
          <p className="text-foreground/60 text-sm"></p>
        </motion.div>
      </div>
    </motion.section>
  );
}
