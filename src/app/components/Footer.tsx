import { Link } from "react-router";
import { Instagram, Twitter, Video, Mail, ArrowUpRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useTheme } from "./ThemeContext";
import { MagneticWrap, LineReveal } from "./TextReveal";
import logoImg from "../../imports/finaLOGO.png";

export function Footer() {
  const { theme } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Video, href: "#", label: "Vimeo" },
    { icon: Mail, href: "/contact", label: "Email" },
  ];

  const navLinks = [
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer
      ref={ref}
      className="border-t border-[#C14F3A]/20 text-[#F4E8D8] mt-16 sm:mt-20 bg-[#060606]"
    >
      {/* Large CTA section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <MagneticWrap strength={0.15}>
          <Link to="/contact" data-cursor="Let's Talk">
            <motion.div
              className="group text-center"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", damping: 20, stiffness: 150 }}
            >
              <LineReveal>
                <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-black uppercase italic text-[#F4E8D8]/10 group-hover:text-[#F4E8D8]/30 transition-colors duration-700 leading-none">
                  Let's Talk
                </h2>
              </LineReveal>
              <motion.div
                className="flex items-center justify-center gap-3 mt-4"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
              >
                <span className="text-sm uppercase tracking-widest text-[#C14F3A] group-hover:tracking-[0.4em] transition-all duration-500">
                  Start a project
                </span>
                <motion.div
                  className="group-hover:rotate-45 transition-transform duration-500"
                >
                  <ArrowUpRight size={16} className="text-[#C14F3A]" />
                </motion.div>
              </motion.div>
            </motion.div>
          </Link>
        </MagneticWrap>
      </div>

      {/* Footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <div className="border-t border-[#F4E8D8]/5 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <motion.img
                src={logoImg}
                alt="Bandho's"
                className="h-10 sm:h-12 mb-4 neon-glow"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.2 }}
              />
              <p className="text-[#9CAF88] text-xs sm:text-sm leading-relaxed max-w-xs">
                Crafting cinematic stories that blur the line between reality and dreams.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="uppercase tracking-[0.2em] mb-4 text-[#E0A458] text-[10px]">Navigate</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>
                      <motion.span
                        whileHover={{ x: 6 }}
                        transition={{ type: "spring", damping: 15, stiffness: 200 }}
                        className="text-sm hover:text-[#C14F3A] transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.name}
                        <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="uppercase tracking-[0.2em] mb-4 text-[#E0A458] text-[10px]">Connect</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} aria-label={social.label}>
                    <MagneticWrap strength={0.4}>
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 sm:w-10 sm:h-10 border border-[#F4E8D8]/20 flex items-center justify-center hover:border-[#C14F3A] hover:bg-[#C14F3A] transition-all duration-300 rounded-full"
                      >
                        <social.icon size={14} />
                      </motion.div>
                    </MagneticWrap>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-[#F4E8D8]/5 pt-5 mt-4">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-xs text-[#F4E8D8]/20 uppercase tracking-widest">
              <p>&copy; {currentYear} Bandho's</p>
              <p className="italic normal-case tracking-normal text-[#9CAF88]/30">Shot on 35mm. Edited with heart.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}