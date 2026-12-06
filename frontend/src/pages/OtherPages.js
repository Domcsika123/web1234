import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Process } from '../components/Process';
import { Contact } from '../components/Contact';
import { FAQ } from '../components/FAQ';
import { REVEAL_IN_VIEW, SectionHeader, SectionTotal } from '../components/fx';
import { PageHero } from '../components/service/PageHero';
import { ServiceShowcase } from '../components/service/ServiceCards';
import { useLang } from '../i18n/LangContext';
import { SERVICE_SLUGS } from '../i18n/services';
import { JsonLd, Seo } from '../seo/Seo';
import { breadcrumbSchema } from '../seo/schema';
import { SiteLayout, renumberTag } from './SiteLayout';

/* /kapcsolat – contact / quote request page */
export const ContactPage = () => {
  const { lang, copy, svc } = useLang();
  const ui = svc.ui.contactPage;
  const crumbs = [
    { name: svc.ui.home, path: '/' },
    { name: ui.crumb, path: '/kapcsolat' },
  ];
  return (
    <>
      <Seo title={ui.meta.title} description={ui.meta.description} path="/kapcsolat" lang={lang} />
      <SiteLayout scatter="contact">
        <JsonLd data={breadcrumbSchema(crumbs)} />
        <PageHero crumbs={crumbs} titleStart={ui.titleStart} titleAccent={ui.titleAccent} />
        <Contact content={{ ...copy.contact, tag: renumberTag(copy.contact.tag) }} showImage={false} />
      </SiteLayout>
    </>
  );
};

/* /gyik – the visitor picks one of the four services, then sees that
   service's questions (the same ones as on its subpage). The choice lives in
   ?szolgaltatas=<slug>, so a service's FAQ can be linked directly. */
const FaqPicker = ({ selected, onSelect, label, names }) => (
  <div className="mb-12 text-center" data-testid="faq-picker">
    <p id="faq-picker-label" className="mb-5 text-lg font-semibold text-fg">{label}</p>
    <div role="group" aria-labelledby="faq-picker-label" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {SERVICE_SLUGS.map((slug) => {
        const on = slug === selected;
        return (
          <button
            key={slug}
            type="button"
            aria-pressed={on}
            onClick={() => onSelect(slug)}
            className={`min-h-[54px] rounded-xl border px-5 py-3 font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              on ? 'border-accent bg-accent text-primary' : 'border-line text-fg hover:border-accent hover:text-hot'
            }`}
            data-testid={`faq-pick-${slug}`}
          >
            {names[slug]}
          </button>
        );
      })}
    </div>
  </div>
);

export const FaqPage = () => {
  const { lang, copy, svc } = useLang();
  const [params, setParams] = useSearchParams();
  const picked = params.get('szolgaltatas');
  const selected = SERVICE_SLUGS.includes(picked) ? picked : null;
  const crumbs = [
    { name: svc.ui.home, path: '/' },
    { name: svc.ui.faqPage.crumb, path: '/gyik' },
  ];
  const names = Object.fromEntries(SERVICE_SLUGS.map((slug) => [slug, svc.items[slug].name]));
  const items = selected ? svc.items[selected].faq.items : [];
  return (
    <>
      <Seo title={copy.faq.pageTitle} description={copy.faq.pageDescription} path="/gyik" lang={lang} />
      <SiteLayout>
        <JsonLd data={[breadcrumbSchema(crumbs)]} />
        <FAQ
          content={{ ...copy.faq, items }}
          asPage
          listKey={selected || 'none'}
          contactHref={selected ? `/kapcsolat?szolgaltatas=${selected}` : '/kapcsolat'}
          picker={
            <FaqPicker
              selected={selected}
              names={names}
              label={svc.ui.faqPage.pick}
              onSelect={(slug) => setParams({ szolgaltatas: slug }, { replace: true })}
            />
          }
        />
        <Contact content={{ ...copy.contact, tag: renumberTag(copy.contact.tag) }} />
      </SiteLayout>
    </>
  );
};

/* Anything else */
export const NotFoundPage = () => {
  const { lang, svc } = useLang();
  const ui = svc.ui.notFound;
  return (
    <>
      <Seo title={ui.meta.title} description={ui.meta.description} path="/404" lang={lang} noindex />
      <SiteLayout>
        <PageHero titleStart={ui.titleStart} titleAccent={ui.titleAccent} subtitle={ui.text}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10"
          >
            <Link to="/" className="btn-primary pressable inline-flex items-center gap-2 group">
              {ui.back}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </PageHero>
        <section className="theme-light bg-canvas text-fg py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <ServiceShowcase inView />
          </div>
        </section>
      </SiteLayout>
    </>
  );
};
