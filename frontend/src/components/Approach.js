import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Check, Target, TrendingUp, Wrench } from 'lucide-react';
import { REVEAL_IN_VIEW, SectionTag, revealMotion, revealHeading } from './fx';
import { GOAL_IMAGES } from '../seo/images';
import { GlowField, Parallax } from './motion/scroll';

const goalIcons = [Target, TrendingUp, Wrench];
const TAB_MS = 6500;

/* Goal tabs with an answer panel (optional photo per tab). The active tab carries a progress
   bar and advances on its own; hovering or focusing the tabs pauses it.
   No auto-advance under reduced motion. */
const GoalSelector = ({ content, inView }) => {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();
  const answer = content.goalAnswers[active];
  const ActiveIcon = goalIcons[active] || Target;
  const photo = GOAL_IMAGES[active];
  const hasPhotos = GOAL_IMAGES.some(Boolean);
  const auto = !reduce;
  const paused = hold || !inView;
  const next = () => setActive((i) => (i + 1) % content.goals.length);

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
      <div
        className="flex flex-col gap-3"
        role="tablist"
        aria-label={content.question}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
      >
        {content.goals.map((goal, index) => {
          const Icon = goalIcons[index] || Target;
          const isActive = index === active;
          return (
            <button
              key={goal}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={`relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-[border-color,color,box-shadow] duration-300 lg:p-5 ${
                isActive ? 'lift border-transparent text-fg' : 'border-line text-fg-2 hover:border-secondary/50 hover:text-fg'
              }`}
            >
              <span className={`relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition-colors ${isActive ? 'bg-primary text-accent' : 'bg-fg/5 text-tone'}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="relative text-base font-semibold lg:text-lg">{goal}</span>
              <ArrowRight className={`relative ml-auto h-5 w-5 transition-[opacity,transform,color] ${isActive ? 'translate-x-0 text-hot opacity-100' : '-translate-x-2 opacity-0'}`} />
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

      <Parallax distance={24} className="h-full">
        <div role="tabpanel" className="theme-dark relative h-full overflow-hidden rounded-[28px] bg-canvas text-fg shadow-[0_40px_80px_-40px_rgb(var(--color-primary-dark-rgb)/0.7)]">
          <GlowField tone="coral" strength={0.9} />
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className={`relative grid h-full gap-6 p-6 lg:items-center lg:gap-8 lg:p-10 ${hasPhotos ? 'lg:grid-cols-[1.05fr_1fr]' : ''}`}>
            {hasPhotos && (
              <div className="relative h-52 overflow-hidden rounded-2xl lg:h-64">
                <AnimatePresence mode="wait">
                  {photo && (
                    <motion.img
                      key={active}
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(min-width: 1024px) 420px, 100vw"
                      width={photo.width}
                      height={photo.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                </AnimatePresence>
              </div>
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15">
                    <ActiveIcon className="h-5 w-5 text-hot" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-tone">{content.weBuild}</span>
                </div>
                <h4 className="mt-5 text-2xl font-bold text-fg lg:text-[1.75rem] lg:leading-tight">{answer.title}</h4>
                <ul className="mt-5 flex flex-col gap-3">
                  {answer.points.map((point, i) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                      className="flex items-start gap-3 text-fg"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/20">
                        <Check className="h-3 w-3 text-hot" />
                      </span>
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Parallax>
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
          <motion.div ref={panelRef} {...revealMotion(goalInView, 0.08)}>
            <GoalSelector content={content} inView={panelInView} />
          </motion.div>
          <p className="mt-8 text-center lg:text-left text-fg-2">{content.answerLine}</p>
        </div>

        <PartnerQuote content={content} />
      </div>
    </section>
  );
};
