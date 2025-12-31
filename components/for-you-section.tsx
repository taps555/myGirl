"use client";

import { motion } from "framer-motion";

export function ForYouSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative py-20 md:py-32 w-full bg-background"
    >
      <div className="absolute inset-0 gradient-overlay pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center">
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl space-y-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
            Untuk Kamu 🤍
          </h2>

          <div className="space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed">
            <p>
              Di tahun ini aku cuma mau kamu sehat terus, bahagia, dan
              dilancarkan semua urusanmu.
            </p>
            <p>
              Semoga semua yang kamu pengenin pelan-pelan tercapai, satu-satu,
              tanpa harus kamu paksa. Nikmati prosesnya yaa.
            </p>
            <p>
              Aku mungkin belum sempurna, tapi aku bakal selalu ada buat
              kamu—nemenin, dukung, dan jadi tempat pulang pas kamu capek.
            </p>
            <p>
              Makasih ya sudah hadir di hidupku dan bikin hari-hariku jadi lebih
              berarti. Aku sayang kamu, dengan caraku, sepenuh hatiku.
            </p>
            <p className="text-primary font-semibold">
              Happy birthday, sayang 🤍 Semoga ke depannya kita lebih sering
              ketawa bareng, lebih kuat, dan punya banyak kenangan indah yang
              bisa kita ceritain lagi nanti ❤️
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
