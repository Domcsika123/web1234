import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { REVEAL_IN_VIEW, SectionHeader, revealMotion } from '../fx';
import { useLang } from '../../i18n/LangContext';
import { SERVICE_SLUGS } from '../../i18n/services';
import { SERVICE_SHOWCASE } from '../../seo/images';

/* Home page: the four services as bare, transparent device mockups on the
   section background (no card, frame or fill), each with its name below;
   image + name form one link to the service subpage. Hover: the image lifts
   slightly and the name turns coral; no movement with reduced motion. */
// 4 services: 2×2 grid (home); 3 (related on a subpage): one row of three
export const ServiceShowcase = ({ slugs = SERVICE_SLUGS, inView, className = '' }) => {
  const { svc, lang } = useLang();
  const three = slugs.length === 3;
  return (
    <ul className={`grid gap-14 ${three ? 'md:grid-cols-3 md:gap-x-8 lg:gap-x-12' : 'md:grid-cols-2 md:gap-x-16 md:gap-y-20'} ${className}`}>
      {slugs.map((slug, i) => {
        const item = svc.items[slug];
        const pic = SERVICE_SHOWCASE[slug];
        return (
          <motion.li key={slug} {...revealMotion(inView, 0.12 + i * 0.07)}>
            <Link
              to={`/${slug}`}
              className="group block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              data-testid={`service-link-${slug}`}
            >
              <img
                src={pic.src}
                srcSet={pic.srcSet}
                sizes={three ? '(min-width: 1280px) 380px, (min-width: 768px) 31vw, 100vw' : '(min-width: 1280px) 590px, (min-width: 768px) 46vw, 100vw'}
                width={pic.width}
                height={pic.height}
                alt={`${item.name} – ${pic.alt[lang] || pic.alt.hu}`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full max-w-full motion-safe:transition-transform motion-safe:[transition-duration:250ms] motion-safe:ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.02]"
              />
              <h3 className="mt-3.5 text-center text-xl font-bold text-fg transition-colors [transition-duration:250ms] ease-out group-hover:text-accent lg:text-2xl">
                {item.name}
              </h3>
              {item.promo && (
                <div className="mt-3 flex flex-col items-center gap-1.5 text-center" data-testid={`service-promo-${slug}`}>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    {item.promo.badge}
                  </span>
                  <p className="whitespace-nowrap text-sm font-bold uppercase text-fg">
                    <s className="font-semibold text-fg-3 decoration-accent decoration-2">{item.promo.oldPrice}</s>{' '}
                    {item.promo.insteadLabel} <span className="text-accent">{item.promo.price}</span>
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wide text-fg-2">{item.promo.bonus}</p>
                </div>
              )}
            </Link>
          </motion.li>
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
        <ServiceShowcase inView={inView} className="mt-14 lg:mt-16" />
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
        <ServiceShowcase slugs={SERVICE_SLUGS.filter((s) => s !== current)} inView={inView} className="mt-14 lg:mt-16" />
      </div>
    </section>
  );
};
