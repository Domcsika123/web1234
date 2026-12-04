import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { REVEAL_IN_VIEW, SectionHeader, revealMotion } from '../fx';
import { useLang } from '../../i18n/LangContext';
import { SERVICE_SLUGS } from '../../i18n/services';
import { SERVICE_ICONS } from './serviceIcons';
import { SERVICE_CARD_IMAGES } from '../../seo/images';
import { Parallax } from '../motion/scroll';

/* Bento layout for the four services: the wide cells alternate sides
   ([web ×3][ads ×2] / [automation ×2][crm ×3] on a 5-column grid) and are the
   dark teal ones, so the grid has a light/dark rhythm of its own. */
const BENTO_4 = {
  'weboldal-keszites': { span: 'lg:col-span-3', dark: true },
  hirdeteskezeles: { span: 'lg:col-span-2', dark: false },
  automatizacio: { span: 'lg:col-span-2', dark: false },
  'egyedi-szoftver-crm': { span: 'lg:col-span-3', dark: true },
};

// Cards in the second column drift a little faster: a quiet, layered feel
const DRIFT = [10, 34, 26, 12];

const trackPointer = (e) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const ServiceCard = ({ slug, index, dark, span, withBullets, sectionInView }) => {
  const { svc } = useLang();
  const item = svc.items[slug];
  const Icon = SERVICE_ICONS[slug];
  const photo = SERVICE_CARD_IMAGES[slug];

  return (
    <motion.li {...revealMotion(sectionInView, 0.12 + index * 0.07)} className={`${span} sm:col-span-1`}>
      <Parallax distance={DRIFT[index % DRIFT.length]} className="h-full">
        <Link
          to={`/${slug}`}
          onMouseMove={trackPointer}
          className={`bento-card group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            dark ? 'theme-dark bg-canvas text-fg' : 'lift text-fg'
          }`}
          data-testid={`service-link-${slug}`}
        >
          {dark && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_0%,rgb(var(--color-secondary-rgb)/0.45),transparent_60%)]"
            />
          )}
          {photo && (
            <div className={`relative h-48 overflow-hidden border-b lg:h-56 ${dark ? 'border-fg/10' : 'border-line'}`}>
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="(min-width: 1024px) 560px, 100vw"
                width={photo.width}
                height={photo.height}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          )}
          <div className="relative z-[2] flex flex-1 flex-col p-7 lg:p-8">
            <div className="flex items-center gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${dark ? 'bg-fg/10' : 'bg-secondary-soft'}`}>
                <Icon className={`h-5 w-5 ${dark ? 'text-tone' : 'text-secondary'}`} strokeWidth={2} />
              </span>
              <h3 className="text-xl font-bold text-fg">{item.name}</h3>
            </div>
            <p className="mt-3 max-w-md text-fg-2 leading-relaxed">{item.short}</p>
            {withBullets && (
              <ul className="mt-5 flex flex-col gap-2.5">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-fg">
                    <span className={`mt-px flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${dark ? 'bg-accent/20' : 'bg-secondary-soft'}`}>
                      <Check className={`h-3 w-3 ${dark ? 'text-hot' : 'text-secondary'}`} strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            )}
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-hot">
              {svc.ui.details}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
            </span>
          </div>
        </Link>
      </Parallax>
    </motion.li>
  );
};

/* One clickable card per service, linking to its subpage */
export const ServiceGrid = ({ slugs = SERVICE_SLUGS, inView, withBullets = false, className = '' }) => {
  const isFull = slugs.length === 4;
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 lg:gap-6 ${isFull ? 'lg:grid-cols-5' : 'lg:grid-cols-3'} ${className}`}>
      {slugs.map((slug, i) => {
        const layout = isFull ? BENTO_4[slug] : { span: '', dark: i === 1 };
        return (
          <ServiceCard
            key={slug}
            slug={slug}
            index={i}
            dark={layout.dark}
            span={layout.span}
            withBullets={withBullets}
            sectionInView={inView}
          />
        );
      })}
    </ul>
  );
};

/* Home page "Szolgáltatásaink" section */
export const ServicesOverview = () => {
  const { svc } = useLang();
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const ui = svc.ui.overview;
  return (
    <section
      id="szolgaltatasaink"
      ref={ref}
      className="theme-light relative bg-canvas text-fg py-24 lg:py-32 scroll-mt-20"
      data-testid="services-overview"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px] dot-bg fade-mask-y opacity-70" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          tag={ui.tag}
          start={ui.headlineStart}
          accent={ui.headlineAccent}
          subtitle={ui.subtitle}
          inView={inView}
          testId="services-overview-headline"
        />
        <ServiceGrid inView={inView} className="mt-14 lg:mt-16" />
        <motion.div {...revealMotion(inView, 0.4)} className="mt-12 text-center">
          <Link
            to="/szolgaltatasok"
            className="font-medium text-hot underline underline-offset-4 decoration-1 hover:decoration-2"
          >
            {ui.all} →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

/* Cross-selling: the other three services */
export const RelatedServices = ({ current, tag }) => {
  const { svc } = useLang();
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const ui = svc.ui.related;
  return (
    <section ref={ref} className="theme-light relative bg-canvas text-fg pt-24 pb-10 lg:pt-32 lg:pb-12" data-testid="related-services">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-bg fade-mask-y opacity-60" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader tag={tag || ui.tag} start={ui.headlineStart} accent={ui.headlineAccent} inView={inView} />
        <ServiceGrid
          slugs={SERVICE_SLUGS.filter((s) => s !== current)}
          inView={inView}
          className="mt-14 lg:mt-16"
        />
      </div>
    </section>
  );
};
