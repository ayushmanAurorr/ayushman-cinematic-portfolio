import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send, Instagram, Twitter, Video, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../components/ThemeContext";

export function ContactPage() {
  const { colors } = useTheme();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    { icon: Instagram, label: "Instagram", handle: "@alexrivera.film", href: "https://instagram.com" },
    { icon: Video, label: "Vimeo", handle: "alexrivera", href: "https://vimeo.com" },
    { icon: Twitter, label: "Twitter", handle: "@alexrivera", href: "https://twitter.com" },
  ];

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-5 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-center mb-12 sm:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#C5A55A]/60 uppercase">V</span>
            <div className="h-px w-8 bg-[#C5A55A]/30" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#8A8A7A] uppercase">Contact</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-semibold italic mb-4" style={{ color: colors.text }}>
            Let's Create <span className="text-gradient-gold">Together</span>
          </h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-[1px] w-24 sm:w-32 mx-auto mb-5 origin-center"
            style={{ background: "linear-gradient(90deg, transparent, #C5A55A, transparent)" }}
          />
          <p className="font-sans text-sm sm:text-base max-w-2xl mx-auto text-[#8A8A7A] leading-relaxed">
            Have a project in mind? Want to collaborate? Drop me a message and let's make something extraordinary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2 className="font-serif text-2xl sm:text-3xl italic mb-8 sm:mb-10" style={{ color: colors.text }}>
              Send a <span className="text-[#C5A55A]">Message</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              {[
                { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
              ].map((field, i) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <label htmlFor={field.id} className="block font-mono text-[10px] tracking-[0.2em] uppercase mb-2 text-[#8A8A7A]">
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
                      className="w-full px-0 py-3 bg-transparent border-b border-white/[0.08] focus:outline-none transition-colors duration-500 font-sans text-sm sm:text-base placeholder-white/10"
                      style={{ color: colors.text }}
                      placeholder={field.placeholder}
                    />
                    <motion.div
                      className="absolute bottom-0 left-0 h-[1px]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: focusedField === field.id ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ transformOrigin: "left", background: "linear-gradient(90deg, #7B68EE, #C5A55A)" }}
                    />
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label htmlFor="message" className="block font-mono text-[10px] tracking-[0.2em] uppercase mb-2 text-[#8A8A7A]">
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
                    className="w-full px-0 py-3 bg-transparent border-b border-white/[0.08] focus:outline-none transition-colors duration-500 resize-none font-sans text-sm sm:text-base placeholder-white/10"
                    style={{ color: colors.text }}
                    placeholder="Tell me about your project..."
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-[1px]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: focusedField === "message" ? 1 : 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ transformOrigin: "left", background: "linear-gradient(90deg, #7B68EE, #C5A55A)" }}
                  />
                </div>
              </motion.div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitted}
                className={`w-full py-4 rounded-full flex items-center justify-center gap-2 font-sans text-sm tracking-wide transition-all duration-500 ${
                  isSubmitted
                    ? "bg-[#5BA8A0]/20 text-[#5BA8A0] border border-[#5BA8A0]/30"
                    : "bg-gradient-to-r from-[#C5A55A] to-[#E8D5A0] text-[#0B0B0B] font-medium hover:shadow-[0_8px_30px_rgba(197,165,90,0.3)]"
                }`}
              >
                {isSubmitted ? (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
                    />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl italic mb-8 sm:mb-10" style={{ color: colors.text }}>
                Get in <span className="text-[#C5A55A]">Touch</span>
              </h2>

              <div className="space-y-5">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  >
                    <motion.div
                      whileHover={{ x: 6 }}
                      className="flex items-start gap-4 group py-2"
                    >
                      <div className="w-10 h-10 border border-white/[0.08] flex items-center justify-center group-hover:border-[#C5A55A] group-hover:bg-[#C5A55A]/10 transition-all duration-300 rounded-full flex-shrink-0">
                        <info.icon className="text-[#F5F0E8]/60 group-hover:text-[#C5A55A] transition-colors" size={15} />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.2em] uppercase mb-1 text-[#8A8A7A]">{info.label}</p>
                        {info.href ? (
                          <a href={info.href} className="font-sans text-sm hover:text-[#C5A55A] transition-colors flex items-center gap-1 group/link" style={{ color: colors.text }}>
                            {info.value}
                            <ArrowUpRight size={11} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                          </a>
                        ) : (
                          <p className="font-sans text-sm" style={{ color: colors.text }}>{info.value}</p>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="glass-card p-6 sm:p-8">
              <h3 className="font-mono text-[10px] tracking-[0.25em] uppercase mb-5 text-[#C5A55A]/60">Follow My Work</h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      whileHover={{ x: 6 }}
                      className="flex items-center gap-4 group py-2"
                    >
                      <div className="w-9 h-9 border border-white/[0.08] flex items-center justify-center group-hover:border-[#C5A55A] group-hover:bg-[#C5A55A]/10 transition-all duration-300 rounded-full">
                        <social.icon className="text-[#F5F0E8]/60" size={14} />
                      </div>
                      <div>
                        <p className="font-sans text-sm group-hover:text-[#C5A55A] transition-colors" style={{ color: colors.text }}>{social.label}</p>
                        <p className="font-sans text-xs text-[#8A8A7A]">{social.handle}</p>
                      </div>
                      <ArrowUpRight size={12} className="ml-auto text-transparent group-hover:text-[#C5A55A] transition-all" />
                    </motion.div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="glass-card p-5 sm:p-6"
            >
              <div className="flex items-start gap-4">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-[#5BA8A0] rounded-full mt-1 flex-shrink-0"
                />
                <div>
                  <h4 className="font-sans font-medium text-sm mb-2" style={{ color: colors.text }}>Currently Available</h4>
                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#8A8A7A]">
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