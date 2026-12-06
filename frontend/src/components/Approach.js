import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { REVEAL_IN_VIEW, SectionTag, revealMotion, revealHeading } from './fx';
import { GlowField } from './motion/scroll';
import { AlphaVideo } from './AlphaVideo';
import { useLang } from '../i18n/LangContext';

// about one loop of the 3 s clips per tab
const TAB_MS = 3250;
const FADE_S = 0.3;

/* One tab per service, in the order of the goals copy. Each clip is a 3 s,
   4:3 seamless loop with a transparent background: VP9 WebM, a packed MP4
   for Safari (see AlphaVideo) and a transparent poster (the first frame,
   also the reduced-motion still). */
const GOAL_SERVICES = [
  { slug: 'weboldal-keszites', video: 'szemlelet-weboldal' },
  { slug: 'hirdeteskezeles', video: 'szemlelet-hirdeteskezeles' },
  { slug: 'automatizacio', video: 'szemlelet-automatizacio' },
  { slug: 'egyedi-szoftver-crm', video: 'szemlelet-crm' },
];
const clip = (name) => ({
  webm: `/videos/${name}-atlatszo.webm`,
  packed: `/videos/${name}-alpha.mp4`,
  poster: `/videos/${name}-poster.webp`,
});

/* The stacked clips: only the active one is visible and playing, and it
   restarts from 0 on every switch. The first clip preloads; the rest load
   once the section comes near (or their tab is hovered/clicked). Playback
   stops while the section is off-screen. Reduced motion: posters only. */
const GoalVideos = ({ active, near, playing, warm, reduce }) => {
  const refs = useRef([]);

  // start loading a clip once it is wanted (preload "none" → "auto" + load())
  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (v && (near || warm.has(i)) && v.preload !== 'auto') {
        v.preload = 'auto';
        if (v.readyState === 0) v.load();
      }
    });
  }, [near, warm]);

  // play the active clip from the start; pause the rest
  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && playing) {
        v.play().catch(() => {});
      } else {
        v.pause();
        if (i !== active) v.currentTime = 0;
      }
    });
  }, [active, playing]);

  return (
    <div className="relative aspect-[4/3] w-full" aria-hidden="true">
      {GOAL_SERVICES.map(({ video }, i) => {
        const src = clip(video);
        const on = i === active;
        const layer = `absolute inset-0 h-full w-full object-contain transition-opacity ease-out ${on ? 'opacity-100' : 'opacity-0'}`;
        const style = { transitionDuration: `${FADE_S * 1000}ms` };
        return reduce ? (
          <img key={video} src={src.poster} alt="" width="1108" height="832" loading="lazy" decoding="async" className={layer} style={style} />
        ) : (
          <AlphaVideo
            key={video}
            ref={(el) => (refs.current[i] = el)}
            {...src}
            width={1108}
            height={832}
            preload={i === 0 ? 'auto' : 'none'}
            className={layer}
            style={style}
          />
        );
      })}
    </div>
  );
};

// The tabs + panel layout from lg (1024 px); below it an accordion
const DESKTOP_QUERY = '(min-width: 1024px)';
const useDesktop = () => {
  const [desktop, setDesktop] = useState(() => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return desktop;
};

// soft, lighter teal "stage" light behind a clip
const STAGE_LIGHT = { background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06), transparent 65%)' };

const tabSurface = (isActive) =>
  `rounded-2xl border transition-[background-color,box-shadow] duration-300 ${isActive ? 'lift border-transparent' : 'border-line hover:bg-white/50'}`;
const focusRing = 'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

// service name above, the question below, always on one line
const TabText = ({ goal, isActive }) => (
  <span className="block min-w-0">
    <span className={`block font-mono text-xs uppercase tracking-[0.16em] transition-colors ${isActive ? 'text-hot' : 'text-fg-3'}`}>{goal.label}</span>
    <span className={`mt-1.5 block [text-wrap:balance] text-[clamp(15px,1.25vw,18px)] font-semibold transition-colors ${isActive ? 'text-fg' : 'text-fg/80'}`}>
      {goal.question}
    </span>
  </span>
);

const AnswerText = ({ content, index }) => {
  const { svc } = useLang();
  const answer = content.goalAnswers[index];
  const { slug } = GOAL_SERVICES[index];
  return (
    <>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-tone">{content.weBuild}</span>
      <h4 className="mt-3 text-[clamp(26px,2.2vw,34px)] font-bold leading-[1.15] text-fg">{answer.title}</h4>
      <ul className="mt-5 flex flex-col gap-2.5 text-base">
        {answer.points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-fg">
            <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/20">
              <Check className="h-3 w-3 text-hot" aria-hidden="true" />
            </span>
            {point}
          </li>
        ))}
      </ul>
      <Link
        to={`/${slug}`}
        className="group mt-6 inline-flex items-center gap-2 font-semibold text-hot underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        data-testid={`goal-link-${slug}`}
      >
        {svc.items[slug].name}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </>
  );
};

