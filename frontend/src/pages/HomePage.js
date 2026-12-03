import { Hero } from '../components/Hero';
import { Approach } from '../components/Approach';
import { Process } from '../components/Process';
import { Contact } from '../components/Contact';
import { SectionTotal } from '../components/fx';
import { HeroLayers } from '../components/service/PageHero';
import { ServicesOverview } from '../components/service/ServiceCards';
import { useLang } from '../i18n/LangContext';
import { SERVICE_SLUGS } from '../i18n/services';
import { JsonLd, Seo } from '../seo/Seo';
import { organizationSchema } from '../seo/schema';
import { SiteLayout } from './SiteLayout';

/* The home page stays general (all four services). Website-only content
   (what you get, templates, prices) lives on /weboldal-keszites. */
export const HomePage = () => {
  const { lang, copy, svc } = useLang();

  return (
    <SectionTotal.Provider value="04">
      <Seo title={copy.meta.title} description={copy.meta.description} path="/" lang={lang} />
      <SiteLayout>
        <JsonLd
          data={organizationSchema({
            description: copy.meta.description,
            services: SERVICE_SLUGS.map((slug) => ({ slug, name: svc.items[slug].name })),
          })}
        />
        <div className="relative overflow-hidden noise-overlay">
          <HeroLayers particles={40} />
          <Hero content={copy.hero} />
        </div>
        <ServicesOverview />
        <Approach content={copy.approach} />
        <Process content={copy.process} />
        <Contact content={copy.contact} />
      </SiteLayout>
    </SectionTotal.Provider>
  );
};
