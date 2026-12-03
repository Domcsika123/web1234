import { motion } from 'framer-motion';
import { Bell, Check, Database, FileText, Mail, MousePointer2 } from 'lucide-react';

/* ── Code-drawn mini UI scenes ───────────────────────────────────
   Placeholder UI only: grey bars, blocks and icons, never real copy or
   numbers. Colors come from the active theme tokens, so the same scene works
   on a light card and on a dark teal panel. Build-in runs once when `inView`
   turns true; the small loops ([data-loop], blocks.css) run while the card is
   hovered or the scene is marked live. */

const EASE = [0.22, 1, 0.36, 1];

const pop = (inView, delay = 0, from = { opacity: 0, y: 8, scale: 0.96 }) => ({
  initial: from,
  animate: inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : from,
  transition: { duration: 0.5, ease: EASE, delay },
});

export const Bar = ({ w = '60%', className = '', tone = 'fg' }) => (
  <span
    className={`block h-1.5 rounded-full ${tone === 'hot' ? 'bg-accent' : 'bg-fg/20'} ${className}`}
    style={{ width: w }}
  />
);

const Window = ({ children, className = '' }) => (
  <div className={`relative overflow-hidden rounded-xl border border-fg/10 bg-canvas/70 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.45)] ${className}`}>
    <div className="flex items-center gap-1.5 border-b border-fg/10 px-3 py-2">
      <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
      <span className="h-1.5 w-1.5 rounded-full bg-fg/25" />
      <span className="h-1.5 w-1.5 rounded-full bg-fg/25" />
      <span className="ml-2 h-2 flex-1 rounded-full bg-fg/10" />
    </div>
    {children}
  </div>
);

/* Wrapper: stage with a soft tinted floor. `live` keeps loops running. */
export const SceneStage = ({ children, live = false, className = '' }) => (
  <div aria-hidden="true" data-live={live} className={`scene relative overflow-hidden ${className}`}>
    {children}
  </div>
);

/* Website: a browser whose page builds itself; a cursor heads for the CTA */
export const BrowserScene = ({ inView, live }) => (
  <SceneStage live={live} className="flex h-full items-center justify-center px-6 py-6">
    <motion.div {...pop(inView, 0.05)} className="w-full max-w-[420px]">
      <Window>
        <div className="grid grid-cols-[1.3fr_1fr] gap-4 p-4">
          <div className="flex flex-col gap-2 pt-1">
            <motion.span {...pop(inView, 0.2)}><Bar w="90%" className="h-2.5 bg-fg/30" /></motion.span>
            <motion.span {...pop(inView, 0.26)}><Bar w="70%" className="h-2.5 bg-fg/30" /></motion.span>
            <motion.span {...pop(inView, 0.32)}><Bar w="80%" /></motion.span>
            <motion.span {...pop(inView, 0.4)} className="relative mt-2 inline-flex">
              <span data-loop className="loop-pulse block h-5 w-20 rounded-md bg-accent" />
            </motion.span>
          </div>
          <motion.div {...pop(inView, 0.3)} className="rounded-lg bg-gradient-to-br from-secondary/50 to-secondary/10" />
        </div>
        <div className="grid grid-cols-3 gap-2 px-4 pb-4">
          {[0, 1, 2].map((i) => (
            <motion.div key={i} {...pop(inView, 0.45 + i * 0.08)} className="flex flex-col gap-1.5 rounded-md border border-fg/10 p-2">
              <span className="h-5 rounded bg-fg/10" />
              <Bar w="80%" />
              <Bar w="50%" />
            </motion.div>
          ))}
        </div>
        <span
          data-loop
          className="loop-cursor absolute left-[55%] top-[78%] text-fg"
          style={{ '--cx': '-120px', '--cy': '-38px' }}
        >
          <MousePointer2 className="h-4 w-4 fill-current" />
        </span>
      </Window>
    </motion.div>
  </SceneStage>
);

