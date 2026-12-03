import { forwardRef, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { isSmallScreen } from '../motion/scroll';

/* ── "Az ajánlatunk" cards with a fan scroll animation ───────────────
   Desktop (lg+): the card area is pinned under the navbar. The cards start as
   a hand of cards fanned out at the bottom centre (−20°…+20°, scaled down,
   origin bottom centre) and, one per scroll segment, fly to their place in
   the grid. Tied to native scroll (spring-smoothed), reverses on scroll-up,
   releases after the last card. Mobile: a single column, each card swings in
   from alternating sides as it arrives. Reduced motion: static grid, no pin.
   Only transform and opacity animate. */

const NAV = 88; // pinned stage starts below the fixed navbar
const EASE = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/* One card (same look as the other "Mit kapsz" cards). Opaque background so
   cards in the deck never show through each other. */
const CardBody = ({ item, compact }) => {
  const { Icon, title, text, image, wide } = item;
  return (
    <div
      className={`bento-card group flex h-full border border-fg/10 bg-canvas bg-[linear-gradient(160deg,rgb(var(--color-secondary-rgb)/0.28),transparent_62%)] shadow-[0_24px_50px_-30px_rgb(0_0_0/0.65)] ${
        wide ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {wide && image && (
        <div className="relative min-h-[11rem] overflow-hidden md:order-2 md:min-h-0 md:w-[50%]">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 1024px) 360px, 100vw"
            width={image.width}
            height={image.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/70 via-transparent to-transparent md:bg-gradient-to-r md:from-canvas/80 md:via-canvas/10" />
        </div>
      )}
      <div className={`relative z-[2] flex flex-col ${compact ? 'p-5 xl:p-6' : 'p-7'} ${wide ? 'md:w-[50%] md:justify-center' : ''}`}>
        <span className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border border-fg/10 bg-canvas shadow-[0_0_30px_-6px_rgb(var(--tone-rgb)/0.45)]">
          <Icon className="h-5 w-5 text-tone transition-colors duration-300 group-hover:text-hot" strokeWidth={2} />
        </span>
        <h3 className={`font-bold text-fg ${compact ? 'mt-3 text-lg leading-snug' : 'mt-5 text-lg'} ${wide && !compact ? 'lg:text-2xl' : ''}`}>{title}</h3>
        <p className={`text-fg-2 ${compact ? 'mt-1.5 text-[15px] leading-snug' : 'mt-2 leading-relaxed'}`}>{text}</p>
      </div>
    </div>
  );
};

/* Desktop: card flying from the deck to its grid slot */
const FanCard = forwardRef(({ item, index, count, geo, progress }, ref) => {
  // each card owns an equal slice of the scroll; the last one lands at ~92%
  const local = useTransform(progress, (v) => clamp01((v / 0.92) * count - index));
  const slot = geo?.slots[index];
  const deckX = geo ? geo.W / 2 + (index - (count - 1) / 2) * 18 : 0;
  const deckY = geo ? geo.H - 16 : 0;
  const dx = slot ? deckX - slot.x : 0;
  const dy = slot ? deckY - slot.y : 0;
  const angle = count > 1 ? -20 + (40 * index) / (count - 1) : 0;
  const x = useTransform(local, (t) => dx * (1 - EASE(t)));
  const y = useTransform(local, (t) => dy * (1 - EASE(t)));
  const rotate = useTransform(local, (t) => angle * (1 - EASE(t)));
  const scale = useTransform(local, (t) => 0.52 + 0.48 * EASE(t));
  // in the deck the next card to leave sits on top; a card in flight is above all
  const zIndex = useTransform(local, (t) => (t >= 1 ? 1 : t > 0 ? 60 : 40 - index));
  return (
    <motion.li
      ref={ref}
      style={geo ? { x, y, rotate, scale, zIndex, transformOrigin: '50% 100%' } : undefined}
      className={`relative ${item.wide ? 'col-span-2' : ''}`}
    >
      <CardBody item={item} compact />
    </motion.li>
  );
});

const DesktopFan = ({ items }) => {
  const outerRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);
  const [geo, setGeo] = useState(null);
  const count = items.length;

  // Slot geometry from layout (offset* ignore transforms), re-measured on resize
  useLayoutEffect(() => {
    const measure = () => {
      const g = gridRef.current;
      if (!g) return;
      setGeo({
        W: g.offsetWidth,
        H: g.offsetHeight,
        slots: cardRefs.current.map((el) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight })),
      });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [count]);

  const { scrollYProgress } = useScroll({ target: outerRef, offset: [`start ${NAV}px`, 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });

  return (
    // ~40svh of scroll per card on top of one stage height
    <div ref={outerRef} className="relative mt-12" style={{ height: `calc(${count * 40}svh + 100svh - ${NAV}px)` }} data-testid="offer-fan">
      <div className="sticky py-6" style={{ top: NAV, height: `calc(100svh - ${NAV}px)` }}>
        <ul ref={gridRef} className="relative grid h-full grid-cols-4 grid-rows-[0.8fr_1fr_1fr] gap-5">
          {items.map((item, i) => (
            <FanCard
              key={item.title}
              ref={(el) => (cardRefs.current[i] = el)}
              item={item}
              index={i}
              count={count}
              geo={geo}
              progress={progress}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

/* Mobile: each card swings in from alternating sides, tied to its own scroll */
const MobileFanCard = ({ item, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 62%'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });
  const side = index % 2 ? 1 : -1;
  const rotate = useTransform(p, (t) => side * 12 * (1 - EASE(t)));
  const x = useTransform(p, (t) => side * 36 * (1 - EASE(t)));
  const opacity = useTransform(p, (t) => 0.35 + 0.65 * EASE(t));
  return (
    <motion.li ref={ref} style={{ rotate, x, opacity, transformOrigin: '50% 100%' }}>
      <CardBody item={item} />
    </motion.li>
  );
};

/* Static grid (reduced motion) */
const StaticGrid = ({ items }) => (
  <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((item) => (
      <li key={item.title} className={item.wide ? 'sm:col-span-2' : ''}>
        <CardBody item={item} />
      </li>
    ))}
  </ul>
);

export const FanDeliverables = ({ items }) => {
  const reduce = useReducedMotion();
  if (reduce) return <StaticGrid items={items} />;
  if (isSmallScreen()) {
    return (
      <ul className="mt-12 flex flex-col gap-5" data-testid="offer-fan">
        {items.map((item, i) => (
          <MobileFanCard key={item.title} item={item} index={i} />
        ))}
      </ul>
    );
  }
  return <DesktopFan items={items} />;
};
