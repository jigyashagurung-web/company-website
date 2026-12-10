/**
 * Structured data (JSON-LD) helpers.
 * Search engines and AI assistants read this to understand who you are,
 * where you are and what you offer.
 */
import { site } from '@/config/site';
import { services, type Service } from '@/data/services';
import { industries } from '@/data/industries';

const abs = (path: string, base: URL | string) => new URL(path, base).toString();

export function organizationSchema(base: URL | string) {
  const c = site.contact;
  const sameAs = Object.values(site.social).filter(Boolean);
  const geo =
    c.geo.latitude !== null && c.geo.longitude !== null
      ? { '@type': 'GeoCoordinates', latitude: c.geo.latitude, longitude: c.geo.longitude }
      : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': abs('/#organization', base),
    name: site.name,
    legalName: site.legalName,
    url: abs('/', base),
    logo: abs('/favicon.svg', base),
    image: abs(site.ogImage, base),
    description: site.defaultDescription,
    email: c.email,
    telephone: c.phone,
    foundingDate: String(site.foundingYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.street,
      addressLocality: c.city,
      addressRegion: c.region,
      postalCode: c.postalCode,
      addressCountry: c.country,
    },
    ...(geo ? { geo } : {}),
    ...(c.hours.length ? { openingHours: c.hours } : {}),
    areaServed: [{ '@type': 'Country', name: 'Nepal' }, 'Worldwide'],
    knowsAbout: [...site.keywords, ...industries.map((i) => `${i.title} software`)],
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software development and IT services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, url: abs(`/services/${s.slug}`, base) },
      })),
    },
  };
}

export function websiteSchema(base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs('/#website', base),
    url: abs('/', base),
    name: site.name,
    description: site.defaultDescription,
    inLanguage: site.language,
    publisher: { '@id': abs('/#organization', base) },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[], base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path, base),
    })),
  };
}

export function serviceSchema(service: Service, base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: abs(`/services/${service.slug}`, base),
    provider: { '@id': abs('/#organization', base) },
    areaServed: [{ '@type': 'Country', name: 'Nepal' }, 'Worldwide'],
  };
}

export function articleSchema(
  post: { title: string; description: string; pubDate: Date; updatedDate?: Date; path: string },
  base: URL | string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    url: abs(post.path, base),
    author: { '@id': abs('/#organization', base) },
    publisher: { '@id': abs('/#organization', base) },
  };
}
