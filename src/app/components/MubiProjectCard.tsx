import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useSound } from "./SoundEngine";

interface MubiProject {
  id: string;
  title: string;
  roles: string;
  year: string;
  image: string;
}

export function MubiProjectCard({
  project,
  index,
  isInView,
}: {
  project: MubiProject;
  index: number;
  isInView: boolean;
}) {
  const { playHover, playClick } = useSound();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="group"
    >
      <Link
        to={`/work/${project.id}`}
        data-cursor="Play"
        onClick={playClick}
        onMouseEnter={playHover}
        className="block w-full"
      >
        <div className="relative w-full aspect-video overflow-hidden bg-[#111] mb-4">
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-all duration-700 brightness-75 group-hover:brightness-100 group-hover:scale-[1.02]"
          />
          {/* Subtle minimal gradient overlay if needed for contrast, but keeping it raw */}
          <div className="absolute inset-0 border border-white/5 pointer-events-none transition-colors duration-500 group-hover:border-white/20" />
        </div>

        {/* Minimal Typography below the image */}
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-medium tracking-wide text-white uppercase flex items-center justify-between">
            {project.title}
            <span className="text-[10px] text-white/40 tracking-widest">{project.year}</span>
          </h3>
          <p className="text-[10px] uppercase tracking-widest text-[#9CAF88]">
            {project.roles}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
