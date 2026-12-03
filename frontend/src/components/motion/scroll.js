import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/* ── Shared scroll-motion primitives ─────────────────────────────
   Everything here animates transform/opacity only, follows native scroll
   (no scroll-jacking) and collapses to a static state under
   prefers-reduced-motion. Parallax is ~40% as strong below lg. */

export const isSmallScreen = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches;

// How much of a parallax distance to use on this device / motion setting
export const useMotionScale = () => {
  const reduce = useReducedMotion();
  if (reduce) return 0;
  return isSmallScreen() ? 0.4 : 1;
};

/* An element drifts from +distance to -distance px while it crosses the
   viewport. Returns [ref, y, progress]. */
export const useParallax = (distance = 60, offset = ['start end', 'end start']) => {
  const ref = useRef(null);
  const k = useMotionScale();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [distance * k, -distance * k]);
  return [ref, y, scrollYProgress];
};

/* Wrapper that moves its children at a different speed than the page */
export const Parallax = ({ distance = 40, className = '', children, as = 'div', ...rest }) => {
  const [ref, y] = useParallax(distance);
  const Tag = motion[as];
  return (
    <Tag ref={ref} style={{ y }} className={className} {...rest}>
      {children}
    </Tag>
  );
};

/* Soft teal / coral light pools behind dark panels. They drift in opposite
   directions with scroll, so the panel reads as having depth. Pure radial
   gradients (no blur filter) keep it cheap to composite. */
export const GlowField = ({ tone = 'both', strength = 1, className = '' }) => {
  const ref = useRef(null);
  const k = useMotionScale();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], [140 * k, -140 * k]);
  const yB = useTransform(scrollYProgress, [0, 1], [-90 * k, 90 * k]);
  const xA = useTransform(scrollYProgress, [0, 1], [-40 * k, 40 * k]);
  return (
    <div ref={ref} aria-hidden="true" className={`glow-field pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {tone !== 'teal' && (
        <motion.div
          style={{ y: yA, x: xA, opacity: 0.9 * strength }}
          className="glow-pool glow-pool--coral absolute -right-[12%] -top-[18%] h-[620px] w-[620px]"
        />
      )}
      {tone !== 'coral' && (
        <motion.div
          style={{ y: yB, opacity: strength }}
          className="glow-pool glow-pool--teal absolute -bottom-[25%] -left-[15%] h-[720px] w-[720px]"
        />
      )}
    </div>
  );
};
