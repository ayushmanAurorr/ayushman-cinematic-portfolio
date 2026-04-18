import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useCallback, useEffect } from "react";
import { Palette, Layers, Sliders, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useTheme } from "./ThemeContext";
import { useSound } from "./SoundEngine";

interface GradeFrame {
  id: string;
  title: string;
  project: string;
  image: string;
  stages: {
    name: string;
    description: string;
    // CSS filters to simulate the grading stages
    filter: string;
    overlay?: string;
  }[];
}

const frames: GradeFrame[] = [
  {
    id: "golden-hour",
    title: "Golden Hour",
    project: "Neon Nights",
    image: "https://images.unsplash.com/photo-1767066971550-38f5f2f07707?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwc3RpbGwlMjBsYW5kc2NhcGUlMjB3YXJtJTIwdG9uZXN8ZW58MXx8fHwxNzc2MTkxMDYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    stages: [
      {
        name: "RAW",
        description: "Unprocessed sensor data — flat, desaturated, maximum dynamic range preserved.",
        filter: "saturate(0.3) contrast(0.7) brightness(1.15) sepia(0)",
      },
      {
        name: "LOG",
        description: "Log-encoded color space — lifted shadows, compressed highlights for grading flexibility.",
        filter: "saturate(0.5) contrast(0.8) brightness(1.05) sepia(0.05)",
      },
      {
        name: "BASE GRADE",
        description: "Primary corrections applied — contrast restored, white balance set, exposure normalized.",
        filter: "saturate(0.75) contrast(1.0) brightness(1.0) sepia(0.02)",
      },
      {
        name: "SECONDARY",
        description: "Skin tone isolation, sky enhancement, selective color shifts in the midtones.",
        filter: "saturate(0.9) contrast(1.05) brightness(1.0) sepia(0.05) hue-rotate(5deg)",
      },
      {
        name: "FINAL GRADE",
        description: "Film emulation applied, halation added, final creative look with analog warmth.",
        filter: "saturate(1.15) contrast(1.12) brightness(0.98) sepia(0.12)",
        overlay: "linear-gradient(180deg, rgba(193,79,58,0.06) 0%, transparent 40%, rgba(224,164,88,0.08) 100%)",
      },
    ],
  },
  {
    id: "neon-portrait",
    title: "Neon Portrait",
    project: "Analog Dreams",
    image: "https://images.unsplash.com/photo-1756277623424-4f66ba818e68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29keSUyMHBvcnRyYWl0JTIwZHJhbWF0aWMlMjBsaWdodGluZyUyMGZpbG18ZW58MXx8fHwxNzc2MTkxMDYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    stages: [
      {
        name: "RAW",
        description: "Flat, ungraded capture — all highlight and shadow detail preserved.",
        filter: "saturate(0.25) contrast(0.65) brightness(1.2) sepia(0)",
      },
      {
        name: "LOG",
        description: "Log curve applied — balanced exposure, ready for creative decisions.",
        filter: "saturate(0.45) contrast(0.75) brightness(1.1) sepia(0.03)",
      },
      {
        name: "BASE GRADE",
        description: "Exposure corrected, contrast restored, initial color temperature set.",
        filter: "saturate(0.7) contrast(0.95) brightness(1.02) hue-rotate(-3deg)",
      },
      {
        name: "SECONDARY",
        description: "Power windows on the face, skin tone refinement, background color shift to teal.",
        filter: "saturate(0.85) contrast(1.05) brightness(0.98) hue-rotate(-8deg)",
      },
      {
        name: "FINAL GRADE",
        description: "Cinematic teal-orange push, film grain added, vignette for dramatic focus.",
        filter: "saturate(1.2) contrast(1.18) brightness(0.95) hue-rotate(-5deg) sepia(0.08)",
        overlay: "radial-gradient(ellipse at 50% 40%, transparent 30%, rgba(0,0,0,0.25) 100%)",
      },
    ],
  },
  {
    id: "urban-night",
    title: "Urban Night",
    project: "Underground",
    image: "https://images.unsplash.com/photo-1699791459475-c5646251700e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMG5pZ2h0JTIwbmVvbiUyMHN0cmVldCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3NjE5MTA2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    stages: [
      {
        name: "RAW",
        description: "High ISO capture — noise present, colors muted, full latitude available.",
        filter: "saturate(0.2) contrast(0.6) brightness(1.25) sepia(0)",
      },
      {
        name: "LOG",
        description: "Noise reduced, log tone curve applied, shadows lifted for detail.",
        filter: "saturate(0.4) contrast(0.75) brightness(1.1) sepia(0.02)",
      },
      {
        name: "BASE GRADE",
        description: "Night scene contrast set, black level established, color temp adjusted.",
        filter: "saturate(0.65) contrast(1.0) brightness(0.95) hue-rotate(5deg)",
      },
      {
        name: "SECONDARY",
        description: "Neon color isolation, selective saturation boost on key lights.",
        filter: "saturate(1.0) contrast(1.1) brightness(0.92) hue-rotate(8deg)",
      },
      {
        name: "FINAL GRADE",
        description: "Cross-process look applied, deep blacks crushed, neon colors pop against shadows.",
        filter: "saturate(1.35) contrast(1.25) brightness(0.88) hue-rotate(10deg) sepia(0.05)",
        overlay: "linear-gradient(180deg, rgba(92,138,138,0.08) 0%, transparent 50%, rgba(193,79,58,0.1) 100%)",
      },
    ],
  },
];