/* Ads: an ad card next to bars that grow and a line that draws itself */
export const ChartScene = ({ inView, live }) => {
  const bars = [0.35, 0.5, 0.45, 0.68, 0.8, 1];
  return (
    <SceneStage live={live} className="flex h-full items-center justify-center gap-4 px-6 py-6">
      <motion.div {...pop(inView, 0.05)} className="w-[38%] max-w-[150px] rounded-xl border border-fg/10 bg-canvas/70 p-2.5 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.45)]">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-4 w-4 rounded-full bg-fg/20" />
          <Bar w="55%" />
        </div>
        <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-accent/70 to-accent/20" />
        <div className="mt-2 flex flex-col gap-1.5">
          <Bar w="90%" />
          <Bar w="60%" />
        </div>
        <span data-loop className="loop-pulse mt-2 block h-3.5 w-full rounded bg-fg/80" />
      </motion.div>
      <motion.div {...pop(inView, 0.15)} className="relative flex h-[120px] w-[50%] max-w-[200px] items-end gap-1.5 rounded-xl border border-fg/10 bg-canvas/50 p-3">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: inView ? h : 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 + i * 0.07 }}
            className={`block h-full flex-1 origin-bottom rounded-t ${i === bars.length - 1 ? 'bg-accent' : 'bg-secondary/60'}`}
          />
        ))}
        <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]">
          <motion.path
            d="M2 52 C 20 48, 30 40, 45 38 S 70 22, 98 6"
            fill="none"
            stroke="rgb(var(--color-accent-rgb))"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: inView ? 1 : 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}
          />
        </svg>
      </motion.div>
    </SceneStage>
  );
};

