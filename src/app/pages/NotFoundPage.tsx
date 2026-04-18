import { motion } from "motion/react";
import { Link } from "react-router";
import { Home } from "lucide-react";
import { useTheme } from "../components/ThemeContext";
import { useSound } from "../components/SoundEngine";
import { useState, useEffect, useRef } from "react";
import logoImg from "../../imports/finaLOGO.png";

// Escalating glitch: the longer you stay, the crazier it gets
export function NotFoundPage() {
  const { colors, theme } = useTheme();
  const { playClick } = useSound();
  const [elapsed, setElapsed] = useState(0);
  const [glitchBurst, setGlitchBurst] = useState(false);
  const intervalRef = useRef<number>(0);

  // Tick every second to ramp up the glitch intensity
  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  // Random glitch bursts that get more frequent over time
  useEffect(() => {
    const burstChance = Math.min(0.3, elapsed * 0.01);
    if (Math.random() < burstChance) {
      setGlitchBurst(true);
      const dur = Math.min(600, 100 + elapsed * 15);
      setTimeout(() => setGlitchBurst(false), dur);
    }
  }, [elapsed]);

  // Calculate glitch intensity (0 to 1, maxes around 60s)
  const intensity = Math.min(1, elapsed / 60);
  const logoSize = 20 + Math.sin(elapsed * 0.3) * intensity * 8;

  // Random offset for chromatic aberration
  const chromaOffset = Math.round(intensity * 6);
  const shakeX = glitchBurst ? (Math.random() - 0.5) * intensity * 20 : 0;
  const shakeY = glitchBurst ? (Math.random() - 0.5) * intensity * 10 : 0;

  // Corrupted text
  const corruptText = (text: string) => {
    if (intensity < 0.2) return text;
    const chars = text.split("");
    const glitchChars = "!@#$%^&*()_+-=[]{}|;:',.<>?/~`";
    return chars.map((c, i) => {
      if (Math.random() < intensity * 0.15) {
        return glitchChars[Math.floor(Math.random() * glitchChars.length)];
      }
      return c;
    }).join("");
  };

  const messages = [
    "Looks like this scene didn't make the final cut.",
    "The page you're looking for doesn't exist.",
    "Maybe it's in another timeline.",
    "The tape is degrading...",
    "Signal lost. Please stand by.",
    "ERR_REALITY_NOT_FOUND",
    "T̵H̸E̷ ̵V̷O̶I̵D̸ ̷S̵T̶A̸R̷E̴S̷ ̵B̵A̵C̵K̴",
  ];

  const messageIndex = Math.min(messages.length - 1, Math.floor(elapsed / 10));

  return (
    <div
      className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 flex items-center justify-center relative overflow-hidden"
    >
      {/* Background corruption */}
      {intensity > 0.3 && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: Math.floor(intensity * 8) }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-[#C14F3A]"
              style={{
                top: `${Math.random() * 100}%`,
                left: 0,
                right: 0,
                opacity: intensity * 0.3,
              }}
              animate={{
                scaleX: [0, 1, 0],
                x: ["-100%", "0%", "100%"],
              }}
              transition={{
                duration: 0.3 + Math.random() * 0.5,
                repeat: Infinity,
                repeatDelay: 2 + Math.random() * 5,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      )}

      {/* VHS noise bars */}
      {glitchBurst && (
        <>
          <div
            className="absolute left-0 right-0 z-50 pointer-events-none"
            style={{
              top: `${20 + Math.random() * 60}%`,
              height: `${2 + intensity * 8}px`,
              background: `repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(244,232,216,${intensity * 0.4}) 2px, rgba(244,232,216,${intensity * 0.4}) 4px)`,
            }}
          />
          <div
            className="absolute left-0 right-0 z-50 pointer-events-none"
            style={{
              top: `${50 + Math.random() * 30}%`,
              height: `${1 + intensity * 4}px`,
              background: `rgba(193,79,58,${intensity * 0.3})`,
            }}
          />
        </>
      )}

      {/* Scanlines intensify */}
      <div
        className="absolute inset-0 scanlines pointer-events-none z-10"
        style={{ opacity: 0.5 + intensity * 0.5 }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: shakeX,
          y: shakeY,
        }}
        transition={{ duration: glitchBurst ? 0.05 : 0.6 }}
        className="text-center max-w-2xl relative z-20"
      >
        {/* Logo - glitches more aggressively over time */}
        <motion.div
          animate={{
            rotate: glitchBurst
              ? [0, intensity * 15, -intensity * 10, intensity * 5, 0]
              : [0, intensity * 3, -intensity * 3, 0],
            scale: glitchBurst ? [1, 1 + intensity * 0.2, 0.9, 1] : 1,
          }}
          transition={{
            duration: glitchBurst ? 0.15 : 3,
            repeat: glitchBurst ? 1 : Infinity,
            ease: "easeInOut",
          }}
          className="mb-6 sm:mb-8 inline-block relative"
        >
          {/* Chromatic aberration copies */}
          {intensity > 0.15 && (
            <>
              <img
                src={logoImg}
                alt=""
                className="absolute inset-0 neon-glow"
                style={{
                  height: `${logoSize}vh`,
                  maxHeight: "8rem",
                  opacity: intensity * 0.4,
                  transform: `translate(${chromaOffset}px, ${-chromaOffset / 2}px)`,
                  filter: "hue-rotate(90deg)",
                  mixBlendMode: "screen",
                }}
              />
              <img
                src={logoImg}
                alt=""
                className="absolute inset-0"
                style={{
                  height: `${logoSize}vh`,
                  maxHeight: "8rem",
                  opacity: intensity * 0.35,
                  transform: `translate(${-chromaOffset}px, ${chromaOffset / 2}px)`,
                  filter: "hue-rotate(-90deg)",
                  mixBlendMode: "screen",
                }}
              />
            </>
          )}
          <img
            src={logoImg}
            alt="Bandho's"
            className="mx-auto neon-glow"
            style={{
              height: `${logoSize}vh`,
              maxHeight: "8rem",
              opacity: glitchBurst ? 0.3 + Math.random() * 0.7 : Math.max(0.2, 0.5 - intensity * 0.3),
              filter: glitchBurst
                ? `hue-rotate(${Math.random() * 360}deg) saturate(${1 + intensity * 3})`
                : `hue-rotate(${intensity * 20}deg)`,
            }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-7xl sm:text-8xl md:text-9xl font-black uppercase italic text-grunge mb-4 relative"
          style={{
            color: colors.text,
            textShadow: glitchBurst
              ? `${chromaOffset}px 0 rgba(193,79,58,0.5), ${-chromaOffset}px 0 rgba(92,138,138,0.5)`
              : undefined,
          }}
        >
          {glitchBurst ? corruptText("404") : "404"}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{
            scaleX: glitchBurst ? [1, 0.5, 1.2, 1] : 1,
            backgroundColor: glitchBurst ? "#E0A458" : "#C14F3A",
          }}
          transition={{ duration: glitchBurst ? 0.1 : 0.8, delay: glitchBurst ? 0 : 0.4 }}
          className="h-1 w-48 mx-auto mb-6"
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic mb-4"
          style={{ color: colors.text }}
        >
          {glitchBurst
            ? corruptText("Frame Not Found")
            : <>Frame <span className="text-[#C14F3A]">Not Found</span></>
          }
        </motion.h2>

        <motion.p
          key={messageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-base sm:text-lg mb-8"
          style={{ color: colors.textMuted }}
        >
          {glitchBurst ? corruptText(messages[messageIndex]) : messages[messageIndex]}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link to="/" onClick={() => playClick()}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-grunge bg-[#C14F3A] text-[#F4E8D8] hover:bg-transparent hover:text-[#C14F3A] group"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Home size={20} />
                {intensity > 0.6 ? corruptText("ESCAPE") : "Back to Home"}
              </span>
            </motion.button>
          </Link>

          <Link to="/work" onClick={() => playClick()}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`btn-grunge bg-transparent group ${
                theme === "darkroom"
                  ? "text-[#F4E8D8] border-[#F4E8D8] hover:bg-[#F4E8D8] hover:text-[#0D0D0D]"
                  : "text-[#2A2A2A] border-[#2A2A2A] hover:bg-[#2A2A2A] hover:text-[#F4E8D8]"
              }`}
            >
              <span className="relative z-10">View Work</span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Elapsed timer - film reel counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 space-y-2"
        >
          <p className="text-[#9CAF88] italic text-sm">
            {intensity < 0.3
              ? "\"In filmmaking, not every shot makes it to the final edit.\""
              : intensity < 0.6
              ? "\"The signal is degrading. You should probably leave.\""
              : "\"W̵̛hy̶ ̸a̵r̶e ̵y̷ou̶ s̶t̸i̵ll̴ ̸h̷e̵r̸e̵?̷\""
            }
          </p>
          <p className="font-mono text-[10px] tracking-wider" style={{ color: `rgba(193,79,58,${0.2 + intensity * 0.3})` }}>
            SIGNAL DEGRADATION: {Math.round(intensity * 100)}% — TC {String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")}:00:00
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
