"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen w-full bg-background flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 gradient-overlay pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1 flex flex-col justify-center space-y-6"
          >
            <div className="space-y-4">
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                Happy Birthday,
                <br />
                <span className="text-primary">Sayangkuu cintaku</span>
                <span className="text-primary ml-2">❤️</span>
              </motion.h1>
              <motion.p
                className="text-lg md:text-xl text-foreground/80 leading-relaxed max-w-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Maaf ya sayang aku cuman bisa ngasih ginian aja, tapi ini ku
                buat sepenuh hati kok, aku harap kamu suka❤️
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <div className="relative w-full aspect-square rounded-lg overflow-hidden glow-accent">
              <img
                src="/galeri/foto(7).jpeg"
                alt="Birthday celebration"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <button
          onClick={scrollToNext}
          className="p-2 rounded-full hover:bg-primary/10 transition-colors"
          aria-label="Scroll to next section"
        >
          <ChevronDown className="w-6 h-6 text-primary" />
        </button>
      </motion.div>
    </section>
  );
}
