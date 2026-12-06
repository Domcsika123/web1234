import { Link } from 'react-router-dom';
import { PageHero } from '../components/service/PageHero';
import { useLang } from '../i18n/LangContext';
import { LEGAL_UPDATED, parseLegal, privacyText, termsText } from '../legal/texts';
import { JsonLd, Seo } from '../seo/Seo';
import { breadcrumbSchema } from '../seo/schema';
import { SiteLayout } from './SiteLayout';

export const LEGAL_PATHS = { privacy: '/adatvedelem', terms: '/aszf' };

const DOCS = {
  privacy: parseLegal(privacyText),
  terms: parseLegal(termsText),
};

const Block = ({ block }) => {
  if (block.type === 'h3') {
    return (
      <h3 className="mt-8 text-lg font-bold text-fg">
        <span className="mr-2 font-mono text-sm font-normal text-fg-3">{block.number}</span>
        {block.text}
      </h3>
    );
  }
  if (block.type === 'ul') {
    return (
      <ul className="mt-4 space-y-2">
        {block.items.map((item) => (
          <li key={item} className="relative pl-5 text-fg-2 leading-relaxed">
            <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p className="mt-4 text-fg-2 leading-relaxed [overflow-wrap:anywhere]">
      {block.lines.map((line, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {line}
        </span>
      ))}
    </p>
  );
};

/* /adatvedelem and /aszf – the legal documents as readable pages
   (the texts live in src/legal/texts.js, Hungarian only) */
export const LegalPage = ({ kind }) => {
  const { lang, svc } = useLang();
  const ui = svc.ui.legal;
  const doc = ui[kind];
  const path = LEGAL_PATHS[kind];
  const sections = DOCS[kind];
  const other = kind === 'privacy' ? 'terms' : 'privacy';
  const crumbs = [
    { name: svc.ui.home, path: '/' },
    { name: doc.crumb, path },
  ];

  return (
    <>
      <Seo title={doc.meta.title} description={doc.meta.description} path={path} lang={lang} />
      <SiteLayout>
        <JsonLd data={breadcrumbSchema(crumbs)} />
        <PageHero crumbs={crumbs} titleStart={doc.titleStart} titleAccent={doc.titleAccent} />
        <section className="theme-light bg-canvas text-fg py-16 lg:py-24" data-testid={`legal-${kind}`}>
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:px-12">
            <nav aria-label={ui.contents} className="hidden lg:block">
              <div className="sticky top-28">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg-3">{ui.contents}</p>
                <ol className="mt-4 space-y-1 border-l border-line">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-fg-2 transition-colors hover:border-accent hover:text-hot"
                      >
                        {s.number} {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <article className="max-w-3xl">
              <p className="text-sm text-fg-3">
                {ui.updated} {LEGAL_UPDATED}
              </p>
              {ui.huOnly && (
                <p lang={lang} className="mt-4 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg-2">
                  {ui.huOnly}
                </p>
              )}
              <div lang="hu">
                {sections.map((s) => (
                  <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-line py-8 last:border-b-0">
                    <h2 className="text-xl font-bold text-fg lg:text-2xl">
                      <span className="mr-3 font-mono text-base font-normal text-hot">{s.number}</span>
                      {s.title}
                    </h2>
                    {s.blocks.map((block, i) => (
                      <Block key={i} block={block} />
                    ))}
                  </section>
                ))}
              </div>
              <p className="mt-8 text-sm text-fg-2">
                <Link to={LEGAL_PATHS[other]} className="link">
                  {ui[other].crumb}
                </Link>
              </p>
            </article>
          </div>
        </section>
      </SiteLayout>
    </>
  );
};
