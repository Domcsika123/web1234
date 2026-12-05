import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  motionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Bell, Check, Menu, Search, X } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { isSmallScreen } from '../motion/scroll';
import { MACHINE_IMAGES } from '../../seo/images';

/* ── Sticky device for the website "Probléma → Megoldás" block ─────────
   Native scroll drives everything (no scroll-jacking): each problem/solution
   pair has its own scroll progress (0→1 while it crosses the middle of the
   viewport). The pair in the middle is active; its progress also drives the
   scene on the device screen. Desktop: laptop sticky on the right. Mobile
   (below lg): phone + text on one sticky stage (see MobileStage).
   Scenes show a made-up sample café site (copy.machineDemo), never a real
   business, and no invented results or statistics. */

const EASE = [0.22, 1, 0.36, 1];
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const range = (p, a, b) => clamp01((p - a) / (b - a));

/* 1 – Outdated site → modern site, as two generated screenshots (Sume) of
   a made-up salon. Scroll fades the ugly one out first, then brings the
   modern one in, so the two never show at the same time. */
// contain: the whole 16:9 shot fits the 16:10 laptop screen (nothing cut off)
const ScreenShot = ({ img, contain }) => (
  <img
    src={img.src}
    srcSet={img.srcSet}
    sizes="(min-width: 1024px) 600px, 220px"
    width={img.width}
    height={img.height}
    alt=""
    loading="lazy"
    decoding="async"
    className={`absolute inset-0 h-full w-full ${contain ? 'object-contain' : 'object-cover object-top'}`}
  />
);

const SceneModernize = ({ p: raw, laptop }) => {
  const set = laptop ? MACHINE_IMAGES.desktop : MACHINE_IMAGES.phone;
  // spring-smoothed so a quick flick of the wheel doesn't jump the swap
  // (the phone stage is already smoothed, so only the laptop gets it)
  const smooth = useSpring(raw, { stiffness: 90, damping: 26, restDelta: 0.0005 });
  const p = laptop ? smooth : raw;
  // laptop: step 1 is extra tall; the laptop is pinned and fully in view from
  // p ≈ 0.31, so the swap starts only after that. The phone switches early.
  const [outA, outB, inA, inB] = laptop ? [0.36, 0.5, 0.52, 0.66] : [0.04, 0.18, 0.2, 0.36];
  const uglyOpacity = useTransform(p, (v) => 1 - range(v, outA, outB));
  const uglyScale = useTransform(p, (v) => 1 - 0.04 * range(v, outA, outB));
  const prettyOpacity = useTransform(p, (v) => range(v, inA, inB));
  const prettyY = useTransform(prettyOpacity, [0, 1], [14, 0]);
  return (
    <div className="absolute inset-0 overflow-hidden bg-canvas">
      <motion.div style={{ opacity: uglyOpacity, scale: uglyScale }} className="absolute inset-0">
        {/* the old site fills the screen (only its grey margin gets cropped) */}
        <ScreenShot img={set.ugly} />
      </motion.div>
      <motion.div style={{ opacity: prettyOpacity, y: prettyY }} className="absolute inset-0">
        <ScreenShot img={set.pretty} contain={laptop} />
      </motion.div>
    </div>
  );
};

/* 2 – Not found on Google → our result climbs to the top (neutral search box) */
const ROWS = 5;
const GAP = 6;
const rowHeight = `calc((100% - ${(ROWS - 1) * GAP}px) / ${ROWS})`;

const ResultText = ({ r, laptop, hot }) => (
  <>
    <p className="t-s truncate text-fg-2">{r.url}</p>
    <p className={`t-m truncate font-semibold ${hot ? '' : 'text-secondary'}`} style={hot ? { color: 'var(--color-accent-strong)' } : undefined}>
      {r.title}
    </p>
    {laptop && <p className="t-s truncate text-fg-2">{r.text}</p>}
  </>
);

const SearchRow = ({ index, pos, r, laptop }) => {
  // a competitor row moves one slot down once our row has passed it
  const y = useTransform(pos, (v) => `calc(${index + clamp01(index + 1 - v)} * (100% + ${GAP}px))`);
  return (
    <motion.div style={{ y, height: rowHeight }} className="absolute inset-x-0 top-0 flex flex-col justify-center overflow-hidden rounded-lg border border-fg/10 bg-surface/80 px-3">
      <ResultText r={r} laptop={laptop} />
    </motion.div>
  );
};

