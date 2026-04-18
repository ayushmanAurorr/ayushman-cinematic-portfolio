import { motion } from "motion/react";
import { Award, Camera, Film, Zap } from "lucide-react";

import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useTheme } from "../components/ThemeContext";
import { useSound } from "../components/SoundEngine";
import { TextRevealByWord, LineReveal, MagneticWrap } from "../components/TextReveal";
import { TiltCard } from "../components/TiltCard";

export function AboutPage() {
  const { colors } = useTheme();
  const { playHover } = useSound();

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
    <div className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16 mb-20 sm:mb-28">
          {/* Portrait with clip-path reveal */}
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
              className="aspect-[3/4] overflow-hidden border-2"
              style={{ borderColor: "#1F1F1F" }}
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
            {/* Decorative corner */}
            <motion.div
              initial={{ scaleX: 0, scaleY: 0 }}
              animate={{ scaleX: 1, scaleY: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
              className="absolute -bottom-4 -right-4 w-40 h-40 sm:w-64 sm:h-64 border-2 border-[#C14F3A] -z-10 hidden sm:block origin-bottom-right"
            />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              className="h-[2px] bg-[#E0A458] w-24 mb-5 sm:mb-7 origin-left"
            />

            <LineReveal delay={0.3}>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic text-grunge mb-5 sm:mb-7" style={{ color: colors.text }}>
                About <span style={{ color: colors.accent }}>Me</span>
              </h1>
            </LineReveal>

            <TextRevealByWord
              text="I'm Ayushman, a filmmaker and director of photography based in Los Angeles, California. My work exists at the intersection of analog nostalgia and contemporary rebellion. Born into the grunge era of the 90s, I grew up surrounded by the raw energy of underground music and the tactile beauty of film photography."
              className="text-sm sm:text-base lg:text-lg leading-relaxed mb-4"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: colors.text }}
            >
              Over the past decade, I've had the privilege of working with artists, brands,
              and filmmakers who share my passion for authentic storytelling. Whether it's
              a music video shot on 16mm or a commercial that breaks conventional norms,
              I approach every project with the same ethos: <span className="text-[#C14F3A] font-bold italic">
              create something real, something raw, something that resonates</span>.
            </motion.p>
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
          <LineReveal>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase italic mb-8 sm:mb-12" style={{ color: colors.text }}>
              Core <span style={{ color: colors.accent }}>Skills</span>
            </h2>
          </LineReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
            {skills.map((skill, index) => (
              <TiltCard
                key={skill.name}
                tiltStrength={5}
                scaleOnHover={1.02}
                className="bg-[#2A2A2A] p-5 sm:p-7 textured-bg"
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <skill.icon className="text-[#E0A458]" size={20} />
                    <h3 className="text-[#F4E8D8] uppercase tracking-wider text-sm">{skill.name}</h3>
                  </div>
                  <div className="relative h-[3px] bg-[#1A1A1A] overflow-hidden rounded-full">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: [0.215, 0.61, 0.355, 1] }}
                      viewport={{ once: true }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#C14F3A] to-[#E0A458] rounded-full"
                      style={{ transformOrigin: "left" }}
                    />
                  </div>
                </motion.div>
              </TiltCard>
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
          <LineReveal>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase italic mb-8 sm:mb-12" style={{ color: colors.text }}>
              Tools & <span style={{ color: colors.accent }}>Equipment</span>
            </h2>
          </LineReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {tools.map((tool, index) => (
              <MagneticWrap key={tool} strength={0.2}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.04, ease: [0.215, 0.61, 0.355, 1] }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onHoverStart={() => playHover()}
                  className={`border-2 p-3 sm:p-4 text-center transition-all duration-300 border-[#1F1F1F] text-[#F4E8D8] hover:bg-[#C14F3A] hover:border-[#C14F3A]`}
                >
                  <span className="uppercase tracking-wider text-xs sm:text-sm">{tool}</span>
                </motion.div>
              </MagneticWrap>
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
          <LineReveal>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase italic mb-8 sm:mb-12" style={{ color: colors.text }}>
              Selected <span style={{ color: colors.accent }}>Clients</span>
            </h2>
          </LineReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6">
            {clients.map((client, index) => (
              <MagneticWrap key={client} strength={0.25}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: [0.215, 0.61, 0.355, 1] }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`aspect-square border-2 flex items-center justify-center hover:bg-[#C14F3A] hover:text-[#F4E8D8] hover:border-[#C14F3A] transition-all duration-300 group border-[#1F1F1F] text-[#F4E8D8]`}
                >
                  <span className="text-base sm:text-xl font-black uppercase italic group-hover:scale-110 transition-transform text-center px-2">
                    {client}
                  </span>
                </motion.div>
              </MagneticWrap>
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
          <LineReveal>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase italic mb-8 sm:mb-12" style={{ color: colors.text }}>
              Awards & <span style={{ color: colors.accent }}>Recognition</span>
            </h2>
          </LineReveal>

          <div className="bg-[#2A2A2A] p-5 sm:p-8 md:p-12 textured-bg">
            <div className="space-y-5 sm:space-y-6">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                  viewport={{ once: true }}
                  whileHover={{ x: 8 }}
                  className="border-l-4 border-[#C14F3A] pl-5 sm:pl-6 py-2 hover:border-[#E0A458] transition-colors duration-300 cursor-default"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                    <div>
                      <h3 className="text-[#F4E8D8] text-lg sm:text-xl font-black uppercase italic mb-0.5 sm:mb-1">
                        {award.title}
                      </h3>
                      <p className="text-[#9CAF88] text-sm">{award.event}</p>
                    </div>
                    <span className="text-[#E0A458] text-xl sm:text-2xl font-black">{award.year}</span>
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