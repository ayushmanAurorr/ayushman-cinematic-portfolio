import { motion } from "motion/react";
import { Link } from "react-router";

import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useSound } from "./SoundEngine";
import "../../styles/grunge-theme.css";

interface VinylProject {
  id: string;
  title: string;
  roles: string;
  year: string;
  image: string;
  bgColor: string; // Pastel background for the sleeve
}

export function VinylAlbumCard({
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

  // Asymmetrical offset based on index to make it look like scattered records
  const rotateDeg = index % 2 === 0 ? -2 : 3;
  const translateY = index % 2 === 0 ? 0 : 24;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotate: 0 }}
      animate={isInView ? { opacity: 1, y: translateY, rotate: rotateDeg } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="relative z-10"
    >
      <Link
        to={`/work/${project.id}`}
        data-cursor="Open"
        onClick={playClick}
        className="block group"
      >
        <motion.div
          onHoverStart={() => {
            setIsHovered(true);
            playHover();
          }}
          onHoverEnd={() => setIsHovered(false)}
          whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-full aspect-square sm:aspect-[4/4.5] shadow-xl overflow-hidden rounded-sm"
          style={{
            backgroundColor: project.bgColor,
            boxShadow: "0 20px 40px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.2)",
            border: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          {/* Paper Texture Overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: "url('https://www.transparenttextures.com/patterns/cream-paper.png')",
              mixBlendMode: "multiply",
            }}
          />
          
          {/* Card Crease/Spine effect */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none z-10 mix-blend-multiply" />
          
          {/* Vinyl Record Peeking out on Hover */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 right-0 w-[90%] aspect-square rounded-full bg-[#111] z-0 shadow-lg"
            initial={{ x: "0%" }}
            animate={{ x: isHovered ? "35%" : "0%" }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            style={{
              background: "radial-gradient(circle at center, #111 0%, #222 30%, #050505 80%, #000 100%)",
              border: "1px solid #333",
            }}
          >
            {/* Record grooves */}
            <div className="absolute inset-2 rounded-full border border-white/5" />
            <div className="absolute inset-4 rounded-full border border-white/5" />
            <div className="absolute inset-8 rounded-full border border-white/5" />
            <div className="absolute inset-12 rounded-full border border-white/5" />
            {/* Record label */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 aspect-square rounded-full"
              style={{ backgroundColor: project.bgColor }}
            />
          </motion.div>

          {/* Album Cover Art */}
          <div className="absolute inset-4 sm:inset-6 z-10 bottom-16 sm:bottom-20 bg-white shadow-inner overflow-hidden border border-black/5">
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>

          {/* Top Left Roles */}
          <div className="absolute top-6 sm:top-8 left-6 sm:left-8 z-20 mix-blend-difference pb-2">
            <span className="text-[9px] sm:text-[10px] font-mono text-[#F4E8D8] tracking-widest uppercase block mb-1">
              {project.roles}
            </span>
          </div>

          {/* Bottom Title & Year */}
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex justify-between items-end z-20">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif italic text-black/80 font-black leading-none drop-shadow-sm">
              {project.title}
            </h3>
            <span className="text-[10px] sm:text-xs font-mono font-bold text-black/40 mb-1">
              {project.year}
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
