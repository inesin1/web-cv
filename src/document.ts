import { CV_EN } from './data';

export type PageRoute = { path: string; kind: 'main' | 'contacts' };
export const PAGE_ROUTES: PageRoute[] = [
  { path: '/en/', kind: 'main' },
  { path: '/en/contacts/', kind: 'contacts' },
  { path: '/', kind: 'main' },
  { path: '/contacts/', kind: 'contacts' },
];

const ORIGIN = 'https://nesin.dev';
const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const safeJson = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e').replaceAll('&', '\\u0026');

export function renderDocument(template: string, route: PageRoute, content: string, year: number): string {
  const { kind } = route;
  const data = CV_EN;
  const suffix = kind === 'contacts' ? 'contacts/' : '';
  const canonical = `${ORIGIN}/en/${suffix}`;
  const title = kind === 'contacts' ? `${data.meta.name} — ${data.contact.heading}` : `${data.meta.name} · ${data.meta.title}`;
  const description = kind === 'contacts' ? data.contact.blurb : `${data.meta.name} · ${data.meta.title} in ${data.meta.location}. ${data.meta.subtitle}. ${data.meta.experience}. ${data.meta.availability}.`;
  let html = template.replace(/<html lang="[^"]*">/, `<html lang="en">`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/\s*<meta\s+[^>]*(?:name="(?:description|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/gi, '')
    .replace(/\s*<link rel="(?:canonical|alternate)"[^>]*>/gi, '')
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
  const meta = [
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:image" content="${ORIGIN}/photo.jpeg">`,
    `<meta property="og:image:width" content="800">`,
    `<meta property="og:image:height" content="800">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:image" content="${ORIGIN}/photo.jpeg">`,
    `<link rel="canonical" href="${canonical}">`,
    `<link rel="alternate" hreflang="en" href="${ORIGIN}/en/${suffix}">`,
    `<link rel="alternate" hreflang="x-default" href="${ORIGIN}/en/${suffix}">`,
  ];
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name: data.meta.name,
    url: canonical, image: `${ORIGIN}/photo.jpeg`, jobTitle: data.meta.title,
    email: 'mailto:artyom@nesin.dev',
    address: { '@type': 'PostalAddress', addressLocality: 'Batumi', addressCountry: 'GE' },
    sameAs: ['https://github.com/inesin1', 'https://www.linkedin.com/in/inesin/', 'https://t.me/kurtr2d'],
  };
  meta.push(`<script type="application/ld+json">${safeJson(person)}</script>`);
  html = html.replace('</head>', () => `${meta.join('\n')}\n</head>`)
    .replace(/<div id="root"[^>]*><\/div>/, () => `<div id="root" data-year="${year}">${content}</div>`);
  return html;
}
