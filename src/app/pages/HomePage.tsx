import {
  useInView,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useRef, useState, useCallback } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useTheme } from "../components/ThemeContext";

import heroImg from "../../imports/hero-art.png";
import oasisImg from "../../imports/albums/oasis.jpg";
import fleetwoodImg from "../../imports/albums/fleetwood.jpg";
import pinkfloydImg from "../../imports/albums/pinkfloyd.jpg";
import radioheadImg from "../../imports/albums/radiohead.jpg";

// ---- Reusable sub-components ----

function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, delay, ease: [0.215, 0.61, 0.355, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}



// ---- 375.studio-style project card with grunge gold typography ----
interface StudioProject {
  id: string;
  title: string;
  roles: string;
  year: string;
  category: string;
  image: string;
}

function StudioProjectCard({ project, index }: { project: StudioProject; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking for the "DISCOVER" badge
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springCursorX = useSpring(cursorX, { damping: 25, stiffness: 200, mass: 0.5 });
  const springCursorY = useSpring(cursorY, { damping: 25, stiffness: 200, mass: 0.5 });

  const handleCardMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  }, [cursorX, cursorY]);

  // Split roles string into individual chips
  const roleChips = project.roles.split(/[·\-,]/).map(r => r.trim()).filter(Boolean);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/work/${project.id}`}>
        <div
          className="relative overflow-hidden group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseMove={handleCardMouseMove}
          style={{ cursor: "none" }}
        >
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <motion.div
              animate={{ scale: isHovered ? 1.04 : 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Persistent deep gradient — darkens more on hover */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: isHovered
                  ? "linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.1) 100%)"
                  : "linear-gradient(to top, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.40) 55%, rgba(0,0,0,0.05) 100%)",
              }}
              transition={{ duration: 0.5 }}
            />

            {/* ── TOP LEFT: category + year tag ── */}
            <div className="absolute top-0 left-0 p-5 flex items-center gap-2">
              <span
                className="font-mono uppercase tracking-[0.35em] select-none"
                style={{ fontSize: "0.6rem", color: "rgba(212,168,67,0.75)", fontWeight: 700 }}
              >
                {project.category}
              </span>
              <span style={{ color: "rgba(212,168,67,0.35)", fontSize: "0.6rem" }}>·</span>
              <span
                className="font-mono select-none"
                style={{ fontSize: "0.6rem", color: "rgba(212,168,67,0.5)" }}
              >
                {project.year}
              </span>
            </div>

            {/* ── BOTTOM: title + roles info bar ── always visible ── */}
            <div className="absolute bottom-0 left-0 right-0 px-7 sm:px-9 lg:px-10 pb-8">

              {/* Role chips — ALWAYS VISIBLE, brighten on hover */}
              <div className="flex flex-wrap gap-[6px] mb-4">
                {roleChips.map((role) => (
                  <motion.span
                    key={role}
                    animate={{
                      backgroundColor: isHovered ? "#D4A843" : "rgba(10,10,8,0.9)",
                      color: isHovered ? "#0a0a08" : "#D4A843",
                      boxShadow: isHovered ? "3px 3px 0px rgba(0,0,0,0.9)" : "2px 2px 0px rgba(0,0,0,0.5)",
                    }}
                    transition={{ duration: 0.2 }}
                    className="font-sans font-bold uppercase select-none px-3 py-1 border-2 border-[#D4A843]"
                    style={{
                      fontSize: "0.85rem",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {role}
                  </motion.span>
                ))}
              </div>

              {/* Project title — dynamic typography sizes */}
              <motion.h3
                animate={{ y: isHovered ? -3 : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans font-black uppercase select-none flex items-end gap-2 sm:gap-3"
                style={{
                  color: "#E8BC3A",
                  textShadow:
                    "4px 4px 0px rgba(60,35,0,0.95), 0px 0px 40px rgba(212,168,67,0.35), 0px 0px 80px rgba(212,168,67,0.12)",
                  WebkitTextStroke: "1px rgba(212,168,67,0.2)",
                  lineHeight: 0.88,
                }}
              >
                {(() => {
                  const words = project.title.split(" ");
                  if (words.length === 1) {
                    return <span style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)", letterSpacing: "-0.05em" }}>{project.title}</span>;
                  }
                  if (words.length === 2) {
                    return (
                      <>
                        <span style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", letterSpacing: "-0.02em", paddingBottom: "0.15em" }}>{words[0]}</span>
                        <span style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)", letterSpacing: "-0.05em" }}>{words[1]}</span>
                      </>
                    );
                  }
                  const firstWord = words[0];
                  const middle = words.slice(1, -1).join(" ");
                  const lastWord = words[words.length - 1];
                  return (
                    <>
                      <div className="flex flex-col justify-end leading-[0.85] pb-[0.05em]">
                        <span style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", letterSpacing: "-0.02em" }}>{firstWord}</span>
                        <span style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", letterSpacing: "-0.02em" }}>{middle}</span>
                      </div>
                      <span style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)", letterSpacing: "-0.05em" }}>{lastWord}</span>
                    </>
                  );
                })()}
              </motion.h3>

              {/* Amber rule — always at base width, expands on hover */}
              <motion.div
                className="mt-4 h-[2px]"
                animate={{ width: isHovered ? "100%" : "3rem", opacity: isHovered ? 0.85 : 0.45 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ background: "linear-gradient(to right, #D4A843, #E8BC3A)" }}
              />
            </div>

            {/* "DISCOVER" circular cursor badge — amber-gold theme */}
            <motion.div
              className="absolute z-20 pointer-events-none"
              style={{
                x: springCursorX,
                y: springCursorY,
                marginLeft: -40,
                marginTop: -40,
              }}
              animate={{
                opacity: isHovered ? 1 : 0,
                scale: isHovered ? 1 : 0.5,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center relative"
                style={{ background: "linear-gradient(135deg, #D4A843, #7a5c10)" }}
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin" style={{ animationDuration: "8s" }}>
                  <defs>
                    <path id={`dc-${project.id}`} d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
                  </defs>
                  <text style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em" }}>
                    <textPath href={`#dc-${project.id}`} fill="#000">
                      DISCOVER · DISCOVER · DISCOVER ·{" "}
                    </textPath>
                  </text>
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Thin amber separator between cards */}
          <div className="h-px" style={{ background: "rgba(212,168,67,0.08)" }} />
        </div>
      </Link>
    </motion.div>
  );
}