/* Desktop: "Hol akad el most a vállalkozásod?" – four tabs (4/12) beside
   one panel (8/12), same height. The active tab carries a progress bar and
   advances on its own; hovering or focusing the tabs pauses it, a click
   stops it for good. Arrow keys, Home and End move between tabs. No
   auto-advance under reduced motion. */
const GoalSelector = ({ content, inView, near, reduce }) => {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [warm, setWarm] = useState(() => new Set([0]));
  const tabRefs = useRef([]);
  const count = content.goals.length;
  const auto = !reduce && !stopped;
  const paused = hold || !inView;
  const next = () => setActive((i) => (i + 1) % count);
  const warmUp = (i) => setWarm((w) => (w.has(i) ? w : new Set(w).add(i)));
  const choose = (i) => {
    warmUp(i);
    setStopped(true);
    setActive(i);
  };
  const onKeyDown = (e) => {
    const moves = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: count - 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const i = (moves[e.key] + count) % count;
    choose(i);
    tabRefs.current[i]?.focus();
  };

  return (
    <div className="grid grid-cols-[minmax(0,4fr)_minmax(0,8fr)] items-stretch gap-5">
      <div
        className="grid grid-rows-4 gap-3"
        role="tablist"
        aria-label={content.question}
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
      >
        {content.goals.map((goal, index) => {
          const isActive = index === active;
          return (
            <button
              key={goal.label}
              ref={(el) => (tabRefs.current[index] = el)}
              id={`goal-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="goal-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => choose(index)}
              onMouseEnter={() => warmUp(index)}
              className={`relative flex h-full items-center overflow-hidden py-4 pl-5 pr-12 text-left ${tabSurface(isActive)} ${focusRing}`}
            >
              <TabText goal={goal} isActive={isActive} />
              <ArrowRight
                aria-hidden="true"
                className={`absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-hot transition-[opacity,transform] duration-300 ${isActive ? 'opacity-100' : '-translate-x-2 opacity-0'}`}
              />
              {isActive && auto && (
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-fg/5">
                  <span
                    key={active}
                    data-paused={paused}
                    onAnimationEnd={next}
                    className="tab-progress block h-full bg-accent"
                    style={{ '--tab-ms': `${TAB_MS}ms` }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        id="goal-panel"
        role="tabpanel"
        aria-labelledby={`goal-tab-${active}`}
        className="theme-dark relative overflow-hidden rounded-[28px] bg-canvas text-fg shadow-[0_40px_80px_-40px_rgb(var(--color-primary-dark-rgb)/0.7)]"
      >
        <GlowField tone="coral" strength={0.9} />
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
        <div className="relative grid h-full grid-cols-[minmax(0,58fr)_minmax(0,42fr)] items-center gap-3 py-4 pl-1 pr-6">
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-[8%]" style={STAGE_LIGHT} />
            <GoalVideos active={active} near={near} playing={inView} warm={warm} reduce={reduce} />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: FADE_S, ease: 'easeOut' } }}
              exit={{ opacity: 0, transition: { duration: FADE_S / 2 } }}
            >
              <AnswerText content={content} index={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// One clip for the open accordion item (same sources and rules as above)
const GoalClip = ({ name, playing, reduce }) => {
  const ref = useRef(null);
  const src = clip(name);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);
  if (reduce) {
    return <img src={src.poster} alt="" width="1108" height="832" decoding="async" className="block aspect-[4/3] w-full object-contain" />;
  }
  return (
    <div className="relative">
      <AlphaVideo ref={ref} {...src} width={1108} height={832} className="block aspect-[4/3] w-full object-contain" />
    </div>
  );
};

/* Below lg: an accordion. Tapping a question opens its own panel right
   under it (clip on top, then the answer); one open at a time, the first by
   default, no auto-advance. If the opened item's top ends up under the
   navbar, the page scrolls back to it. */
const GoalAccordion = ({ content, playing, reduce }) => {
  const [open, setOpen] = useState(0);
  const headRefs = useRef([]);
  const reveal = (i) => {
    const el = headRefs.current[i];
    if (el && el.getBoundingClientRect().top < 96) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="flex flex-col gap-3">
      {content.goals.map((goal, index) => {
        const isOpen = index === open;
        return (
          <div key={goal.label} className={`overflow-hidden ${tabSurface(isOpen)}`}>
            <button
              ref={(el) => (headRefs.current[index] = el)}
              id={`goal-acc-${index}`}
              type="button"
              aria-expanded={isOpen}
              aria-controls={`goal-acc-panel-${index}`}
              onClick={() => setOpen(isOpen ? -1 : index)}
              className={`flex w-full scroll-mt-28 items-center gap-3 rounded-2xl px-5 py-4 text-left ${focusRing}`}
            >
              <span className="min-w-0 flex-1">
                <TabText goal={goal} isActive={isOpen} />
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`h-5 w-5 flex-shrink-0 transition-transform [transition-duration:250ms] ${isOpen ? 'rotate-180 text-hot' : 'text-fg-3'}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={`goal-acc-panel-${index}`}
                  role="region"
                  aria-labelledby={`goal-acc-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.25, ease: 'easeOut' }}
                  onAnimationComplete={(def) => def.height === 'auto' && reveal(index)}
                  className="overflow-hidden"
                >
                  <div className="theme-dark relative mx-2 mb-2 overflow-hidden rounded-[20px] bg-canvas text-fg">
                    <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
                    <div className="relative">
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={STAGE_LIGHT} />
                      <GoalClip name={GOAL_SERVICES[index].video} playing={playing} reduce={reduce} />
                    </div>
                    <div className="relative px-5 pb-6 pt-1">
                      <AnswerText content={content} index={index} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

/* Partner statement: words fill from faint to full as it scrolls through */
const FillWord = ({ word, progress, start, end, className }) => {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={className}>
      {word}
    </motion.span>
  );
};

const PartnerQuote = ({ content }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const segments = [
    { text: content.partnerStart, className: '' },
    { text: content.partnerAccent, className: 'font-semibold' },
    { text: content.partnerEnd, className: '' },
  ];
  const words = segments.flatMap((seg, s) =>
    String(seg.text)
      .split(' ')
      .filter(Boolean)
      .map((w, i) => ({ w, className: seg.className, key: `${s}-${i}`, glue: s === 2 && i === 0 && /^[,.;:]/.test(w) }))
  );
  const n = words.length;

  return (
    <blockquote ref={ref} className="relative mt-24 max-w-4xl pl-8 lg:mt-32 lg:pl-12">
      <span className="absolute left-0 top-0 h-full w-[3px] rounded-full bg-gradient-to-b from-tone via-tone to-transparent" />
      <span className="absolute -left-2 -top-10 select-none text-[7rem] leading-none text-tone/15" style={{ fontFamily: 'Outfit, sans-serif' }}>
        “
      </span>
      <p className="text-xl leading-snug text-fg lg:text-3xl">
        {words.map(({ w, className, key, glue }, i) =>
          reduce ? (
            <span key={key} className={className}>{glue ? w : ` ${w}`}</span>
          ) : (
            <span key={key}>
              {glue || i === 0 ? '' : ' '}
              <FillWord word={w} progress={scrollYProgress} start={i / n} end={(i + 1.5) / n} className={className} />
            </span>
          )
        )}
      </p>
    </blockquote>
  );
};

export const Approach = ({ content }) => {
  const [goalRef, goalInView] = useInView(REVEAL_IN_VIEW);
  const [panelRef, panelInView] = useInView({ rootMargin: '0px' });
  // "near": start loading the other clips a little before the panel scrolls in
  const [nearRef, panelNear] = useInView({ rootMargin: '400px 0px', triggerOnce: true });
  const desktop = useDesktop();
  const reduce = useReducedMotion();

  return (
    <section id="approach" className="theme-light bg-canvas text-fg relative py-24 lg:py-32 overflow-hidden" data-testid="approach-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-bg fade-mask-y opacity-60" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Interactive goal selector */}
        <div ref={goalRef}>
          <motion.div
            {...revealHeading(goalInView)}
            className="mb-10 max-w-3xl mx-auto text-center lg:mx-0 lg:text-left"
          >
            <SectionTag>{content.tag}</SectionTag>
            <p className="mt-6 font-mono text-sm text-fg-3">{content.questionIntro}</p>
            <h3 className="mt-3 text-2xl lg:text-4xl font-bold text-fg">{content.question}</h3>
          </motion.div>
          <div ref={nearRef}>
            <motion.div ref={panelRef} {...revealMotion(goalInView, 0.08)}>
              {desktop ? (
                <GoalSelector content={content} inView={panelInView} near={panelNear} reduce={reduce} />
              ) : (
                <GoalAccordion content={content} playing={panelInView} reduce={reduce} />
              )}
            </motion.div>
          </div>
          <p className="mt-6 text-center font-medium text-fg/80">{content.answerLine}</p>
        </div>

        <PartnerQuote content={content} />
      </div>
    </section>
  );
};
