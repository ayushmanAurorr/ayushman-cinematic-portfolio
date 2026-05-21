import { motion } from "motion/react";
import { useTheme } from "./ThemeContext";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const { colors } = useTheme();

  return (
    <>
      {/* Page content - smooth reveal */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{
          duration: 0.6,
          ease: [0.215, 0.61, 0.355, 1],
        }}
      >
        {children}
      </motion.div>

      {/* Primary wipe — warm gold */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        style={{
          background: "linear-gradient(135deg, #C5A55A, #7B68EE)",
          transformOrigin: "top",
          position: "fixed",
          inset: 0,
          zIndex: 90,
          pointerEvents: "none",
        }}
      />

      {/* Secondary wipe — dark */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.06 }}
        style={{
          backgroundColor: colors.bg,
          transformOrigin: "top",
          position: "fixed",
          inset: 0,
          zIndex: 89,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
