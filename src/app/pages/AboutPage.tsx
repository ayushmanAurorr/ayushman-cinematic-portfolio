import { motion } from "motion/react";
import { Award, Camera, Film, Zap } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useTheme } from "../components/ThemeContext";

export function AboutPage() {
  const { colors } = useTheme();

  const skills = [
    { icon: Camera, name: "Cinematography", level: 95 },
    { icon: Film, name: "Direction", level: 90 },
    { icon: Zap, name: "Color Grading", level: 85 },
    { icon: Award, name: "Storytelling", level: 98 },
  ];

  const tools = [
    "ARRI Alexa", "RED Komodo", "16mm Film", "35mm Film",
    "DaVinci Resolve", "Adobe Premiere", "Final Cut Pro", "Anamorphic Lenses",
  ];

  const clients = ["Nike", "Apple Music", "A24 Films", "Pitchfork", "VICE", "Red Bull Media", "Spotify", "Netflix"];

  const awards = [
    { year: "2025", title: "Best Cinematography", event: "Sundance Film Festival" },
    { year: "2024", title: "Gold Lion", event: "Cannes Lions" },
    { year: "2024", title: "Best Music Video", event: "SXSW Film Festival" },
    { year: "2023", title: "Director's Choice", event: "Berlin International Film Festival" },
  ];

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-5 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16 mb-20 sm:mb-28">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.4, ease: [0.215, 0.61, 0.355, 1], delay: 0.2 }}
              className="aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <motion.div
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease: [0.215, 0.61, 0.355, 1], delay: 0.2 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1772442088907-463f166cf1f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtbWFrZXIlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzYxODY4MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Ayushman Portrait"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ scaleX: 0, scaleY: 0 }}
              animate={{ scaleX: 1, scaleY: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
              className="absolute -bottom-4 -right-4 w-40 h-40 sm:w-64 sm:h-64 border border-[#C5A55A]/30 rounded-2xl -z-10 hidden sm:block origin-bottom-right"
            />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#C5A55A]/60 uppercase">III</span>
              <div className="h-px w-8 bg-[#C5A55A]/30" />
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#8A8A7A] uppercase">About</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-semibold italic mb-5 sm:mb-7" style={{ color: colors.text }}>
              About <span className="text-gradient-gold">Me</span>
            </h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="h-[1px] w-24 mb-6 origin-left"
              style={{ background: "linear-gradient(90deg, #C5A55A, transparent)" }}
            />

            <p className="font-sans text-sm sm:text-base lg:text-lg leading-relaxed mb-4 text-[#8A8A7A]">
              I'm Ayushman, a filmmaker and director of photography based in Los Angeles, California. My work exists at the intersection of analog nostalgia and contemporary rebellion. Born into the grunge era of the 90s, I grew up surrounded by the raw energy of underground music and the tactile beauty of film photography.
            </p>

            <p className="font-sans text-sm sm:text-base leading-relaxed" style={{ color: colors.text }}>
              Over the past decade, I've had the privilege of working with artists, brands,
              and filmmakers who share my passion for authentic storytelling. Whether it's
              a music video shot on 16mm or a commercial that breaks conventional norms,
              I approach every project with the same ethos: <span className="text-[#C5A55A] font-medium italic">
              create something real, something raw, something that resonates</span>.
            </p>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 sm:mb-28"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold italic mb-10 sm:mb-14" style={{ color: colors.text }}>
            Core <span className="text-gradient">Skills</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <skill.icon className="text-[#C5A55A]" size={20} />
                  <h3 className="font-sans text-sm tracking-wider uppercase" style={{ color: colors.text }}>{skill.name}</h3>
                </div>
                <div className="relative h-[2px] bg-white/[0.04] overflow-hidden rounded-full">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: skill.level / 100 }}
                    transition={{ duration: 1.2, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ transformOrigin: "left", background: "linear-gradient(90deg, #7B68EE, #C5A55A)" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tools */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 sm:mb-28"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold italic mb-10 sm:mb-14" style={{ color: colors.text }}>
            Tools & <span className="text-gradient-gold">Equipment</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.04, y: -2 }}
                className="glass-card p-4 text-center cursor-default"
              >
                <span className="font-sans text-xs sm:text-sm tracking-wide" style={{ color: colors.text }}>{tool}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Clients */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 sm:mb-28"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold italic mb-10 sm:mb-14" style={{ color: colors.text }}>
            Selected <span className="text-gradient">Clients</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {clients.map((client, index) => (
              <motion.div
                key={client}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.04, y: -2 }}
                className="glass-card aspect-[3/2] flex items-center justify-center cursor-default group"
              >
                <span className="font-serif text-lg sm:text-xl italic group-hover:text-[#C5A55A] transition-colors text-center px-2" style={{ color: colors.text }}>
                  {client}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Awards */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold italic mb-10 sm:mb-14" style={{ color: colors.text }}>
            Awards & <span className="text-gradient-gold">Recognition</span>
          </h2>

          <div className="glass-card p-6 sm:p-10">
            <div className="space-y-5 sm:space-y-6">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 6 }}
                  className="border-l-2 border-[#7B68EE]/40 pl-5 sm:pl-6 py-2 hover:border-[#C5A55A] transition-colors duration-300 cursor-default"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl italic mb-0.5" style={{ color: colors.text }}>
                        {award.title}
                      </h3>
                      <p className="font-sans text-sm text-[#8A8A7A]">{award.event}</p>
                    </div>
                    <span className="font-serif text-xl sm:text-2xl italic text-[#C5A55A]">{award.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}