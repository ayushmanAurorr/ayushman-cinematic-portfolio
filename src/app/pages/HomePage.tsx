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
import { TextRevealByWord, LineReveal, MagneticWrap, ParallaxWrap } from "../components/TextReveal";

import logoImg from "../../imports/finaLOGO.png";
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

  const tickerText = "FILMMAKER \u2022 DOP \u2022 COLORIST \u2022 VISUAL STORYTELLER \u2022 ANALOG CINEMA \u2022 35MM FILM \u2022 MUSIC VIDEOS \u2022 DOCUMENTARIES \u2022 ";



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

      {/* ═══ DUAL TICKER MARQUEE ═══ */}
      <div className="py-8 sm:py-10 overflow-hidden border-y border-[#C14F3A]/20" style={{ backgroundColor: colors.bgAlt }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="ticker-animate whitespace-nowrap mb-3">
            <span className="text-[#F4E8D8]/30 uppercase tracking-[0.4em] text-xs sm:text-sm">
              {tickerText.repeat(4)}
            </span>
          </div>
          <div className="ticker-reverse whitespace-nowrap">
            <span className="text-[#C14F3A]/15 uppercase tracking-[0.4em] text-xs sm:text-sm">
              {tickerText.repeat(4)}
            </span>
          </div>
        </motion.div>
      </div>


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

      {/* ═══ PHILOSOPHY with scroll-driven text reveal ═══ */}
      <section className="py-24 sm:py-40 px-4 sm:px-6 relative overflow-hidden" style={{ backgroundColor: colors.bgAlt }}>
        <div className="absolute inset-0 scanlines pointer-events-none" />
        <div className="absolute inset-0 opacity-15 bg-black/10" />

        <div className="max-w-5xl mx-auto relative z-10">
          <ParallaxWrap speed={-0.15}>
            <motion.img
              src={logoImg}
              alt=""
              className="h-10 sm:h-14 mx-auto mb-10 sm:mb-14"
              whileInView={{ opacity: [0.05, 0.2, 0.05] }}
              transition={{ duration: 6, repeat: Infinity }}
              viewport={{ once: true }}
            />
          </ParallaxWrap>

          <TextRevealByWord
            text='Every frame tells a story, every shot captures a feeling. Cinema is not just what you see — it is what you feel when the lights go down and the world disappears.'
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase italic text-[#F4E8D8] text-center leading-tight"
          />

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="h-[1px] w-24 bg-[#C14F3A]/30 mx-auto mt-10 sm:mt-14 mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-[#9CAF88] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-center"
          >
            Inspired by the raw energy of 90s underground culture and the timeless beauty of analog film, I create visual narratives that challenge conventions and celebrate imperfection.
          </motion.p>
        </div>
      </section>

      {/* ═══ COLOR GRADING SHOWCASE ═══ */}
      <ColorGradingShowcase />

      {/* ═══ CTA / CONTACT ═══ */}
      <section className="py-24 sm:py-36 px-4 sm:px-6 relative overflow-hidden" style={{ backgroundColor: colors.bgAlt }}>
        <div className="absolute inset-0 opacity-10 bg-black/10" />

        {/* Floating decorative elements */}
        <ParallaxWrap speed={0.2} className="absolute top-10 left-10 opacity-10">
          <div className="w-40 h-40 border border-[#C14F3A]/30 rounded-full" />
        </ParallaxWrap>
        <ParallaxWrap speed={-0.15} className="absolute bottom-10 right-10 opacity-10">
          <div className="w-60 h-60 border border-[#E0A458]/20 rounded-full" />
        </ParallaxWrap>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <LineReveal>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase italic text-[#F4E8D8] leading-tight">
              Ready to create
            </h2>
          </LineReveal>
          <LineReveal delay={0.15}>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase italic text-[#C14F3A] leading-tight">
              something raw?
            </h2>
          </LineReveal>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-[#9CAF88] text-sm sm:text-base max-w-xl mx-auto mt-8 mb-10"
          >
            Let's collaborate on your next project. From concept to final cut, I bring analog soul to every frame.
          </motion.p>

          <MagneticWrap strength={0.25}>
            <Link to="/contact" data-cursor="Let's Talk">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="btn-grunge bg-transparent text-[#F4E8D8] border-[#F4E8D8] hover:bg-[#F4E8D8] group"
              >
                <span className="relative z-10 group-hover:text-[#1A1A1A] flex items-center gap-2">
                  Start a Conversation
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
                </span>
              </motion.button>
            </Link>
          </MagneticWrap>
        </motion.div>
      </section>

      <ShowreelModal isOpen={showreel} onClose={() => setShowreel(false)} />
    </div>
  );
}

