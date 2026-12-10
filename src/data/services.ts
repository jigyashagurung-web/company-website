import type { IconName } from '@/components/ui/icons';

export interface Service {
  slug: string;
  number: string;
  title: string;
  icon: IconName;
  summary: string;
  tags: string[];
  featured?: boolean;
  /** SEO */
  metaTitle: string;
  metaDescription: string;
  /** Detail page */
  intro: string;
  offerings: { title: string; text: string }[];
}

/**
 * Services shown on the home page and as their own pages at /services/<slug>.
 * To add a service, copy one object and change its values; the page is created automatically.
 */
export const services: Service[] = [
  {
    slug: 'custom-software-development',
    number: 'S/01',
    title: 'Custom Software Development',
    icon: 'code',
    summary:
      'Business systems, ERPs, portals and internal tools designed around your processes — not the other way round.',
    tags: ['ERP', 'CRM', 'Workflow', 'Integrations'],
    metaTitle: 'Custom Software Development Company in Nepal',
    metaDescription:
      'Custom software development in Nepal: ERP, CRM, business portals and workflow systems built around how your organisation actually works.',
    intro:
      'Off-the-shelf tools rarely fit the way a growing business really operates. We design and build custom software that matches your processes, connects your data and scales with your team.',
    offerings: [
      { title: 'ERP & business systems', text: 'Operations, inventory, finance and HR modules built as one connected system.' },
      { title: 'CRM & client portals', text: 'Manage leads, customers and service requests with portals your clients can log in to.' },
      { title: 'Workflow automation', text: 'Replace spreadsheets and paper approvals with clear, trackable digital workflows.' },
      { title: 'Integrations & APIs', text: 'Connect your software with accounting, payment, messaging and third-party platforms.' },
    ],
  },
  {
    slug: 'web-and-mobile-app-development',
    number: 'S/02',
    title: 'Web & Mobile App Development',
    icon: 'devices',
    summary:
      'Fast, responsive web applications and Android / iOS apps with clean interfaces your users will actually enjoy.',
    tags: ['Web apps', 'Android', 'iOS', 'PWA'],
    metaTitle: 'Web & Mobile App Development in Nepal',
    metaDescription:
      'Web application and mobile app development in Nepal — responsive websites, web apps, Android and iOS apps designed and built by one team.',
    intro:
      'From customer-facing websites to field apps for site teams, we design and build web and mobile applications that are fast, secure and easy to use on any device.',
    offerings: [
      { title: 'Web applications', text: 'Responsive, secure web apps and dashboards that work on desktop, tablet and phone.' },
      { title: 'Android & iOS apps', text: 'Cross-platform mobile apps with offline support for teams working in the field.' },
      { title: 'Business websites', text: 'Fast, search-friendly websites that present your company and generate enquiries.' },
      { title: 'UX & UI design', text: 'Interfaces designed around real users, tested before a line of code is written.' },
    ],
  },
  {
    slug: 'it-outsourcing',
    number: 'S/03',
    title: 'IT Outsourcing',
    icon: 'team',
    summary:
      'Dedicated developers, designers and QA engineers who work as an extension of your team, on your schedule.',
    tags: ['Dedicated teams', 'Staff augmentation'],
    metaTitle: 'IT Outsourcing Company in Nepal',
    metaDescription:
      'IT outsourcing from Nepal: dedicated developers, designers and QA engineers working as an extension of your team for clients in Nepal and abroad.',
    intro:
      'Scale your development capacity without the overhead of hiring. Our engineers join your projects, follow your processes and report transparently — whether you are in Nepal or overseas.',
    offerings: [
      { title: 'Dedicated development teams', text: 'A stable team assigned to your product, working to your roadmap.' },
      { title: 'Staff augmentation', text: 'Add individual developers, designers or testers to your existing team.' },
      { title: 'Quality assurance', text: 'Manual and automated testing to keep releases reliable.' },
      { title: 'Ongoing maintenance', text: 'Support, updates and improvements for software already in use.' },
    ],
  },
  {
    slug: 'saas-product-development',
    number: 'S/04',
    title: 'SaaS Product Development',
    icon: 'cloud',
    featured: true,
    summary:
      'Multi-tenant platforms built to scale — architecture, subscriptions, analytics and continuous delivery.',
    tags: ['Architecture', 'Billing', 'Analytics'],
    metaTitle: 'SaaS Product Development Company in Nepal',
    metaDescription:
      'SaaS product development in Nepal: multi-tenant architecture, subscriptions, analytics and continuous delivery for software products that scale.',
    intro:
      'We build software-as-a-service products for founders and companies — and we build our own. That experience shapes every platform we deliver.',
    offerings: [
      { title: 'Product architecture', text: 'Multi-tenant, secure foundations designed for growth from day one.' },
      { title: 'Subscriptions & billing', text: 'Plans, trials, invoicing and payment integration.' },
      { title: 'Analytics & reporting', text: 'Usage insight and dashboards for you and your customers.' },
      { title: 'Continuous delivery', text: 'Automated testing and deployment for frequent, safe releases.' },
    ],
  },
];