function StickyLeftPanel({ numeral, title }: { numeral: string; title: string }) {
  return (
    <div
      className="lg:sticky lg:top-0 lg:h-screen lg:w-[45%] xl:w-[42%] flex flex-col justify-between relative overflow-hidden"
      style={{ background: "#0a0a08" }}
    >
      <div className="absolute inset-0 pointer-events-none z-[1] opacity-[0.18]" style={{ filter: "url(#grunge-noise)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-px z-[3]" style={{ background: "repeating-linear-gradient(to bottom, #D4A843 0px, #D4A843 18px, transparent 18px, transparent 28px)", opacity: 0.55 }} />
      
      <div className="relative z-[2] flex flex-col justify-between h-full px-8 sm:px-12 lg:px-14 xl:px-16 py-14 sm:py-18 lg:py-20">
        <FadeInUp>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono uppercase tracking-[0.4em] select-none text-[#D4A843]/70 text-[0.6rem]">{numeral}</span>
              <div className="flex-1 h-px" style={{ background: "rgba(212,168,67,0.25)" }} />
            </div>
            <h2
              className="font-sans font-black uppercase select-none mt-2 break-words"
              style={{
                fontSize: "clamp(3rem, 7vw, 6.5rem)",
                lineHeight: 0.85,
                letterSpacing: "-0.04em",
                color: "#D4A843",
                textShadow: "5px 5px 0px #7a5c10, 8px 8px 0px rgba(0,0,0,0.8), 0 0 60px rgba(212,168,67,0.25)",
                WebkitTextStroke: "1px rgba(212,168,67,0.4)",
                display: "inline-block",
              }}
            >
              {title}
            </h2>
            <div className="mt-6 flex gap-2 items-center mb-10">
              <div className="h-[4px] w-20" style={{ background: "#D4A843", opacity: 0.8 }} />
              <div className="h-[4px] w-4" style={{ background: "#D4A843", opacity: 0.4 }} />
              <div className="h-[4px] w-2" style={{ background: "#D4A843", opacity: 0.2 }} />
            </div>
          </div>
        </FadeInUp>
      </div>
    </div>
  );
}

function InteractiveColorFrame({ src, title, description }: { src: string; title: string; description: string; }) {
  const [stage, setStage] = useState<0 | 1 | 2>(2);

  const stages = [
    { label: "RAW LOG", filter: "contrast(0.65) saturate(0.3) brightness(1.1)", desc: "Flat profile. Maximum dynamic range." },
    { label: "REC.709", filter: "contrast(1) saturate(1) brightness(1)", desc: "Base color space conversion." },
    { label: "FINAL GRADE", filter: "contrast(1.25) saturate(1.15) sepia(0.2) hue-rotate(-10deg) drop-shadow(0px 0px 20px rgba(212,168,67,0.2))", desc: "Cinematic film emulation." }
  ];

  return (
    <div className="group flex flex-col mb-16">
      <div className="flex justify-between items-end mb-4 border-b-2 border-[#D4A843]/30 pb-2">
        <span className="font-sans font-black text-2xl md:text-3xl text-[#E8BC3A] tracking-tighter uppercase">{title}</span>
        <span className="font-mono text-xs tracking-[0.2em] text-[#8A8A7A] uppercase hidden sm:block">{description}</span>
      </div>
      
      {/* Image Container */}
      <div className="relative aspect-[21/9] overflow-hidden border-2 border-[#D4A843] mb-6" style={{ boxShadow: "6px 6px 0px #7a5c10" }}>
        <img 
          src={src} 
          alt={title}
          className="w-full h-full object-cover transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ filter: stages[stage].filter }}
        />
        
        {/* Current Stage overlay */}
        <div className="absolute top-4 left-4 bg-[#0a0a08] border-2 border-[#D4A843] px-3 py-1 text-[#D4A843] font-mono text-xs font-bold uppercase tracking-widest z-10" style={{ boxShadow: "3px 3px 0px #7a5c10" }}>
          {stages[stage].label}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {stages.map((s, idx) => {
          const isActive = stage === idx;
          return (
            <button
              key={idx}
              onClick={() => setStage(idx as 0 | 1 | 2)}
              className={`flex flex-col items-center justify-center p-3 sm:p-4 border-2 transition-all duration-300 ${
                isActive 
                  ? "border-[#D4A843] bg-[#D4A843] text-[#0a0a08] scale-[1.02]" 
                  : "border-[#D4A843]/30 bg-[#0a0a08] text-[#D4A843]/50 hover:border-[#D4A843] hover:text-[#D4A843]"
              }`}
              style={{ boxShadow: isActive ? "3px 3px 0px #7a5c10" : "none" }}
            >
              <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] uppercase mb-1 opacity-80">Stage 0{idx + 1}</span>
              <span className="font-sans font-black text-[10px] sm:text-xs tracking-widest uppercase">{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}



// ==================== MAIN PAGE ====================

export function HomePage() {
  useTheme();
  const heroRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);



  const featuredProjects = [
    { id: "neon-nights", title: "Neon Nights", roles: "DOP · Colorist", year: "2025", category: "Music Video", image: "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
    { id: "analog-dreams", title: "Analog Dreams", roles: "Director · Writer", year: "2024", category: "Short Film", image: "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080" },
    { id: "underground", title: "Underground", roles: "Editor · Producer", year: "2024", category: "Documentary", image: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080" },
    { id: "cinema-verite", title: "Cinema Vérité", roles: "DOP · Editor", year: "2025", category: "Commercial", image: "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  ];



  return (
    <div className="min-h-screen overflow-hidden" style={{ backgroundColor: "transparent" }}>


      {/* ═══ CINEMATIC HERO ═══ */}
      <section
        id="hero"
        ref={heroRef}
        className="relative h-screen min-h-[600px] bg-[#0a0a08] selection:bg-[#E2D9C8] selection:text-[#0a0a08] flex flex-col justify-center pt-24 pb-8 px-4 sm:px-8 lg:px-16 overflow-hidden"
      >
        {/* Deep 3D Cinematic Background - Scaled to hide baked-in logo on the right */}
        <motion.div 
          className="absolute inset-0 z-0"
          initial={{ scale: 1.3, filter: "blur(10px)", x: "0%" }}
          animate={{ scale: 1.15, filter: "blur(0px)", x: "-8%" }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{ transformOrigin: "left center" }}
        >
          <ImageWithFallback src={heroImg} alt="Hero Background" className="absolute inset-0 w-full h-full object-cover opacity-60" style={{ objectPosition: "left center" }} />
          <div className="absolute inset-0 bg-[#0a0a08] mix-blend-multiply opacity-50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a08]/80 via-transparent to-[#0a0a08]"></div>
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at center, transparent 0%, #0a0a08 85%)" }}></div>
        </motion.div>

        {/* Global Grain Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.15] mix-blend-screen" style={{ filter: "url(#grunge-noise)" }}></div>

        {/* MAIN CONTENT */}
        <main className="relative w-full h-full max-w-[1400px] mx-auto z-10 flex flex-col justify-between pt-8 pb-8 md:pb-16">
          
          <div className="flex flex-row justify-between items-center w-full mt-auto mb-auto">
            {/* Meteora-style Left Text */}
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
               className="flex flex-col items-start pointer-events-auto text-left"
            >
               <div className="relative flex flex-col items-start cursor-default select-none">

                  {/* ── AYUSHMAN — raw, tall, condensed, stamped ── */}
                  <h1 className="text-[clamp(4rem,10vw,10rem)] uppercase leading-[0.9] tracking-[0.06em] relative" style={{
                     fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                     color: "#D4C5A9",
                     textShadow: "3px 3px 0px rgba(0,0,0,0.9)",
                  }}>
                     AYUSHMAN
                  </h1>

                  {/* ── Thin rule with bracket subtitle (like [HYBRID THEORY]) ── */}
                  <div className="w-full mt-2">
                     <div className="h-[2px] w-full bg-[#D4C5A9]/20"></div>
                  </div>
               </div>
            </motion.div>
          </div>

          {/* POSTER GRID — Modern 3D Vinyl Records (inspired by physical vinyl presentation) */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 h-auto md:h-[28vh] min-h-[200px] shrink-0 px-2 md:px-4" style={{ perspective: "1200px" }}>
            
            {[
              { title: "Cinemato\u200Bgrapher", vol: "Vol. 01", vinyl: "#6B2D3E", sleeve: "#9e2a2b", label: "#F5F0E8" },
              { title: "Comedian",  vol: "Vol. 02", vinyl: "#7A5525", sleeve: "#d08c60", label: "#F5F0E8" },
              { title: "Colorist",  vol: "Vol. 03", vinyl: "#2D5B54", sleeve: "#5f797b", label: "#F5F0E8" },
              { title: "Editor",    vol: "Vol. 04", vinyl: "#3A6B5C", sleeve: "#759C94", label: "#F5F0E8" },
            ].map((t, i) => (
              <motion.div
                key={t.vol}
                initial={{ opacity: 0, y: 80, rotateX: 15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  opacity: { duration: 0.8, delay: 0.6 + i * 0.15 },
                  rotateX: { duration: 1, delay: 0.6 + i * 0.15, ease: "easeOut" },
                  y: { duration: 1, delay: 0.6 + i * 0.15, ease: "easeOut" }
                }}
                className="col-span-1 relative h-[180px] md:h-full cursor-pointer group"
                style={{ perspective: "800px" }}
              >
                {/* ── THE VINYL DISC ── */}
                {/* Outer wrapper handles vertical centering only */}
                <div
                  className="absolute z-0"
                  style={{
                    right: "-4%",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "clamp(100px, 12vw, 155px)",
                    height: "clamp(100px, 12vw, 155px)",
                  }}
                >
                  {/* Inner element handles hover slide + rotation */}
                  <div
                    className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[22px] group-hover:rotate-[100deg] md:group-hover:translate-x-[32px]"
                    style={{ transform: "rotate(8deg)" }}
                  >
                    <div
                      className="w-full h-full rounded-full relative"
                      style={{
                        background: `
                          radial-gradient(circle at center, #0a0a08 2.5%, transparent 3%),
                          radial-gradient(circle at center, ${t.label} 12.5%, transparent 13%),
                          repeating-radial-gradient(circle at center, transparent 0px, transparent 2px, rgba(255,255,255,0.035) 2.5px, transparent 3px),
                          radial-gradient(circle at center, ${t.vinyl} 13.5%, ${t.vinyl} 96%, transparent 97%)
                        `,
                        boxShadow: `
                          0 14px 44px rgba(0,0,0,0.55),
                          0 4px 14px rgba(0,0,0,0.35),
                          inset 0 1px 2px rgba(255,255,255,0.07),
                          inset 0 -1px 3px rgba(0,0,0,0.4)
                        `,
                      }}
                    >
                      {/* Conic light sheen — characteristic vinyl highlight */}
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: `conic-gradient(from 25deg, transparent 0deg, rgba(255,255,255,0.1) 40deg, transparent 80deg, rgba(255,255,255,0.05) 160deg, transparent 220deg, rgba(255,255,255,0.07) 310deg, transparent 360deg)`,
                        }}
                      />
                      {/* Linear light highlight */}
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 38%, transparent 62%, rgba(255,255,255,0.05) 100%)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* ── THE ALBUM SLEEVE ── */}
                <div
                  className="relative z-10 h-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-2xl"
                  style={{
                    width: "82%",
                    backgroundColor: t.sleeve,
                    borderRadius: "3px",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.25)",
                  }}
                >
                  {/* Subtle noise for texture */}
                  <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none z-[100]" style={{ filter: "url(#grunge-noise)" }} />

                  {/* 1. CINEMATOGRAPHER (Oasis - Definitely Maybe style) */}
                  {i === 0 && (
                    <div className="relative w-full h-full bg-[#111] overflow-hidden">
                       <ImageWithFallback src={oasisImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.45] grayscale-[0.3] sepia-[0.3]" />
                       <div className="absolute inset-0 bg-gradient-to-br from-[#111]/80 via-transparent to-[#111]/80 pointer-events-none"></div>
                       
                       <div className="absolute top-4 left-3 z-10 bg-[#111] border-[3px] border-white px-2.5 py-1.5 shadow-[0_0_0_3px_#111]">
                          <span className="font-sans font-black tracking-tighter text-white uppercase drop-shadow-lg" style={{ fontSize: "clamp(0.85rem, 1.8vw, 1.3rem)" }}>CINEMATOGRAPHER</span>
                       </div>
                    </div>
                  )}

                  {/* 2. COMEDIAN (Fleetwood Mac - Rumours style) */}
                  {i === 1 && (
                    <div className="relative w-full h-full p-4 bg-[#EFEBE1] flex flex-col justify-end overflow-hidden">
                       <ImageWithFallback src={fleetwoodImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.45] mix-blend-multiply" />
                       <div className="flex flex-col items-start leading-[0.8] opacity-100 z-10 pb-2">
                          <span className="font-serif italic font-black text-[#1A1A1A] drop-shadow-md" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.04em" }}>Comedian</span>
                       </div>
                    </div>
                  )}

                  {/* 3. COLORIST (Pink Floyd - Dark Side of the Moon style) */}
                  {i === 2 && (
                    <div className="relative w-full h-full bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden">
                       <ImageWithFallback src={pinkfloydImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.55] mix-blend-screen" />
                       
                       <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none bg-black/30">
                          <span className="font-sans font-black uppercase tracking-[0.2em] text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.95)]" style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)" }}>COLORIST</span>
                       </div>
                    </div>
                  )}

                  {/* 4. EDITOR (Radiohead - OK Computer style) */}
                  {i === 3 && (
                    <div className="relative w-full h-full bg-[#F5F7FA] p-4 flex flex-col justify-start overflow-hidden">
                       <ImageWithFallback src={radioheadImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.55] mix-blend-multiply" />

                       <div className="relative z-20 flex flex-col items-start leading-[1.1]">
                          <span className="font-sans font-black uppercase text-[#111] drop-shadow-md" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.05em" }}>EDITOR</span>
                       </div>
                    </div>
                  )}

                </div>
              </motion.div>
            ))}

          </div>
        </main>
      </section>

      {/* ═══ FEATURED PROJECTS — 375.studio style split layout ═══ */}
      {/* SVG noise filter — used by grunge-work-panel */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="grunge-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
      </svg>

      <section id="work" ref={featuredRef} className="relative min-h-screen">
        <div className="flex flex-col lg:flex-row">

          {/* LEFT — Sticky grunge movie-title panel */}
          <div
            className="lg:sticky lg:top-0 lg:h-screen lg:w-[45%] xl:w-[42%] flex flex-col justify-between relative overflow-hidden"
            style={{ background: "#0a0a08" }}
          >
            {/* SVG Grain overlay */}
            <div
              className="absolute inset-0 pointer-events-none z-[1] opacity-[0.18]"
              style={{ filter: "url(#grunge-noise)" }}
            />

            {/* Vertical film-reel divider — right edge */}
            <div className="absolute right-0 top-0 bottom-0 w-px z-[3]"
              style={{
                background: "repeating-linear-gradient(to bottom, #D4A843 0px, #D4A843 18px, transparent 18px, transparent 28px)",
                opacity: 0.55,
              }}
            />

            {/* Content */}
            <div className="relative z-[2] flex flex-col justify-between h-full px-8 sm:px-12 lg:px-14 xl:px-16 py-14 sm:py-18 lg:py-20">

              {/* Top block — label + WORK + CTA */}
              <FadeInUp>
                <div>
                  {/* Small retro caps label */}
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="font-mono uppercase tracking-[0.4em] select-none"
                      style={{
                        fontSize: "0.6rem",
                        color: "#D4A843",
                        opacity: 0.7,
                        letterSpacing: "0.45em",
                      }}
                    >
                      Selected
                    </span>
                    <div className="flex-1 h-px" style={{ background: "rgba(212,168,67,0.25)" }} />
                  </div>

                  {/* Giant "WORK" — retro bold */}
                  <h2
                    className="font-sans font-black uppercase select-none mt-2"
                    style={{
                      fontSize: "clamp(4.5rem, 10vw, 8.5rem)",
                      lineHeight: 0.85,
                      letterSpacing: "-0.04em",
                      color: "#D4A843",
                      textShadow:
                        "5px 5px 0px #7a5c10, 8px 8px 0px rgba(0,0,0,0.8), 0 0 60px rgba(212,168,67,0.25)",
                      WebkitTextStroke: "1px rgba(212,168,67,0.4)",
                      display: "inline-block",
                    }}
                  >
                    WORK
                  </h2>

                  {/* Decorative horizontal rule under heading */}
                  <div className="mt-6 flex gap-2 items-center mb-10">
                    <div className="h-[4px] w-20" style={{ background: "#D4A843", opacity: 0.8 }} />
                    <div className="h-[4px] w-4" style={{ background: "#D4A843", opacity: 0.4 }} />
                    <div className="h-[4px] w-2" style={{ background: "#D4A843", opacity: 0.2 }} />
                  </div>

                  {/* Retro Brutalist CTA nearer to WORK */}
                  <Link to="/work">
                    <motion.div
                      whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #7a5c10" }}
                      whileTap={{ x: 2, y: 2, boxShadow: "0px 0px 0px #7a5c10" }}
                      className="inline-flex items-center gap-4 group cursor-pointer px-7 py-3 border-2 border-[#D4A843]"
                      style={{ 
                        background: "#0a0a08",
                        boxShadow: "4px 4px 0px #7a5c10",
                        transition: "box-shadow 0.2s ease, transform 0.2s ease"
                      }}
                    >
                      <span
                        className="font-sans font-bold uppercase tracking-[0.2em] transition-all duration-300 group-hover:tracking-[0.25em]"
                        style={{ fontSize: "0.95rem", color: "#D4A843" }}
                      >
                        View All
                      </span>
                      <ArrowRight size={18} style={{ color: "#D4A843" }} className="group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </Link>
                </div>
              </FadeInUp>


            </div>
          </div>

          {/* RIGHT — Scrolling project cards */}
          <div className="lg:w-[55%] xl:w-[58%] flex flex-col">
            {featuredProjects.map((project, index) => (
              <StudioProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COLOR GRADING ═══ */}
      <section id="color" className="relative min-h-screen border-t border-[#D4A843]/20">
        <div className="flex flex-col lg:flex-row">
          <StickyLeftPanel numeral="III" title="COLOR" />
          <div className="lg:w-[55%] xl:w-[58%] flex flex-col p-8 sm:p-14 lg:p-20 justify-center min-h-screen" style={{ background: "transparent" }}>
            <FadeInUp>
              <h3 className="font-serif text-3xl sm:text-4xl italic text-[#E8BC3A] mb-14">
                The <span className="font-sans font-black not-italic tracking-tight">PROCESS</span>
              </h3>
            </FadeInUp>
            
            <div className="flex flex-col gap-8">
              <FadeInUp delay={0.1}>
                <InteractiveColorFrame 
                  title="Neon Nights" 
                  description="Music Video · 2025" 
                  src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                />
              </FadeInUp>
              <FadeInUp delay={0.2}>
                <InteractiveColorFrame 
                  title="Analog Dreams" 
                  description="Short Film · 2024" 
                  src="https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080" 
                />
              </FadeInUp>
              <FadeInUp delay={0.3}>
                <InteractiveColorFrame 
                  title="Cinema Vérité" 
                  description="Commercial · 2025" 
                  src="https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                />
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ABOUT SECTION ═══ */}
      <section id="about" className="relative min-h-screen border-t border-[#D4A843]/20">
        <div className="flex flex-col lg:flex-row">
          <StickyLeftPanel numeral="IV" title="ABOUT" />
          <div className="lg:w-[55%] xl:w-[58%] flex flex-col p-8 sm:p-14 lg:p-20 justify-center min-h-screen" style={{ background: "transparent" }}>
            <FadeInUp>
              <h3 className="font-serif text-4xl sm:text-5xl italic text-[#E8BC3A] mb-8">
                The <span className="font-sans font-black not-italic tracking-tight">DIRECTOR</span>
              </h3>
              <p className="font-sans text-lg text-[#F5F0E8]/70 leading-relaxed mb-6">
                I'm Ayushman, a filmmaker and director of photography based in Los Angeles, California. My work exists at the intersection of analog nostalgia and contemporary rebellion. Born into the grunge era of the 90s, I grew up surrounded by the raw energy of underground music and the tactile beauty of film photography.
              </p>
              <p className="font-sans text-lg text-[#F5F0E8]/70 leading-relaxed mb-12">
                Over the past decade, I've had the privilege of working with artists, brands,
                and filmmakers who share my passion for authentic storytelling. Whether it's
                a music video shot on 16mm or a commercial that breaks conventional norms,
                I approach every project with the same level of intensity and dedication.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Cinematography", "Direction", "Color Grading", "Storytelling"].map(skill => (
                  <span key={skill} className="px-4 py-2 border-2 border-[#D4A843] text-[#D4A843] font-mono text-xs uppercase font-bold tracking-[0.15em] bg-[#0a0a08]" style={{ boxShadow: "2px 2px 0px rgba(0,0,0,0.8)" }}>
                    {skill}
                  </span>
                ))}
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ═══ BANDHO'S LAND ═══ */}
      <section id="bandhos-land" className="relative min-h-screen border-t border-[#D4A843]/20">
        <div className="flex flex-col lg:flex-row">
          <StickyLeftPanel numeral="V" title="BANDHO'S LAND" />
          <div className="lg:w-[55%] xl:w-[58%] flex flex-col p-8 sm:p-14 lg:p-20 justify-center min-h-screen" style={{ background: "transparent" }}>
            <FadeInUp>
              <div className="aspect-[16/10] overflow-hidden border-2 border-[#D4A843] mb-10" style={{ boxShadow: "6px 6px 0px #7a5c10" }}>
                <img src="https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjBjb21lZHl8ZW58MXx8fDE3NzYxODY2MzF8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Bandho's Land" className="w-full h-full object-cover grayscale brightness-75 contrast-125" />
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl italic text-[#E8BC3A] mb-6">
                The <span className="font-sans font-black not-italic tracking-tight">EXPERIENCE</span>
              </h3>
              <p className="font-sans text-lg text-[#F5F0E8]/70 leading-relaxed mb-8">
                Welcome to Bandho's Land. An unfiltered, raw, and visceral space where comedy meets the grunge aesthetic. Stay tuned for upcoming live shows, exclusive content, and behind-the-scenes chaos.
              </p>
              <button className="px-6 py-3 border-2 border-[#D4A843] bg-[#D4A843] text-[#0a0a08] font-sans font-bold uppercase tracking-[0.2em] hover:bg-[#0a0a08] hover:text-[#D4A843] transition-colors" style={{ boxShadow: "4px 4px 0px #7a5c10" }}>
                Enter the Land
              </button>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="relative min-h-screen border-t border-[#D4A843]/20">
        <div className="flex flex-col lg:flex-row">
          <StickyLeftPanel numeral="VI" title="CONTACT" />
          <div className="lg:w-[55%] xl:w-[58%] flex flex-col p-8 sm:p-14 lg:p-20 justify-center min-h-screen" style={{ background: "transparent" }}>
            <FadeInUp>
              <h3 className="font-serif text-4xl sm:text-5xl italic text-[#E8BC3A] mb-10">
                Let's <span className="font-sans font-black not-italic tracking-tight">CREATE</span>
              </h3>
              <div className="flex flex-col gap-8">
                <a href="mailto:hello@ayushman.film" className="group flex flex-col">
                  <span className="font-mono text-xs text-[#D4A843]/60 tracking-[0.2em] uppercase mb-2">Email</span>
                  <span className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-[#F5F0E8] group-hover:text-[#D4A843] transition-colors break-words">hello@ayushman.film</span>
                </a>
                <div className="group flex flex-col">
                  <span className="font-mono text-xs text-[#D4A843]/60 tracking-[0.2em] uppercase mb-2">Location</span>
                  <span className="font-sans font-black text-3xl sm:text-4xl text-[#F5F0E8]">Los Angeles, CA</span>
                </div>
                <div className="mt-12">
                  <Link to="/contact">
                    <button className="px-8 py-4 border-2 border-[#D4A843] bg-[#0a0a08] text-[#D4A843] font-sans font-bold uppercase tracking-[0.2em] hover:bg-[#D4A843] hover:text-[#0a0a08] transition-colors" style={{ boxShadow: "4px 4px 0px #7a5c10" }}>
                      Open Full Form
                    </button>
                  </Link>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
    </div>
  );
}
