import { useEffect, useMemo, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { RevealWords, introMotion } from '../fx';
import { useLang } from '../../i18n/LangContext';
import { isSmallScreen } from '../motion/scroll';
import { CTA_IMAGE } from '../../seo/images';

/* Dark hero background: same grid + floating particles as the home hero */
export const HeroBackdrop = ({ count = 24, faint = false }) => {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDuration: `${4 + Math.random() * 4}s`,
        animationDelay: `${Math.random() * 4}s`,
        opacity: 0.35 + Math.random() * 0.4,
      })),
    [count]
  );
  return (
    <>
      <div className="absolute inset-0 grid-bg opacity-45 pointer-events-none" />
      {/* faint: the particle-float keyframes animate opacity, so dim the whole layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true" style={faint ? { opacity: 0.3 } : undefined}>
        {particles.map((style, i) => (
          <span key={i} className="particle" style={style} />
        ))}
      </div>
    </>
  );
};

/* Pointer position as springy motion values in -1..1 (fine pointers only) */
const usePointerParallax = () => {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 });
  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, x, y]);
  return [sx, sy];
};

/* Layered hero background. Each layer moves at its own speed with scroll and
   a little with the pointer: light pools (slow), grid + particles (medium).
   Static under reduced motion. */
export const HeroLayers = ({ particles = 24, faint = false }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const k = reduce ? 0 : isSmallScreen() ? 0.4 : 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const [px, py] = usePointerParallax();
  const slowY = useTransform(scrollYProgress, [0, 1], [0, 160 * k]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, 80 * k]);
  const poolX = useTransform(px, [-1, 1], [-18 * k, 18 * k]);
  const poolY = useTransform(py, [-1, 1], [-12 * k, 12 * k]);

  return (
    <div ref={ref} aria-hidden="true" className="hero-layers pointer-events-none absolute inset-0 overflow-hidden">
      {/* layers start above the hero, so moving down never reveals their top edge */}
      <motion.div style={{ y: slowY }} className="absolute inset-x-0 -top-48 bottom-0">
        <motion.div style={{ x: poolX, y: poolY }} className="absolute inset-0">
          <div className="glow-pool glow-pool--teal absolute -left-[12%] top-[-20%] h-[760px] w-[760px]" />
          <div className="glow-pool glow-pool--coral absolute -right-[8%] bottom-[-30%] h-[640px] w-[640px] opacity-80" />
        </motion.div>
      </motion.div>
      <motion.div style={{ y: midY }} className="absolute inset-x-0 -top-28 bottom-0">
        <HeroBackdrop count={particles} faint={faint} />
      </motion.div>
    </div>
  );
};

/* Full-bleed hero image behind the whole hero. Desktop: it covers the right
   ~72% and melts into the teal on the left, so the text sits on calm colour;
   mobile: it covers everything under a stronger teal veil. Drifts slowly
   with scroll (static under reduced motion). */
export const HeroImageBackdrop = ({ image, video, alt = '', priority = false }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const k = reduce ? 0 : isSmallScreen() ? 0.4 : 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140 * k]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.04 + 0.08 * k]);
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div style={{ y, scale }} className="hero-photo absolute -top-40 -bottom-8 right-0 w-full lg:w-[74%]">
        {video && !reduce ? (
          // muted + playsInline: autoplays on iOS too; the poster paints first
          // whole frame visible (no crop), centred on the hero area; edges feathered
          <div className="absolute inset-0 flex items-center justify-end pb-8 pt-40">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={video.poster}
              aria-hidden="true"
              className="hero-video aspect-video max-h-full w-full object-contain"
            >
              <source src={video.src} type="video/mp4" />
            </video>
          </div>
        ) : (
          <img
            src={(video ? video.still : image).src}
            srcSet={(video ? video.still : image).srcSet}
            sizes="(min-width: 1024px) 74vw, 100vw"
            width={(video ? video.still : image).width}
            height={(video ? video.still : image).height}
            alt={alt}
            fetchpriority={priority ? 'high' : 'low'}
            decoding="async"
            className="h-full w-full object-cover object-[62%_50%]"
          />
        )}
      </motion.div>
      {/* teal veil: strong over the text, clear over the illustration */}
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(var(--color-primary-rgb)/0.86)_0%,rgb(var(--color-primary-rgb)/0.72)_55%,rgb(var(--color-primary-rgb)/0.92)_100%)] lg:bg-[linear-gradient(90deg,rgb(var(--color-primary-rgb))_0%,rgb(var(--color-primary-rgb)/0.94)_30%,rgb(var(--color-primary-rgb)/0.45)_52%,rgb(var(--color-primary-rgb)/0.05)_75%)]" />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas to-transparent" />
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-canvas/80 to-transparent" />
    </div>
  );
};

