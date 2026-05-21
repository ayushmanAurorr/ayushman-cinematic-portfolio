import { motion } from "motion/react";
import { useState, useEffect } from "react";

interface SidebarNavProps {
  sections: { id: string; label: string; numeral: string }[];
}

export function SidebarNav({ sections }: SidebarNavProps) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0.1 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
      className="editions-sidebar"
    >
      {sections.map((section, i) => (
        <motion.button
          key={section.id}
          onClick={() => scrollToSection(section.id)}
          className={`editions-sidebar__item ${activeSection === section.id ? "active" : ""}`}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.4 + i * 0.1 }}
          whileHover={{ x: 4 }}
        >
          <span className="font-mono text-[10px] tracking-[0.2em] mr-2 not-italic opacity-50">
            {section.numeral}
          </span>
          {section.label}
        </motion.button>
      ))}
    </motion.nav>
  );
}
