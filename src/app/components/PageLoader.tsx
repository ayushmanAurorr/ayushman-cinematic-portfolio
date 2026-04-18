import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import logoImg from "../../imports/finaLOGO.png";

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 bg-[#1A1A1A] z-[100] flex items-center justify-center grain-animate"
        >
          <div className="text-center">
            {/* Logo with pulsing neon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.img
                src={logoImg}
                alt="Bandho's"
                className="h-24 sm:h-32 mx-auto mb-8"
                animate={{
                  filter: [
                    "drop-shadow(0 0 10px rgba(193,79,58,0.4)) drop-shadow(0 0 30px rgba(224,164,88,0.2))",
                    "drop-shadow(0 0 20px rgba(193,79,58,0.8)) drop-shadow(0 0 50px rgba(224,164,88,0.5))",
                    "drop-shadow(0 0 10px rgba(193,79,58,0.4)) drop-shadow(0 0 30px rgba(224,164,88,0.2))",
                  ],
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Loading bar */}
            <div className="w-48 h-0.5 bg-[#2A2A2A] mx-auto overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C14F3A] to-transparent"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5 }}
              className="text-[#F4E8D8] uppercase tracking-[0.3em] text-xs mt-6"
            >
              Loading Reel...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
