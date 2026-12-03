import { createContext, useContext, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/* ── Scroll reveal: one timing for every section ─────────────────
   Fires once, when the element is 80px inside the viewport, and never
   replays on scroll-back. Fade + 10px rise, 350ms strong ease-out.
   (Reduced motion: MotionConfig in App.js drops the rise, keeps the fade.) */
export const EASE_OUT = [0.23, 1, 0.32, 1];

/* True when the page arrived as prerendered HTML (scripts/prerender.mjs): the
   hero is already on screen, so React must not hide it again to replay its
   entrance (that would also push LCP back). Evaluated at import time, before
   createRoot replaces the static markup. Scroll reveals further down still run. */
export const PRERENDERED =
  typeof document !== 'undefined' && !!document.getElementById('root')?.firstElementChild;

// Entrance animation for above-the-fold elements
export const introMotion = (delay = 0, from = { opacity: 0, y: 20 }, duration = 0.7) => ({
  initial: PRERENDERED ? false : from,
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration, delay },
});
export const REVEAL_IN_VIEW = { triggerOnce: true, rootMargin: '-80px' };
const REVEAL_Y = 10;
const REVEAL_DURATION = 0.35;

// For children of a section that is observed with useInView(REVEAL_IN_VIEW)
export const revealMotion = (inView, delay = 0) => ({
  initial: { opacity: 0, y: REVEAL_Y },
  animate: inView ? { opacity: 1, y: 0 } : {},
  transition: { duration: REVEAL_DURATION, ease: EASE_OUT, delay },
});

// Section headings (tag, title, subtitle) reveal 50% slower than the content
export const HEADING_SLOW = 1.5;
export const revealHeading = (inView, delay = 0) => ({
  ...revealMotion(inView, delay),
  transition: { duration: REVEAL_DURATION * HEADING_SLOW, ease: EASE_OUT, delay },
});

// For an element that observes itself (whileInView)
export const revealOnView = (delay = 0) => ({
  initial: { opacity: 0, y: REVEAL_Y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: REVEAL_DURATION, ease: EASE_OUT, delay },
});

export const isTouchDevice = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;

/* ── Section index marker: "02/08 ──── AMIT GARANTÁLUNK" ──────── */
// Each page sets how many numbered sections it has.
export const SectionTotal = createContext('08');

export const SectionTag = ({ children, className = '' }) => {
  // Draws itself in once, the first time it scrolls into view
  const [ref, shown] = useInView(REVEAL_IN_VIEW);
  const SECTION_TOTAL = useContext(SectionTotal);
  const [, index, label] = String(children).match(/^\s*(\d+)\s*\/\/\s*(.+)$/) || [null, null, String(children)];

  return (
    <span ref={ref} className={`section-tag ${className}`} data-shown={shown}>
      {index && (
        <span className="section-tag-index" aria-hidden="true">
          <span className="section-tag-num">{index}</span>
          <span className="section-tag-total">/{SECTION_TOTAL}</span>
        </span>
      )}
      {index && <span className="section-tag-line" aria-hidden="true" />}
      <span className="section-tag-label">{label}</span>
    </span>
  );
};

/* ── Word-by-word masked reveal ───────────────────────────────── */
export const RevealWords = ({ text, className = '', delay = 0, inView = true, stagger = 0.045, duration = 0.45 }) => {
  const words = String(text).split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="inline-block"
            // Prerendered: start from the `animate` value (shown in the hero,
            // still hidden-until-in-view for section headers)
            initial={PRERENDERED ? false : { y: '110%' }}
            animate={inView ? { y: 0 } : { y: '110%' }}
            transition={{ duration, ease: EASE_OUT, delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/* ── Standard section header ──────────────────────────────────── */
const WORD_STAGGER = 0.045 * HEADING_SLOW;
const WORD_DURATION = 0.45 * HEADING_SLOW;
export const SectionHeader = ({ tag, start, accent, subtitle, inView, align = 'center', testId, className = '' }) => {
  const centered = align === 'center';
  // Headers are always centred on mobile; `left` only applies from lg up.
  return (
    <div className={`text-center mx-auto ${centered ? '' : 'lg:text-left lg:mx-0'} max-w-3xl ${className}`}>
      <motion.div {...revealHeading(inView)}>
        <SectionTag>{tag}</SectionTag>
      </motion.div>
      <h2 className="text-headline font-bold mt-5" data-testid={testId}>
        <RevealWords text={start} inView={inView} delay={0.1} stagger={WORD_STAGGER} duration={WORD_DURATION} />{' '}
        <RevealWords
          text={accent}
          inView={inView}
          delay={0.1 + start.split(' ').length * WORD_STAGGER}
          stagger={WORD_STAGGER}
          duration={WORD_DURATION}
          className="gradient-text-animated"
        />
      </h2>
      {subtitle && (
        <motion.p
          {...revealHeading(inView, 0.3)}
          className={`text-fg-2 mt-5 text-lg mx-auto ${centered ? 'max-w-2xl' : 'max-w-xl lg:mx-0'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

/* ── Card with a cursor-following border + inner highlight ─────────── */
export const SpotlightCard = ({ className = '', children, ...rest }) => {
  const ref = useRef(null);
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={handleMove} className={`spotlight-card ${className}`} {...rest}>
      {children}
    </div>
  );
};

/* ── Magnetic wrapper (pulls toward the cursor) ───────────────── */
export const Magnetic = ({ children, strength = 0.35, className = '' }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  const handleMove = (e) => {
    if (isTouchDevice()) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* ── 3D tilt with glare ───────────────────────────────────────── */
export const TiltCard = ({ children, className = '', max = 10, glare = true, style }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const glareBg = useTransform(
    [gx, gy],
    ([px, py]) => `radial-gradient(circle at ${px}% ${py}%, rgb(var(--color-surface-rgb) / 0.14), transparent 55%)`
  );

  const handleMove = (e) => {
    if (reduce || isTouchDevice()) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div style={{ perspective: 1000, ...style }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
        className="relative h-full group/tilt"
      >
        {children}
        {glare && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300"
            style={{ background: glareBg }}
          />
        )}
      </motion.div>
    </div>
  );
};