const SceneSearch = ({ p, laptop, d }) => {
  const pos = useTransform(p, (v) => 4 - 4 * range(v, 0.15, 0.7));
  const ourY = useTransform(pos, (v) => `calc(${v} * (100% + ${GAP}px))`);
  const glow = useTransform(p, (v) => range(v, 0.6, 0.8));
  return (
    <div className={`absolute inset-0 flex flex-col bg-canvas ${laptop ? 'p-4' : 'px-3 pb-2 pt-2'}`}>
      <div className="mb-3 flex items-center gap-2 rounded-full border border-fg/15 bg-surface px-3 py-1.5">
        <Search className="h-3.5 w-3.5 flex-shrink-0 text-fg-3" strokeWidth={2.5} />
        <span className="t-s text-fg">{d.search.query}</span>
      </div>
      <div className="relative flex-1">
        {d.search.results.map((r, j) => (
          <SearchRow key={r.url} index={j} pos={pos} r={r} laptop={laptop} />
        ))}
        <motion.div
          style={{ y: ourY, height: rowHeight }}
          className="absolute inset-x-0 top-0 z-10 flex flex-col justify-center rounded-lg border-2 border-accent bg-surface px-3 shadow-lg"
        >
          <motion.span style={{ opacity: glow }} className="pointer-events-none absolute -inset-1 rounded-xl shadow-[0_0_24px_rgb(var(--color-accent-rgb)/0.45)]" />
          <ResultText r={d.search.ours} laptop={laptop} hot />
        </motion.div>
      </div>
    </div>
  );
};

/* 3 – Visitors but no inquiries → clear CTA, short form, new-inquiry notification */
const Field = ({ label, fill, value }) => (
  <div>
    <p className="t-s font-medium text-fg-2">{label}</p>
    <span className="mt-0.5 flex min-h-[1.9em] items-center rounded-md border border-fg/15 bg-canvas px-2 py-1">
      {value ? (
        <motion.span style={{ opacity: fill }} className="t-s truncate text-fg">{value}</motion.span>
      ) : (
        <motion.span style={{ scaleX: fill }} className="block h-1.5 w-2/3 origin-left rounded-full bg-fg/25" />
      )}
    </span>
  </div>
);

