import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send, Instagram, Twitter, Video, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../components/ThemeContext";
import { useSound } from "../components/SoundEngine";
import { LineReveal, MagneticWrap, TextRevealByWord } from "../components/TextReveal";

export function ContactPage() {
  const { theme, colors } = useTheme();
  const { playClick, playHover } = useSound();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "hello@alexrivera.film", href: "mailto:hello@alexrivera.film" },
    { icon: Phone, label: "Phone", value: "+1 (323) 555-0147", href: "tel:+13235550147" },
    { icon: MapPin, label: "Location", value: "Los Angeles, CA", href: null },
  ];

  const socialLinks = [
    { icon: Instagram, label: "Instagram", handle: "@alexrivera.film", href: "https://instagram.com", color: "#C14F3A" },
    { icon: Video, label: "Vimeo", handle: "alexrivera", href: "https://vimeo.com", color: "#5C8A8A" },
    { icon: Twitter, label: "Twitter", handle: "@alexrivera", href: "https://twitter.com", color: "#E0A458" },
  ];

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-center mb-12 sm:mb-20"
        >
          <LineReveal>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic text-grunge mb-4" style={{ color: colors.text }}>
              Let's Create <span style={{ color: colors.accent }}>Together</span>
            </h1>
          </LineReveal>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
            className="h-[2px] bg-[#E0A458] w-32 sm:w-48 mx-auto mb-5 sm:mb-7 origin-left"
          />
          <TextRevealByWord
            text="Have a project in mind? Want to collaborate? Drop me a message and let's make something extraordinary."
            className="text-sm sm:text-lg max-w-2xl mx-auto px-2"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">
          {/* Contact Form — minimal, large inputs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <LineReveal delay={0.2}>
              <h2 className="text-2xl sm:text-3xl font-black uppercase italic mb-8 sm:mb-10" style={{ color: colors.text }}>
                Send a <span style={{ color: colors.accent }}>Message</span>
              </h2>
            </LineReveal>

            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              {[
                { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
              ].map((field, i) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                >
                  <label htmlFor={field.id} className="block uppercase tracking-[0.15em] text-[10px] sm:text-xs mb-2" style={{ color: colors.textMuted }}>
                    {field.label}
                  </label>
                  <div className="relative">
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={(formData as any)[field.id]}
                      onChange={handleChange}
                      onFocus={() => setFocusedField(field.id)}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full px-0 py-3 bg-transparent border-b-2 focus:outline-none transition-colors duration-500 text-sm sm:text-base text-[#F4E8D8] placeholder-[#333] border-[#1F1F1F] focus:border-[#C14F3A]`}
                      style={{ color: colors.text }}
                      placeholder={field.placeholder}
                    />
                    <motion.div
                      className="absolute bottom-0 left-0 h-[2px] bg-[#C14F3A]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: focusedField === field.id ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
                      style={{ transformOrigin: "left" }}
                    />
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <label htmlFor="message" className="block uppercase tracking-[0.15em] text-[10px] sm:text-xs mb-2" style={{ color: colors.textMuted }}>
                  Your Message
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={4}
                    className={`w-full px-0 py-3 bg-transparent border-b-2 focus:outline-none transition-colors duration-500 resize-none text-sm sm:text-base text-[#F4E8D8] placeholder-[#333] border-[#1F1F1F] focus:border-[#C14F3A]`}
                    style={{ color: colors.text }}
                    placeholder="Tell me about your project..."
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-[2px] bg-[#C14F3A]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: focusedField === "message" ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
                    style={{ transformOrigin: "left" }}
                  />
                </div>
              </motion.div>

              <MagneticWrap strength={0.15}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={isSubmitted}
                  className={`w-full py-4 flex items-center justify-center gap-2 uppercase tracking-wider text-sm transition-all duration-500 ${
                    isSubmitted
                      ? "bg-[#9CAF88] text-[#F4E8D8] border-2 border-[#9CAF88]"
                      : "btn-grunge bg-[#C14F3A] text-[#F4E8D8] hover:bg-transparent hover:text-[#C14F3A]"
                  }`}
                >
                  {isSubmitted ? (
                    <>
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="w-5 h-5 border-2 border-[#F4E8D8] border-t-transparent rounded-full animate-spin"
                      />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </MagneticWrap>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
            className="space-y-8"
          >
            <div>
              <LineReveal delay={0.3}>
                <h2 className="text-2xl sm:text-3xl font-black uppercase italic mb-8 sm:mb-10" style={{ color: colors.text }}>
                  Get in <span style={{ color: colors.accent }}>Touch</span>
                </h2>
              </LineReveal>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                  >
                    <MagneticWrap strength={0.15}>
                      <motion.div
                        whileHover={{ x: 6 }}
                        transition={{ type: "spring", damping: 15, stiffness: 200 }}
                        className="flex items-start gap-4 group py-2"
                        onHoverStart={() => playHover()}
                      >
                        <div className={`w-10 h-10 sm:w-11 sm:h-11 border flex items-center justify-center group-hover:bg-[#C14F3A] group-hover:border-[#C14F3A] transition-all duration-300 flex-shrink-0 rounded-full ${
                          theme === "darkroom" ? "border-[#333]" : "border-[#2A2A2A]/30"
                        }`}>
                          <info.icon className="group-hover:text-[#F4E8D8] transition-colors" size={16} style={{ color: colors.text }} />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] mb-1" style={{ color: colors.textMuted }}>{info.label}</p>
                          {info.href ? (
                            <a href={info.href} className="hover:text-[#C14F3A] transition-colors text-sm sm:text-base flex items-center gap-1 group/link" style={{ color: colors.text }}>
                              {info.value}
                              <ArrowUpRight size={12} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                            </a>
                          ) : (
                            <p className="text-sm sm:text-base" style={{ color: colors.text }}>{info.value}</p>
                          )}
                        </div>
                      </motion.div>
                    </MagneticWrap>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="bg-[#2A2A2A] p-6 sm:p-8 textured-bg">
              <h3 className="text-[#E0A458] uppercase tracking-[0.2em] mb-5 text-[10px]">Follow My Work</h3>
              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MagneticWrap strength={0.2}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                        whileHover={{ x: 6 }}
                        className="flex items-center gap-4 group py-2"
                      >
                        <div className="w-9 h-9 border border-[#F4E8D8]/20 flex items-center justify-center group-hover:border-[#C14F3A] group-hover:bg-[#C14F3A] transition-all duration-300 rounded-full">
                          <social.icon className="text-[#F4E8D8]" size={14} />
                        </div>
                        <div>
                          <p className="text-[#F4E8D8] group-hover:text-[#E0A458] transition-colors text-sm">{social.label}</p>
                          <p className="text-[#9CAF88] text-xs">{social.handle}</p>
                        </div>
                        <ArrowUpRight size={12} className="ml-auto text-[#F4E8D8]/0 group-hover:text-[#C14F3A] transition-all" />
                      </motion.div>
                    </MagneticWrap>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1, ease: [0.215, 0.61, 0.355, 1] }}
              className={`border p-5 sm:p-6 border-[#1F1F1F]`}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-[#9CAF88] rounded-full mt-1 flex-shrink-0"
                />
                <div>
                  <h4 className="font-black uppercase mb-2 text-sm" style={{ color: colors.text }}>Currently Available</h4>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: colors.textMuted }}>
                    Accepting select projects for Q2/Q3 2026. Book early to secure your spot.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}