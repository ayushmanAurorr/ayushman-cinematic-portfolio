import { motion } from "motion/react";
import { ReactNode } from "react";

interface GrungeButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

export function GrungeButton({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  className = "",
}: GrungeButtonProps) {
  const variants = {
    primary: "bg-[#C14F3A] text-[#F4E8D8] hover:bg-transparent hover:text-[#C14F3A]",
    secondary: "bg-[#E0A458] text-[#2A2A2A] hover:bg-transparent hover:text-[#E0A458]",
    outline: "bg-transparent text-[#2A2A2A] border-[#2A2A2A] hover:bg-[#2A2A2A] hover:text-[#F4E8D8]",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`btn-grunge ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
