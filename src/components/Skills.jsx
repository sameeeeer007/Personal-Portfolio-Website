import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const taglineY = useTransform(scrollYProgress, [0, 0.32, 0.78, 1], [46, 0, 0, -28]);
  const taglineOpacity = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], [0.08, 1, 1, 0.14]);

  const row1X = useTransform(scrollYProgress, [0, 0.36, 0.75, 1], [-42, 0, 0, 20]);
  const row2X = useTransform(scrollYProgress, [0, 0.36, 0.75, 1], [42, 0, 0, -20]);
  const rowsOpacity = useTransform(scrollYProgress, [0, 0.28, 0.78, 1], [0.1, 1, 1, 0.15]);

  const linesScaleY = useTransform(scrollYProgress, [0.12, 0.44, 0.85], [0.55, 1, 0.88]);
  const linesOpacity = useTransform(scrollYProgress, [0.1, 0.38, 0.82, 1], [0.15, 1, 1, 0.2]);

  const orbitScale = useTransform(scrollYProgress, [0.1, 0.45, 1], [0.8, 1, 1.12]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const orbScale = useTransform(scrollYProgress, [0.08, 0.42, 0.82, 1], [0.76, 1, 1, 0.9]);
  const orbY = useTransform(scrollYProgress, [0, 0.42, 1], [40, 0, -26]);
  const orbOpacity = useTransform(scrollYProgress, [0.05, 0.32, 0.82, 1], [0.15, 1, 1, 0.2]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative mx-auto max-w-[1170px] px-8 pt-28 pb-24"
    >
      {/* Tagline */}
      <motion.div
        style={
          reduced
            ? undefined
            : { y: taglineY, opacity: taglineOpacity, willChange: 'transform, opacity' }
        }
        className="relative z-10 text-center font-['Preahvihear']"
      >
        <p className="text-[24px] leading-[1.45] tracking-[0.015em] text-white">
          {skills.taglinePrefix}{' '}
          <span className="text-[#a362ff]">{skills.taglineHighlight}</span>
        </p>
        <p className="mt-1 text-[16px] tracking-[0.015em] text-white/80">
          {skills.taglineLine2}
        </p>
      </motion.div>

      {/* Skill Badge Rows + Curved Connector SVG + Glowing Central Orb */}
      <div className="relative mx-auto mt-14 flex max-w-[900px] flex-col items-center">
        {/* Row 1 glides in from left */}
        <motion.div
          style={
            reduced
              ? undefined
              : { x: row1X, opacity: rowsOpacity, willChange: 'transform, opacity' }
          }
          className="relative z-20 flex items-center justify-center gap-4"
        >
          {skills.row1.map((skill) => (
            <div
              key={skill.name}
              title={skill.name}
              className="glass-chip group relative flex h-[48px] w-[48px] items-center justify-center rounded-full font-['Plus_Jakarta_Sans'] text-[11px] font-bold tracking-wide text-[#e9d5ff] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#a362ff] hover:shadow-[0_0_20px_rgba(163,98,255,0.45)]"
            >
              {skill.short}
              <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-[#4f228d]/60 bg-[#1a0b2e] px-2.5 py-1 font-['Poppins'] text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                {skill.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Row 2 glides in from right */}
        <motion.div
          style={
            reduced
              ? undefined
              : { x: row2X, opacity: rowsOpacity, willChange: 'transform, opacity' }
          }
          className="relative z-20 mt-4 flex items-center justify-center gap-4"
        >
          {skills.row2.map((skill) => (
            <div
              key={skill.name}
              title={skill.name}
              className="glass-chip group relative flex h-[48px] w-[48px] items-center justify-center rounded-full font-['Plus_Jakarta_Sans'] text-[11px] font-bold tracking-wide text-[#e9d5ff] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#a362ff] hover:shadow-[0_0_20px_rgba(163,98,255,0.45)]"
            >
              {skill.short}
              <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-[#4f228d]/60 bg-[#1a0b2e] px-2.5 py-1 font-['Poppins'] text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                {skill.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Curved Connector Lines flowing into the Central Orb */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 600 190"
          style={
            reduced
              ? undefined
              : {
                  scaleY: linesScaleY,
                  opacity: linesOpacity,
                  transformOrigin: 'top center',
                }
          }
          className="relative z-10 -mt-3 h-[190px] w-[600px] overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f228d" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#a362ff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d="M 135 0 C 135 90, 260 110, 290 186" stroke="url(#lineGrad)" strokeWidth="1" />
          <path d="M 195 0 C 195 85, 270 110, 295 186" stroke="url(#lineGrad)" strokeWidth="1" />
          <path d="M 255 0 C 255 80, 285 110, 298 186" stroke="url(#lineGrad)" strokeWidth="1" />
          <path d="M 345 0 C 345 80, 315 110, 302 186" stroke="url(#lineGrad)" strokeWidth="1" />
          <path d="M 405 0 C 405 85, 330 110, 305 186" stroke="url(#lineGrad)" strokeWidth="1" />
          <path d="M 465 0 C 465 90, 340 110, 310 186" stroke="url(#lineGrad)" strokeWidth="1" />
        </motion.svg>

        {/* Central Glowing Orb + Elliptical Orbital Rings */}
        <div className="relative -mt-10 flex h-[280px] w-[860px] items-center justify-center">
          {/* Intense purple radial glow */}
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scale: orbitScale, opacity: orbOpacity }}
            className="pointer-events-none absolute h-[280px] w-[520px] rounded-full opacity-75"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  'radial-gradient(50% 50% at 50% 50%, #763cac 0%, rgba(50, 15, 133, 0.35) 50%, rgba(17, 7, 31, 0) 100%)',
                filter: 'blur(34px)',
              }}
            />
          </motion.div>

          {/* Orbital ellipses expanding & tilting with scroll */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 860 280"
            style={
              reduced
                ? undefined
                : { scale: orbitScale, rotate: orbitRotate, opacity: orbOpacity }
            }
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <ellipse cx="430" cy="155" rx="410" ry="108" stroke="url(#orbitStroke)" strokeWidth="1" />
            <ellipse cx="430" cy="152" rx="340" ry="92" stroke="url(#orbitStroke)" strokeWidth="1" />
            <ellipse cx="430" cy="148" rx="265" ry="74" stroke="url(#orbitStroke)" strokeWidth="1" />
            <circle cx="95" cy="128" r="3" fill="#a362ff" opacity="0.7" />
            <circle cx="178" cy="212" r="2.5" fill="#d8b4fe" opacity="0.65" />
            <circle cx="672" cy="105" r="2.5" fill="#a362ff" opacity="0.75" />
            <circle cx="764" cy="178" r="3" fill="#d8b4fe" opacity="0.6" />
            <circle cx="585" cy="222" r="2" fill="#9857d3" opacity="0.8" />
            <circle cx="290" cy="86" r="2" fill="#9857d3" opacity="0.75" />
            <defs>
              <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#763cac" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#a362ff" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#763cac" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </motion.svg>

          {/* Central Glowing Sphere */}
          <motion.div
            style={
              reduced
                ? undefined
                : {
                    scale: orbScale,
                    y: orbY,
                    opacity: orbOpacity,
                    willChange: 'transform, opacity',
                  }
            }
            className="relative z-10 flex h-[156px] w-[156px] items-center justify-center rounded-full border border-[#c084fc]/40 bg-gradient-to-b from-[#3d1766] via-[#260c49] to-[#16062b] shadow-[0_0_60px_rgba(113,39,186,0.75),inset_0_0_24px_rgba(163,98,255,0.4)]"
          >
            <span className="font-['Preahvihear'] text-[46px] tracking-wide text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.7)]">
              SR
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
