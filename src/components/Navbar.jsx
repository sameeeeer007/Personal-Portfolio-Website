import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const ids = portfolioData.navLinks.map((l) => l.href.replace('#', ''));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    let ticking = false;

    const updateActive = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.3;
      let current = '#home';

      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = `#${section.id}`;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = '#contact';
      }

      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 top-5 z-50 -translate-x-1/2"
    >
      <nav
        aria-label="Primary navigation"
        className="glass-nav relative flex items-center gap-2 rounded-full px-3 py-2 sm:gap-4 sm:px-5"
      >
        {/* Subtle top glossy glass sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {portfolioData.navLinks.map((link) => {
          const isActive = activeSection === link.href;

          return (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveSection(link.href)}
              className={`relative rounded-full px-4 py-1.5 font-['Plus_Jakarta_Sans'] text-[14px] font-semibold tracking-[0.015em] transition-colors duration-200 sm:px-6 sm:text-[15px] ${isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                />
              )}
              {link.label}
            </a>
          );
        })}
      </nav>
    </motion.header>
  );
}
