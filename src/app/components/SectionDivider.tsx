import { motion } from "motion/react";

interface SectionDividerProps {
  color?: string;
}

export function SectionDivider({ color = "#C14F3A" }: SectionDividerProps) {
  return (
    <div className="relative py-8 overflow-hidden">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        viewport={{ once: true }}
        style={{ backgroundColor: color }}
        className="h-0.5 w-full"
      />
      <motion.div
        initial={{ x: "-100%" }}
        whileInView={{ x: "100%" }}
        transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
        viewport={{ once: true }}
        className="absolute top-1/2 -translate-y-1/2 w-16 h-1 bg-[#E0A458]"
      />
    </div>
  );
}
