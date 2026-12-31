import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { REVEAL_IN_VIEW, SectionHeader, revealMotion } from './fx';
import { GlowField, Parallax } from './motion/scroll';

const scrollToContact = () => {
  const el = document.querySelector('#contact');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

// On the home page the CTA scrolls to #contact; elsewhere it links to /kapcsolat.
const PlanCta = ({ contactHref, className, children, ...rest }) =>
  contactHref ? (
    <Link to={contactHref} className={className} {...rest}>{children}</Link>
  ) : (
    <button type="button" onClick={scrollToContact} className={className} {...rest}>{children}</button>
  );

/* Inside the dark island: the featured plan is a raised light card with a
   coral rim and glow; the others are glass panels that drift slightly. */
const PlanCard = ({ plan, content, index, inView, contactHref }) => (
  <motion.article
    {...revealMotion(inView, 0.15 + index * 0.06)}
    className={`relative flex h-full flex-col rounded-[24px] p-7 lg:px-7 lg:py-6 ${
      plan.featured
        ? 'theme-light bg-canvas text-fg ring-2 ring-accent shadow-[0_40px_90px_-30px_rgb(var(--color-accent-rgb)/0.55)] lg:-my-3 lg:py-6'
        : 'border border-fg/10 bg-fg/[0.07] text-fg'
    }`}
    data-testid={`pricing-card-${index}`}
  >
    {plan.featured && (
      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
        {content.popular}
      </span>
    )}

    <header>
      <h3 className="text-xl font-bold text-fg">{plan.name}</h3>
      <p className="mt-1.5 text-sm text-fg-2 lg:mt-1">{plan.subtitle}</p>
    </header>

    <div className="mt-6 border-b border-line pb-6 lg:mt-3 lg:pb-3">
      {plan.oldPrice && (
        <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          {content.discountLabel && (
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
              {content.discountLabel}
            </span>
          )}
          <span className="whitespace-nowrap text-sm font-semibold uppercase text-fg-3">
            <s className="decoration-accent decoration-2">{plan.oldPrice}</s> {content.insteadLabel}
          </span>
        </div>
      )}
      <p className="text-3xl font-black tracking-tight text-fg" style={{ fontFamily: 'Outfit, sans-serif' }}>
        {plan.price}
      </p>
      <p className="mt-1 text-xs text-fg-3">{content.priceNote}</p>
    </div>

    <p className="sr-only">{content.includesLabel}</p>
    <ul className="mt-6 flex flex-col gap-3 lg:mt-3 lg:gap-1.5">
      {plan.includes.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-fg">
          <span className="mt-px flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-secondary-soft">
            <Check className="h-3 w-3 text-secondary" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>

    <p className="mt-6 lg:mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">{content.excludesLabel}</p>
    <ul className="mt-3 flex flex-col gap-2.5 lg:mt-2 lg:gap-1.5">
      {plan.excludes.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-fg-3">
          <span className="mt-px flex h-5 w-5 flex-shrink-0 items-center justify-center">
            <X className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          {item}
        </li>
      ))}
    </ul>

    <div className="mt-auto pt-8 lg:pt-4">
      <PlanCta
        contactHref={contactHref}
        className={`${plan.featured ? 'btn-primary' : 'btn-secondary'} group flex w-full items-center justify-center gap-2 lg:!py-3`}
        data-testid={`pricing-cta-${index}`}
      >
        {content.cta}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </PlanCta>
    </div>
  </motion.article>
);

export const Pricing = ({ content, id = 'pricing', contactHref }) => {
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const customClass = 'font-medium text-hot underline underline-offset-4 decoration-1 hover:decoration-2';

  return (
    <section
      id={id}
      ref={ref}
      className="theme-light bg-canvas text-fg relative py-24 lg:py-32 overflow-hidden scroll-mt-20"
      data-testid="pricing-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeader
          tag={content.tag}
          start={content.headlineStart}
          accent={content.headlineAccent}
          subtitle={content.subtitle}
          inView={inView}
          testId="pricing-headline"
        />

        {content.bonus && (
          <motion.p
            {...revealMotion(inView, 0.08)}
            className="mx-auto mt-10 max-w-3xl rounded-2xl border-2 border-dashed border-accent bg-accent/10 px-5 py-4 text-center text-sm font-bold uppercase leading-relaxed tracking-wide text-fg sm:text-base lg:mt-12"
            data-testid="pricing-bonus"
          >
            <span className="text-accent">{content.bonus.lead}</span> {content.bonus.text}{' '}
            <span className="whitespace-nowrap">
              <s className="font-semibold text-fg-3 decoration-accent decoration-2">{content.bonus.oldPrice}</s>{' '}
              {content.bonus.insteadLabel} <span className="text-accent">{content.bonus.price}</span>
            </span>
          </motion.p>
        )}

        <motion.div {...revealMotion(inView, 0.1)} className="island theme-dark mt-10 text-fg lg:mt-12">
          <GlowField tone="coral" strength={1.1} />
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="relative mx-auto grid max-w-md gap-8 px-5 py-12 sm:px-8 lg:max-w-none lg:grid-cols-3 lg:items-stretch lg:gap-6 lg:px-10 lg:py-12">
            {content.plans.map((plan, index) => (
              <Parallax key={plan.name} distance={plan.featured ? 0 : 22} className="h-full">
                <PlanCard plan={plan} content={content} index={index} inView={inView} contactHref={contactHref} />
              </Parallax>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...revealMotion(inView, 0.35)}
          className="mt-14 lg:mt-16 text-center"
        >
          <p className="text-fg-2">
            {content.customStart}{' '}
            {contactHref ? (
              <Link to={contactHref} className={customClass} data-testid="pricing-custom-link">
                {content.customLink}
              </Link>
            ) : (
              <a href="#contact" className={customClass} data-testid="pricing-custom-link">
                {content.customLink}
              </a>
            )}
          </p>
          <p className="mt-4 text-xs text-fg-3 max-w-xl mx-auto">{content.vatNote}</p>
        </motion.div>
      </div>
    </section>
  );
};
