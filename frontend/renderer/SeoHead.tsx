import React from 'react';
import { BRAND_DESCRIPTION, BRAND_LICENSE_URL, BRAND_NAME, BRAND_REPO, BRAND_SITE_URL } from '../config/brand';

const OG_IMAGE = `${BRAND_SITE_URL}/UI/logo.svg`;

export const SOFTWARE_APP_SCHEMA = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: BRAND_NAME,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: BRAND_DESCRIPTION,
      url: BRAND_SITE_URL,
      image: OG_IMAGE,
      license: BRAND_LICENSE_URL,
      codeRepository: BRAND_REPO,
    },
    {
      '@type': 'WebSite',
      name: BRAND_NAME,
      url: BRAND_SITE_URL,
      description: BRAND_DESCRIPTION,
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${BRAND_SITE_URL}/?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
});

export type SeoHeadProps = {
  canonicalPath: string;
  isLanding: boolean;
  title?: string;
  description?: string;
};

const FALLBACK_TITLE = `${BRAND_NAME} - Free & Open Source Workout Analytics`;
const FALLBACK_DESCRIPTION = `${BRAND_DESCRIPTION} Runs in your browser, no account needed.`;

export function SeoHead({ canonicalPath, isLanding, title, description }: SeoHeadProps) {
  const canonical = canonicalPath === '/' ? BRAND_SITE_URL : `${BRAND_SITE_URL}${canonicalPath}`;
  const resolvedTitle = title || FALLBACK_TITLE;
  const resolvedDescription = description || FALLBACK_DESCRIPTION;

  return (
    <>
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BRAND_NAME} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:image" content={OG_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={OG_IMAGE} />

      {isLanding ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: SOFTWARE_APP_SCHEMA }}
        />
      ) : null}
    </>
  );
}