const SceneInquiry = ({ p, laptop, d }) => {
  const cta = useTransform(p, (v) => range(v, 0.1, 0.3));
  const ctaScale = useTransform(cta, [0, 1], [0.6, 1]);
  const form = useTransform(p, (v) => range(v, 0.3, 0.55));
  const formY = useTransform(form, [0, 1], [laptop ? 0 : 40, 0]);
  const formX = useTransform(form, [0, 1], [laptop ? 40 : 0, 0]);
  const fill = useTransform(p, (v) => range(v, 0.45, 0.7));
  const note = useTransform(p, (v) => range(v, 0.7, 0.85));
  const noteY = useTransform(note, [0, 1], [-30, 0]);

  const formCard = (
    <motion.div style={{ opacity: form, x: formX, y: formY }} className="flex flex-col gap-1.5 rounded-xl border border-fg/10 bg-surface p-3 shadow-[0_20px_40px_-16px_rgb(var(--color-primary-rgb)/0.45)]">
      <p className="t-m font-bold text-fg">{d.inquiry.formTitle}</p>
      {laptop ? (
        <>
          <Field label={d.inquiry.name} fill={fill} />
          <Field label={d.inquiry.phone} fill={fill} />
        </>
      ) : null}
      {/* phone: all four fields in a compact 2 × 2 grid so the form fits the screen */}
      <div className="grid grid-cols-2 gap-1.5">
        {!laptop && <Field label={d.inquiry.name} fill={fill} />}
        {!laptop && <Field label={d.inquiry.phone} fill={fill} />}
        <Field label={d.inquiry.service} fill={fill} value={d.inquiry.serviceValue} />
        <Field label={d.inquiry.time} fill={fill} value={d.inquiry.timeValue} />
      </div>
      <span className="t-s mt-1 self-start rounded-md bg-accent px-3 py-1 font-semibold text-primary">{d.inquiry.send}</span>
    </motion.div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-canvas">
      <div className={`flex items-center justify-between border-b border-fg/10 ${laptop ? 'px-4 py-2' : 'px-3 py-2'}`}>
        <span className="t-m font-bold text-primary">{d.brand}</span>
        {laptop ? (
          <span className="t-s flex gap-3 text-fg-2">
            {d.modern.nav.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        ) : (
          <Menu className="h-4 w-4 text-fg" strokeWidth={2.5} />
        )}
      </div>
      <div className={laptop ? 'grid flex-1 grid-cols-[1fr_1fr] items-center gap-4 px-4 py-3' : 'flex flex-1 flex-col gap-3 px-3 py-3'}>
        <div>
          <p className={`${laptop ? 't-xl' : 't-l'} text-fg`}>{d.modern.title}</p>
          {laptop && <p className="t-s mt-1.5 text-fg-2">{d.modern.subtitle}</p>}
          <motion.span
            style={{ opacity: cta, scale: ctaScale }}
            className="t-s mt-2.5 inline-block origin-left rounded-md bg-accent px-3 py-1.5 font-semibold text-primary shadow-[0_6px_16px_-6px_rgb(var(--color-accent-rgb)/0.8)]"
          >
            {d.inquiry.cta}
          </motion.span>
        </div>
        {formCard}
      </div>
      <motion.div
        style={{ opacity: note, y: noteY }}
        className={`absolute z-10 flex items-center gap-2 rounded-lg border border-accent/40 bg-surface p-2 shadow-xl ${laptop ? 'right-3 top-3 w-[44%]' : 'inset-x-2 top-2'}`}
      >
        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-accent text-primary">
          <Bell className="h-3 w-3" strokeWidth={2.5} />
        </span>
        <span className="min-w-0">
          <p className="t-s truncate font-bold text-fg">{d.inquiry.notifyTitle}</p>
          <p className="t-s truncate text-fg-2">{d.inquiry.notifyText}</p>
        </span>
      </motion.div>
    </div>
  );
};

/* 4 – Unknown price and timing → a fixed price tag and a timeline that builds */
const SceneTimeline = ({ p, laptop, d }) => {
  const tag = useTransform(p, (v) => range(v, 0.1, 0.35));
  const tagScale = useTransform(tag, [0, 1], [1.25, 1]);
  const tagRotate = useTransform(tag, [0, 1], laptop ? [-10, -3] : [-6, -1.5]);
  const steps = d.pricing.steps;
  return (
    <div className={`absolute inset-0 bg-canvas ${laptop ? 'grid grid-cols-[1fr_1.15fr] items-center gap-4 p-5' : 'flex flex-col gap-4 px-3 pb-2 pt-3'}`}>
      <motion.div
        style={{ opacity: tag, scale: tagScale, rotate: tagRotate }}
        className="relative rounded-xl bg-accent p-3 pl-6 text-primary shadow-lg"
      >
        <span className="absolute left-2.5 top-3 h-2 w-2 rounded-full bg-canvas" />
        <p className="t-s font-semibold">{d.pricing.plan}</p>
        <p className={`${laptop ? 't-xl' : 't-l'} font-black`}>{d.pricing.price}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="t-s rounded-full bg-primary/15 px-2 py-0.5 font-semibold">{d.pricing.duration}</span>
          <span className="t-s rounded-full bg-primary/15 px-2 py-0.5 font-semibold">{d.pricing.demo}</span>
        </div>
      </motion.div>
      <div className="flex flex-col gap-2.5 rounded-xl border border-fg/10 bg-surface p-3">
        <p className="t-m font-bold text-fg">{d.pricing.timelineTitle}</p>
        {steps.map((label, i) => (
          <TimelineRow key={label} index={i} count={steps.length} label={label} p={p} />
        ))}
      </div>
    </div>
  );
};

const TimelineRow = ({ index, count, label, p }) => {
  const start = 0.32 + index * 0.17;
  const fill = useTransform(p, (v) => range(v, start, start + 0.15));
  const shown = useTransform(p, (v) => range(v, start - 0.06, start + 0.04));
  const done = useTransform(fill, [0.95, 1], [0, 1]);
  return (
    <motion.div style={{ opacity: shown }} className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <span className="t-s font-medium text-fg">{label}</span>
        <motion.span style={{ opacity: done }} className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-canvas">
          <Check className="h-2.5 w-2.5" strokeWidth={3} />
        </motion.span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-fg/10" style={{ marginLeft: `${(index * 30) / count}%` }}>
        <motion.span style={{ scaleX: fill }} className={`absolute inset-0 origin-left rounded-full ${index === count - 1 ? 'bg-accent' : 'bg-secondary/70'}`} />
      </div>
    </motion.div>
  );
};

const SCENES = [SceneModernize, SceneSearch, SceneInquiry, SceneTimeline];

/* Stacked scenes; the active one is shown, the rest cross-fade out.
   Text sizes scale with the screen (container units, see .machine-screen). */
const Screens = ({ active, progresses, laptop }) => {
  const { copy } = useLang();
  const d = copy.machineDemo;
  return (
    <div className={`machine-screen ${laptop ? 'machine-screen--laptop' : 'machine-screen--phone'} theme-light absolute inset-0 overflow-hidden bg-canvas text-fg`}>
      {SCENES.map((Scene, i) => {
        const on = i === active;
        return (
          <motion.div
            key={i}
            initial={false}
            animate={{ opacity: on ? 1 : 0, y: on ? 0 : i < active ? -14 : 14, scale: on ? 1 : 0.98 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="absolute inset-0"
            aria-hidden="true"
          >
            <Scene p={progresses[i]} laptop={laptop} d={d} />
          </motion.div>
        );
      })}
    </div>
  );
};

const Laptop = ({ children, tilt }) => (
  <div className="w-full" style={{ perspective: 1600 }}>
    <motion.div style={tilt} className="relative mx-auto w-full max-w-[620px] origin-bottom">
      {/* lid */}
      <div className="relative rounded-[22px] bg-gradient-to-b from-secondary to-primary p-[10px] shadow-[0_50px_90px_-40px_rgb(var(--color-primary-dark-rgb)/0.7)]">
        <span className="absolute left-1/2 top-[3px] h-1 w-1 -translate-x-1/2 rounded-full bg-accent" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] ring-1 ring-primary-dark/40">
          {children}
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(var(--color-surface-rgb)/0.16)_0%,transparent_35%)]" />
        </div>
      </div>
      {/* base */}
      <div className="relative -mx-[6%] h-4 rounded-b-[18px] rounded-t-[4px] bg-gradient-to-b from-secondary to-primary-dark">
        <span className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-accent/80" />
        <span className="absolute right-[8%] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_rgb(var(--color-accent-rgb))]" />
      </div>
      <span className="absolute -bottom-8 left-1/2 h-8 w-[90%] -translate-x-1/2 rounded-[50%] bg-primary-dark/25 blur-xl" />
    </motion.div>
  </div>
);


