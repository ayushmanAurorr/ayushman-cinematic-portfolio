import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "motion/react";
import { useParams, Link } from "react-router";
import { ArrowLeft, Expand } from "lucide-react";
import { useRef, useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useTheme } from "../components/ThemeContext";
import { VHSLightbox } from "../components/VHSLightbox";
import { projectData } from "../data/projectData";

// ---- Cinematic frame with parallax ----
function CinematicFrame({
  src, alt, index, onClick, layout,
}: {
  src: string; alt: string; index: number; onClick: () => void;
  layout: "full" | "wide-left" | "wide-right" | "narrow-left" | "narrow-right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  const layoutStyles: Record<string, string> = {
    full: "w-full aspect-[21/9]",
    "wide-left": "w-full md:w-[65%] aspect-[16/10]",
    "wide-right": "w-full md:w-[65%] md:ml-auto aspect-[16/10]",
    "narrow-left": "w-full md:w-[45%] aspect-[3/4]",
    "narrow-right": "w-full md:w-[45%] md:ml-auto aspect-[3/4]",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.2, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl cursor-pointer group ${layoutStyles[layout]} mb-6 md:mb-10`}
      style={{ background: "#111" }}
    >
      <motion.div style={{ y: imgY }} className="absolute inset-[-20px]">
        <ImageWithFallback src={src} alt={alt} className="w-full h-full object-cover filter brightness-[0.6] saturate-[0.9] transition-all duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:brightness-[0.85] group-hover:saturate-[1.15] group-hover:scale-[1.06]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-[2]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[3] w-14 h-14 border border-white/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100 backdrop-blur-sm bg-black/20">
        <Expand size={18} className="text-white/80" />
      </div>
      <div className="absolute bottom-4 left-5 z-[3] font-mono text-[10px] tracking-[0.2em] uppercase text-transparent group-hover:text-white/40 transition-colors duration-500">
        Frame {String(index + 1).padStart(2, "0")}
      </div>
    </motion.div>
  );
}

// ==================== MAIN PAGE ====================

export function ProjectDetailPage() {
  const { projectId } = useParams();
  useTheme();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const project = projectData[projectId || ""] || projectData["neon-nights"];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const frameLayouts: Array<"full" | "wide-left" | "wide-right" | "narrow-left" | "narrow-right"> = [
    "full", "wide-right", "narrow-left", "wide-left", "narrow-right",
  ];

  return (
    <div className="min-h-screen bg-transparent text-white selection:bg-white/20 pt-24 sm:pt-32 pb-24">
      
      {/* Header, Back Button, and Role Tags */}
      <div className="max-w-[95%] xl:max-w-7xl mx-auto px-4 sm:px-8 mb-16">
        <Link to="/work">
          <motion.div whileHover={{ x: -4 }} className="inline-flex items-center gap-2 text-[#D4A843]/60 hover:text-[#D4A843] transition-colors mb-8 cursor-pointer">
            <ArrowLeft size={14} />
            <span className="font-sans font-bold text-[11px] uppercase tracking-[0.2em]">Back to Work</span>
          </motion.div>
        </Link>
        
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16">
          <h1 className="font-sans font-black uppercase text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] tracking-[-0.04em] leading-[0.85] text-[#D4A843] opacity-90 drop-shadow-lg">
            {project.title}
          </h1>
          
          {/* Minecraft style roles */}
          <div className="flex flex-col gap-3 lg:mt-4 shrink-0">
            <span className="font-mono text-[10px] text-[#D4A843]/80 uppercase tracking-[0.3em] block">Work Done</span>
            <div className="flex flex-row lg:flex-col flex-wrap gap-3">
              {project.roles?.split("·").map((role: string) => (
                <div
                  key={role.trim()}
                  className="font-mono uppercase text-xs sm:text-sm px-3 py-1.5"
                  style={{
                    color: "#0a0a08",
                    backgroundColor: "#D4A843",
                    border: "2px solid rgba(0,0,0,0.8)",
                    boxShadow: "4px 4px 0px rgba(0,0,0,0.9)",
                    fontWeight: "bold",
                    letterSpacing: "0.1em",
                    imageRendering: "pixelated"
                  }}
                >
                  [{role.trim()}]
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ ASYMMETRIC FRAME GALLERY ═══ */}
      <section id="frames" className="relative z-10 bg-transparent">
        <div className="max-w-[95%] xl:max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col">
            {project.stills.map((still: string, i: number) => (
              <CinematicFrame
                key={i}
                src={still}
                alt={`${project.title} frame ${i + 1}`}
                index={i}
                layout={frameLayouts[i % frameLayouts.length]}
                onClick={() => openLightbox(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <VHSLightbox
        images={project.stills}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={project.title}
      />
    </div>
  );
}