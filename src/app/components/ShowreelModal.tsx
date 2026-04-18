import { motion, AnimatePresence } from "motion/react";
import { X, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShowreelModal({ isOpen, onClose }: ShowreelModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [vhsFlicker, setVhsFlicker] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeCode, setTimeCode] = useState("00:00:00:00");

  // VHS flicker effect on open
  useEffect(() => {
    if (isOpen) {
      setVhsFlicker(true);
      const t1 = setTimeout(() => setVhsFlicker(false), 300);
      const t2 = setTimeout(() => setVhsFlicker(true), 400);
      const t3 = setTimeout(() => setVhsFlicker(false), 500);
      const t4 = setTimeout(() => {
        setIsPlaying(true);
      }, 800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    } else {
      setIsPlaying(false);
      setProgress(0);
    }
  }, [isOpen]);

  // Fake progress / timecode
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return p + 0.15;
      });
      setTimeCode(() => {
        const totalFrames = Math.floor(progress * 24);
        const h = String(Math.floor(totalFrames / 86400)).padStart(2, "0");
        const m = String(Math.floor((totalFrames % 86400) / 1440)).padStart(2, "0");
        const s = String(Math.floor((totalFrames % 1440) / 24)).padStart(2, "0");
        const f = String(totalFrames % 24).padStart(2, "0");
        return `${h}:${m}:${s}:${f}`;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  const handleClose = useCallback(() => {
    setVhsFlicker(true);
    setTimeout(() => {
      onClose();
      setVhsFlicker(false);
    }, 200);
  }, [onClose]);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    if (isOpen) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] flex items-center justify-center"
          onClick={handleClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/95" />

          {/* VHS Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateX: 10 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotateX: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[90vw] max-w-5xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            {/* VHS Screen */}
            <div
              className={`relative w-full h-full bg-[#0A0A0A] border-2 border-[#333] overflow-hidden ${
                vhsFlicker ? "vhs-flicker" : ""
              }`}
            >
              {/* Scanlines */}
              <div className="absolute inset-0 scanlines z-30 pointer-events-none" />

              {/* VHS Noise overlay */}
              <div className="absolute inset-0 z-20 pointer-events-none grain-animate opacity-30" />

              {/* Chromatic aberration on the video content */}
              <div className="absolute inset-0 z-10">
                {/* Simulated video content - cinematic gradient with text */}
                <div className="w-full h-full relative overflow-hidden">
                  {/* Moving gradient background simulating video */}
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      background: isPlaying
                        ? [
                            "radial-gradient(ellipse at 30% 50%, #2A1A1A 0%, #0D0D0D 70%)",
                            "radial-gradient(ellipse at 50% 30%, #1A1A2A 0%, #0D0D0D 70%)",
                            "radial-gradient(ellipse at 70% 50%, #2A2A1A 0%, #0D0D0D 70%)",
                            "radial-gradient(ellipse at 50% 70%, #1A2A1A 0%, #0D0D0D 70%)",
                            "radial-gradient(ellipse at 30% 50%, #2A1A1A 0%, #0D0D0D 70%)",
                          ]
                        : "radial-gradient(ellipse at 50% 50%, #1A1A1A 0%, #0D0D0D 70%)",
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />

                  {/* Floating film frames */}
                  {isPlaying && (
                    <>
                      <motion.div
                        className="absolute top-[20%] left-[15%] w-[30%] h-[40%] border border-[#C14F3A]/30 opacity-40"
                        animate={{
                          x: [0, 30, -20, 0],
                          y: [0, -20, 15, 0],
                          rotate: [0, 2, -1, 0],
                          opacity: [0.2, 0.5, 0.3, 0.2],
                        }}
                        transition={{ duration: 6, repeat: Infinity }}
                      >
                        <div className="w-full h-full bg-gradient-to-br from-[#C14F3A]/10 to-transparent" />
                      </motion.div>
                      <motion.div
                        className="absolute top-[30%] right-[20%] w-[25%] h-[35%] border border-[#E0A458]/30 opacity-30"
                        animate={{
                          x: [0, -25, 15, 0],
                          y: [0, 15, -25, 0],
                          rotate: [0, -2, 1, 0],
                          opacity: [0.15, 0.4, 0.2, 0.15],
                        }}
                        transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                      >
                        <div className="w-full h-full bg-gradient-to-tl from-[#E0A458]/10 to-transparent" />
                      </motion.div>
                    </>
                  )}

                  {/* Center content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {!isPlaying && progress === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center"
                      >
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setIsPlaying(true)}
                          className="w-20 h-20 sm:w-24 sm:h-24 border-3 border-[#C14F3A] rounded-full flex items-center justify-center mb-4 group hover:bg-[#C14F3A]/20 transition-colors"
                        >
                          <Play
                            className="text-[#C14F3A] ml-1"
                            fill="#C14F3A"
                            size={32}
                          />
                        </motion.button>
                        <p className="text-[#F4E8D8]/60 uppercase tracking-[0.3em] text-xs">
                          Play Showreel
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center"
                      >
                        <motion.h2
                          animate={{
                            opacity: [0.6, 1, 0.6],
                            textShadow: [
                              "0 0 10px rgba(193,79,58,0.3)",
                              "0 0 30px rgba(193,79,58,0.6)",
                              "0 0 10px rgba(193,79,58,0.3)",
                            ],
                          }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="text-3xl sm:text-5xl md:text-7xl font-black uppercase italic text-[#F4E8D8]/80 mb-2"
                        >
                          SHOWREEL
                        </motion.h2>
                        <p className="text-[#E0A458]/60 uppercase tracking-[0.4em] text-xs sm:text-sm">
                          2024 — 2025
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>

              {/* VHS Top bar - REC indicator + timecode */}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 z-40 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {isPlaying && (
                    <motion.div
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="flex items-center gap-1.5"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#C14F3A]" />
                      <span className="text-[#C14F3A] text-xs font-mono uppercase">
                        REC
                      </span>
                    </motion.div>
                  )}
                </div>
                <div className="font-mono text-[#F4E8D8]/50 text-xs sm:text-sm">
                  {timeCode}
                </div>
              </div>

              {/* VHS Bottom bar */}
              <div className="absolute bottom-0 left-0 right-0 z-40 p-3 sm:p-4">
                {/* Progress bar */}
                <div className="w-full h-0.5 bg-[#333] mb-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-[#C14F3A]"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="text-[#F4E8D8]/70 hover:text-[#F4E8D8] transition-colors"
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsMuted(!isMuted)}
                      className="text-[#F4E8D8]/70 hover:text-[#F4E8D8] transition-colors"
                    >
                      {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </motion.button>
                  </div>

                  <div className="font-mono text-[#9CAF88]/50 text-xs hidden sm:block">
                    SP ▸ HI-FI STEREO
                  </div>

                  <div className="font-mono text-[#F4E8D8]/30 text-xs">
                    {isPlaying ? "▶ PLAY" : "‖ PAUSE"}
                  </div>
                </div>
              </div>

              {/* VHS tracking lines (intermittent) */}
              {isPlaying && (
                <motion.div
                  className="absolute left-0 right-0 h-1 bg-[#F4E8D8]/10 z-30 pointer-events-none"
                  animate={{
                    top: ["-5%", "105%"],
                    opacity: [0, 0.3, 0.3, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "linear",
                  }}
                />
              )}
            </div>

            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              className="absolute -top-12 right-0 text-[#F4E8D8]/60 hover:text-[#C14F3A] transition-colors"
            >
              <X size={28} />
            </motion.button>

            {/* VHS label */}
            <div className="absolute -bottom-8 left-0 font-mono text-[#F4E8D8]/20 text-xs tracking-wider">
              BANDHO'S PRODUCTIONS — MASTER COPY — DO NOT DUPLICATE
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
