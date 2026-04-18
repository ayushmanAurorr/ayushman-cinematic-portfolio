import { Outlet, useLocation } from "react-router";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollToTop } from "./ScrollToTop";
import { CustomCursor } from "./CustomCursor";
import { BackToTop } from "./BackToTop";
import { ThemeProvider, useTheme } from "./ThemeContext";
import { PageTransition } from "./PageTransition";
import { useLenis } from "./SmoothScroll";
import "../../styles/grunge-theme.css";

function LayoutInner() {
  const location = useLocation();
  const { colors } = useTheme();
  useLenis();

  return (
    <div
      className="min-h-screen film-grain overflow-x-hidden"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <ScrollToTop />
      <CustomCursor />
      <BackToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <main>
            <Outlet />
          </main>
        </PageTransition>
      </AnimatePresence>
      <Footer />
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