import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { Link } from "react-router";
import { Play, ArrowUpRight } from "lucide-react";
import { useState, useRef } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useTheme } from "../components/ThemeContext";
import { useSound } from "../components/SoundEngine";
import { LineReveal, MagneticWrap, CharReveal } from "../components/TextReveal";
import { TiltCard } from "../components/TiltCard";

export function WorkPage() {
  const { theme, colors } = useTheme();
  const { playHover, playClick } = useSound();
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Cursor-follow image for list view
  const imageX = useMotionValue(0);
  const imageY = useMotionValue(0);
  const springX = useSpring(imageX, { damping: 20, stiffness: 150, mass: 0.5 });
  const springY = useSpring(imageY, { damping: 20, stiffness: 150, mass: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    imageX.set(e.clientX - rect.left);
    imageY.set(e.clientY - rect.top);
  };

  const filters = ["All", "Music Videos", "Short Films", "Commercials", "Documentaries"];

  const projects = [
    { id: "neon-nights", title: "Neon Nights", category: "Music Videos", year: "2025", image: "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080", color: "#C14F3A" },
    { id: "analog-dreams", title: "Analog Dreams", category: "Short Films", year: "2024", image: "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080", color: "#E0A458" },
    { id: "underground", title: "Underground", category: "Documentaries", year: "2024", image: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080", color: "#9CAF88" },
    { id: "cinema-verite", title: "Cinema Verite", category: "Commercials", year: "2025", image: "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080", color: "#8B5D79" },
    { id: "rebel-youth", title: "Rebel Youth", category: "Short Films", year: "2024", image: "https://images.unsplash.com/photo-1770344238300-1929f7895369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwc2thdGVib2FyZCUyMGN1bHR1cmV8ZW58MXx8fHwxNzc2MTg2NjgyfDA&ixlib=rb-4.1.0&q=80&w=1080", color: "#5C8A8A" },
    { id: "festival-souls", title: "Festival Souls", category: "Music Videos", year: "2023", image: "https://images.unsplash.com/photo-1719734622048-dc5a15197437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMG11c2ljJTIwZmVzdGl2YWwlMjBjcm93ZHxlbnwxfHx8fDE3NzYxODY2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080", color: "#D67B7B" },
    { id: "urban-canvas", title: "Urban Canvas", category: "Documentaries", year: "2023", image: "https://images.unsplash.com/photo-1695221605217-171ebd060159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdyYWZmaXRpJTIwc3RyZWV0JTIwYXJ0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080", color: "#E0A458" },
    { id: "portraits-time", title: "Portraits in Time", category: "Commercials", year: "2024", image: "https://images.unsplash.com/photo-1719691427878-a57884633f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBwaG90b2dyYXBoeSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080", color: "#A4B5C4" },
  ];

  const filteredProjects = activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter);
  const hoveredProject = projects.find(p => p.id === hoveredId);

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="mb-10 sm:mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs font-mono uppercase tracking-[0.3em] mb-3 block"
            style={{ color: colors.accent }}
          >
            02 / Portfolio
          </motion.span>
          <LineReveal>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic text-grunge mb-4" style={{ color: colors.text }}>
              Selected <span style={{ color: colors.accent }}>Works</span>
            </h1>
          </LineReveal>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
            className="h-[2px] bg-[#E0A458] w-32 sm:w-48 mb-5 sm:mb-6 origin-left"
          />
          <p className="text-sm sm:text-lg max-w-2xl" style={{ color: colors.textMuted }}>
            A collection of visual stories spanning music videos, films, and commercial work
          </p>
        </motion.div>

        {/* Filters + View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-10 sm:mb-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
            {filters.map((filter) => (
              <MagneticWrap key={filter} strength={0.2}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setActiveFilter(filter); playClick(); }}
                  className={`px-4 sm:px-6 py-2 border-2 uppercase text-xs sm:text-sm tracking-wider transition-all whitespace-nowrap flex-shrink-0 ${
                    activeFilter === filter
                      ? "bg-[#C14F3A] text-[#F4E8D8] border-[#C14F3A]"
                      : "bg-transparent text-[#F4E8D8] border-[#252525] hover:border-[#C14F3A]"
                  }`}
                  style={{ color: activeFilter !== filter ? colors.text : undefined }}
                >
                  {filter}
                </motion.button>
              </MagneticWrap>
            ))}
          </div>

          {/* View mode toggle */}
          <div className="hidden md:flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setViewMode("grid")}
              className={`p-2 border transition-colors ${viewMode === "grid" ? "border-[#C14F3A] bg-[#C14F3A]/10" : "border-transparent"}`}
            >
              <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                {[0,1,2,3].map(i => (
                  <div key={i} className="rounded-[1px]" style={{ backgroundColor: viewMode === "grid" ? colors.accent : colors.textMuted, opacity: viewMode === "grid" ? 1 : 0.4 }} />
                ))}
              </div>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setViewMode("list")}
              className={`p-2 border transition-colors ${viewMode === "list" ? "border-[#C14F3A] bg-[#C14F3A]/10" : "border-transparent"}`}
            >
              <div className="flex flex-col gap-1 w-4 h-4 justify-center">
                {[0,1,2].map(i => (
                  <div key={i} className="h-[2px] rounded" style={{ backgroundColor: viewMode === "list" ? colors.accent : colors.textMuted, opacity: viewMode === "list" ? 1 : 0.4 }} />
                ))}
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* GRID VIEW */}
        <AnimatePresence mode="wait">
          {viewMode === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, delay: index * 0.06, ease: [0.215, 0.61, 0.355, 1] }}
                    onHoverStart={() => { setHoveredId(project.id); playHover(); }}
                    onHoverEnd={() => setHoveredId(null)}
                  >
                    <Link to={`/work/${project.id}`} data-cursor="View">
                      <TiltCard
                        tiltStrength={7}
                        scaleOnHover={1.02}
                        className="aspect-[4/5] group relative overflow-hidden border-2"
                        style={{
                          borderColor: theme === "darkroom" ? "#333" : "#2A2A2A",
                          opacity: hoveredId && hoveredId !== project.id ? 0.35 : 1,
                          transition: "opacity 0.5s cubic-bezier(0.215, 0.61, 0.355, 1)",
                        }}
                      >
                        <motion.div
                          initial={{ clipPath: "inset(100% 0 0 0)" }}
                          whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: index * 0.05, ease: [0.215, 0.61, 0.355, 1] }}
                          className="absolute inset-0"
                        >
                          <ImageWithFallback
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:scale-[1.1]"
                          />
                        </motion.div>

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-700" />

                        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-[#F4E8D8]">
                          <div className="flex items-center gap-2 mb-2">
                            <div style={{ backgroundColor: project.color }} className="h-[2px] w-8 transition-all duration-700 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:w-16" />
                            <span className="text-[10px] font-mono uppercase tracking-wider opacity-40">{project.year}</span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-black uppercase italic mb-1 transition-transform duration-500 translate-y-1 group-hover:translate-y-0">
                            {project.title}
                          </h3>
                          <div className="overflow-hidden h-0 group-hover:h-5 transition-all duration-500">
                            <p className="text-[#E0A458] uppercase tracking-wider text-xs flex items-center gap-1">
                              {project.category}
                              <ArrowUpRight size={10} />
                            </p>
                          </div>
                        </div>

                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 border border-[#F4E8D8]/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                          <Play className="text-[#F4E8D8] ml-0.5" fill="#F4E8D8" size={16} />
                        </div>
                      </TiltCard>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* LIST VIEW — oryzo signature hover-image-follow */
            <motion.div
              key="list"
              ref={containerRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
              onMouseMove={handleMouseMove}
            >
              {/* Floating image that follows cursor */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", damping: 20, stiffness: 200 }}
                    className="absolute z-30 pointer-events-none w-[280px] sm:w-[350px] aspect-[4/3] overflow-hidden border-2 border-[#C14F3A]/30"
                    style={{
                      x: springX,
                      y: springY,
                      marginLeft: -175,
                      marginTop: -120,
                    }}
                  >
                    <ImageWithFallback
                      src={hoveredProject.image}
                      alt={hoveredProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 scanlines pointer-events-none opacity-40" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* List items */}
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.06, ease: [0.215, 0.61, 0.355, 1] }}
                >
                  <Link
                    to={`/work/${project.id}`}
                    data-cursor="View"
                    onMouseEnter={() => { setHoveredId(project.id); playHover(); }}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <motion.div
                      className={`py-6 sm:py-8 border-b transition-all duration-500 group border-[#1F1F1F]`}
                      style={{
                        opacity: hoveredId && hoveredId !== project.id ? 0.3 : 1,
                        transition: "opacity 0.4s cubic-bezier(0.215, 0.61, 0.355, 1)",
                      }}
                      whileHover={{ x: 12 }}
                      transition={{ type: "spring", damping: 20, stiffness: 200 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 sm:gap-8">
                          <span className="text-[#C14F3A]/30 text-sm font-mono w-8 group-hover:text-[#C14F3A] transition-colors duration-500">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3
                              className="text-2xl sm:text-3xl md:text-5xl font-black uppercase italic group-hover:text-[#C14F3A] transition-colors duration-500"
                              style={{ color: colors.text }}
                            >
                              {project.title}
                            </h3>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 sm:gap-8">
                          <span className="hidden sm:block text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                            {project.category}
                          </span>
                          <span className="text-xs font-mono" style={{ color: colors.textMuted }}>
                            {project.year}
                          </span>
                          <motion.div
                            className="w-8 h-8 border border-current rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            animate={hoveredId === project.id ? { rotate: 45 } : { rotate: 0 }}
                          >
                            <ArrowUpRight size={14} style={{ color: colors.text }} />
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-xl" style={{ color: colors.text }}>No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}