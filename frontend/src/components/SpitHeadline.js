import { Fragment, useLayoutEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

/* ── Home hero headline that the cube "spits out" ──────────────────────
   FLIP intro, once per page load: every word sits at its final place in the
   DOM (same markup and classes as RevealWords, so the end state is identical
   and the prerendered HTML shows the finished title). On mount each word is
   moved – with a transform only – into the centre of the cube, tiny, faint
   and tilted, then flies back in a slightly curved, springy path (x and y use
   different easings). No layout shift; nothing replays on resize or language
   change. Reduced motion: no flight. Cube hidden/off-screen: simple staggered
   fade/slide-up. A faint flash in the cube marks each word leaving it. */

let played = false; // once per page load, not per mount (language switch remounts)

const words = (text) => String(text).split(' ');

const Words = ({ text, className = '' }) => {
  const list = words(text);
  return (
    <span className={className}>
      {/* the space sits between the word boxes: a trailing space inside an
          inline-block collapses, which glued words together when they shared a line */}
      {list.map((word, i) => (
        <Fragment key={i}>
          <span className="inline-block align-bottom pb-[0.12em] -mb-[0.12em]">
            <span className="inline-block" data-spit aria-hidden="true">
              {word}
            </span>
          </span>
          {i < list.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
};

const flash = (host, x, y, delay) => {
  const dot = document.createElement('span');
  dot.setAttribute('aria-hidden', 'true');
  dot.style.cssText = `position:absolute;left:${x - 60}px;top:${y - 60}px;width:120px;height:120px;border-radius:9999px;pointer-events:none;opacity:0;background:radial-gradient(closest-side, rgb(var(--color-accent-rgb) / 0.55), rgb(var(--color-accent-rgb) / 0.12) 55%, transparent);z-index:1;`;
  host.appendChild(dot);
  animate(dot, { opacity: [0, 0.9, 0], scale: [0.6, 1.25, 1.5] }, { duration: 1.1, delay, ease: 'easeOut' }).then(() => dot.remove());
};

export const SpitHeadline = ({ start, accent, accentClassName, className, testId, sourceSelector }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (played) return;
    played = true;
    const h1 = ref.current;
    if (!h1 || reduce) return;
    const els = [...h1.querySelectorAll('[data-spit]')];
    const section = h1.closest('section');
    const cube = section?.querySelector(sourceSelector)?.getBoundingClientRect();
    const visible = cube && cube.width > 0 && cube.bottom > 0 && cube.top < window.innerHeight && cube.right > 0 && cube.left < window.innerWidth;
    const STAGGER = 0.2;

    if (!visible) {
      // no cube on screen: plain staggered fade / slide-up
      els.forEach((el, i) => {
        el.style.opacity = '0';
        animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 1, delay: 0.1 + i * STAGGER, ease: [0.22, 1, 0.36, 1] }).then(() => {
          el.style.transform = '';
        });
      });
      return;
    }

    const cx = cube.left + cube.width / 2;
    const cy = cube.top + cube.height / 2;
    const host = section;
    const hostBox = host.getBoundingClientRect();
    els.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const dx = cx - (r.left + r.width / 2);
      const dy = cy - (r.top + r.height / 2);
      const tilt = (i % 2 ? 1 : -1) * (10 + (i % 3) * 6);
      // start inside the cube before the first paint (layout effect)
      el.style.transform = `translate(${dx}px, ${dy}px) scale(0.15) rotate(${tilt}deg)`;
      el.style.opacity = '0';
      const delay = 0.1 + i * STAGGER;
      flash(host, cx - hostBox.left, cy - hostBox.top, delay);
      animate(
        el,
        { x: [dx, 0], y: [dy, 0], scale: [0.15, 1], rotate: [tilt, 0], opacity: [0, 1] },
        {
          delay,
          x: { type: 'spring', stiffness: 27.5, damping: 7.5, mass: 0.9, delay },
          y: { duration: 1.7, ease: [0.16, 0.9, 0.3, 1.08], delay },
          scale: { type: 'spring', stiffness: 35, damping: 8, delay },
          rotate: { duration: 1.6, ease: [0.22, 1, 0.36, 1], delay },
          opacity: { duration: 0.44, delay },
        }
      ).then(() => {
        el.style.transform = '';
      });
    });
  }, [reduce, sourceSelector]);

  const full = `${start} ${accent}`;
  return (
    <h1 ref={ref} className={className} data-testid={testId} aria-label={full}>
      <Words text={start} />{' '}
      <Words text={accent} className={accentClassName} />
    </h1>
  );
};