/* iPhone-15-like frame drawn in CSS/SVG (no logos or marks). Every measure
   is in container units of the device width (cqw), so proportions hold at
   any size: body 1 : 2.06, even bezels ≈3.2%, corner radius ≈14%, Dynamic
   Island ≈32% × 9.5% of the screen width. Content sits between the status
   bar and the home indicator. */
const SignalIcon = () => (
  <svg viewBox="0 0 18 12" className="h-[1em] w-auto" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={i * 4.6} y={9 - i * 3} width="3.2" height={3 + i * 3} rx="0.9" fill="currentColor" />
    ))}
  </svg>
);
const WifiIcon = () => (
  <svg viewBox="0 0 16 12" className="h-[1em] w-auto" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M1.5 4.2a9.5 9.5 0 0 1 13 0" />
    <path d="M4.2 7a5.6 5.6 0 0 1 7.6 0" />
    <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const BatteryIcon = () => (
  <svg viewBox="0 0 26 12" className="h-[1em] w-auto" aria-hidden="true">
    <rect x="0.75" y="0.75" width="21.5" height="10.5" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
    <rect x="2.5" y="2.5" width="15" height="7" rx="1.6" fill="currentColor" />
    <rect x="23.4" y="4" width="1.8" height="4" rx="0.9" fill="currentColor" fillOpacity="0.5" />
  </svg>
);

const IPhone = ({ children }) => (
  <div className="iphone relative h-full max-h-[460px]" style={{ aspectRatio: '1 / 2.06' }}>
    {/* side buttons: Action + volume (left), power (right) */}
    <span className="iphone-btn left-[-0.9cqw] top-[17%] h-[4.5%]" />
    <span className="iphone-btn left-[-0.9cqw] top-[24.5%] h-[8%]" />
    <span className="iphone-btn left-[-0.9cqw] top-[34%] h-[8%]" />
    <span className="iphone-btn right-[-0.9cqw] top-[27%] h-[13%]" />
    {/* aluminium frame */}
    <div className="iphone-frame absolute inset-0">
      {/* glass front with even black bezels */}
      <div className="iphone-glass absolute inset-[1.3cqw]">
        <div className="iphone-screen absolute inset-[3.2cqw] overflow-hidden bg-canvas">
          {/* status bar around the Dynamic Island */}
          <div className="theme-light absolute inset-x-0 top-0 z-20 flex h-[13cqw] items-center justify-between px-[7cqw] text-fg" style={{ fontSize: '3.9cqw' }}>
            <span className="font-semibold tracking-tight">9:41</span>
            <span className="flex items-center gap-[1.3cqw]">
              <SignalIcon />
              <WifiIcon />
              <BatteryIcon />
            </span>
          </div>
          <span className="absolute left-1/2 top-[2.8cqw] z-30 h-[8.7cqw] w-[29cqw] -translate-x-1/2 rounded-full bg-black" />
          {/* content area between status bar and home indicator */}
          <div className="absolute inset-x-0 bottom-[6cqw] top-[13cqw]">{children}</div>
          <span className="absolute bottom-[2.2cqw] left-1/2 z-20 h-[1.25cqw] w-[33%] -translate-x-1/2 rounded-full bg-fg/80" />
          {/* glass reflection */}
          <span className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(118deg,rgb(var(--color-surface-rgb)/0.16)_0%,rgb(var(--color-surface-rgb)/0.04)_32%,transparent_42%)]" />
        </div>
      </div>
    </div>
    {/* soft floor shadow */}
    <span className="pointer-events-none absolute -bottom-[5%] left-1/2 -z-10 h-[7%] w-[78%] -translate-x-1/2 rounded-[50%] bg-primary-dark/35 blur-xl" />
  </div>
);

