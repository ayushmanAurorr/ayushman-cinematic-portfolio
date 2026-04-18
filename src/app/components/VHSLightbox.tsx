import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useSound } from "./SoundEngine";

interface VHSLightboxProps {
  images: string[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function VHSLightbox({ images, initialIndex, isOpen, onClose, title }: VHSLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);
  const [vhsGlitch, setVhsGlitch] = useState(false);
  const { playClick, playShutter } = useSound();

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      playShutter();
    }
  }, [isOpen, initialIndex, playShutter]);

  const triggerGlitch = useCallback(() => {
    setVhsGlitch(true);
    setTimeout(() => setVhsGlitch(false), 150);
  }, []);

  const goNext = useCallback(() => {
    if (currentIndex < images.length - 1) {
      setDirection(1);
      triggerGlitch();
      playClick();
      setTimeout(() => setCurrentIndex(i => i + 1), 80);
    }
  }, [currentIndex, images.length, triggerGlitch, playClick]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      triggerGlitch();
      playClick();
      setTimeout(() => setCurrentIndex(i => i - 1), 80);
    }
  }, [currentIndex, triggerGlitch, playClick]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose, goNext, goPrev]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      filter: "blur(8px) saturate(0)",
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px) saturate(1)",
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.9,
      filter: "blur(8px) saturate(0)",
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] flex items-center justify-center"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/95" />

          {/* VHS Frame */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[92vw] max-w-5xl aspect-video sm:aspect-[16/10]"
            onClick={e => e.stopPropagation()}
          >
            {/* Monitor bezel */}
            <div
              className={`relative w-full h-full bg-[#0A0A0A] border-2 border-[#333] overflow-hidden ${
                vhsGlitch ? "vhs-flicker" : ""
              }`}
            >
              {/* Scanlines */}
              <div className="absolute inset-0 scanlines z-30 pointer-events-none" />
              <div className="absolute inset-0 grain-animate z-20 pointer-events-none opacity-15" />

              {/* VHS tracking line during transitions */}
              {vhsGlitch && (
                <motion.div
                  className="absolute left-0 right-0 h-2 bg-[#F4E8D8]/20 z-40 pointer-events-none"
                  initial={{ top: "10%" }}
                  animate={{ top: "90%" }}
                  transition={{ duration: 0.12, ease: "linear" }}
                />
              )}

              {/* Image */}
              <AnimatePresence custom={direction} mode="wait">
                <motion.img
                  key={currentIndex}
                  src={images[currentIndex]}
                  alt={`Still ${currentIndex + 1}`}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute inset-0 w-full h-full object-cover z-10"
                  draggable={false}
                />
              </AnimatePresence>

              {/* VHS Top bar */}
              <div className="absolute top-3 left-3 right-3 z-40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center gap-1.5"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C14F3A]" />
                    <span className="text-[#C14F3A] text-[10px] font-mono uppercase">
                      Still
                    </span>
                  </motion.div>
                  {title && (
                    <span className="text-[#F4E8D8]/40 text-[10px] font-mono uppercase ml-2">
                      {title}
                    </span>
                  )}
                </div>
                <span className="text-[#F4E8D8]/40 text-[10px] font-mono">
                  {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                </span>
              </div>

              {/* Bottom VHS bar */}
              <div className="absolute bottom-3 left-3 right-3 z-40">
                {/* Progress dots */}
                <div className="flex items-center justify-center gap-2">
                  {images.map((_, i) => (
                    <motion.button
                      key={i}
                      onClick={() => {
                        setDirection(i > currentIndex ? 1 : -1);
                        triggerGlitch();
                        playClick();
                        setTimeout(() => setCurrentIndex(i), 80);
                      }}
                      className="relative"
                      whileHover={{ scale: 1.3 }}
                    >
                      <div
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          i === currentIndex
                            ? "bg-[#C14F3A] w-6"
                            : "bg-[#F4E8D8]/20 hover:bg-[#F4E8D8]/40"
                        }`}
                        style={{ borderRadius: i === currentIndex ? 4 : "50%" }}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Navigation arrows */}
              {currentIndex > 0 && (
                <motion.button
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 border border-[#F4E8D8]/30 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-sm hover:bg-[#C14F3A]/80 hover:border-[#C14F3A] transition-colors"
                >
                  <ChevronLeft size={20} className="text-[#F4E8D8]" />
                </motion.button>
              )}
              {currentIndex < images.length - 1 && (
                <motion.button
                  whileHover={{ scale: 1.1, x: 2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={goNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 border border-[#F4E8D8]/30 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-sm hover:bg-[#C14F3A]/80 hover:border-[#C14F3A] transition-colors"
                >
                  <ChevronRight size={20} className="text-[#F4E8D8]" />
                </motion.button>
              )}
            </div>

            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute -top-11 right-0 text-[#F4E8D8]/50 hover:text-[#C14F3A] transition-colors"
            >
              <X size={24} />
            </motion.button>

            {/* Keyboard hint */}
            <div className="absolute -bottom-8 left-0 right-0 text-center">
              <span className="text-[#F4E8D8]/15 text-[10px] font-mono tracking-wider">
                ← → Navigate &nbsp;&nbsp; ESC Close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