const FlowNode = ({ Icon, inView, delay, hot }) => (
  <motion.span
    {...pop(inView, delay)}
    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border shadow-[0_14px_30px_-18px_rgb(0_0_0/0.5)] ${
      hot ? 'border-accent/60 bg-accent text-primary' : 'border-fg/15 bg-canvas text-fg'
    }`}
  >
    <Icon className="h-5 w-5" strokeWidth={2} />
  </motion.span>
);

/* Automation: form → database → email, a dot runs along the wire */
export const FlowScene = ({ inView, live, large = false }) => (
  <SceneStage live={live} className="flex h-full items-center justify-center px-6 py-6">
    <div className={`relative flex w-full items-center justify-between ${large ? 'max-w-[440px]' : 'max-w-[300px]'}`}>
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="absolute left-6 right-6 top-1/2 h-px origin-left border-t-2 border-dashed border-fg/25"
      />
      <span className="absolute left-6 right-6 top-1/2 -mt-[5px] h-2.5">
        <span data-loop className="loop-travel absolute inset-y-0 left-0 w-full" style={{ '--travel': '100%' }}>
          <span className="absolute left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--color-accent-rgb)/0.8)]" />
        </span>
      </span>
      <FlowNode Icon={FileText} inView={inView} delay={0.1} />
      <FlowNode Icon={Database} inView={inView} delay={0.3} />
      <FlowNode Icon={Mail} inView={inView} delay={0.5} hot />
    </div>
  </SceneStage>
);

/* CRM: three kanban columns, one coral card moves across */
export const KanbanScene = ({ inView, live }) => (
  <SceneStage live={live} className="flex h-full items-center justify-center px-6 py-6">
    <div className="grid w-full max-w-[420px] grid-cols-3 gap-2">
      {[3, 2, 2].map((count, col) => (
        <motion.div key={col} {...pop(inView, 0.08 + col * 0.1)} className="flex flex-col gap-2 rounded-xl border border-fg/10 bg-canvas/50 p-2">
          <Bar w="50%" className={col === 1 ? 'bg-accent/70' : ''} />
          {Array.from({ length: count }).map((_, i) => (
            <span key={i} className="relative block">
              {col === 0 && i === 0 ? (
                <span
                  data-loop
                  className="loop-hop relative z-10 flex flex-col gap-1.5 rounded-lg border border-accent/50 bg-accent/90 p-2 shadow-lg"
                  style={{ '--hop-x': 'calc(100% + 1.5rem)' }}
                >
                  <span className="block h-1.5 w-4/5 rounded-full bg-primary/50" />
                  <span className="block h-1.5 w-1/2 rounded-full bg-primary/30" />
                </span>
              ) : (
                <span className="flex flex-col gap-1.5 rounded-lg border border-fg/10 bg-canvas p-2">
                  <Bar w="80%" />
                  <Bar w="45%" />
                </span>
              )}
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  </SceneStage>
);

export const SERVICE_SCENES = {
  'weboldal-keszites': BrowserScene,
  hirdeteskezeles: ChartScene,
  automatizacio: FlowScene,
  'egyedi-szoftver-crm': KanbanScene,
};

/* ── Approach "Ezt építjük hozzá" previews (dark panel, play on mount) ── */

/* More inquiries: a page, a form slides up, a new-lead notification drops in */
export const LeadsPreview = () => (
  <SceneStage live className="h-full">
    <Window className="h-full">
      <div className="flex flex-col gap-2 p-4">
        <Bar w="60%" className="h-2.5 bg-fg/30" />
        <Bar w="40%" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE, delay: 0.15 }}
        className="mx-4 flex flex-col gap-2 rounded-lg border border-fg/10 bg-fg/[0.04] p-3"
      >
        {[0, 1].map((i) => (
          <span key={i} className="h-6 rounded-md border border-fg/10 bg-canvas" />
        ))}
        <span className="h-10 rounded-md border border-fg/10 bg-canvas" />
        <span className="mt-1 h-6 w-24 rounded-md bg-accent" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -18, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.9 }}
        className="absolute right-3 top-10 flex w-40 items-center gap-2 rounded-lg border border-accent/40 bg-canvas p-2 shadow-xl"
      >
        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-accent text-primary">
          <Bell className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
        <span className="flex flex-1 flex-col gap-1">
          <Bar w="85%" />
          <Bar w="55%" />
        </span>
      </motion.div>
    </Window>
  </SceneStage>
);

/* Efficient sales: an ad card and a rising curve */
export const SalesPreview = () => (
  <SceneStage live className="h-full">
    <div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-3">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
        className="flex flex-col rounded-xl border border-fg/10 bg-canvas/70 p-3"
      >
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-5 w-5 rounded-full bg-fg/20" />
          <Bar w="50%" />
        </div>
        <div className="flex-1 rounded-lg bg-gradient-to-br from-accent/70 to-accent/15" />
        <div className="mt-2 flex flex-col gap-1.5">
          <Bar w="90%" />
          <Bar w="60%" />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
        className="relative overflow-hidden rounded-xl border border-fg/10 bg-canvas/50 p-3"
      >
        <div className="flex flex-col gap-1.5">
          <Bar w="40%" />
          <Bar w="25%" />
        </div>
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[70%] w-full">
          <defs>
            <linearGradient id="sales-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgb(var(--color-accent-rgb))" stopOpacity="0.35" />
              <stop offset="1" stopColor="rgb(var(--color-accent-rgb))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 110 C 30 104, 50 96, 75 88 S 120 60, 145 48 S 180 20, 200 10 L 200 120 L 0 120 Z"
            fill="url(#sales-area)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          />
          <motion.path
            d="M0 110 C 30 104, 50 96, 75 88 S 120 60, 145 48 S 180 20, 200 10"
            fill="none"
            stroke="rgb(var(--color-accent-rgb))"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
          />
        </svg>
      </motion.div>
    </div>
  </SceneStage>
);

/* Less admin: the automation flow, with a done tick at the end */
export const AdminPreview = () => (
  <SceneStage live className="flex h-full flex-col justify-center gap-6 rounded-xl border border-fg/10 bg-canvas/40">
    <FlowScene inView live large />
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
      className="mx-auto flex items-center gap-2 rounded-full border border-fg/10 bg-canvas/70 px-3 py-2"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-primary">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      <Bar w="80px" />
    </motion.div>
  </SceneStage>
);

export const GOAL_PREVIEWS = [LeadsPreview, SalesPreview, AdminPreview];