// The desktop branch keeps its (unreachable) small-screen fallback; it renders the same frame
const Phone = IPhone;

/* Mobile (below lg): phone + text share one sticky "stage" under the navbar.
   ~150svh of scroll per step. The (spring-smoothed) native scroll progress
   picks the active step with hysteresis, so it never flickers at a border,
   and drives that step's scene. The first and last 15% of every step are
   calm (nothing moves) so the text can be read. No scroll-jacking or snap. */
const NAV_OFFSET = 76; // fixed navbar height incl. its top gap
const STEP_SVH = 150;
const REST = 0.15; // calm zone at both ends of a step
const HYST = 0.08; // how far past a border (in steps) before switching

const MobileStage = ({ items, labels }) => {
  const reduce = useReducedMotion();
  const outerRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const progresses = useMemo(() => items.map(() => motionValue(reduce ? 1 : 0)), [items, reduce]);
  const { scrollYProgress } = useScroll({ target: outerRef, offset: [`start ${NAV_OFFSET}px`, 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });


  useMotionValueEvent(reduce ? scrollYProgress : smooth, 'change', (v) => {
    const n = items.length;
    const pos = Math.min(n - 0.0001, Math.max(0, v * n));
    let a = activeRef.current;
    const target = Math.floor(pos);
    if (target > a && pos > a + 1 + HYST) a = target;
    else if (target < a && pos < a - HYST) a = target;
    if (a !== activeRef.current) {
      activeRef.current = a;
      setActive(a);
    }
    progresses.forEach((mv, i) => {
      if (reduce) return mv.set(1);
      if (i < a) return mv.set(1);
      if (i > a) return mv.set(0);
      // inside the active step: calm, then the scene plays, then calm again
      const local = Math.min(1, Math.max(0, pos - i));
      return mv.set(Math.min(1, Math.max(0, (local - REST) / (1 - 2 * REST))));
    });
  });

  const item = items[active];
  const swap = reduce ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] };

  return (
    <div ref={outerRef} className="relative mt-8" style={{ height: `${items.length * STEP_SVH}svh` }} data-testid="problem-machine">
      {/* Screen readers get every pair; the animated stage below is visual only */}
      <ol className="sr-only">
        {items.map((it) => (
          <li key={it.problem}>
            {labels.problem}: {it.problem} {labels.solution}: {it.solution}
          </li>
        ))}
      </ol>

      <div className="sticky flex flex-col" style={{ top: NAV_OFFSET, height: `calc(100svh - ${NAV_OFFSET}px)` }} aria-hidden="true">
        <div className="flex h-[58%] min-h-0 items-center justify-center pb-2 pt-3">
          <IPhone>
            <Screens active={active} progresses={progresses} laptop={false} />
          </IPhone>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col pb-4 pt-4">
          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -8, transition: { duration: 0.4, ease: [0.4, 0, 1, 1] } }}
                transition={swap}
                className="absolute inset-0 flex flex-col"
              >
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">
                  <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  {labels.problem}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-fg">{item.problem}</h3>
                <div className="mt-3 rounded-2xl bg-primary p-4 shadow-[0_20px_40px_-28px_rgb(var(--color-primary-dark-rgb)/0.9)]">
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    {labels.solution}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-on-dark">{item.solution}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* step indicator */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {items.map((it, i) => (
              <span
                key={it.problem}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ${i === active ? 'w-6 bg-accent' : 'w-1.5 bg-fg/20'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* One problem/solution pair. Reports its progress; dims when inactive. */
const Step = ({ item, index, isActive, progress, onActive, labels }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 72%', 'end 42%'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    progress.set(reduce ? 1 : v);
    if (v > 0 && v < 1) onActive(index);
  });
  // Within the active pair the problem steps back once the solution is lit
  const problemFade = useTransform(scrollYProgress, [0.35, 0.65], reduce ? [1, 1] : [1, 0.55]);
  // desktop step 1: a longer, calmer scroll for the old → new site swap; the
  // text stays pinned beside the laptop meanwhile
  const long = index === 0 && !reduce;

  return (
    <li
      ref={ref}
      className={`flex min-h-[56vh] items-center last:min-h-[44vh] ${long ? 'lg:min-h-[200vh] lg:items-start' : 'lg:min-h-[76vh] lg:last:min-h-[60vh]'}`}
    >
      <div className={`relative w-full pl-7 lg:pl-9 ${long ? 'lg:sticky lg:top-[calc(50vh-11rem)] lg:mt-[22vh]' : ''}`}>
        <span
          aria-hidden="true"
          className={`absolute left-0 top-1 h-3 w-3 rounded-full border-2 transition-colors duration-300 ${
            isActive ? 'border-accent bg-accent shadow-[0_0_0_6px_rgb(var(--color-accent-rgb)/0.15)]' : 'border-line bg-canvas'
          }`}
        />
        <motion.div style={{ opacity: isActive ? problemFade : 0.38 }}>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">
            <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            {labels.problem}
          </p>
          <h3 className="mt-3 text-2xl font-bold leading-snug text-fg lg:text-3xl">{item.problem}</h3>
        </motion.div>
        {/* Light outline when inactive; a dark teal layer fades in when active */}
        <div className="relative mt-6 rounded-2xl border border-line p-5 lg:p-6">
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute -inset-px rounded-2xl bg-primary shadow-[0_24px_50px_-30px_rgb(var(--color-primary-dark-rgb)/0.9)]"
          />
          <p className={`relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${isActive ? 'text-accent' : 'text-fg-3'}`}>
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
            {labels.solution}
          </p>
          <p className={`relative mt-3 leading-relaxed transition-colors duration-300 ${isActive ? 'text-on-dark' : 'text-fg-3'}`}>{item.solution}</p>
        </div>
      </div>
    </li>
  );
};

