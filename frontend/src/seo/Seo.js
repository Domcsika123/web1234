import routes from './routes.json';

export const SITE_URL = routes.site;
const DEFAULT_OG = '/images/og/auracode.jpg';
const OG_LOCALE = { hu: 'hu_HU', en: 'en_GB', de: 'de_DE' };

export const absoluteUrl = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

/* Page <head> tags. React 19 hoists <title>, <meta> and <link> into <head>
   wherever they are rendered, so no helmet library is needed. Canonical
   URLs always point at the Hungarian (default) page. */
export const Seo = ({ title, description, path, image = DEFAULT_OG, lang = 'hu', noindex = false }) => {
  const url = absoluteUrl(path);
  const img = `${SITE_URL}${image}`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="AuraCode" />
      <meta property="og:locale" content={OG_LOCALE[lang] || 'hu_HU'} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
    </>
  );
};

export const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    // eslint-disable-next-line react/no-danger
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);
