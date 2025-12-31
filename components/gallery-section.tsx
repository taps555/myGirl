"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const photos = [
  {
    id: 1,
    src: "/galeri/foto(1).jpeg",
    alt: "Moment 1",
  },
  {
    id: 2,
    src: "/galeri/foto(2).jpeg",
    alt: "Moment 2",
  },
  {
    id: 3,
    src: "/galeri/foto(3).jpeg",
    alt: "Moment 3",
  },
  {
    id: 4,
    src: "/galeri/foto(4).jpeg",
    alt: "Moment 4",
  },
  {
    id: 5,
    src: "/galeri/foto(5).jpeg",
    alt: "Moment 5",
  },
  {
    id: 6,
    src: "/galeri/foto(6).jpeg",
    alt: "Moment 6",
  },
  {
    id: 7,
    src: "/galeri/foto(10).jpeg",
    alt: "Moment 6",
  },
  {
    id: 8,
    src: "/galeri/foto(11).jpeg",
    alt: "Moment 6",
  },
  {
    id: 9,
    src: "/galeri/foto(12).jpeg",
    alt: "Moment 6",
  },
  {
    id: 10,
    src: "/galeri/foto(14).jpeg",
    alt: "Moment 6",
  },
  {
    id: 11,
    src: "/galeri/foto(13).jpeg",
    alt: "Moment 6",
  },
  {
    id: 12,
    src: "/galeri/foto(15).jpeg",
    alt: "Moment 6",
  },
  {
    id: 13,
    src: "/galeri/foto(18).jpeg",
    alt: "Moment 6",
  },
  {
    id: 14,
    src: "/galeri/foto(17).jpeg",
    alt: "Moment 6",
  },
  {
    id: 15,
    src: "/galeri/foto(16).jpeg",
    alt: "Moment 6",
  },
  {
    id: 16,
    src: "/galeri/foto(19).jpeg",
    alt: "Moment 6",
  },
];

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const nextPhoto = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % photos.length);
    }
  };

  const prevPhoto = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative py-20 md:py-32 w-full bg-background"
      >
        <div className="absolute inset-0 gradient-overlay pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 space-y-12">
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Galeri Kenangan
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed max-w-xl mx-auto">
              Momen-momen berharga yang aku akan selalu ingat
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {photos.map((photo, index) => (
              <motion.button
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer"
              >
                <img
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-sm font-medium">View</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {selectedIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 p-2 hover:bg-foreground/10 rounded-lg transition-colors z-10"
            aria-label="Close gallery"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>

          {/* Image container */}
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-3xl flex flex-col items-center space-y-4"
          >
            <img
              src={photos[selectedIndex].src || "/placeholder.svg"}
              alt={photos[selectedIndex].alt}
              className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
            />

            {/* Navigation buttons */}
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                onClick={prevPhoto}
                className="p-2 hover:bg-foreground/10 rounded-lg transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>
              <span className="text-foreground/70 text-sm font-medium">
                {selectedIndex + 1} / {photos.length}
              </span>
              <button
                onClick={nextPhoto}
                className="p-2 hover:bg-foreground/10 rounded-lg transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
