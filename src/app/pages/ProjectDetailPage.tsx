import { motion, useScroll, useTransform } from "motion/react";
import { useParams, Link } from "react-router";
import { ArrowLeft, ArrowRight, Camera, Clapperboard, MonitorPlay } from "lucide-react";
import { useRef, useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useTheme } from "../components/ThemeContext";
import { useSound } from "../components/SoundEngine";
import { VHSLightbox } from "../components/VHSLightbox";
import { LineReveal, MagneticWrap } from "../components/TextReveal";

export function ProjectDetailPage() {
  const { projectId } = useParams();
  useTheme();
  const { playClick, playShutter } = useSound();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const horizontalX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const projectData: Record<string, any> = {
    "neon-nights": {
      title: "Neon Nights", category: "Music Video", year: "2025", duration: "3:45",
      heroImage: "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "An electrifying journey through the underground music scene. Rather than a typical promotional video, this serves as an experimental diary of youth discovering their identity amidst chaos.",
      roles: "DOP — COLORIST",
      narrativeBlocks: [
        "We set out to shoot purely on volatile stocks, letting the chemicals dictate the ultimate emotional resonance.",
        "The light bleeds weren't mistakes; they were the story writing itself into the celluloid."
      ],
      stills: [
        "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1719734622048-dc5a15197437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMG11c2ljJTIwZmVzdGl2YWwlMjBjcm93ZHxlbnwxfHx8fDE3NzYxODY2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1695221605217-171ebd060159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdyYWZmaXRpJTIwc3RyZWV0JTIwYXJ0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      nextProject: "analog-dreams", prevProject: "cinema-verite",
    },
    "analog-dreams": {
      title: "Analog Dreams", category: "Short Film", year: "2024", duration: "12:30",
      heroImage: "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "A nostalgic exploration of memory and time, shot entirely on 16mm film. Celebrating the imperfect beauty of analog photography and the tactile process of documenting life.",
      roles: "DIRECTOR — WRITER",
      narrativeBlocks: [
        "In a world accelerating into perfect digital replication, we stopped to touch the grain.",
        "Memory isn't a 4K render. It is hazy, miscolored, and beautiful. That's what we aimed to film."
      ],
      stills: [
        "https://images.unsplash.com/photo-1719691427878-a57884633f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBwaG90b2dyYXBoeSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1770344238300-1929f7895369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwc2thdGVib2FyZCUyMGN1bHR1cmV8ZW58MXx8fHwxNzc2MTg2NjgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      nextProject: "underground", prevProject: "neon-nights",
    },
    "underground": {
      title: "Underground", category: "Documentary", year: "2024", duration: "45:00",
      heroImage: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVuZ2UlMjByb2NrJTIwYmFuZCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "An intimate diary chronicling the DIY art scene in forgotten venues across the Midwest. Raw, unfiltered, and unapologetically grounded in reality.",
      roles: "EDITOR — PRODUCER",
      narrativeBlocks: [
        "We didn't set up lighting. We shot with what the basements offered us.",
        "Editing was less about pacing and more about capturing the erratic heartbeat of the performances."
      ],
      stills: [
        "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1719734622048-dc5a15197437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMG11c2ljJTIwZmVzdGl2YWwlMjBjcm93ZHxlbnwxfHx8fDE3NzYxODY2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1695221605217-171ebd060159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdyYWZmaXRpJTIwc3RyZWV0JTIwYXJ0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      nextProject: "cinema-verite", prevProject: "analog-dreams",
    },
    "cinema-verite": {
      title: "Cinema Verite", category: "Commercial", year: "2025", duration: "2:00",
      heroImage: "https://images.unsplash.com/photo-1679411156707-9e97efa60381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwdmludGFnZXxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Bringing authentic documentary sensibilities into a commercial structure. An exercise in blurring the boundaries between selling a product and telling the truth.",
      roles: "DOP — EDITOR",
      narrativeBlocks: [
        "Even in an advertisement, there is a core human element that refuses to be completely fabricated.",
        "We sought to frame imperfections as the highest form of appeal."
      ],
      stills: [
        "https://images.unsplash.com/photo-1719691427878-a57884633f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBwaG90b2dyYXBoeSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjE4NjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1603735212899-7c10a2bcc3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFsb2clMjBmaWxtJTIwZ3JhaW4lMjB0ZXh0dXJlfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1763889167677-5627a7b6182c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGNvbmNlcnQlMjBzdGFnZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      nextProject: "neon-nights", prevProject: "underground",
    }
  };

  const project = projectData[projectId || ""] || projectData["neon-nights"];

  const openLightbox = (index: number) => {
    playShutter();
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--pastel-sand)] text-black font-sans selection:bg-[var(--pastel-mint)] pb-20">
      
      {/* Editorial Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-12 flex flex-col md:flex-row md:items-end justify-between border-b-2 border-black/10"
      >
        <div className="flex-1">
          <Link to="/" onClick={() => playClick()} className="inline-block mb-10">
            <MagneticWrap strength={0.3}>
              <motion.button
                whileHover={{ x: -4 }}
                transition={{ type: "spring", damping: 15, stiffness: 200 }}
                className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"
              >
                <ArrowLeft size={16} />
                <span className="uppercase tracking-[0.2em] text-[10px] font-mono font-bold">Return to Index</span>
              </motion.button>
            </MagneticWrap>
          </Link>
          
          <LineReveal>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-black italic tracking-tighter leading-none mb-4">
              {project.title}
            </h1>
          </LineReveal>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4 md:gap-8 flex-wrap font-mono uppercase tracking-widest text-[10px] sm:text-[11px] text-black/50"
          >
            <span>Journal Entry: {project.year}</span>
            <span>/</span>
            <span>{project.category}</span>
            <span>/</span>
            <span className="text-black font-bold border-b border-black">{project.roles}</span>
          </motion.div>
        </div>
      </motion.header>

      {/* Main Feature Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-12">
          
          {/* Narrative Text Column */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl font-serif italic font-medium leading-relaxed"
            >
              "{project.description}"
            </motion.p>
            
            <div className="w-8 h-px bg-black/20" />
            
            {project.narrativeBlocks.map((block: string, i: number) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * i }}
                className="text-sm font-sans leading-loose text-black/70"
              >
                {block}
              </motion.p>
            ))}

            <div className="mt-8 flex flex-col gap-3 font-mono text-[10px] uppercase tracking-widest text-black/50">
              <div className="flex items-center gap-2"><Camera size={14} className="text-black/80" /> Format: Mixed Digital / 16mm</div>
              <div className="flex items-center gap-2"><Clapperboard size={14} className="text-black/80" /> Runtime: {project.duration}</div>
              <div className="flex items-center gap-2"><MonitorPlay size={14} className="text-black/80" /> Output: Theatrical / Web</div>
            </div>
          </div>
          
          {/* Hero Frame */}
          <div className="md:col-span-8 lg:col-span-9 relative" ref={containerRef}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="bg-white p-3 sm:p-5 shadow-2xl rounded-sm rotate-1 border border-black/5"
            >
              <div className="aspect-[3/2] overflow-hidden bg-[#111] relative">
                <ImageWithFallback src={project.heroImage} alt="Hero frame" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Horizontal Stills Scroll (Art Book Style) */}
      <div className="w-full overflow-hidden bg-black/5 py-20 mt-12 border-y border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 flex justify-between items-end">
          <h2 className="text-2xl font-serif italic text-black/80 font-black">Visual Fragments.</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/40">Keep Scrolling</span>
        </div>
        
        <motion.div 
          style={{ x: horizontalX }}
          className="flex gap-8 pl-4 sm:pl-10 pr-[30vw]"
        >
          {project.stills.map((still: string, i: number) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, rotate: i % 2 === 0 ? -1 : 1 }}
              onClick={() => openLightbox(i)}
              className="shrink-0 w-[80vw] sm:w-[60vw] md:w-[40vw] bg-white p-3 shadow-xl cursor-pointer"
            >
              <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
                <ImageWithFallback src={still} alt="project loose still" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[8px] uppercase tracking-widest text-black/30">
                <span>Img_ref_00{i+1}</span>
                <span>{project.title.substring(0,4)}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32">
        <div className="flex justify-between items-center border-t-2 border-black/10 pt-10">
          <Link to={`/work/${project.prevProject}`} onClick={playClick} className="group">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center group-hover:bg-[#F8D3D8] group-hover:border-[#F8D3D8] transition-colors">
                  <ArrowLeft size={16} />
               </div>
               <div>
                 <span className="block font-mono text-[8px] tracking-[0.2em] uppercase text-black/40">Previous</span>
                 <span className="font-serif italic text-sm font-bold">Entry</span>
               </div>
             </div>
          </Link>
          
          <Link to={`/work/${project.nextProject}`} onClick={playClick} className="group">
             <div className="flex items-center gap-3 flex-row-reverse text-right">
               <div className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center group-hover:bg-[#D5E1DF] group-hover:border-[#D5E1DF] transition-colors">
                  <ArrowRight size={16} />
               </div>
               <div>
                 <span className="block font-mono text-[8px] tracking-[0.2em] uppercase text-black/40">Next</span>
                 <span className="font-serif italic text-sm font-bold">Entry</span>
               </div>
             </div>
          </Link>
        </div>
      </div>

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