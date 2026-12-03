import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Process } from '../components/Process';
import { Contact } from '../components/Contact';
import { FAQ } from '../components/FAQ';
import { REVEAL_IN_VIEW, SectionHeader, SectionTotal } from '../components/fx';
import { PageHero } from '../components/service/PageHero';
import { ServiceGrid } from '../components/service/ServiceCards';
import { useLang } from '../i18n/LangContext';
import { SERVICE_SLUGS } from '../i18n/services';
import { JsonLd, Seo } from '../seo/Seo';
import { breadcrumbSchema, faqSchema } from '../seo/schema';
import { SiteLayout, renumberTag } from './SiteLayout';

/* /szolgaltatasok – overview of all four services */
export const ServicesPage = () => {
  const { lang, copy, svc } = useLang();
  const ui = svc.ui.servicesPage;
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const crumbs = [
    { name: svc.ui.home, path: '/' },
    { name: svc.ui.services, path: '/szolgaltatasok' },
  ];

  return (
    <SectionTotal.Provider value="03">
      <Seo title={ui.meta.title} description={ui.meta.description} path="/szolgaltatasok" lang={lang} />
      <SiteLayout scatter="services">
        <JsonLd
          data={[
            breadcrumbSchema(crumbs),
            {
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: SERVICE_SLUGS.map((slug, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: svc.items[slug].name,
                url: `https://auracode.hu/${slug}`,
              })),
            },
          ]}
        />
        <PageHero crumbs={crumbs} titleStart={ui.titleStart} titleAccent={ui.titleAccent} />
        <section ref={ref} className="theme-light bg-canvas text-fg py-24 lg:py-32" data-testid="services-list">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <SectionHeader
              tag={ui.listTag}
              start={ui.listHeadlineStart}
              accent={ui.listHeadlineAccent}
              subtitle={ui.listSubtitle}
              inView={inView}
            />
            <ServiceGrid inView={inView} withBullets className="mt-14 lg:mt-16" />
          </div>
        </section>
        <Process content={{ ...copy.process, tag: ui.processTag }} />
        <Contact content={{ ...copy.contact, tag: renumberTag(copy.contact.tag, '03') }} />
      </SiteLayout>
    </SectionTotal.Provider>
  );
};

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
        <Contact content={{ ...copy.contact, tag: renumberTag(copy.contact.tag) }} />
      </SiteLayout>
    </>
  );
};

/* /gyik – general FAQ */
export const FaqPage = () => {
  const { lang, copy, svc } = useLang();
  const crumbs = [
    { name: svc.ui.home, path: '/' },
    { name: svc.ui.faqPage.crumb, path: '/gyik' },
  ];
  return (
    <>
      <Seo title={copy.faq.pageTitle} description={copy.faq.pageDescription} path="/gyik" lang={lang} />
      <SiteLayout scatter="faq">
        <JsonLd data={[faqSchema(copy.faq.items), breadcrumbSchema(crumbs)]} />
        <FAQ content={copy.faq} asPage />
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
            <ServiceGrid inView />
          </div>
        </section>
      </SiteLayout>
    </>
  );
};
