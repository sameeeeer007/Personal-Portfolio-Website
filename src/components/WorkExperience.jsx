import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function WorkExperience() {
  const { experience } = portfolioData;
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.82, 1.15, 0.9]);
  const glowY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const headingY = useTransform(scrollYProgress, [0, 0.35, 0.78, 1], [46, 0, 0, -28]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.25, 0.78, 1], [0.08, 1, 1, 0.14]);
  const cardScale = useTransform(scrollYProgress, [0, 0.34, 0.74, 1], [0.9, 1, 1, 0.92]);
  const cardY = useTransform(scrollYProgress, [0, 0.34, 0.74, 1], [64, 0, 0, -34]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.26, 0.78, 1], [0.12, 1, 1, 0.14]);
  const topBarScaleX = useTransform(scrollYProgress, [0.1, 0.45, 0.85], [0.2, 1, 0.35]);
  const iconY = useTransform(scrollYProgress, [0, 0.42, 0.85, 1], [28, 0, -6, -24]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative mx-auto max-w-[1170px] px-8 pt-24 pb-20"
    >
      {/* Ambient glow with depth drift */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { scale: glowScale, y: glowY }}
        className="ambient-glow left-1/2 top-[20px] h-[520px] w-[560px] -translate-x-1/2 opacity-55"
      />

      <motion.h2
        style={
          reduced
            ? undefined
            : { y: headingY, opacity: headingOpacity }
        }
        className="relative z-10 font-['Preahvihear'] text-[40px] tracking-[0.02em] text-white"
      >
        {experience.sectionTitle}
      </motion.h2>

      <div className="relative z-10 mt-10">
        {experience.items.map((item) => (
          <motion.article
            key={item.company}
            style={
              reduced
                ? undefined
                : {
                  scale: cardScale,
                  y: cardY,
                  opacity: cardOpacity,
                }
            }
            className="exp-card-surface group relative overflow-hidden rounded-[16px] border border-[#4f228d]/45 p-10 transition-colors duration-300 hover:border-[#9857d3]/60"
          >
            {/* Signature Figma top glowing accent strip linked to scroll */}
            <motion.div
              aria-hidden="true"
              style={
                reduced
                  ? undefined
                  : { scaleX: topBarScaleX, transformOrigin: 'center center' }
              }
              className="absolute inset-x-0 top-0 h-[5px] bg-gradient-to-r from-[#2c1250] via-[#693b93] to-[#2c1250]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full transition-opacity duration-500 group-hover:opacity-90"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(113, 39, 186, 0.28) 0%, rgba(113, 39, 186, 0.08) 48%, rgba(17, 7, 31, 0) 75%)',
              }}
            />

            <div className="relative">
              {/* Header row: icon + company/role/subtitle */}
              <div className="flex items-center gap-6">
                {/* Clean icon badge with independent parallax */}
                <motion.div
                  style={reduced ? undefined : { y: iconY }}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[14px] border border-[#9857d3]/35 bg-[#1a0b2e]/90 text-[#a362ff] shadow-[0_0_24px_rgba(113,39,186,0.35)]"
                >
                  <Briefcase className="h-7 w-7" strokeWidth={1.75} />
                </motion.div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-['Poppins'] text-[28px] font-semibold tracking-[0.01em] text-white">
                      {item.company}
                    </h3>
                    <span className="rounded-full border border-[#9857d3]/40 bg-[#4f228d]/35 px-3 py-0.5 font-['Poppins'] text-[12px] font-medium text-[#e9d5ff]">
                      {item.role}
                    </span>
                  </div>
                  {item.subtitle && (
                    <p className="mt-1 font-['Poppins'] text-[14px] text-[#ccd6f6]/70">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Subtle divider line */}
              <div
                aria-hidden="true"
                className="my-7 h-px w-full bg-white/10"
              />

              {/* Headline */}
              {item.headline && (
                <h4 className="font-['Poppins'] text-[22px] font-semibold tracking-[0.01em] text-white">
                  {item.headline}
                </h4>
              )}

              {/* Body paragraphs */}
              <div className="mt-4 max-w-[820px] space-y-5 font-['Poppins'] text-[15px] leading-[1.75] text-[#ccd6f6]/90">
                {item.paragraphs?.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                {item.closingPrefix && (
                  <p>
                    {item.closingPrefix}
                    <span className="font-semibold text-[#b784ff]">
                      {item.closingHighlight}
                    </span>
                  </p>
                )}
              </div>

              {/* Tags */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-chip rounded-md px-3.5 py-1.5 font-['Poppins'] text-[12px] font-medium text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
