import { Link } from "react-router";
import { Instagram, Twitter, Video, Mail, ArrowUpRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import logoImg from "../../imports/finaLOGO.png";

export function Footer() {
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
      className="border-t border-white/[0.06] text-[#F5F0E8] mt-16 sm:mt-20 bg-[#060606]"
    >
      {/* Large CTA section */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <Link to="/contact">
          <motion.div
            className="group text-center"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", damping: 20, stiffness: 150 }}
          >
            <h2 className="font-serif text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-semibold italic text-[#F5F0E8]/8 group-hover:text-[#F5F0E8]/20 transition-colors duration-700 leading-none">
              Let's Talk
            </h2>
            <motion.div
              className="flex items-center justify-center gap-3 mt-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <span className="font-sans text-sm text-[#C5A55A] group-hover:tracking-[0.3em] transition-all duration-500 tracking-wider">
                Start a project
              </span>
              <motion.div className="group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight size={14} className="text-[#C5A55A]" />
              </motion.div>
            </motion.div>
          </motion.div>
        </Link>
      </div>

      {/* Footer content */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-8">
        <div className="border-t border-white/[0.04] pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <motion.img
                src={logoImg}
                alt="Ayushman"
                className="h-8 sm:h-10 mb-4"
                style={{ filter: "brightness(1.1)" }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.2 }}
              />
              <p className="text-[#8A8A7A] text-xs sm:text-sm leading-relaxed max-w-xs font-sans">
                Crafting cinematic stories that blur the line between reality and dreams.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-mono text-[10px] tracking-[0.25em] mb-4 text-[#C5A55A]/60 uppercase">
                Navigate
              </h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>
                      <motion.span
                        whileHover={{ x: 6 }}
                        transition={{ type: "spring", damping: 15, stiffness: 200 }}
                        className="font-sans text-sm text-[#F5F0E8]/60 hover:text-[#C5A55A] transition-colors inline-flex items-center gap-1 group"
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
              <h4 className="font-mono text-[10px] tracking-[0.25em] mb-4 text-[#C5A55A]/60 uppercase">
                Connect
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} aria-label={social.label}>
                    <motion.div
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-9 h-9 sm:w-10 sm:h-10 border border-white/[0.08] flex items-center justify-center hover:border-[#C5A55A] hover:bg-[#C5A55A]/10 transition-all duration-300 rounded-full"
                    >
                      <social.icon size={14} className="text-[#F5F0E8]/60" />
                    </motion.div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-white/[0.04] pt-5 mt-4">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-xs text-[#F5F0E8]/15 font-sans tracking-wider">
              <p>&copy; {currentYear} Ayushman</p>
              <p className="italic text-[#8A8A7A]/30 tracking-normal">
                The Renaissance Edition
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}