import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Code2,
  BrainCircuit,
  Sparkles,
  Database,
  TrendingUp,
  Layers,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  code: Code2,
  brain: BrainCircuit,
  sparkles: Sparkles,
  database: Database,
  chart: TrendingUp,
  layers: Layers,
};

function SkillCategoryCard({ category, reduced }) {
  const cardRef = useRef(null);
  const Icon = iconMap[category.iconKey] || Code2;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const cardScale = useTransform(scrollYProgress, [0, 0.3, 0.78, 1], [0.94, 1, 1, 0.95]);
  const cardY = useTransform(scrollYProgress, [0, 0.3, 0.78, 1], [46, 0, 0, -26]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.22, 0.82, 1], [0.14, 1, 1, 0.16]);
  const topBarScaleX = useTransform(scrollYProgress, [0.08, 0.42, 0.88], [0.2, 1, 0.35]);

  return (
    <motion.article
      ref={cardRef}
      style={
        reduced
          ? undefined
          : {
            scale: cardScale,
            y: cardY,
            opacity: cardOpacity,
          }
      }
      className="exp-card-surface group relative overflow-hidden rounded-[16px] border border-[#4f228d]/45 px-8 py-7 transition-colors duration-300 hover:border-[#9857d3]/60"
    >
      {/* Signature glossy top glowing accent strip linked to scroll */}
      <motion.div
        aria-hidden="true"
        style={
          reduced
            ? undefined
            : { scaleX: topBarScaleX, transformOrigin: 'center center' }
        }
        className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-[#2c1250] via-[#693b93] to-[#2c1250]"
      />
      {/* Subtle top-edge specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      {/* Soft ambient purple corner glow (gradient, no live blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full transition-opacity duration-500 group-hover:opacity-90"
        style={{
          background:
            'radial-gradient(circle at center, rgba(113, 39, 186, 0.24) 0%, rgba(113, 39, 186, 0.07) 48%, rgba(17, 7, 31, 0) 75%)',
        }}
      />

      <div className="relative">
        {/* Title row with icon */}
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 shrink-0 text-[#a362ff]" strokeWidth={1.9} />
          <h3 className="font-['Poppins'] text-[20px] font-semibold tracking-[0.01em] text-white sm:text-[21px]">
            {category.title}
          </h3>
        </div>

        {/* Skill pills */}
        <div className="mt-4 flex flex-wrap gap-2.5">
          {category.items.map((skill) => (
            <span
              key={skill}
              className="glass-chip rounded-full border-[#9857d3]/35 bg-[#4f228d]/30 px-4 py-1.5 font-['Poppins'] text-[13px] font-medium text-[#d8b4fe] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#a362ff]/70 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Category description */}
        <p className="mt-4 font-['Poppins'] text-[14px] leading-[1.6] text-[#ccd6f6]/80">
          {category.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function Skills() {
  const { skills } = portfolioData;
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const taglineY = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [40, 0, 0, -24]);
  const taglineOpacity = useTransform(scrollYProgress, [0, 0.14, 0.88, 1], [0.1, 1, 1, 0.16]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.12, 0.9]);
  const glowY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative mx-auto max-w-[1170px] px-8 pt-28 pb-24"
    >
      {/* Ambient glow */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { scale: glowScale, y: glowY }}
        className="ambient-glow left-1/2 top-[120px] h-[540px] w-[620px] -translate-x-1/2 opacity-40"
      />

      {/* Existing Tagline kept unchanged */}
      <motion.div
        style={
          reduced
            ? undefined
            : { y: taglineY, opacity: taglineOpacity }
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

      {/* Glossy Categorized Skill Cards */}
      <div className="relative z-10 mx-auto mt-14 max-w-[1040px] space-y-6">
        {skills.categories.map((category) => (
          <SkillCategoryCard
            key={category.id}
            category={category}
            reduced={reduced}
          />
        ))}
      </div>
    </section>
  );
}
