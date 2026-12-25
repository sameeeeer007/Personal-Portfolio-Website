import { useEffect, useRef } from 'react';

/**
 * Global soft purple spotlight that smoothly follows the user's pointer.
 * - Uses CSS custom properties + requestAnimationFrame (zero React re-renders).
 * - Fixed overlay with pointer-events-none so clicks and text selection work normally.
 * - Automatically disabled on touch-only devices and when prefers-reduced-motion is set.
 * - Fades out smoothly when the cursor leaves the viewport.
 */
export default function CursorSpotlight() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let visible = false;
    let rafId = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      el.style.setProperty('--spot-x', `${currentX.toFixed(1)}px`);
      el.style.setProperty('--spot-y', `${currentY.toFixed(1)}px`);
      rafId = window.requestAnimationFrame(render);
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-300"
      style={{
        mixBlendMode: 'screen',
        background:
          'radial-gradient(460px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(163, 98, 255, 0.22) 0%, rgba(113, 39, 186, 0.11) 34%, rgba(50, 15, 133, 0.04) 58%, rgba(17, 7, 31, 0) 78%)',
        willChange: 'background, opacity',
      }}
    />
  );
}
