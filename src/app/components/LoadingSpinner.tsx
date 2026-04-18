import { motion } from "motion/react";
import { Film } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-[#FAF7F2] film-grain flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="mb-4 inline-block"
        >
          <Film size={48} className="text-[#C14F3A]" />
        </motion.div>
        <p className="text-[#2A2A2A] uppercase tracking-widest text-sm">Loading...</p>
      </motion.div>
    </div>
  );
}
