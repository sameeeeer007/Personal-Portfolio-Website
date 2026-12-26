import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function OrbitalGraphic() {
  return (
    <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[320px] sm:w-[320px]">
      {/* Soft purple halo behind orbital atom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[220px] w-[220px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 50%, rgba(139, 92, 246, 0.42) 0%, rgba(88, 28, 135, 0.18) 55%, rgba(17, 7, 31, 0) 100%)',
          filter: 'blur(26px)',
        }}
      />

      <svg
        viewBox="0 0 320 320"
        className="relative z-10 h-full w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#7127ba" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#11071f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orbitLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Faint crosshair guide lines */}
        <line x1="160" y1="22" x2="160" y2="298" stroke="#a78bfa" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="22" y1="160" x2="298" y2="160" stroke="#a78bfa" strokeOpacity="0.12" strokeWidth="1" />

        {/* Subtle dotted outer ring */}
        <circle
          cx="160"
          cy="160"
          r="128"
          stroke="#c4b5fd"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="2 7"
          className="orbit-spin-reverse origin-center"
          style={{ transformBox: 'view-box' }}
        />

        {/* Rotating elliptical orbits */}
        <g className="orbit-spin origin-center" style={{ transformBox: 'view-box' }}>
          <ellipse cx="160" cy="160" rx="126" ry="48" stroke="url(#orbitLine)" strokeWidth="1.2" />
          <ellipse
            cx="160"
            cy="160"
            rx="126"
            ry="48"
            stroke="url(#orbitLine)"
            strokeWidth="1.2"
            transform="rotate(60 160 160)"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="126"
            ry="48"
            stroke="url(#orbitLine)"
            strokeWidth="1.2"
            transform="rotate(-60 160 160)"
          />

          {/* Glowing orbital nodes */}
          <circle cx="286" cy="160" r="3.6" fill="#e9d5ff" />
          <circle cx="286" cy="160" r="8" fill="#a855f7" fillOpacity="0.35" />

          <circle cx="98" cy="108" r="3" fill="#c084fc" />
          <circle cx="98" cy="108" r="7" fill="#a855f7" fillOpacity="0.28" />

          <circle cx="204" cy="242" r="3" fill="#e9d5ff" />
          <circle cx="204" cy="242" r="6.5" fill="#7c3aed" fillOpacity="0.35" />

          <circle cx="116" cy="222" r="2.2" fill="#d8b4fe" fillOpacity="0.85" />
        </g>

        {/* Subtle outer sparkle dots */}
        <g fill="#d8b4fe" opacity="0.5">
          <path d="M276 80 L277 83 L280 84 L277 85 L276 88 L275 85 L272 84 L275 83 Z" />
          <path d="M50 232 L51 235 L54 236 L51 237 L50 240 L49 237 L46 236 L49 235 Z" />
          <path d="M262 254 L263 256 L265 257 L263 258 L262 260 L261 258 L259 257 L261 256 Z" />
          <circle cx="64" cy="90" r="1.4" />
        </g>

        {/* Concentric core rings */}
        <circle cx="160" cy="160" r="44" fill="url(#coreGlow)" />
        <circle cx="160" cy="160" r="34" stroke="#a78bfa" strokeOpacity="0.32" strokeWidth="1" />
        <circle cx="160" cy="160" r="22" stroke="#c4b5fd" strokeOpacity="0.45" strokeWidth="1" fill="rgba(26,11,46,0.65)" />

        {/* Crisp center 4-point star */}
        <path
          d="M160 144 C161.2 154.5, 165.5 158.8, 176 160 C165.5 161.2, 161.2 165.5, 160 176 C158.8 165.5, 154.5 161.2, 144 160 C154.5 158.8, 158.8 154.5, 160 144 Z"
          fill="#f5f3ff"
        />
      </svg>
    </div>
  );
}

