import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'QueryBe';
const SITE_URL = 'https://querybe.com';
const DEFAULT_DESCRIPTION = 'The curated marketplace for high-quality source code. Buy and sell verified scripts, templates, and applications. Built by developers, for developers.';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`;

export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  keywords,
  type = 'website',
  robots = 'index, follow',
  image = DEFAULT_OG_IMAGE,
  twitterCard = 'summary_large_image',
  jsonLd,
}) {
  const canonicalUrl = new URL(path, SITE_URL).toString();
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd ? (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      ) : null}
    </Helmet>
  );
}
