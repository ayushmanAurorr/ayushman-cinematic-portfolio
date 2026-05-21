import { Outlet, useLocation } from "react-router";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollToTop } from "./ScrollToTop";
import { BackToTop } from "./BackToTop";
import { ThemeProvider } from "./ThemeContext";
import { PageTransition } from "./PageTransition";
import { CustomCursor } from "./CustomCursor";
import { useLenis } from "./SmoothScroll";
import "../../styles/grunge-theme.css";

import heroImg from "../../imports/hero-bg.jpg";

function LayoutInner() {
  const location = useLocation();
  useLenis();

  return (
    <div
      className="min-h-screen overflow-x-hidden relative"
      style={{ backgroundColor: "#080806" }}
    >
      {/* ═══ Global Cinematic Background ═══ */}
      <div className="fixed inset-0 z-[0] overflow-hidden pointer-events-none">
        {/* Base Image */}
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%] bg-cover bg-center opacity-[0.25]"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        {/* Grain Overlay */}
        <svg width="0" height="0" className="hidden">
          <filter id="global-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feBlend in="SourceGraphic" mode="multiply" />
          </filter>
        </svg>
        <div className="absolute inset-0 opacity-[0.18]" style={{ filter: "url(#global-noise)" }} />
        {/* Ambient Gradients for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a08] via-transparent to-[#0a0a08]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a08]/80 via-transparent to-[#0a0a08]/80" />
      </div>

      <ScrollToTop />
      <BackToTop />
      <CustomCursor />
      <Navbar />
      
      {/* Ensure main content sits above the global background */}
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <main className="relative z-[1]">
            <Outlet />
          </main>
        </PageTransition>
      </AnimatePresence>
      <div className="relative z-[1]">
        <Footer />
      </div>
    </div>
  );
}

export function RootLayout() {
  return (
    <ThemeProvider>
      <LayoutInner />
    </ThemeProvider>
  );
}