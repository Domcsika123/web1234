import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone, X } from 'lucide-react';
import { REVEAL_IN_VIEW, SectionHeader, revealMotion, revealOnView } from '../fx';
import { useLang } from '../../i18n/LangContext';
import { AUDIENCE_ICONS, DELIVERABLE_ICONS, OFFER_ICONS } from './serviceIcons';
import { FanDeliverables } from './FanDeliverables';
import { ProblemMachine } from './ProblemMachine';
import { GlowField, Parallax, useMotionScale, useParallax } from '../motion/scroll';
import { CTA_IMAGE } from '../../seo/images';

// Services whose problem block is the sticky device (others: before/after rows)
const MACHINE_SLUGS = ['weboldal-keszites'];

const Header = ({ content, inView, testId, align }) => (
  <SectionHeader
    tag={content.tag}
    start={content.headlineStart}
    accent={content.headlineAccent}
    subtitle={content.subtitle}
    inView={inView}
    align={align}
    testId={testId}
  />
);

const trackPointer = (e) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

/* Before → after row: the problem dims, the connector draws, the solution
   lights up as the row reaches the middle of the screen */
const BeforeAfterRow = ({ item, labels, index }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'center 52%'] });
  const still = (a, b) => (reduce ? [b, b] : [a, b]);
  const problemOpacity = useTransform(scrollYProgress, [0.35, 1], still(1, 0.7));
  const solutionOpacity = useTransform(scrollYProgress, [0.2, 0.9], still(0.25, 1));
  const solutionY = useTransform(scrollYProgress, [0.2, 0.9], still(28, 0));
  const solutionScale = useTransform(scrollYProgress, [0.2, 0.9], still(0.97, 1));
  const line = useTransform(scrollYProgress, [0.15, 0.75], still(0, 1));

  return (
    <li ref={ref} className="grid items-stretch gap-3 md:grid-cols-[1fr_56px_1.15fr] md:gap-0">
      <motion.div
        style={{ opacity: problemOpacity }}
        className="flex flex-col justify-center rounded-[22px] border border-dashed border-fg/20 bg-fg/[0.025] p-6 lg:p-7"
      >
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">
          <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          {labels.problem}
        </p>
        <h3 className="mt-3 text-lg font-bold leading-snug text-fg-2 lg:text-xl">{item.problem}</h3>
      </motion.div>

      <div aria-hidden="true" className="relative hidden items-center md:flex">
        <span className="absolute inset-x-1 top-1/2 h-px bg-line" />
        <motion.span style={{ scaleX: line }} className="absolute inset-x-1 top-1/2 h-[2px] origin-left bg-accent" />
        <motion.span
          style={{ opacity: line }}
          className="relative z-10 mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-accent text-primary shadow-[0_0_0_6px_rgb(var(--color-accent-rgb)/0.15)]"
        >
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
        </motion.span>
      </div>

      <motion.div
        style={{ opacity: solutionOpacity, y: solutionY, scale: solutionScale }}
        className="theme-dark relative overflow-hidden rounded-[22px] bg-canvas p-6 text-fg shadow-[0_30px_60px_-34px_rgb(var(--color-primary-dark-rgb)/0.9)] lg:p-7"
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            index % 2 ? 'bg-[radial-gradient(80%_90%_at_0%_100%,rgb(var(--color-accent-rgb)/0.16),transparent_60%)]' : 'bg-[radial-gradient(80%_90%_at_100%_0%,rgb(var(--color-secondary-rgb)/0.5),transparent_60%)]'
          }`}
        />
        <p className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-hot">
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          {labels.solution}
        </p>
        <p className="relative mt-3 leading-relaxed text-fg">{item.solution}</p>
      </motion.div>
    </li>
  );
};

/* 01 – Pain points of the small business, each with how we solve it */
export const ProblemSolution = ({ slug, content }) => {
  const { svc } = useLang();
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const labels = { problem: svc.ui.problem, solution: svc.ui.solution };
  const machine = MACHINE_SLUGS.includes(slug);
  return (
    <section ref={ref} className="theme-light relative bg-canvas text-fg py-24 lg:py-32" data-testid="service-problems">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[480px] dot-bg fade-mask-y opacity-70" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <Header content={content} inView={inView} testId="service-problems-headline" />
        {machine ? (
          <ProblemMachine items={content.items} />
        ) : (
          <ul className="mx-auto mt-14 flex max-w-6xl flex-col gap-5 lg:mt-16 lg:gap-6">
            {content.items.map((item, i) => (
              <BeforeAfterRow key={item.problem} item={item} labels={labels} index={i} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

/* 02 – Deliverables as a bento: two wide image cells frame four compact ones.
   lg: [A ×2][B][C] / [D][E][F ×2]. Cells drift at slightly different speeds. */
const CELL_DRIFT = [10, 30, 18, 24, 34, 12];

const DeliverableCell = ({ item, Icon, index, image, inView, wide }) => (
  <motion.li
    {...revealMotion(inView, 0.12 + index * 0.06)}
    className={wide ? 'sm:col-span-2' : ''}
  >
    <Parallax distance={CELL_DRIFT[index % CELL_DRIFT.length]} className="h-full">
      <div
        onMouseMove={trackPointer}
        className={`bento-card group flex h-full border border-fg/10 bg-fg/[0.035] ${wide ? 'flex-col md:flex-row' : 'flex-col'}`}
      >
        {wide && image && (
          <div className="relative overflow-hidden md:order-2 md:w-[52%]">
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 1024px) 380px, 100vw"
              width={image.width}
              height={image.height}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-56 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] md:h-full"
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/70 via-transparent to-transparent md:bg-gradient-to-r md:from-canvas/80 md:via-canvas/10" />
          </div>
        )}
        <div className={`relative z-[2] flex flex-col p-7 ${wide ? 'md:w-[48%] md:justify-center lg:p-8' : ''}`}>
          <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-fg/10 bg-canvas shadow-[0_0_30px_-6px_rgb(var(--tone-rgb)/0.45)]">
            <Icon className="h-5 w-5 text-tone transition-colors duration-300 group-hover:text-hot" strokeWidth={2} />
          </span>
          <h3 className={`mt-5 font-bold text-fg ${wide ? 'text-xl lg:text-2xl' : 'text-lg'}`}>{item.title}</h3>
          <p className="mt-2 text-fg-2 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </Parallax>
  </motion.li>
);

export const Deliverables = ({ slug, content, images = [], offer }) => {
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const icons = DELIVERABLE_ICONS[slug];
  const last = content.items.length - 1;
  // With an offer (website page): offer cards first, then the deliverables,
  // all in one fan-animated grid. Texts are used as they are.
  const fanItems = offer && [
    ...offer.map((o, i) => ({ Icon: OFFER_ICONS[i], title: o.title, text: o.text })),
    ...content.items.map((item, i) => ({
      Icon: icons[i],
      title: item.title,
      text: item.description,
      wide: i === 0 || i === last,
      image: i === 0 ? images[0] : i === last ? images[1] : null,
    })),
  ];
  return (
    <section
      id="mit-kapsz"
      ref={ref}
      className="theme-dark bg-canvas text-fg relative py-24 lg:py-32 scroll-mt-20"
      data-testid="service-deliverables"
    >
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <GlowField strength={0.8} />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <Header content={content} inView={inView} testId="service-deliverables-headline" />
        {fanItems ? (
          <FanDeliverables items={fanItems} />
        ) : (
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {content.items.map((item, i) => {
            const wide = i === 0 || i === last;
            return (
              <DeliverableCell
                key={item.title}
                item={item}
                Icon={icons[i]}
                index={i}
                inView={inView}
                wide={wide}
                image={wide ? images[i === 0 ? 0 : 1] : null}
              />
            );
          })}
        </ul>
        )}
      </div>
    </section>
  );
};

/* 04 – Who it is for: an editorial index list next to a sticky illustration */
export const Audience = ({ slug, content, image }) => {
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const icons = AUDIENCE_ICONS[slug];
  // small drift: the 12% zoom always covers it, so the frame never shows an edge
  const [imgRef, imgY] = useParallax(18);
  return (
    <section ref={ref} className="theme-dark bg-canvas text-fg relative py-24 lg:py-32" data-testid="service-audience">
      <GlowField tone="teal" strength={0.7} />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className={`grid gap-12 lg:gap-20 ${image ? 'lg:grid-cols-[0.95fr_1.05fr]' : ''}`}>
          <div className={image ? 'lg:sticky lg:top-28 lg:self-start' : ''}>
            <Header content={content} inView={inView} align={image ? 'left' : 'center'} testId="service-audience-headline" />
            {image && (
              <div ref={imgRef} className="relative mt-10 overflow-hidden rounded-[28px] border border-fg/10">
                <motion.img
                  style={{ y: imgY, scale: 1.12 }}
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  width={image.width}
                  height={image.height}
                  alt={content.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                />
              </div>
            )}
          </div>
          <ul className={`border-t border-fg/10 ${image ? '' : 'grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-10'}`}>
            {content.items.map((item, i) => {
              const Icon = icons[i];
              return (
                <motion.li
                  key={item.title}
                  {...revealOnView(i * 0.05)}
                  className="group relative flex gap-5 border-b border-fg/10 py-6 lg:py-7"
                >
                  <span aria-hidden="true" className="absolute -left-4 top-6 bottom-6 w-[3px] origin-top scale-y-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-y-100 lg:-left-6" />
                  <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-fg/10 bg-fg/[0.04] transition-colors duration-300 group-hover:border-accent/50 group-hover:bg-accent/10">
                    <Icon className="h-6 w-6 text-tone transition-colors duration-300 group-hover:text-hot" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="transition-transform duration-300 group-hover:translate-x-1">
                    <h3 className="text-lg font-bold text-fg lg:text-xl">{item.title}</h3>
                    <p className="mt-1.5 text-fg-2 leading-relaxed">{item.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* References placeholder.
   TODO: referencia – ha lesznek valódi, engedélyezett referenciák, ide kerülnek
   (név, iparág, rövid eredmény, link). Amíg a lista üres, a szekció nem jelenik
   meg, így nem kerül ki kitalált tartalom az oldalra. */
// Példa elem: { name: 'Cégnév', industry: 'Szépségipar', text: 'Mit csináltunk', href: 'https://...' }
const REFERENCES = [];

export const ReferencesSlot = () => {
  if (REFERENCES.length === 0) return null;
  return (
    <section className="theme-light bg-canvas text-fg py-24 lg:py-32" data-testid="service-references">
      <ul className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-6 md:grid-cols-3">
        {REFERENCES.map((ref) => (
          <li key={ref.name} className="rounded-2xl border border-line bg-surface p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">{ref.industry}</p>
            <h3 className="mt-2 text-lg font-bold">{ref.name}</h3>
            <p className="mt-2 text-fg-2">{ref.text}</p>
            {ref.href && <a href={ref.href} className="link mt-4 inline-block text-sm">{ref.href}</a>}
          </li>
        ))}
      </ul>
    </section>
  );
};

/* 05 – "Egyedi árajánlat": a dark teal island with a drifting coral glow */
export const CustomQuote = ({ slug, content }) => {
  const { svc } = useLang();
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const ui = svc.ui.pricing;
  return (
    <section
      id="arak"
      ref={ref}
      className="theme-light bg-canvas text-fg py-24 lg:py-32 scroll-mt-20"
      data-testid="service-pricing"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Header content={content} inView={inView} testId="service-pricing-headline" />
        <motion.article
          {...revealMotion(inView, 0.2)}
          className="island theme-dark mx-auto mt-14 max-w-5xl text-fg lg:mt-16"
        >
          <GlowField tone="coral" strength={1.2} />
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="relative grid gap-10 p-8 md:grid-cols-[1fr_1.1fr] md:gap-12 lg:p-14">
            <header className="flex flex-col">
              <h3 className="text-3xl lg:text-4xl font-black tracking-tight text-fg" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {ui.customTitle}
              </h3>
              <p className="mt-4 text-fg-2 leading-relaxed">{ui.customLead}</p>
              <Link
                to={`/kapcsolat?szolgaltatas=${slug}`}
                className="btn-primary pressable cta-halo relative mt-8 inline-flex items-center gap-2 self-start group"
              >
                {ui.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </header>
            <div className="rounded-[22px] border border-fg/10 bg-fg/[0.05] p-6 backdrop-blur-sm lg:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">{ui.factorsLabel}</p>
              <ul className="mt-5 flex flex-col gap-3.5">
                {content.factors.map((factor, i) => (
                  <motion.li
                    key={factor}
                    {...revealMotion(inView, 0.35 + i * 0.06)}
                    className="flex items-start gap-3 text-sm text-fg"
                  >
                    <span className="mt-px flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/20">
                      <Check className="h-3 w-3 text-hot" strokeWidth={3} />
                    </span>
                    {factor}
                  </motion.li>
                ))}
              </ul>
              {content.note && <p className="mt-6 text-xs text-fg-3 leading-relaxed">{content.note}</p>}
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

/* Closing call to action: a large dark island with an illustrated, parallax
   background, sunk into a light band */
export const ClosingCta = ({ content, href }) => {
  const { svc } = useLang();
  const k = useMotionScale();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-32 * k, 32 * k]);
  const panelScale = useTransform(scrollYProgress, [0, 0.4], k ? [0.94, 1] : [1, 1]);
  return (
    <section ref={ref} className="theme-light bg-canvas py-16 lg:py-24" data-testid="closing-cta">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div style={{ scale: panelScale }} className="island theme-dark text-fg">
          <motion.img
            style={{ y: bgY, scale: 1.18 }}
            src={CTA_IMAGE.src}
            srcSet={CTA_IMAGE.srcSet}
            sizes="(min-width: 1280px) 1200px, 100vw"
            width={CTA_IMAGE.width}
            height={CTA_IMAGE.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_45%,rgb(var(--color-primary-rgb)/0.85),rgb(var(--color-primary-rgb)/0.35)_70%,transparent)]" />
          <motion.div {...revealOnView()} className="relative mx-auto max-w-3xl px-6 py-20 text-center lg:py-28">
            <h2 className="text-headline font-bold">
              {content.headlineStart} <span className="gradient-text-animated">{content.headlineAccent}</span>
            </h2>
            <p className="mt-5 text-lg text-fg-2">{content.text}</p>
            <div className="mt-10 flex flex-col items-center gap-5">
              <Link to={href} className="btn-primary pressable cta-halo relative inline-flex items-center gap-2 group">
                {content.button}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="flex items-center gap-2 text-sm text-fg-2">
                {svc.ui.orCall}
                <a href="tel:+36306489678" className="link inline-flex items-center gap-1.5 font-medium">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  +36 30 648 9678
                </a>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
