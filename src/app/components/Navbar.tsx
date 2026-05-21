import { Link, useLocation } from "react-router";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useRef } from "react";
import logoImg from "../../imports/finaLOGO.png";

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
    const isScrollingDown = latest > 300 && latest > lastScrollY.current + 10;
    const isScrollingUp = latest < lastScrollY.current - 10;
    if (isScrollingDown && !mobileMenuOpen) setHidden(true);
    if (isScrollingUp) setHidden(false);
    lastScrollY.current = latest;
  });

  const navLinks = [
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
    { name: "Bandho's Land", path: "/bandhos-land" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: hidden && !mobileMenuOpen ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Left Side: Navigation & Mobile Menu */}
            <div className="flex items-center">
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path}>
                    <motion.div
                      className="relative px-4 py-2 group"
                      whileTap={{ scale: 0.97 }}
                    >
                      <span
                        className={`font-sans text-[13px] tracking-[0.04em] transition-colors duration-300 ${
                          isActive(link.path)
                            ? "text-[#C5A55A]"
                            : "text-[#F5F0E8]/60 hover:text-[#F5F0E8]"
                        }`}
                      >
                        {link.name}
                      </span>
                      {isActive(link.path) && (
                        <motion.div
                          layoutId="activeNavEditions"
                          className="absolute bottom-0 left-3 right-3 h-[1px] bg-[#C5A55A]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </motion.div>
                  </Link>
                ))}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <motion.button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-[#F5F0E8] p-2 relative z-[60]"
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
                        <X size={24} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu size={24} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>

            {/* Right Side: Logo (Removed per user request) */}
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] bg-[#0B0B0B]/98 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-8"
                >
                  <span
                    className={`font-serif text-3xl italic transition-colors ${
                      location.pathname === "/" ? "text-[#C5A55A]" : "text-[#F5F0E8]"
                    }`}
                  >
                    Home
                  </span>
                </Link>
              </motion.div>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-8"
                  >
                    <span
                      className={`font-serif text-3xl italic transition-colors ${
                        isActive(link.path) ? "text-[#C5A55A]" : "text-[#F5F0E8]"
                      }`}
                    >
                      {link.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-12 text-center"
            >
              <div className="h-px w-16 bg-[#C5A55A]/30 mx-auto mb-3" />
              <p className="text-[#F5F0E8]/15 text-xs tracking-[0.3em] font-sans uppercase">
                Renaissance Edition
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}