export function ColorGradingShowcase() {
  const { theme, colors } = useTheme();
  const { playClick, playHover } = useSound();
  const [activeFrame, setActiveFrame] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [isComparing, setIsComparing] = useState(false);
  const [compareX, setCompareX] = useState(50);
  const compareRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const frame = frames[activeFrame];
  const stage = frame.stages[activeStage];

  // Before/After compare drag handler
  const handleCompareMove = useCallback((clientX: number) => {
    if (!compareRef.current || !isDragging.current) return;
    const rect = compareRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setCompareX(Math.min(100, Math.max(0, x)));
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handleCompareMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => handleCompareMove(e.touches[0].clientX);
    const onUp = () => { isDragging.current = false; };

    if (isComparing) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchend", onUp);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, [isComparing, handleCompareMove]);

  const selectFrame = (i: number) => {
    playClick();
    setActiveFrame(i);
    setActiveStage(0);
    setIsComparing(false);
  };

  const selectStage = (i: number) => {
    playHover();
    setActiveStage(i);
    setIsComparing(false);
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-16"
        >
          <span
            className="text-xs font-mono uppercase tracking-[0.3em] mb-3 block"
            style={{ color: colors.accent }}
          >
            04 / Color Grading
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-6xl font-black uppercase italic text-grunge mb-4"
            style={{ color: colors.text }}
          >
            The Art of <span style={{ color: colors.accent }}>Color</span>
          </h2>
          <p className="text-sm sm:text-base max-w-2xl" style={{ color: colors.textMuted }}>
            Click through each grading stage to see how a raw frame transforms into a cinematic final grade.
            Every adjustment is intentional — shaping mood, directing the eye, and telling the story through color.
          </p>
        </motion.div>

        {/* Frame Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex gap-3 sm:gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide"
        >
          {frames.map((f, i) => (
            <motion.button
              key={f.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => selectFrame(i)}
              className={`flex-shrink-0 p-3 sm:p-4 border-2 transition-all ${
                i === activeFrame
                  ? "border-[#C14F3A] bg-[#C14F3A]/10"
                  : theme === "darkroom"
                  ? "border-[#333] hover:border-[#C14F3A]/50"
                  : "border-[#2A2A2A]/30 hover:border-[#C14F3A]/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-8 sm:w-16 sm:h-10 overflow-hidden border border-[#333]">
                  <img src={f.image} alt={f.title} className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-xs sm:text-sm font-black uppercase" style={{ color: colors.text }}>
                    {f.title}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider" style={{ color: colors.textMuted }}>
                    {f.project}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Main Grading Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 sm:gap-8">
          {/* Image Viewport */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div
              ref={compareRef}
              className="relative aspect-video vinyl-card overflow-hidden group"
              style={{ borderColor: theme === "darkroom" ? "#333" : "#2A2A2A" }}
              onMouseDown={() => { if (isComparing) isDragging.current = true; }}
              onTouchStart={() => { if (isComparing) isDragging.current = true; }}
            >
              {/* Scanlines */}
              <div className="absolute inset-0 scanlines z-30 pointer-events-none opacity-50" />

              {/* Graded Image (current stage) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeFrame}-${activeStage}`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 z-10"
                  style={{
                    clipPath: isComparing ? `inset(0 ${100 - compareX}% 0 0)` : undefined,
                  }}
                >
                  <img
                    src={frame.image}
                    alt={stage.name}
                    className="w-full h-full object-cover"
                    style={{ filter: stage.filter }}
                    draggable={false}
                  />
                  {/* Color overlay for final grade */}
                  {stage.overlay && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: stage.overlay }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* RAW image underneath for compare mode */}
              {isComparing && (
                <div className="absolute inset-0 z-5">
                  <img
                    src={frame.image}
                    alt="RAW"
                    className="w-full h-full object-cover"
                    style={{ filter: frame.stages[0].filter }}
                    draggable={false}
                  />
                </div>
              )}

              {/* Compare slider line */}
              {isComparing && (
                <div
                  className="absolute top-0 bottom-0 z-40 w-0.5 bg-[#F4E8D8] pointer-events-none"
                  style={{ left: `${compareX}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#C14F3A] border-2 border-[#F4E8D8] flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing">
                    <Sliders size={12} className="text-[#F4E8D8] rotate-90" />
                  </div>
                  <span className="absolute top-3 right-2 text-[9px] font-mono text-[#F4E8D8]/60 uppercase tracking-wider">
                    {stage.name}
                  </span>
                  <span className="absolute top-3 left-[-45px] text-[9px] font-mono text-[#F4E8D8]/60 uppercase tracking-wider">
                    RAW
                  </span>
                </div>
              )}

              {/* Stage badge */}
              <div className="absolute top-3 left-3 z-40">
                <motion.div
                  key={stage.name}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 border border-[#C14F3A]/30"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C14F3A]" />
                  <span className="text-[10px] sm:text-xs font-mono text-[#F4E8D8] uppercase tracking-wider">
                    {stage.name}
                  </span>
                </motion.div>
              </div>

              {/* Frame counter */}
              <div className="absolute top-3 right-3 z-40">
                <span className="text-[10px] font-mono text-[#F4E8D8]/30">
                  STAGE {activeStage + 1} / {frame.stages.length}
                </span>
              </div>
            </div>

            {/* Stage Progress Bar */}
            <div className="mt-4 flex gap-1">
              {frame.stages.map((s, i) => (
                <motion.button
                  key={s.name}
                  onClick={() => selectStage(i)}
                  whileHover={{ scaleY: 1.5 }}
                  className={`flex-1 h-1.5 transition-all duration-300 ${
                    i <= activeStage
                      ? "bg-[#C14F3A]"
                      : theme === "darkroom"
                      ? "bg-[#2A2A2A]"
                      : "bg-[#2A2A2A]/20"
                  }`}
                  data-cursor={s.name}
                />
              ))}
            </div>

            {/* Compare toggle + stage buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setIsComparing(!isComparing);
                  setCompareX(50);
                  playClick();
                }}
                className={`flex items-center gap-2 px-4 py-2 border-2 text-xs uppercase tracking-wider transition-all ${
                  isComparing
                    ? "bg-[#C14F3A] text-[#F4E8D8] border-[#C14F3A]"
                    : theme === "darkroom"
                    ? "border-[#333] text-[#F4E8D8] hover:border-[#C14F3A]"
                    : "border-[#2A2A2A] hover:border-[#C14F3A]"
                }`}
                style={{ color: isComparing ? undefined : colors.text }}
              >
                <Eye size={14} />
                {isComparing ? "Comparing" : "Compare RAW"}
              </motion.button>

              {/* Quick stage jump buttons */}
              <div className="flex gap-1 ml-auto">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { if (activeStage > 0) selectStage(activeStage - 1); }}
                  disabled={activeStage === 0}
                  className={`w-8 h-8 border flex items-center justify-center transition-colors ${
                    activeStage === 0
                      ? "border-[#333]/30 opacity-30"
                      : "border-[#333] hover:border-[#C14F3A]"
                  }`}
                >
                  <ChevronLeft size={14} style={{ color: colors.text }} />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { if (activeStage < frame.stages.length - 1) selectStage(activeStage + 1); }}
                  disabled={activeStage === frame.stages.length - 1}
                  className={`w-8 h-8 border flex items-center justify-center transition-colors ${
                    activeStage === frame.stages.length - 1
                      ? "border-[#333]/30 opacity-30"
                      : "border-[#333] hover:border-[#C14F3A]"
                  }`}
                >
                  <ChevronRight size={14} style={{ color: colors.text }} />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Grading Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {/* Stage Steps */}
            <div className="space-y-2">
              {frame.stages.map((s, i) => (
                <motion.button
                  key={s.name}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => selectStage(i)}
                  className={`w-full text-left p-3 sm:p-4 border-l-4 transition-all ${
                    i === activeStage
                      ? "border-[#C14F3A] bg-[#C14F3A]/10"
                      : "border-transparent hover:border-[#C14F3A]/30"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono text-[#C14F3A]/50 w-5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-black uppercase tracking-wider ${
                        i === activeStage ? "text-[#C14F3A]" : ""
                      }`}
                      style={{ color: i === activeStage ? undefined : colors.text }}
                    >
                      {s.name}
                    </span>
                  </div>
                  <AnimatePresence>
                    {i === activeStage && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-xs leading-relaxed ml-7 overflow-hidden"
                        style={{ color: colors.textMuted }}
                      >
                        {s.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
            </div>

            {/* DaVinci Resolve style color wheels (decorative) */}
            <div
              className="p-4 border-2 space-y-3"
              style={{ borderColor: theme === "darkroom" ? "#2A2A2A" : "#2A2A2A" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Palette size={14} style={{ color: colors.accent }} />
                <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Color Wheels — Stage {activeStage + 1}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["Lift", "Gamma", "Gain"].map((wheel, i) => (
                  <div key={wheel} className="text-center">
                    <motion.div
                      animate={{
                        rotate: activeStage * 15 + i * 30,
                      }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 mx-auto mb-1 relative overflow-hidden"
                      style={{
                        borderColor: theme === "darkroom" ? "#333" : "#2A2A2A",
                        background: `conic-gradient(from ${activeStage * 30}deg, 
                          rgba(193,79,58,${0.2 + activeStage * 0.1}), 
                          rgba(224,164,88,${0.15 + activeStage * 0.08}), 
                          rgba(92,138,138,${0.1 + activeStage * 0.06}), 
                          rgba(193,79,58,${0.2 + activeStage * 0.1}))`,
                      }}
                    >
                      <motion.div
                        animate={{
                          x: (activeStage - 2) * (i === 0 ? 3 : i === 2 ? -2 : 1),
                          y: (activeStage - 2) * (i === 0 ? 2 : i === 2 ? -3 : 0),
                        }}
                        className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-[#F4E8D8] -translate-x-1/2 -translate-y-1/2"
                      />
                    </motion.div>
                    <span className="text-[9px] uppercase tracking-wider" style={{ color: colors.textMuted }}>
                      {wheel}
                    </span>
                  </div>
                ))}
              </div>

              {/* Fake curve display */}
              <div
                className="h-16 relative overflow-hidden border"
                style={{ borderColor: theme === "darkroom" ? "#2A2A2A" : "#ccc" }}
              >
                <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <line x1="0" y1="25" x2="100" y2="25" stroke={theme === "darkroom" ? "#222" : "#ddd"} strokeWidth="0.5" />
                  <line x1="50" y1="0" x2="50" y2="50" stroke={theme === "darkroom" ? "#222" : "#ddd"} strokeWidth="0.5" />
                  {/* Diagonal reference */}
                  <line x1="0" y1="50" x2="100" y2="0" stroke={theme === "darkroom" ? "#333" : "#ccc"} strokeWidth="0.3" strokeDasharray="2,2" />
                  {/* Curve */}
                  <motion.path
                    animate={{
                      d: [
                        "M 0,50 Q 25,45 50,25 Q 75,5 100,0", // RAW - linear
                        "M 0,48 Q 20,42 50,24 Q 80,6 100,1",
                        "M 0,46 Q 15,38 50,22 Q 85,8 100,2",
                        "M 0,44 Q 12,35 50,20 Q 88,5 100,3",
                        "M 0,47 Q 10,32 45,18 Q 85,3 100,2", // FINAL - S-curve
                      ][activeStage],
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    fill="none"
                    stroke="#C14F3A"
                    strokeWidth="1.5"
                  />
                </svg>
                <span className="absolute bottom-0.5 right-1 text-[7px] font-mono uppercase" style={{ color: colors.textMuted }}>
                  Tone Curve
                </span>
              </div>
            </div>

            {/* Tools used */}
            <div className="flex items-center gap-2 flex-wrap">
              <Layers size={12} style={{ color: colors.accent }} />
              <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: colors.textMuted }}>
                DaVinci Resolve Studio
              </span>
              <span className="text-[10px]" style={{ color: colors.textMuted }}>•</span>
              <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: colors.textMuted }}>
                ACES Color Pipeline
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
