import { motion } from "motion/react";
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="relative flex-1 group transition-all duration-700 ease-[cubic-bezier(0.215,0.61,0.355,1)] hover:flex-[2.5]"
      onMouseEnter={() => {
        setIsHovered(true);
        playHover();
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={`/work/${project.id}`}
        data-cursor="Play"
        onClick={playClick}
        className="block w-full h-[50vh] sm:h-[60vh] md:h-[70vh] relative cursor-pointer"
      >
        {/* Vinyl Disk Sliding Out */}
        <div className="absolute inset-y-0 right-0 w-full flex items-center justify-end overflow-hidden z-0 pointer-events-none pr-[5%]">
            <motion.div 
               animate={{ 
                 x: isHovered ? "45%" : "0%", 
                 rotate: isHovered ? 180 : 0 
               }}
               transition={{ type: "spring", damping: 20, stiffness: 100 }}
               className="h-[80%] aspect-square rounded-full border-4 border-[#1A1A1A] bg-[#0A0A0A] shadow-2xl flex items-center justify-center relative overflow-hidden"
            >
                {/* Grooves */}
                <div className="absolute inset-2 rounded-full border border-white/5"></div>
                <div className="absolute inset-6 rounded-full border border-white/5"></div>
                <div className="absolute inset-10 rounded-full border border-white/5"></div>
                <div className="absolute inset-16 rounded-full border border-white/5"></div>
                {/* Vinyl Center Label */}
                <div 
                   className="w-[35%] h-[35%] rounded-full shadow-inner flex items-center justify-center relative"
                   style={{ backgroundColor: "var(--pastel-pink, #f4b4b4)" }}
                >
                   <span className="text-[6px] uppercase tracking-widest font-mono text-black font-bold whitespace-nowrap -rotate-45 block transform w-full text-center">
                     {project.title.substring(0, 10)}
                   </span>
                   {/* Center Hole */}
                   <div className="w-3 h-3 rounded-full bg-[#0A0A0A] absolute inset-auto m-auto"></div>
                </div>
            </motion.div>
        </div>

        {/* MUBI Boxy Foreground Sleeve */}
        <div className="absolute inset-0 bg-[#111] overflow-hidden shadow-xl z-10 border border-white/5">
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-all duration-700 brightness-75 group-hover:brightness-100"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
          
          {/* Typography Bottom Left anchored */}
          <div className="absolute bottom-6 left-6 text-white text-left z-20 w-[calc(100%-3rem)] flex flex-col gap-1">
             <motion.h3 
               className="font-['Oswald'] font-bold text-2xl sm:text-3xl md:text-5xl uppercase tracking-tighter leading-none"
             >
               {project.title}
             </motion.h3>
             <motion.p 
               animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
               transition={{ duration: 0.4 }}
               className="text-[#9CAF88] font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase mt-2 font-bold max-w-full overflow-hidden whitespace-nowrap text-ellipsis"
             >
               {project.roles} • {project.year}
             </motion.p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
