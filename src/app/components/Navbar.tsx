import { Link, useLocation } from "react-router";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { useSound } from "./SoundEngine";
import logoImg from "../../imports/finaLOGO.png";

export function Navbar() {
  const location = useLocation();
  const { isMuted, toggleMute, playClick } = useSound();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
    const isHomePageTop = location.pathname === "/" && latest < (typeof window !== 'undefined' ? window.innerHeight * 0.9 : 800);
    const isScrollingDown = latest > 200 && latest > lastScrollY.current;
    
    setHidden(isHomePageTop || isScrollingDown);
    lastScrollY.current = latest;
  });

  const navLinks = [
    { name: "Home", path: "/", num: "01" },
    { name: "Work", path: "/work", num: "02" },
    { name: "About", path: "/about", num: "03" },
    { name: "Bandho's Land", path: "/bandhos-land", num: "04" },
    { name: "Contact", path: "/contact", num: "05" },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleMagnetic = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  }, []);

  const handleMagneticLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      e.currentTarget.style.transform = "translate(0, 0)";
    },
    []
  );

  if (location.pathname === "/") {
    return null;
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: hidden && !mobileMenuOpen ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C14F3A]/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" data-cursor="Home">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <motion.img
                  src={logoImg}
                  alt="Bandho's"
                  className={`neon-glow transition-all duration-500 ${
                    scrolled ? "h-8 sm:h-10" : "h-10 sm:h-12"
                  }`}
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} data-cursor="View">
                  <div
                    className="magnetic-btn px-4 py-2"
                    onMouseMove={handleMagnetic}
                    onMouseLeave={handleMagneticLeave}
                  >
                    <motion.div
                      className="relative group flex items-center gap-2"
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="text-[#C14F3A]/40 text-[10px] font-mono group-hover:text-[#C14F3A] transition-colors">
                        {link.num}
                      </span>
                      <span
                        className={`uppercase tracking-widest text-sm transition-colors ${
                          isActive(link.path)
                            ? "text-[#C14F3A]"
                            : "text-[#F4E8D8] hover:text-[#E0A458]"
                        }`}
                      >
                        {link.name}
                      </span>
                      {isActive(link.path) && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#C14F3A]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </motion.div>
                  </div>
                </Link>
              ))}

              {/* Sound Toggle */}
              <div
                className="magnetic-btn ml-4"
                onMouseMove={handleMagnetic}
                onMouseLeave={handleMagneticLeave}
              >
                <motion.button
                  onClick={() => { toggleMute(); playClick(); }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 border border-[#F4E8D8]/30 rounded-full flex items-center justify-center hover:border-[#C14F3A] transition-colors"
                  data-cursor={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? (
                    <VolumeX size={13} className="text-[#F4E8D8]/40" />
                  ) : (
                    <Volume2 size={13} className="text-[#F4E8D8]" />
                  )}
                </motion.button>
              </div>
            </div>

            {/* Mobile: menu */}
            <div className="md:hidden flex items-center gap-3">
              <motion.button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#F4E8D8] p-2 relative z-[60]"
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={28} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={28} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[55] bg-[#0D0D0D] flex flex-col items-center justify-center"
          >
            <div className="absolute inset-0 grain-animate opacity-10" />
            <div className="absolute inset-0 scanlines pointer-events-none" />

            <motion.img
              src={logoImg}
              alt="Bandho's"
              className="h-14 mb-10 neon-glow"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            />

            <nav className="flex flex-col items-center gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  transition={{
                    delay: 0.15 + i * 0.08,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <motion.div
                      whileTap={{ scale: 0.95 }}
                      className="py-3 px-8 flex items-center gap-4"
                    >
                      <span className="text-[#C14F3A]/40 text-sm font-mono w-6">
                        {link.num}
                      </span>
                      <span
                        className={`text-4xl sm:text-5xl font-black uppercase italic tracking-wider ${
                          isActive(link.path)
                            ? "text-[#C14F3A]"
                            : "text-[#F4E8D8]"
                        }`}
                      >
                        {link.name}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Decorative elements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-12 left-0 right-0 text-center"
            >
              <div className="h-px w-20 bg-[#C14F3A]/40 mx-auto mb-4" />
              <p className="text-[#F4E8D8]/20 text-xs uppercase tracking-[0.3em] font-mono">
                Darkroom Mode
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}