import { motion } from "motion/react";
import { useEffect } from "react";
import { useTheme } from "./ThemeContext";
import { useSound } from "./SoundEngine";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const { colors } = useTheme();
  const { playTransition } = useSound();

  useEffect(() => {
    playTransition();
  }, [playTransition]);

  return (
    <>
      {/* Page content - smooth reveal */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40 }}
        transition={{
          duration: 0.7,
          ease: [0.215, 0.61, 0.355, 1],
        }}
      >
        {children}
      </motion.div>

      {/* Primary wipe - fast accent color */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        style={{
          backgroundColor: colors.accent,
          transformOrigin: "top",
          position: "fixed",
          inset: 0,
          zIndex: 90,
          pointerEvents: "none",
        }}
      />

      {/* Secondary wipe - delayed dark layer */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.06 }}
        style={{
          backgroundColor: colors.bgAlt,
          transformOrigin: "top",
          position: "fixed",
          inset: 0,
          zIndex: 89,
          pointerEvents: "none",
        }}
      />

      {/* Third layer - subtle grain flash */}
      <motion.div
        initial={{ opacity: 0.15 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 0.15 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grain-animate"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 88,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
