import { motion, useMotionValue, useSpring, useInView } from "motion/react";
import { Link } from "react-router";
import { useRef, useState, useCallback } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";


// ---- 375.studio-style project card with "DISCOVER" cursor ----
function StudioCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking for the "DISCOVER" badge
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { damping: 25, stiffness: 200, mass: 0.5 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 200, mass: 0.5 });

  const handleMouse = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  }, [cursorX, cursorY]);

  // Split roles string into individual chips
  const roleChips = project.roles ? project.roles.split(/[·\-,]/).map((r: string) => r.trim()).filter(Boolean) : [];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/work/${project.id}`}>
        <div
          className="relative overflow-hidden group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseMove={handleMouse}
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
                {roleChips.map((role: string) => (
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
                x: springX,
                y: springY,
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
                    <path id={`wdc-${project.id}`} d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
                  </defs>
                  <text style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em" }}>
                    <textPath href={`#wdc-${project.id}`} fill="#000">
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

// ---- Project data ----
const projects = [
  { id: "neon-nights", title: "Neon Nights", category: "Music Video", year: "2025", roles: "DOP · Colorist", image: "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "analog-dreams", title: "Analog Dreams", category: "Short Film", year: "2024", roles: "Director · Writer", image: "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "underground", title: "Underground", category: "Documentary", year: "2024", roles: "Editor · Producer", image: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "cinema-verite", title: "Cinema Vérité", category: "Commercial", year: "2025", roles: "DOP · Editor", image: "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "rebel-youth", title: "Rebel Youth", category: "Short Film", year: "2024", roles: "Director · DOP", image: "https://images.unsplash.com/photo-1770344238300-1929f7895369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwc2thdGVib2FyZCUyMGN1bHR1cmV8ZW58MXx8fHwxNzc2MTg2NjgyfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "festival-souls", title: "Festival Souls", category: "Music Video", year: "2023", roles: "Editor · Colorist", image: "https://images.unsplash.com/photo-1719734622048-dc5a15197437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMG11c2ljJTIwZmVzdGl2YWwlMjBjcm93ZHxlbnwxfHx8fDE3NzYxODY2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "urban-canvas", title: "Urban Canvas", category: "Documentary", year: "2023", roles: "Director · Editor", image: "https://images.unsplash.com/photo-1695221605217-171ebd060159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdyYWZmaXRpJTIwc3RyZWV0JTIwYXJ0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "portraits-time", title: "Portraits in Time", category: "Commercial", year: "2024", roles: "DOP", image: "https://images.unsplash.com/photo-1719691427878-a57884633f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBwaG90b2dyYXBoeSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
];


export function WorkPage() {

  return (
    <div className="min-h-screen" style={{ backgroundColor: "transparent" }}>
      {/* SVG noise filter — used by grunge-work-panel */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="grunge-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
      </svg>

      {/* ═══ 375.studio-style split layout ═══ */}
      <div className="flex flex-col lg:flex-row min-h-screen">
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
          <div className="relative z-[2] flex flex-col justify-between h-full px-8 sm:px-12 lg:px-14 xl:px-16 pt-28 pb-14 sm:pt-32 sm:pb-18 lg:pt-28 lg:pb-20">

            {/* Top block — label + WORK */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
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
              <h1
                className="font-sans font-black uppercase select-none mt-2"
                style={{
                  fontSize: "clamp(4.5rem, 10vw, 8.5rem)",
                  lineHeight: 0.85,
                  letterSpacing: "-0.04em",
                  color: "#D4A843",
                  textShadow:
                    "5px 5px 0px #7a5c10, 8px 8px 0px rgba(0,0,0,0.8), 0 0 60px rgba(212,168,67,0.25)",
                  WebkitTextStroke: "1px rgba(212,168,67,0.4)",
                  transform: "rotate(-1deg)",
                  display: "inline-block",
                }}
              >
                WORK
              </h1>

              {/* Decorative horizontal rule under heading */}
              <div className="mt-6 flex gap-2 items-center mb-10">
                <div className="h-[4px] w-20" style={{ background: "#D4A843", opacity: 0.8 }} />
                <div className="h-[4px] w-4" style={{ background: "#D4A843", opacity: 0.4 }} />
                <div className="h-[4px] w-2" style={{ background: "#D4A843", opacity: 0.2 }} />
              </div>
            </motion.div>


          </div>
        </div>

        {/* RIGHT — Scrolling project cards */}
        <div className="lg:w-[55%] xl:w-[58%] flex flex-col">
          {projects.map((project, index) => (
            <StudioCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}