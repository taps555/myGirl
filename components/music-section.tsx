"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { styleText } from "util";

export function MusicSection() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "00:00";
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      try {
        await audioRef.current.play();
      } catch {}
    }
  };

  return (
    <section className="py-24 w-full bg-background flex justify-center">
      <div className="w-full max-w-md px-4">
        <div className="bg-card/60 backdrop-blur-xl border border-border/30 rounded-2xl p-6 space-y-6 shadow-xl">
          {/* Album Cover */}
          <div className="relative mx-auto w-40 h-40 rounded-xl overflow-hidden border border-border/40">
            <motion.img
              src="/image.png"
              alt="Album Cover"
              className="w-full h-full object-cover"
              // animate={{
              //   rotate: isPlaying ? 360 : 0,
              // }}
              // transition={{
              //   repeat: isPlaying ? Infinity : 0,
              //   duration: 12,
              //   ease: "linear",
              // }}
            />

            {isPlaying && (
              <div className="absolute inset-0 rounded-xl ring-2 ring-primary/40 animate-pulse" />
            )}
          </div>

          {/* Title */}
          <div className="text-center ">
            <div className="flex justify-center gap-2">
              <h3 className="relative inline-block text-xl font-serif font-semibold text-foreground">
                Teruntuk
              </h3>
              <h3 className="relative inline-block text-xl font-serif font-semibold text-foreground">
                Mia
                <span className="absolute inset-x-0 top-1/2 h-1 bg-black"></span>
              </h3>
              <h3 className="relative inline-block text-xl font-serif font-semibold text-foreground">
                Nisfa
              </h3>
            </div>
            <p className="text-sm text-foreground/60 flex justify-center gap-2">
              Musik favorit kita dua
            </p>
          </div>

          {/* Play Button */}
          <button
            onClick={togglePlay}
            className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground hover:scale-105 transition"
          >
            {isPlaying ? <Pause /> : <Play />}
          </button>

          {/* Progress */}
          {/* <div className="space-y-2">
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={currentTime}
              onChange={(e) => {
                if (!audioRef.current) return;
                const t = Number(e.target.value);
                audioRef.current.currentTime = t;
                setCurrentTime(t);
              }}
              className="w-full accent-primary cursor-pointer"
            />

            <div className="flex justify-between text-xs text-foreground/60">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div> */}

          {/* Audio */}
          <audio
            ref={audioRef}
            src="/lagu.mp3"
            onTimeUpdate={() =>
              audioRef.current && setCurrentTime(audioRef.current.currentTime)
            }
            onLoadedMetadata={() =>
              audioRef.current && setDuration(audioRef.current.duration)
            }
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              setCurrentTime(0);
            }}
          />
        </div>
      </div>
    </section>
  );
}
