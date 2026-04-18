import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShowreelModal } from "../components/ShowreelModal";
import { ColorGradingShowcase } from "../components/ColorGradingShowcase";
import { AccordionVinylCard } from "../components/AccordionVinylCard";
import { useTheme } from "../components/ThemeContext";
import { useSound } from "../components/SoundEngine";
import { LineReveal, MagneticWrap } from "../components/TextReveal";

import heroBgOverride from "../../imports/hero-bg-override.jpg";
import neonSignImg from "../../imports/neon-sign.png";

// ---- Reusable sub-components ----

function StaggerReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: "110%", opacity: 0 }}
        animate={inView ? { y: "0%", opacity: 1 } : {}}
        transition={{ duration: 0.9, delay, ease: [0.215, 0.61, 0.355, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}



// ==================== MAIN PAGE ====================

export function HomePage() {
  const { colors } = useTheme();
  useSound();
  const heroRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const featuredInView = useInView(featuredRef, { once: true, margin: "-100px" });
  const [showreel, setShowreel] = useState(false);

  // Scroll-driven hero
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 300]);

  const heroScale = useTransform(scrollY, [0, 800], [1, 1.15]);

  // Mouse parallax hero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 50, stiffness: 80 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 80 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set(((e.clientX - cx) / cx) * 25);
      mouseY.set(((e.clientY - cy) / cy) * 25);
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  const featuredProjects = [
    { id: "neon-nights", title: "Neon Nights", roles: "DOP - COLORIST", year: "2025", image: "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080", bgColor: "var(--pastel-pink)" },
    { id: "analog-dreams", title: "Analog Dreams", roles: "DIRECTOR - WRITER", year: "2024", image: "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080", bgColor: "var(--pastel-mustard)" },
    { id: "underground", title: "Underground", roles: "EDITOR - PRODUCER", year: "2024", image: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080", bgColor: "var(--pastel-mint)" },
    { id: "cinema-verite", title: "Cinema Verite", roles: "DOP - EDITOR", year: "2025", image: "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080", bgColor: "var(--pastel-sand)" },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* ═══ HERO SECTION ═══ */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0A0A0A]"
      >
        {/* BG Art with SLOW BREATHING MOVEMENT */}
        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0 z-0 origin-center"
          animate={{ scale: [1.02, 1.08, 1.02], rotate: [0, 1, 0, -1, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        >
          <ImageWithFallback
            src={heroBgOverride}
            alt="Cinematic background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/20" />
        </motion.div>


        {/* 35mm Film Grain — CSS only, no broken SVG filters */}
        <div
          className="absolute inset-0 pointer-events-none z-10 opacity-[0.18]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "256px 256px",
          }}
        />

        {/* 1. Neon Sign (Reduced Size) */}
        <motion.div 
          className="absolute top-10 left-4 sm:top-16 sm:left-12 z-20"
          style={{ y: springY, x: springX }}
        >
          <img src={neonSignImg} alt="Open Bandhos" className="w-40 sm:w-56 md:w-[18rem] object-contain drop-shadow-[0_0_15px_rgba(56,188,168,0.5)]" />
        </motion.div>

        {/* 2. Central Name & Stacked Roles - 70s Magazine Aesthetic */}
        <div className="relative z-20 flex flex-col justify-center h-full pt-16 pl-6 sm:pl-16 md:pl-28" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
            
            <div className="relative flex flex-col items-start z-10 w-max">
              <h1 className="text-[3.5rem] sm:text-[6.5rem] md:text-[9.5rem] font-black text-[#EBE3D5] tracking-tight leading-[0.8] drop-shadow-[4px_6px_0px_rgba(0,0,0,1)] text-grunge">
                Ayushman
              </h1>
              
              {/* Thick Yellow Rock Line natively flowing inside */}
              <div className="w-[58%] h-[3px] sm:h-[6px] bg-[#E8B841] shadow-[2px_2px_0px_rgba(0,0,0,1)] mt-2 sm:mt-4 mb-2 sm:mb-4 ml-1"></div>
            
              <div className="mt-1 font-bold">
                 <h2 className="text-xl sm:text-3xl text-[#E8B841] uppercase tracking-[0.02em] leading-[0.95] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] text-grunge opacity-[0.92]">
                   THE COMEDIAN<br/>
                   <span className="text-[#EBE3D5] text-[1.1em] tracking-tight">CINEMATOGRAPHER</span><br/>
                   COLORIST<br/>
                   <span className="text-[#EBE3D5] text-[1.1em] tracking-tight">EDITOR & WRITER</span>
                 </h2>
                 <p className="mt-5 italic text-sm sm:text-lg text-[#EBE3D5] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] tracking-wider opacity-90 border-t-2 border-[#E8B841]/80 pt-2 inline-block font-black">
                   By Ayushman
                 </p>
              </div>
            </div>
        </div>

        {/* 3. Right Inner Nav - Magazine Snippet Style */}
        <nav
          className="absolute right-6 top-[25%] sm:right-12 xl:right-24 z-30 flex flex-col items-end gap-5"
          style={{ fontFamily: '"Courier New", Courier, monospace' }}
        >
           {[
             { name: "WORK", href: "#work", bg: "bg-[#cc1a1a]", text: "text-[#EBE3D5]" },
             { name: "ABOUT ME", href: "/about", bg: "bg-[#E8B841]", text: "text-[#0A0A0A]" },
             { name: "CONTACT", href: "/contact", bg: "bg-[#EBE3D5]", text: "text-[#0A0A0A]" },
             { name: "BANDHO'S", href: "/bandhos-land", bg: "bg-[#0A0A0A]", text: "text-[#E8B841]", border: "border-2 border-[#E8B841]" },
           ].map((link, i) => (
             <a 
               key={i} 
               href={link.href} 
               className={`font-black text-xl sm:text-2xl px-4 py-1.5 uppercase tracking-tighter leading-none shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 hover:-rotate-2 ${link.bg} ${link.text} ${link.border || ''}`}
             >
               {link.name}
             </a>
           ))}
        </nav>
      </section>

      {/* ═══ FEATURED PROJECTS with 3D tilt cards ═══ */}
      <section ref={featuredRef} className="py-12 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={featuredInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-20 gap-4"
        >
          <div>
            <StaggerReveal>
              <span className="text-xs font-mono uppercase tracking-[0.3em] mb-3 block" style={{ color: colors.accent }}>
                02 / Selected Work
              </span>
            </StaggerReveal>
            <StaggerReveal delay={0.1}>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase italic text-grunge" style={{ color: colors.text }}>
                Featured <span style={{ color: colors.accent }}>Work</span>
              </h2>
            </StaggerReveal>
          </div>
          <MagneticWrap strength={0.4}>
            <Link to="/work" data-cursor="View All">
              <motion.div whileHover={{ x: 8 }} className="flex items-center gap-2 group">
                <span className="uppercase tracking-wider text-sm group-hover:text-[#C14F3A] transition-colors" style={{ color: colors.textMuted }}>
                  View All
                </span>
                <ArrowRight size={16} className="group-hover:text-[#C14F3A] transition-all group-hover:translate-x-1" style={{ color: colors.textMuted }} />
              </motion.div>
            </Link>
          </MagneticWrap>
        </motion.div>

        <div id="work" className="flex flex-col md:flex-row w-full gap-4 px-4 sm:px-6 mt-8">
          {featuredProjects.map((project, index) => (
            <AccordionVinylCard
              key={project.id}
              project={project}
              index={index}
              isInView={featuredInView}
            />
          ))}
        </div>
      </section>

      {/* ═══ COLOR GRADING SHOWCASE ═══ */}
      <ColorGradingShowcase />

      <ShowreelModal isOpen={showreel} onClose={() => setShowreel(false)} />
    </div>
  );
}

