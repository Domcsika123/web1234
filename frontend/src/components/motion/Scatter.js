import { motion } from 'framer-motion';
import {
  BarChart3,
  Bot,
  ClipboardCheck,
  Code2,
  Cog,
  Database,
  Filter,
  HelpCircle,
  KanbanSquare,
  LayoutTemplate,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  MousePointer2,
  MousePointerClick,
  Phone,
  Search,
  Send,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import { useParallax } from './scroll';

/* ── Scattered design elements ────────────────────────────────────
   Small, page-relevant shapes and mini visuals placed in the side gutters
   of a subpage, each drifting at its own speed with scroll. Decorative only
   (aria-hidden, no pointer events). Where a shape would reach into the
   content column it fades to a faint trace (mask), so text stays clean. */

/* Mini visuals (text-free) */
const Rings = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
    <circle cx="32" cy="32" r="29" stroke="rgb(var(--color-secondary-rgb))" strokeWidth="3" />
    <circle cx="32" cy="32" r="19" stroke="rgb(var(--color-primary-rgb))" strokeWidth="3" />
    <circle cx="32" cy="32" r="8" fill="rgb(var(--color-accent-rgb))" />
  </svg>
);
const Hexagon = () => (
  <svg viewBox="0 0 60 64" className="h-full w-full" fill="none">
    <path d="M30 2 56 17v30L30 62 4 47V17z" fill="rgb(var(--color-secondary-rgb))" fillOpacity="0.18" stroke="rgb(var(--color-secondary-rgb))" strokeWidth="3.5" strokeLinejoin="round" />
  </svg>
);
const DotGrid = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full">
    {[0, 1, 2, 3].flatMap((r) =>
      [0, 1, 2, 3].map((c) => (
        <circle key={`${r}-${c}`} cx={6 + c * 12} cy={6 + r * 12} r="3" fill={r === 1 && c === 2 ? 'rgb(var(--color-accent-rgb))' : 'rgb(var(--color-secondary-rgb))'} />
      ))
    )}
  </svg>
);
const PlusMark = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="rgb(var(--color-accent-rgb))" strokeWidth="4.5" strokeLinecap="round">
    <path d="M12 4v16M4 12h16" />
  </svg>
);
const MiniCard = ({ children }) => (
  <div className="h-full w-full rounded-[22%] border border-[rgb(var(--color-text-on-dark-rgb)/0.18)] bg-[linear-gradient(145deg,rgb(var(--color-secondary-rgb)),rgb(var(--color-primary-rgb))_70%)] shadow-[0_18px_36px_-14px_rgb(var(--color-primary-dark-rgb)/0.7)] p-[14%]">
    {children}
  </div>
);
const line = (w, hot) => (
  <span className="block h-1.5 rounded-full" style={{ width: w, background: hot ? 'rgb(var(--color-accent-rgb))' : 'rgb(var(--color-text-on-dark-rgb) / 0.55)' }} />
);
const MiniBrowser = () => (
  <MiniCard>
    <div className="mb-1.5 flex gap-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ background: i ? 'rgb(var(--color-text-on-dark-rgb) / 0.5)' : 'rgb(var(--color-accent-rgb))' }} />
      ))}
    </div>
    <div className="flex flex-col gap-1">
      {line('85%')}
      {line('60%')}
      {line('40%', true)}
    </div>
  </MiniCard>
);
const MiniChart = () => (
  <MiniCard>
    <div className="flex h-full items-end gap-1">
      {[0.35, 0.55, 0.45, 0.75, 1].map((h, i) => (
        <span key={i} className="flex-1 rounded-sm" style={{ height: `${h * 100}%`, background: i === 4 ? 'rgb(var(--color-accent-rgb))' : 'rgb(var(--color-text-on-dark-rgb) / 0.6)' }} />
      ))}
    </div>
  </MiniCard>
);
const MiniFlow = () => (
  <MiniCard>
    <div className="relative flex h-full items-center justify-between px-0.5">
      <span className="absolute inset-x-2 top-1/2 border-t-2 border-dashed" style={{ borderColor: 'rgb(var(--color-text-on-dark-rgb) / 0.5)' }} />
      {[0, 1, 2].map((i) => (
        <span key={i} className="relative h-4 w-4 rounded-md" style={{ background: i === 2 ? 'rgb(var(--color-accent-rgb))' : 'rgb(var(--color-text-on-dark-rgb) / 0.7)' }} />
      ))}
    </div>
  </MiniCard>
);
const MiniKanban = () => (
  <MiniCard>
    <div className="grid h-full grid-cols-3 gap-1">
      {[2, 1, 2].map((n, c) => (
        <div key={c} className="flex flex-col gap-1">
          {Array.from({ length: n }).map((_, i) => (
            <span key={i} className="h-2.5 rounded-sm" style={{ background: c === 1 ? 'rgb(var(--color-accent-rgb))' : 'rgb(var(--color-text-on-dark-rgb) / 0.55)' }} />
          ))}
        </div>
      ))}
    </div>
  </MiniCard>
);

/* Icon tile */
const tile = (Icon) => () => (
  <div className="flex h-full w-full items-center justify-center rounded-[22%] border border-[rgb(var(--color-text-on-dark-rgb)/0.18)] bg-[linear-gradient(145deg,rgb(var(--color-secondary-rgb)),rgb(var(--color-primary-rgb))_70%)] shadow-[0_18px_36px_-14px_rgb(var(--color-primary-dark-rgb)/0.7)]">
    <Icon className="h-1/2 w-1/2" style={{ color: 'rgb(var(--color-accent-rgb))' }} strokeWidth={2} />
  </div>
);
const hotTile = (Icon) => () => (
  <div className="flex h-full w-full items-center justify-center rounded-full shadow-[0_14px_30px_-14px_rgb(var(--color-accent-rgb)/0.8)]" style={{ background: 'rgb(var(--color-accent-rgb))' }}>
    <Icon className="h-1/2 w-1/2" style={{ color: 'rgb(var(--color-primary-rgb))' }} strokeWidth={2} />
  </div>
);