/* Főoldal › Szolgáltatások › X  (crumbs: [{ name, path }], last = current) */
export const Breadcrumb = ({ crumbs }) => {
  const { svc } = useLang();
  return (
    <nav aria-label={svc.ui.breadcrumbLabel} className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-fg-3">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-fg-2">{crumb.name}</span>
              ) : (
                <>
                  <Link to={crumb.path} className="transition-colors hover:text-link">
                    {crumb.name}
                  </Link>
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

const fadeUp = (delay) => introMotion(delay);

const HeroTitle = ({ start, accent }) => (
  <h1 className="text-display-sm font-bold mb-6 break-words hyphens-auto">
    <RevealWords text={start} delay={0.2} stagger={0.06} />{' '}
    <RevealWords
      text={accent}
      delay={0.2 + start.split(' ').length * 0.06}
      stagger={0.06}
      className="gradient-text-animated"
    />
  </h1>
);

/* Compact dark header for /szolgaltatasok, /kapcsolat and the 404 page */
export const PageHero = ({ crumbs, titleStart, titleAccent, subtitle, children }) => (
  <section className="theme-dark relative overflow-hidden noise-overlay bg-canvas text-fg">
    {CTA_IMAGE && <HeroImageBackdrop image={CTA_IMAGE} />}
    <HeroLayers />
    <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-16 lg:pt-44 lg:pb-24">
      <div className="max-w-3xl">
        {crumbs && <Breadcrumb crumbs={crumbs} />}
        <HeroTitle start={titleStart} accent={titleAccent} />
        {/* only the 404 page passes a subtitle (it explains what happened) */}
        {subtitle && (
          <motion.p {...fadeUp(0.6)} className="text-lg lg:text-xl text-fg-2 max-w-2xl">
            {subtitle}
          </motion.p>
        )}
        {children}
      </div>
    </div>
  </section>
);

/* Prominent hero video (pages with a hero video, now: weboldal-keszites):
   a large, fully visible 16:9 clip beside the text on desktop and full-bleed
   under it on phones. No veil; only the edges feather into the hero. */
const HeroVideo = ({ video }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div {...introMotion(0.25, { opacity: 0, scale: 0.96 }, 0.8)} className="relative -mx-6 order-first lg:order-none lg:-my-10 lg:mr-0 lg:-ml-[55%] lg:w-[155%]">
      <span aria-hidden="true" className="pointer-events-none absolute -inset-[8%] bg-[radial-gradient(closest-side,rgb(var(--color-accent-rgb)/0.16),transparent)]" />
      {/* phones: a soft teal glow so the devices seem lit */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-[6%] bg-[radial-gradient(closest-side,rgb(var(--color-secondary-rgb)/0.5),transparent)] lg:hidden" />
      <div className="hero-video relative aspect-[4/3] w-full lg:aspect-video">
        {reduce ? (
          <img
            src={video.still.src}
            srcSet={video.still.srcSet}
            sizes="(min-width: 1024px) 80vw, 100vw"
            width={video.still.width}
            height={video.still.height}
            alt=""
            className="hidden h-full w-full object-cover lg:block"
          />
        ) : null}
        {/* poster under the video: the right one per breakpoint, even before JS */}
        <picture className={`absolute inset-0 ${reduce ? 'lg:hidden' : ''}`}>
          {video.mobilePoster && <source media="(max-width: 1023px)" srcSet={video.mobilePoster} />}
          <img src={video.poster} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        </picture>
        {!reduce && (
          // <source media> picks one file, so a phone never downloads the desktop clip
          <video autoPlay muted loop playsInline preload="auto" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover">
            {video.mobileSrc && <source media="(max-width: 1023px)" src={video.mobileSrc} type="video/mp4" />}
            <source src={video.src} type="video/mp4" />
          </video>
        )}
      </div>
    </motion.div>
  );
};

/* Service subpage hero: breadcrumb, H1, problem-led subtitle, two CTAs */
export const ServiceHero = ({ slug, service, image, video, crumbs }) => {
  const { svc } = useLang();
  const { hero } = service;
  const contactHref = `/kapcsolat?szolgaltatas=${slug}`;

  return (
    <section className="theme-dark relative overflow-hidden noise-overlay bg-canvas text-fg" data-testid="service-hero">
      {image && !video && <HeroImageBackdrop image={image} alt={hero.imageAlt} priority />}
      {video && isSmallScreen() ? <HeroLayers particles={8} faint /> : <HeroLayers />}
      <div className={`relative max-w-7xl mx-auto px-6 lg:px-12 lg:pt-44 lg:pb-24 ${video ? 'pt-24 pb-6' : 'pt-32 pb-16'}`}>
        <div
          className={`grid items-center gap-12 lg:gap-16 ${
            video ? 'gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8' : image ? 'lg:min-h-[52svh]' : ''
          }`}
        >
          <div className={image && !video ? 'max-w-2xl' : 'relative z-10 max-w-3xl'}>
            <Breadcrumb crumbs={crumbs} />
            <HeroTitle start={hero.titleStart} accent={hero.titleAccent} />

            {hero.chips && (
              <motion.ul {...fadeUp(0.7)} className="mb-10 flex flex-wrap gap-2">
                {hero.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-2"
                  >
                    {chip}
                  </li>
                ))}
              </motion.ul>
            )}

            <motion.div {...fadeUp(0.8)} className={video ? 'flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4' : 'flex flex-wrap gap-4'}>
              <Link
                to={contactHref}
                className={`btn-primary pressable flex items-center gap-2 group ${video ? 'justify-center max-sm:min-h-[54px] max-sm:w-full' : ''}`}
                data-testid="service-cta-primary"
              >
                {hero.primaryCta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={hero.secondaryHref}
                className={`btn-secondary pressable ${video ? 'max-sm:flex max-sm:min-h-[54px] max-sm:w-full max-sm:items-center max-sm:justify-center' : ''}`}
                data-testid="service-cta-secondary"
              >
                {hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          {video && <HeroVideo video={video} />}

        </div>

      </div>
    </section>
  );
};
