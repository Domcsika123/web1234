import { Process } from '../components/Process';
import { Pricing } from '../components/Pricing';
import { Templates } from '../components/Templates';
import { FAQ } from '../components/FAQ';
import { SectionTotal } from '../components/fx';
import { ServiceHero } from '../components/service/PageHero';
import { RelatedServices } from '../components/service/ServiceCards';
import {
  Audience,
  ClosingCta,
  CustomQuote,
  Deliverables,
  ProblemSolution,
  ReferencesSlot,
} from '../components/service/ServiceSections';
import { useLang } from '../i18n/LangContext';
import { JsonLd, Seo } from '../seo/Seo';
import { SERVICE_IMAGES } from '../seo/images';
import { breadcrumbSchema, faqSchema, serviceSchema } from '../seo/schema';
import { SiteLayout, renumberTag } from './SiteLayout';

// Only the website service has public fixed prices (HUF, VAT-exempt final prices)
const LOW_PRICE = { 'weboldal-keszites': 149990 };

// The industry templates (and their live previews) belong to the website service
const WITH_TEMPLATES = ['weboldal-keszites'];

const pad = (n) => String(n).padStart(2, '0');

/* Shared template for the four service subpages; content comes from
   src/i18n/services.<lang>.js */
export const ServicePage = ({ slug }) => {
  const { lang, copy, svc } = useLang();
  const service = svc.items[slug];
  const images = SERVICE_IMAGES[slug];
  const path = `/${slug}`;
  const contactHref = `/kapcsolat?szolgaltatas=${slug}`;
  const hasTemplates = WITH_TEMPLATES.includes(slug);
  // Templates are inserted as section 05, so every later section moves one down
  const shift = (tag) => (hasTemplates ? renumberTag(tag, pad(parseInt(tag, 10) + 1)) : tag);
  const crumbs = [
    { name: svc.ui.home, path: '/' },
    { name: svc.ui.services, path: '/szolgaltatasok' },
    { name: service.name, path },
  ];

  return (
    <SectionTotal.Provider value={hasTemplates ? '08' : '07'}>
      <Seo
        title={service.meta.title}
        description={service.meta.description}
        path={path}
        image={images.og || undefined}
        lang={lang}
      />
      <SiteLayout scatter={slug}>
        <JsonLd
          data={[
            serviceSchema({
              slug,
              name: service.name,
              description: service.meta.description,
              lowPrice: LOW_PRICE[slug],
            }),
            breadcrumbSchema(crumbs),
            faqSchema(service.faq.items),
          ]}
        />
        <ServiceHero slug={slug} service={service} image={images.hero} video={images.heroVideo} crumbs={crumbs} />
        <ProblemSolution slug={slug} content={service.problems} />
        <Deliverables slug={slug} content={service.deliverables} images={images.deliverables} offer={service.offer} />
        <Process content={service.process} id="folyamat" theme="light" />
        <Audience slug={slug} content={service.audience} image={images.audience} />
        {hasTemplates && <Templates content={{ ...copy.templates, tag: renumberTag(copy.templates.tag, '05') }} />}
        <ReferencesSlot />
        {LOW_PRICE[slug] ? (
          <Pricing content={{ ...copy.pricing, ...service.pricing, tag: shift(service.pricing.tag) }} id="arak" contactHref={contactHref} />
        ) : (
          <CustomQuote slug={slug} content={service.pricing} />
        )}
        <FAQ content={{ ...service.faq, tag: shift(service.faq.tag) }} theme="dark" contactHref={contactHref} />
        <RelatedServices current={slug} tag={shift(svc.ui.related.tag)} />
        <ClosingCta content={service.cta} href={contactHref} />
      </SiteLayout>
    </SectionTotal.Provider>
  );
};
