import type { APIRoute } from 'astro';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { industries } from '@/data/industries';

/**
 * llms.txt — a plain-text summary that AI assistants can read to understand the company.
 * It is generated from the same data as the website, so it never goes out of date.
 */
export const GET: APIRoute = ({ site: siteUrl }) => {
  const url = (p: string) => new URL(p, siteUrl).toString();
  const c = site.contact;
  const body = `# ${site.name}

> ${site.defaultDescription}

${site.name} is a software development and IT solutions company based in ${c.city}, ${c.countryName}. It builds custom software, web and mobile applications, provides IT outsourcing, and develops its own SaaS products, starting with the Construction Intelligence Platform (CIP). It serves clients in Nepal and internationally.

## Services
${services.map((s) => `- [${s.title}](${url(`/services/${s.slug}`)}): ${s.metaDescription}`).join('\n')}

## Industries
${industries.map((i) => `- [${i.title}](${url(`/industries/${i.slug}`)}): ${i.summary}`).join('\n')}

## Products
- [Construction Intelligence Platform (CIP)](${url('/products/cip')}): Upcoming construction management SaaS for site progress tracking, BOQ-linked activities, change requests and deviation alerts.

## Contact
- Email: ${c.email}
- Phone: ${c.phone}
- Address: ${c.street}, ${c.city}, ${c.countryName}
- Website: ${url('/')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
