export { Head };

import React from 'react';
import { CommonHead } from '../../renderer/CommonHead';
import { SeoHead } from '../../renderer/SeoHead';
import config from './+config';

const SCHEMA = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', 'name': 'Sinew & Reason', 'url': 'https://sinew-reason.vercel.app/', 'sameAs': ['https://github.com/MdxShad/sinew-reason'] },
    { '@type': 'WebApplication', 'name': 'Sinew & Reason', 'url': 'https://sinew-reason.vercel.app/', 'applicationCategory': 'HealthApplication', 'operatingSystem': 'Web', 'isAccessibleForFree': true, 'license': 'https://github.com/MdxShad/sinew-reason/blob/main/LICENSE' },
  ],
});

function Head() {
  return (
    <>
      <CommonHead />
      <SeoHead canonicalPath="/about/" isLanding={false} title={config.title} description={config.description} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SCHEMA }} />
    </>
  );
}