/* Per page: what floats in the margins */
const SETS = {
  'weboldal-keszites': [MiniBrowser, tile(Code2), Hexagon, hotTile(MousePointer2), tile(Smartphone), DotGrid, tile(LayoutTemplate), PlusMark, tile(Search), Rings],
  hirdeteskezeles: [MiniChart, tile(Target), DotGrid, hotTile(TrendingUp), tile(Megaphone), Rings, tile(BarChart3), PlusMark, tile(MousePointerClick), Hexagon],
  automatizacio: [MiniFlow, tile(Workflow), Hexagon, hotTile(Zap), tile(Mail), DotGrid, tile(Cog), PlusMark, tile(Bot), Rings],
  'egyedi-szoftver-crm': [MiniKanban, tile(Users), DotGrid, hotTile(Filter), tile(Database), Rings, tile(KanbanSquare), PlusMark, tile(ClipboardCheck), Hexagon],
  services: [MiniBrowser, tile(Target), MiniFlow, hotTile(Sparkles), tile(Users), Hexagon, MiniChart, PlusMark, tile(Database), Rings],
  contact: [tile(Mail), hotTile(Send), Rings, tile(Phone), DotGrid, tile(MessageCircle), Hexagon, tile(MapPin), PlusMark, MiniBrowser],
  faq: [tile(HelpCircle), Hexagon, hotTile(Lightbulb), DotGrid, tile(MessagesSquare), Rings, tile(Search), PlusMark, tile(MessageCircle), MiniFlow],
};

/* Random-looking but stable layout: a seeded generator per page, so every
   render (and the prerendered HTML) places the shapes the same way. Shapes
   are large and peek in from the viewport edge – only ~40–55% is visible,
   enough to tell what they are. Positions ignore section borders. */
const seeded = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const hash = (str) => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/* Distance from the viewport edge to the content column (px-6, lg:px-12,
   max-w-7xl = 1280px). Where a shape reaches past it, it fades out. */
const contentGutter = () => {
  if (typeof window === 'undefined') return 48;
  const w = window.innerWidth;
  if (w < 1024) return 24;
  return Math.max(48, (w - 1280) / 2 + 48);
};

const makeSlots = (variant, mobile) => {
  const rand = seeded(hash(variant));
  const count = mobile ? 7 : 11;
  const slots = [];
  for (let i = 0; i < count; i++) {
    let slot;
    for (let tries = 0; tries < 12; tries++) {
      slot = {
        side: rand() < 0.5 ? 'left' : 'right',
        top: 5 + rand() * 86, // % of the page height
        size: Math.round(mobile ? 72 + rand() * 32 : 110 + rand() * 70), // phone 72–104, desktop 110–180 px
        peek: mobile ? 0.62 + rand() * 0.16 : 0.62 + rand() * 0.18, // visible share of the shape
        rot: Math.round(-22 + rand() * 44),
        drift: Math.round(40 + rand() * 120),
      };
      const s = slot;
      // keep shapes on the same edge from stacking on each other
      if (!slots.some((o) => o.side === s.side && Math.abs(o.top - s.top) < 7)) break;
    }
    slots.push(slot);
  }
  return slots;
};

const ScatterItem = ({ slot, Shape, index, gutter }) => {
  const [ref, y] = useParallax(slot.drift);
  // The masked box is larger than the shape, so the rotated tile and its
  // shadow fit inside it and no corner is ever cut by the box edge.
  const pad = Math.round(slot.size * 0.32);
  const box = slot.size + pad * 2;
  const hidden = Math.round(slot.size * (1 - slot.peek)) + pad;
  // Opaque in the margin, fading to a faint trace where it reaches the content
  // phones have a thin margin: start the fade at the content edge so no letter is covered
  const fadeFrom = hidden + gutter + (gutter < 48 ? 2 : 18);
  const fadeTo = hidden + gutter + 70;
  const mask = `linear-gradient(${slot.side === 'left' ? 'to right' : 'to left'}, #000 ${fadeFrom}px, rgb(0 0 0 / 0.45) ${fadeTo}px)`;
  return (
    <motion.div
      ref={ref}
      style={{ y, top: `${slot.top}%`, [slot.side]: -hidden, width: box, height: box, WebkitMaskImage: mask, maskImage: mask }}
      className="absolute"
    >
      <div className="absolute" style={{ inset: pad, transform: `rotate(${slot.rot}deg)` }}>
        <div className="ambient-float h-full w-full" style={{ animationDelay: `${-index * 1.3}s` }}>
          <Shape />
        </div>
      </div>
    </motion.div>
  );
};

export const ScatterLayer = ({ variant }) => {
  const set = SETS[variant];
  if (!set) return null;
  const gutter = contentGutter();
  const slots = makeSlots(variant, gutter < 48);
  return (
    // clip only sideways (the viewport edge); never cut a shape at a section border
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]" style={{ overflowX: 'clip', overflowY: 'visible' }}>
      {slots.map((slot, i) => (
        <ScatterItem key={i} slot={slot} Shape={set[i % set.length]} index={i} gutter={gutter} />
      ))}
    </div>
  );
};
