import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Wrench, Target, Zap, Search } from 'lucide-react';
import { EASE_OUT, REVEAL_IN_VIEW, SectionHeader, revealMotion } from './fx';

// Icon order matches content.services.items
const icons = [Zap, Search, Target, Shield, Wrench];

const Detail = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-3 ${className}`}
  >
    {children}
  </span>
);

export const Services = ({ content }) => {
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      ref={ref}
      className="theme-light py-24 lg:py-32 relative bg-canvas text-fg"
      data-testid="services-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[440px_1fr] lg:gap-20 items-start">
          {/* Header (sticky on desktop) */}
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              tag={content.tag}
              start={content.headlineStart}
              accent={content.headlineAccent}
              subtitle={content.subtitle}
              inView={inView}
              align="left"
              testId="services-headline"
            />
            <motion.div
              {...revealMotion(inView, 0.3)}
              className="mt-8 hidden lg:block border-t border-line pt-6"
            >
              <p className="text-[15px] text-fg-2">{content.footnote}</p>
              <a
                href="#pricing"
                className="mt-2 inline-block text-[15px] font-medium text-hot underline underline-offset-4 decoration-1 hover:decoration-2"
              >
                {content.pricingLink}
              </a>
            </motion.div>
          </div>

          {/* Spec list */}
          <ul className="overflow-hidden rounded-[20px] border border-line bg-surface" data-testid="services-list">
            {content.items.map((item, i) => {
              const Icon = icons[i] || Zap;
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.15 + i * 0.06 }}
                  className={`svc-row relative flex items-start gap-4 px-5 py-6 lg:gap-6 lg:px-8 lg:py-7 ${i > 0 ? 'border-t border-line' : ''}`}
                  data-testid={`service-card-${i}`}
                >
                  <span aria-hidden="true" className="svc-bar absolute left-0 top-7 h-11 w-[2px] rounded-full bg-accent" />
                  <span className="svc-num hidden lg:block w-6 flex-shrink-0 pt-0.5 font-mono text-[13px] text-fg-3">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-secondary-soft">
                    <Icon className="svc-icon h-5 w-5 text-secondary" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg lg:text-xl font-bold leading-snug text-fg">{item.title}</h3>
                    <p className="mt-1.5 text-sm lg:text-[15px] leading-relaxed text-fg-2">{item.description}</p>
                    {item.detail && <Detail className="mt-3 lg:hidden">{item.detail}</Detail>}
                  </div>
                  {item.detail && <Detail className="hidden lg:inline-flex flex-shrink-0">{item.detail}</Detail>}
                </motion.li>
              );
            })}
          </ul>

          {/* Footnote on mobile sits under the list */}
          <div className="lg:hidden text-center">
            <p className="text-[15px] text-fg-2">{content.footnote}</p>
            <a
              href="#pricing"
              className="mt-2 inline-block text-[15px] font-medium text-hot underline underline-offset-4 decoration-1"
            >
              {content.pricingLink}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
