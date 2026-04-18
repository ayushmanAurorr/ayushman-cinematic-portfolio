import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltStrength?: number;
  glareEnabled?: boolean;
  scaleOnHover?: number;
  style?: React.CSSProperties;
}

export function TiltCard({
  children,
  className = "",
  tiltStrength = 15,
  glareEnabled = true,
  scaleOnHover = 1.02,
  style,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };

  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [tiltStrength, -tiltStrength]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-tiltStrength, tiltStrength]),
    springConfig
  );
  const scale = useSpring(1, springConfig);

  // Glare position
  const glareX = useTransform(mouseX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(mouseY, [0, 1], ["0%", "100%"]);
  const glareOpacity = useSpring(0, springConfig);

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleEnter = () => {
    scale.set(scaleOnHover);
    glareOpacity.set(0.15);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    scale.set(1);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
        perspective: "1000px",
        ...style,
      }}
      className={className}
    >
      {children}
      {glareEnabled && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-10 rounded-[inherit]"
          style={{
            opacity: glareOpacity,
            background: `radial-gradient(600px circle at var(--glare-x) var(--glare-y), rgba(244,232,216,0.25), transparent 40%)`,
            // @ts-ignore
            "--glare-x": glareX,
            "--glare-y": glareY,
          } as any}
        />
      )}
    </motion.div>
  );
}
