import { motion, useMotionValue, useSpring } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useSound } from "./SoundEngine";

interface VinylProject {
  id: string;
  title: string;
  roles: string;
  year: string;
  image: string;
}

export function AccordionVinylCard({
  project,
  index,
  isInView,
}: {
  project: VinylProject;
  index: number;
  isInView: boolean;
}) {
  const { playHover, playClick } = useSound();
  const [isHovered, setIsHovered] = useState(false);

  // Mouse-driven parallax within the card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const imgX = useSpring(mouseX, { damping: 40, stiffness: 120 });
  const imgY = useSpring(mouseY, { damping: 40, stiffness: 120 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.12,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="mubi-card-wrapper"
    >
      <Link
        to={`/work/${project.id}`}
        data-cursor="Play"
        onClick={playClick}
        className="block w-full"
      >
        <div
          className="mubi-card"
          onMouseEnter={() => {
            setIsHovered(true);
            playHover();
          }}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
        >
          {/* Image with zoom + subtle parallax */}
          <motion.div
            className="mubi-card__img-wrap"
            animate={{ scale: isHovered ? 1.08 : 1 }}
            style={{ x: imgX, y: imgY }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              className="mubi-card__img"
            />
          </motion.div>

          {/* Gradient overlay */}
          <div className="mubi-card__gradient" />

          {/* Play icon on hover */}
          <motion.div
            className="mubi-card__play"
            initial={false}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.7,
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <circle cx="28" cy="28" r="27" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
              <polygon points="22,17 42,28 22,39" fill="rgba(255,255,255,0.9)" />
            </svg>
          </motion.div>

          {/* Bottom text overlay */}
          <div className="mubi-card__content">
            {/* Index number */}
            <motion.span
              className="mubi-card__index"
              animate={{ opacity: isHovered ? 1 : 0.5, y: isHovered ? 0 : 4 }}
              transition={{ duration: 0.4 }}
            >
              {String(index + 1).padStart(2, "0")}
            </motion.span>

            <motion.h3
              className="mubi-card__title"
              animate={{ y: isHovered ? -4 : 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {project.title}
            </motion.h3>

            <div className="mubi-card__meta">
              <span>{project.roles}</span>
              <span className="mubi-card__dot">·</span>
              <span>{project.year}</span>
            </div>

            {/* Animated underline */}
            <motion.div
              className="mubi-card__line"
              animate={{ scaleX: isHovered ? 1 : 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