export const ProblemMachine = ({ items }) => {
  const { svc } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const progresses = useMemo(() => items.map(() => motionValue(reduce ? 1 : 0)), [items, reduce]);
  const wrapRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start end', 'start 30%'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.9, 1]);
  const listRef = useRef(null);
  const { scrollYProgress: listProgress } = useScroll({ target: listRef, offset: ['start 72%', 'end 42%'] });
  const small = isSmallScreen();
  const labels = { problem: svc.ui.problem, solution: svc.ui.solution };

  if (small) return <MobileStage items={items} labels={labels} />;

  return (
    <div ref={wrapRef} className="relative mt-10 lg:mt-16 lg:grid lg:grid-cols-[1fr_1.15fr] lg:gap-14" data-testid="problem-machine">
      {/* Device: sticky band on mobile, sticky column on desktop */}
      <div className="sticky top-[76px] z-20 -mx-6 flex justify-center bg-canvas/90 px-6 py-3 backdrop-blur-md lg:top-0 lg:col-start-2 lg:row-start-1 lg:mx-0 lg:h-screen lg:items-center lg:self-start lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        {small ? (
          <Phone>
            <Screens active={active} progresses={progresses} laptop={false} />
          </Phone>
        ) : (
          <Laptop tilt={{ rotateX, scale }}>
            <Screens active={active} progresses={progresses} laptop />
          </Laptop>
        )}
      </div>

      <div className="relative lg:col-start-1 lg:row-start-1">
        {/* progress rail */}
        <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : listProgress }}
          className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-accent"
        />
        <ol ref={listRef}>
          {items.map((item, i) => (
            <Step
              key={item.problem}
              item={item}
              index={i}
              isActive={i === active}
              progress={progresses[i]}
              onActive={setActive}
              labels={labels}
            />
          ))}
        </ol>
      </div>
    </div>
  );
};