export default function Hero() {
  const { hero } = portfolioData;
  const reduced = useReducedMotion();

  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);

  // Stage 1: Three-part horizontal composition with scroll-linked depth
  const s1 = useScroll({
    target: stage1Ref,
    offset: ['start start', 'end start'],
  });
  const s1LeftX = useTransform(s1.scrollYProgress, [0, 1], [0, -48]);
  const s1LeftY = useTransform(s1.scrollYProgress, [0, 1], [0, -44]);
  const s1LeftOpacity = useTransform(s1.scrollYProgress, [0, 0.65, 1], [1, 0.85, 0.08]);

  const s1GlowScale = useTransform(s1.scrollYProgress, [0, 1], [1, 1.38]);
  const s1GlowOpacity = useTransform(s1.scrollYProgress, [0, 0.75, 1], [0.88, 0.55, 0.08]);
  const s1MemojiY = useTransform(s1.scrollYProgress, [0, 1], [0, -68]);
  const s1MemojiScale = useTransform(s1.scrollYProgress, [0, 0.65, 1], [1, 1.07, 0.86]);
  const s1MemojiOpacity = useTransform(s1.scrollYProgress, [0, 0.6, 1], [1, 0.88, 0.08]);
  const s1GreetingY = useTransform(s1.scrollYProgress, [0, 1], [0, -52]);
  const s1ArrowOpacity = useTransform(s1.scrollYProgress, [0, 0.55, 1], [0.95, 0.45, 0]);

  const s1RightX = useTransform(s1.scrollYProgress, [0, 1], [0, 48]);
  const s1RightScale = useTransform(s1.scrollYProgress, [0, 0.7, 1], [1, 1.08, 0.88]);
  const s1RightOpacity = useTransform(s1.scrollYProgress, [0, 0.65, 1], [1, 0.85, 0.08]);

  // Stage 2: Eyebrow, opposing headline lines, oval & tagline converge on scroll
  const s2 = useScroll({
    target: stage2Ref,
    offset: ['start end', 'end start'],
  });
  const s2EyebrowY = useTransform(s2.scrollYProgress, [0, 0.45, 1], [54, 0, -40]);
  const s2EyebrowOpacity = useTransform(s2.scrollYProgress, [0, 0.28, 0.75, 1], [0, 1, 1, 0.12]);
  const s2Line1X = useTransform(s2.scrollYProgress, [0, 0.42, 1], [-58, 0, 26]);
  const s2Line2X = useTransform(s2.scrollYProgress, [0, 0.42, 1], [58, 0, -26]);
  const s2HeadlineScale = useTransform(s2.scrollYProgress, [0, 0.35, 0.72, 1], [0.92, 1, 1, 0.94]);
  const s2HeadlineOpacity = useTransform(s2.scrollYProgress, [0, 0.28, 0.76, 1], [0.05, 1, 1, 0.12]);
  const s2OvalScale = useTransform(s2.scrollYProgress, [0.15, 0.48, 0.85], [0.8, 1, 1.08]);
  const s2OvalRotate = useTransform(s2.scrollYProgress, [0.15, 0.48, 1], [-10, -3, 3]);
  const s2CaptionY = useTransform(s2.scrollYProgress, [0, 0.48, 1], [48, 0, -24]);
  const s2CaptionOpacity = useTransform(s2.scrollYProgress, [0, 0.34, 0.78, 1], [0, 0.85, 0.85, 0.1]);

  // Stage 3: Role headline, institute line & bio lines glide with depth
  const s3 = useScroll({
    target: stage3Ref,
    offset: ['start end', 'end start'],
  });
  const s3RoleY = useTransform(s3.scrollYProgress, [0, 0.35, 0.75, 1], [60, 0, 0, -40]);
  const s3RoleScale = useTransform(s3.scrollYProgress, [0, 0.35, 0.75, 1], [0.94, 1, 1, 0.96]);
  const s3RoleOpacity = useTransform(s3.scrollYProgress, [0, 0.26, 0.78, 1], [0.08, 1, 1, 0.12]);
  const s3SubY = useTransform(s3.scrollYProgress, [0, 0.38, 0.78, 1], [76, 0, 0, -28]);
  const s3SubOpacity = useTransform(s3.scrollYProgress, [0, 0.3, 0.78, 1], [0, 1, 1, 0.12]);
  const s3BioY = useTransform(s3.scrollYProgress, [0, 0.42, 0.8, 1], [86, 0, 0, -22]);
  const s3BioOpacity = useTransform(s3.scrollYProgress, [0, 0.34, 0.82, 1], [0, 1, 1, 0.14]);

  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1260px] px-6 sm:px-8"
    >
      {/* Stage 1: Balanced 3-part Hero Composition */}
      <div
        ref={stage1Ref}
        className="relative grid min-h-screen grid-cols-1 items-center gap-12 pt-28 pb-16 lg:grid-cols-12 lg:gap-6"
      >
        {/* Left Column: Eyebrow, Headline, Subtext & CTA */}
        <motion.div
          style={
            reduced
              ? undefined
              : {
                x: s1LeftX,
                y: s1LeftY,
                opacity: s1LeftOpacity,
                willChange: 'transform, opacity',
              }
          }
          className="relative z-10 flex flex-col items-start lg:col-span-4"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-6 bg-[#9857d3]/80" aria-hidden="true" />
            <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b4aec8]">
              Personal Portfolio
            </span>
          </div>

          <h1 className="font-['Plus_Jakarta_Sans'] text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-[56px]">
            <span className="block">Turning data into</span>
            <span className="block text-[#b784ff]">intelligence.</span>
          </h1>

          <p className="mt-5 max-w-[300px] font-['Poppins'] text-[15px] leading-[1.6] text-white/60">
            Exploring AI, building intelligent systems and solving real-world problems.
          </p>

          <a
            href="#projects"
            className="group mt-7 inline-flex items-center gap-2 rounded-[10px] border border-[#d8b4fe]/45 bg-[#be95ff] px-5 py-2.5 font-['Plus_Jakarta_Sans'] text-[13px] font-bold tracking-[0.01em] text-[#150726] shadow-[0_8px_28px_rgba(163,98,255,0.38),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ccaaff] hover:shadow-[0_12px_34px_rgba(163,98,255,0.52)]"
          >
            <span>Explore my work</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        {/* Center Column: Memoji, Purple Glow, Greeting & Arrow pointing to top of head */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-4">
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scale: s1GlowScale, opacity: s1GlowOpacity }}
            className="ambient-glow left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 opacity-90"
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Greeting + curved arrow pointing down-left toward top of Memoji head */}
            <motion.div
              style={
                reduced
                  ? undefined
                  : { y: s1GreetingY, opacity: s1MemojiOpacity }
              }
              className="relative mb-2 flex items-center translate-x-6 sm:translate-x-14"
            >
              <p className="font-['Preahvihear'] text-[18px] tracking-[-0.02em] text-white sm:text-[20px] translate-x-4">
                {hero.greetingPrefix}{' '}
                <span className="text-[#a362ff]">{hero.name}</span>
              </p>

              {/* Curved arrow pointing from left of greeting inward toward the Memoji's head */}
              <motion.svg
                viewBox="0 0 88 80"
                fill="none"
                aria-hidden="true"
                style={reduced ? undefined : { opacity: s1ArrowOpacity }}
                className="pointer-events-none absolute -left-[62px] top-[12px] h-[74px] w-[82px]"
              >
                <path
                  d="M72 10 C22 14, 10 44, 46 64"
                  stroke="#e9d5ff"
                  strokeOpacity="0.68"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  d="M35 65 L47 64.5 L42 53"
                  stroke="#e9d5ff"
                  strokeOpacity="0.68"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.div>

            {/* Memoji + Purple Halo */}
            <motion.div
              style={
                reduced
                  ? undefined
                  : {
                    y: s1MemojiY,
                    scale: s1MemojiScale,
                    opacity: s1MemojiOpacity,
                    willChange: 'transform, opacity',
                  }
              }
              className="relative flex h-[280px] w-[280px] shrink-0 items-center justify-center sm:h-[310px] sm:w-[310px]"
            >
              <img
                src="/assets/hero-glow.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
              <img
                src="/assets/memoji.png"
                alt="Stylized developer memoji avatar"
                className="relative z-10 h-[238px] w-[176px] -translate-y-1 object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:h-[260px] sm:w-[194px]"
              />
            </motion.div>
          </div>
        </div>

        {/* Right Column: Animated Orbital Atom Graphic */}
        <motion.div
          style={
            reduced
              ? undefined
              : {
                x: s1RightX,
                scale: s1RightScale,
                opacity: s1RightOpacity,
                willChange: 'transform, opacity',
              }
          }
          className="relative z-10 flex items-center justify-center lg:col-span-4"
        >
          <OrbitalGraphic />
        </motion.div>
      </div>

      {/* Stage 2: Headline & tagline with opposing horizontal parallax */}
      <div
        ref={stage2Ref}
        className="relative z-10 flex flex-col items-center py-28 text-center md:py-36"
      >
        <motion.p
          style={
            reduced
              ? undefined
              : { y: s2EyebrowY, opacity: s2EyebrowOpacity, willChange: 'transform, opacity' }
          }
          className="mb-3 font-['Preahvihear'] text-[17px] tracking-[0.02em] text-white underline underline-offset-4 decoration-white/60 sm:text-[18px]"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h2
          style={
            reduced
              ? undefined
              : { scale: s2HeadlineScale, opacity: s2HeadlineOpacity, willChange: 'transform, opacity' }
          }
          className="font-['Preahvihear'] text-[38px] leading-[1.2] tracking-[0.01em] text-white sm:text-[50px] md:text-[56px]"
        >
          <motion.span
            style={reduced ? undefined : { x: s2Line1X }}
            className="block"
          >
            {hero.headlineLine1}
          </motion.span>
          <motion.span
            style={reduced ? undefined : { x: s2Line2X }}
            className="mt-1 block"
          >
            {hero.headlinePrefix}{' '}
            <span className="relative inline-block text-[#9857d3]">
              {hero.headlineHighlight}
              <motion.img
                src="/assets/hero-oval.svg"
                alt=""
                aria-hidden="true"
                style={reduced ? undefined : { scale: s2OvalScale, rotate: s2OvalRotate }}
                className="pointer-events-none absolute -inset-x-6 -inset-y-2 h-[calc(100%+18px)] w-[calc(100%+48px)] max-w-none opacity-90"
              />
            </span>
            {hero.headlineSuffix}
          </motion.span>
        </motion.h2>

        <motion.p
          style={
            reduced
              ? undefined
              : { y: s2CaptionY, opacity: s2CaptionOpacity, willChange: 'transform, opacity' }
          }
          className="mt-6 font-['Preahvihear'] text-[13px] tracking-[0.02em] text-white/70 sm:text-[14px]"
        >
          {hero.subCaption}
        </motion.p>
      </div>

      {/* Stage 3: Role headline & bio with layered vertical parallax */}
      <div
        ref={stage3Ref}
        className="relative z-10 mx-auto max-w-[920px] pt-20 pb-24 md:pt-28 md:pb-28"
      >
        <motion.h2
          style={
            reduced
              ? undefined
              : {
                y: s3RoleY,
                scale: s3RoleScale,
                opacity: s3RoleOpacity,
                transformOrigin: 'left center',
                willChange: 'transform, opacity',
              }
          }
          className="font-['Preahvihear'] text-[36px] leading-[1.2] tracking-[0.015em] text-white sm:text-[46px]"
        >
          {hero.roleHeadline}
          <span
            aria-hidden="true"
            className="ml-1 inline-block animate-pulse font-light text-[#a362ff]"
          >
            |
          </span>
        </motion.h2>

        <motion.p
          style={
            reduced
              ? undefined
              : { y: s3SubY, opacity: s3SubOpacity, willChange: 'transform, opacity' }
          }
          className="mt-3 flex flex-wrap items-center gap-2 font-['Preahvihear'] text-[18px] tracking-[0.015em] text-white/95 sm:text-[20px]"
        >
          <span>{hero.designationPrefix}</span>
          <span className="text-[#a362ff]">{hero.institute}</span>
          <span className="glass-chip ml-2 inline-flex items-center rounded-full px-3.5 py-1 font-['Poppins'] text-[12px] font-medium tracking-[0.04em] text-[#ccd6f6]">
            {hero.cgpa}
          </span>
        </motion.p>

        <motion.div
          style={
            reduced
              ? undefined
              : { y: s3BioY, opacity: s3BioOpacity, willChange: 'transform, opacity' }
          }
          className="mt-12 space-y-2 font-['Preahvihear'] text-[18px] leading-[1.7] tracking-[0.015em] text-white/90 sm:text-[20px]"
        >
          {hero.bio.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
