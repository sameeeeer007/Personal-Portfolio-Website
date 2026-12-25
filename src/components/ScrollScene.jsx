import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Reusable scroll-linked scene transition.
 *
 * Links scale, vertical parallax, and opacity directly to scroll progress:
 * - Stops immediately when the user stops scrolling.
 * - Reverses naturally when scrolling back up.
 * - Keeps the middle band fully crisp and readable (especially for tall sections).
 * - Respects prefers-reduced-motion.
 */
export default function ScrollScene({
  children,
  className = '',
  isFirst = false,
  isLast = false,
  isTall = false,
  sticky = false,
}) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // For the first section, measure as it leaves the viewport downward.
  // For the last section, measure as it enters up to fully resting at the bottom.
  // For middle sections, measure full travel from entering bottom to exiting top.
  const offset = isFirst
    ? ['start start', 'end start']
    : isLast
      ? ['start end', 'end end']
      : ['start end', 'end start'];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });

  // Define input/output keyframes per scene role
  const enterEnd = isTall ? 0.14 : 0.28;
  const exitStart = isTall ? 0.84 : 0.7;

  const scaleRange = isFirst
    ? [0, 0.25, 1]
    : isLast
      ? [0, 0.7, 1]
      : [0, enterEnd, exitStart, 1];
  const scaleValues = isFirst
    ? [1, 0.99, 0.88]
    : isLast
      ? [0.94, 1, 1]
      : [0.94, 1, 1, 0.9];

  const opacityValues = isFirst
    ? [1, 0.96, 0.12]
    : isLast
      ? [0.18, 1, 1]
      : [0.16, 1, 1, 0.12];

  const yValues = isFirst
    ? [0, -6, -54]
    : isLast
      ? [56, 0, 0]
      : [56, 0, 0, -48];

  const scale = useTransform(scrollYProgress, scaleRange, scaleValues);
  const opacity = useTransform(scrollYProgress, scaleRange, opacityValues);
  const y = useTransform(scrollYProgress, scaleRange, yValues);

  if (prefersReducedMotion) {
    return (
      <div ref={containerRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <motion.div
        style={{
          scale,
          opacity,
          y,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
        }}
        className={sticky ? 'sticky top-[88px]' : ''}
      >
        {children}
      </motion.div>
    </div>
  );
}
