import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  TrendingUp,
  Music,
  Github,
  ExternalLink,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  'shield-check': ShieldCheck,
  'trending-up': TrendingUp,
  music: Music,
};

function ProjectRow({ project, isReversed }) {
  const rowRef = useRef(null);
  const reduced = useReducedMotion();
  const Icon = iconMap[project.iconKey] || ShieldCheck;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  // Opposing horizontal & depth parallax between card column and emblem panel
  const textX = useTransform(
    scrollYProgress,
    [0, 0.36, 0.72, 1],
    isReversed ? [46, 0, 0, 24] : [-46, 0, 0, -24]
  );
  const textY = useTransform(scrollYProgress, [0, 0.36, 0.72, 1], [48, 0, 0, -28]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], [0.1, 1, 1, 0.14]);

  const panelX = useTransform(
    scrollYProgress,
    [0, 0.36, 0.72, 1],
    isReversed ? [-38, 0, 0, -18] : [38, 0, 0, 18]
  );
  const panelScale = useTransform(scrollYProgress, [0, 0.36, 0.72, 1], [0.89, 1, 1, 0.93]);
  const panelOpacity = useTransform(scrollYProgress, [0, 0.22, 0.8, 1], [0.14, 1, 1, 0.16]);

  const ringRotate = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const coreY = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -24]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.18, 0.88]);

  return (
    <article
      ref={rowRef}
      className="relative grid grid-cols-12 items-center"
    >
      {/* Ambient purple glow behind project visual */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { scale: glowScale }}
        className={`ambient-glow top-1/2 h-[420px] w-[420px] -translate-y-1/2 opacity-60 ${isReversed ? 'left-[4%]' : 'right-[4%]'
          }`}
      />

      {/* Text & Glass Card Column (7 cols, overlapping visual panel) */}
      <motion.div
        style={
          reduced
            ? undefined
            : {
              x: textX,
              y: textY,
              opacity: textOpacity,
              willChange: 'transform, opacity',
            }
        }
        className={`relative z-20 col-span-7 ${isReversed ? 'order-2 text-right' : 'order-1 text-left'
          }`}
      >
        <p className="font-['Poppins'] text-[15px] font-semibold tracking-[0.02em] text-[#9857d3]">
          {project.category}
        </p>
        <div
          className={`mt-1 flex flex-wrap items-center gap-3 ${isReversed ? 'justify-end' : 'justify-start'
            }`}
        >
          <h3 className="font-['Poppins'] text-[30px] font-semibold leading-[1.2] tracking-[0.01em] text-[#ccd6f6]">
            {project.title}
          </h3>
          {project.badge && (
            <span className="glass-chip rounded-full px-3.5 py-1 font-['Poppins'] text-[12px] font-medium tracking-[0.01em] text-[#d8b4fe]">
              {project.badge}
            </span>
          )}
        </div>

        <div
          className={`project-glass-card mt-6 rounded-[14px] px-7 py-6 shadow-[0_14px_40px_rgba(0,0,0,0.28)] ${isReversed ? '-ml-16' : '-mr-16'
            }`}
        >
          <p className="font-['Poppins'] text-[15px] font-medium leading-[1.68] text-[#ccd6f6]">
            {project.descriptionParts
              ? project.descriptionParts.map((part, idx) =>
                typeof part === 'string' ? (
                  part
                ) : (
                  <span key={idx} className="font-semibold text-[#b784ff]">
                    {part.highlight}
                  </span>
                )
              )
              : project.description}
          </p>
        </div>

        {/* Tags & Link Icons */}
        <div
          className={`mt-5 flex flex-wrap items-center gap-3 ${isReversed ? 'justify-end' : 'justify-start'
            }`}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="glass-chip rounded-md px-2.5 py-1 font-['Poppins'] text-[11px] font-medium text-[#ccd6f6]/85"
            >
              {tag}
            </span>
          ))}

          <div
            className={`flex items-center gap-3 ${isReversed ? 'mr-3' : 'ml-3'
              }`}
          >
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="text-white/80 transition-colors hover:text-[#a362ff]"
              >
                <Github className="h-[19px] w-[19px]" />
              </a>
            ) : (
              <span
                title="GitHub link to be added"
                className="cursor-default text-white/30"
              >
                <Github className="h-[19px] w-[19px]" />
              </span>
            )}

            {!project.hideDemoLink &&
              (project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="text-white/80 transition-colors hover:text-[#a362ff]"
                >
                  <ExternalLink className="h-[19px] w-[19px]" />
                </a>
              ) : (
                <span
                  title="Live link to be added"
                  className="cursor-default text-white/30"
                >
                  <ExternalLink className="h-[19px] w-[19px]" />
                </span>
              ))}
          </div>
        </div>
      </motion.div>

      {/* Unique Emblem Panel Column (5 cols, replacing screenshots) */}
      <motion.div
        style={
          reduced
            ? undefined
            : {
              x: panelX,
              scale: panelScale,
              opacity: panelOpacity,
              willChange: 'transform, opacity',
            }
        }
        className={`relative z-10 col-span-5 ${isReversed ? 'order-1' : 'order-2'
          }`}
      >
        <div className="glass-panel group relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-[14px]">
          {/* Subtle geometric grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(163,98,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,98,255,0.22) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />

          {/* Ambient center orb */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[210px] w-[210px] rounded-full bg-[#7127ba]/35 blur-[55px] transition-transform duration-500 group-hover:scale-110"
          />

          {/* Concentric rings linked to scroll rotation */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[210px] w-[210px] rounded-full border border-[#a362ff]/20"
          />
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { rotate: ringRotate }}
            className="pointer-events-none absolute h-[150px] w-[150px] rounded-full border border-dashed border-[#a362ff]/35"
          />

          {/* Emblem Core or Custom Project Image with vertical parallax */}
          <motion.div
            style={reduced ? undefined : { y: coreY }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            {project.visualImage ? (
              <img
                src={project.visualImage}
                alt={project.visualAlt || project.title}
                className="h-[155px] w-[155px] rounded-[24px] object-contain mix-blend-lighten transition-transform duration-300 group-hover:-translate-y-1"
              />
            ) : (
              <>
                <div className="relative flex h-[92px] w-[92px] items-center justify-center rounded-[22px] border border-[#a362ff]/45 bg-gradient-to-br from-[#38126d] via-[#1f0a3a] to-[#130428] shadow-[0_0_40px_rgba(113,39,186,0.65)] transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon className="h-10 w-10 text-[#d8b4fe]" strokeWidth={1.65} />
                  <span className="absolute -bottom-2 -right-2 rounded-md border border-[#a362ff]/50 bg-[#11071f] px-1.5 py-0.5 font-['Plus_Jakarta_Sans'] text-[10px] font-bold tracking-wider text-[#a362ff]">
                    {project.shortMark}
                  </span>
                </div>

                <span className="rounded-full border border-[#a362ff]/25 bg-[#11071f]/80 px-4 py-1 font-['Poppins'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#ccd6f6]/85">
                  {project.emblemLabel}
                </span>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>
    </article>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const headingRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start end', 'end start'],
  });
  const headingY = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], [44, 0, 0, -24]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.28, 0.82, 1], [0.08, 1, 1, 0.2]);

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-[1170px] px-8 pt-24 pb-20"
    >
      <motion.h2
        ref={headingRef}
        style={
          reduced
            ? undefined
            : { y: headingY, opacity: headingOpacity, willChange: 'transform, opacity' }
        }
        className="relative z-10 mb-16 font-['Preahvihear'] text-[40px] tracking-[0.02em] text-white"
      >
        {projects.sectionTitle}
      </motion.h2>

      <div className="relative z-10 space-y-28">
        {projects.items.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            isReversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
