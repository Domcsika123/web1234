import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { REVEAL_IN_VIEW, SectionTag, revealMotion, revealHeading } from './fx';
import { GlowField } from './motion/scroll';

/* asPage: the FAQ is the page itself (/gyik) – H1, dark, room for the navbar.
   theme / contactHref let service pages reuse it as a normal section. */
export const FAQ = ({ content, asPage = false, theme, contactHref = '#contact', picker, listKey }) => {
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const Heading = asPage ? 'h1' : 'h2';
  const sectionTheme = theme || (asPage ? 'dark' : 'light');
  const spacing = asPage ? 'pt-36 pb-24 lg:pt-44 lg:pb-32' : 'py-24 lg:py-32';
  const linkClass = 'link font-medium';

  return (
    <section
      id="faq"
      ref={ref}
      className={`theme-${sectionTheme} ${spacing} relative overflow-hidden bg-canvas text-fg`}
      data-testid="faq-section"
    >
      <div className="absolute inset-0 grid-bg opacity-30" />
      {sectionTheme === 'dark' && <GlowField strength={0.7} />}

      <div className="max-w-3xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          {...revealHeading(inView)}
          className="text-center mb-16"
        >
          <SectionTag>{content.tag}</SectionTag>
          <Heading className="text-headline font-bold mt-4" data-testid="faq-headline">
            {content.headlineStart} <span className="gradient-text">{content.headlineAccent}</span>
          </Heading>
          <p className="text-fg-2 mt-4">
            {content.subtitle}
          </p>
        </motion.div>

        {/* /gyik: service chooser above the questions */}
        {picker}

        {content.items.length > 0 && (
        <>
        <motion.div {...revealMotion(inView, 0.08)}>
          <AccordionPrimitive.Root key={listKey} type="single" collapsible className="flex flex-col gap-3">
            {content.items.map((faq, index) => (
              <motion.div key={faq.question} {...revealMotion(inView, 0.1 + index * 0.05)}>
                <AccordionPrimitive.Item
                  value={`item-${index}`}
                  className="faq-item faq-card relative overflow-hidden rounded-2xl border border-line"
                  data-testid={`faq-item-${index}`}
                >
                  <span aria-hidden="true" className="faq-bar absolute bottom-0 left-0 top-0 w-[3px] bg-accent" />
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger className="faq-trigger group flex flex-1 items-center justify-between gap-5 px-5 py-5 text-left text-lg font-semibold text-fg lg:px-7">
                      {faq.question}
                      <span className="faq-icon flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line text-tone transition-colors duration-300 group-hover:border-accent group-hover:text-hot group-data-[state=open]:border-accent group-data-[state=open]:bg-accent group-data-[state=open]:text-primary">
                        <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  {/* forceMount keeps closed answers in the HTML for crawlers; blocks.css collapses them */}
                  <AccordionPrimitive.Content forceMount className="faq-panel">
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 pr-16 text-fg-2 leading-relaxed lg:px-7 lg:pr-20">{faq.answer}</p>
                    </div>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              </motion.div>
            ))}
          </AccordionPrimitive.Root>
        </motion.div>

        {/* Additional CTA */}
        <motion.div
          {...revealMotion(inView, 0.16)}
          className="mt-12 text-center"
        >
          <p className="text-fg-3 mb-4">
            {content.missingAnswer}
          </p>
          {contactHref.startsWith('/') ? (
            <Link to={contactHref} className={linkClass} data-testid="faq-contact-link">
              {content.contactLink}
            </Link>
          ) : (
            <a href={contactHref} className={linkClass} data-testid="faq-contact-link">
              {content.contactLink}
            </a>
          )}
        </motion.div>
        </>
        )}
      </div>
    </section>
  );
};
