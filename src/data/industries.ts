export interface Industry {
  slug: string;
  number: string;
  title: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  solutions: string[];
}

/**
 * Industries shown on the home page and as their own pages at /industries/<slug>.
 * Each page targets search terms for that industry. Add or edit entries here.
 */
export const industries: Industry[] = [
  {
    slug: 'construction',
    number: 'IND/01',
    title: 'Construction',
    summary:
      'Construction management software for site progress, BOQ tracking, procurement, change requests and project control.',
    metaTitle: 'Construction Management Software in Nepal',
    metaDescription:
      'Construction software in Nepal for site progress tracking, BOQ management, procurement, change requests and project control — built by engineers who know construction.',
    intro:
      'Construction projects run on many moving parts: site teams, BOQs, materials, subcontractors and changing scope. We build software that keeps all of it connected and visible.',
    solutions: [
      'Daily site progress logging from mobile',
      'BOQ-linked activity and cost tracking',
      'Change request and variation registers',
      'Material receipts and procurement records',
      'Schedule and budget deviation alerts',
    ],
  },
  {
    slug: 'engineering-and-consulting',
    number: 'IND/02',
    title: 'Engineering & Consulting',
    summary: 'Project, document and resource management tools for engineering and consulting firms.',
    metaTitle: 'Software for Engineering & Consulting Firms in Nepal',
    metaDescription:
      'Software for engineering and consulting firms in Nepal: project management, document control, timesheets and resource planning tailored to consultancy work.',
    intro:
      'Consultancies sell expertise and time. We build tools that help engineering and consulting firms manage projects, documents and people more efficiently.',
    solutions: [
      'Project and deliverable tracking',
      'Document control and drawing registers',
      'Timesheets and resource planning',
      'Proposal and fee management',
      'Client reporting dashboards',
    ],
  },
  {
    slug: 'real-estate',
    number: 'IND/03',
    title: 'Real Estate',
    summary: 'Property listing portals, sales CRM and tenant management software for developers and agencies.',
    metaTitle: 'Real Estate Software Development in Nepal',
    metaDescription:
      'Real estate software in Nepal: property listing websites, sales CRM, booking and payment tracking, and tenant management for developers and agencies.',
    intro:
      'From the first enquiry to handover and beyond, we build real estate software that helps developers and agencies sell faster and manage properties with less effort.',
    solutions: [
      'Property listing websites and portals',
      'Sales CRM and lead tracking',
      'Unit booking and instalment tracking',
      'Tenant and lease management',
      'Customer portals and mobile apps',
    ],
  },
  {
    slug: 'education',
    number: 'IND/04',
    title: 'Education',
    summary:
      'Education software: school management systems, learning platforms and student portals for schools, colleges and institutes.',
    metaTitle: 'Education Software & School Management Systems in Nepal',
    metaDescription:
      'Education software in Nepal: school management systems, learning management platforms, student and parent portals for schools, colleges and training institutes.',
    intro:
      'Schools, colleges and training institutes need systems that handle admissions, classes, fees and learning in one place. We build education software that teachers, students and parents find easy to use.',
    solutions: [
      'School and college management systems',
      'Learning management platforms (LMS)',
      'Student and parent portals',
      'Fee, attendance and exam management',
      'Online course and training platforms',
    ],
  },
  {
    slug: 'energy-and-hydropower',
    number: 'IND/05',
    title: 'Energy & Hydropower',
    summary: 'Asset monitoring, reporting and operations software for hydropower and energy projects.',
    metaTitle: 'Software for Hydropower & Energy Projects in Nepal',
    metaDescription:
      'Software for hydropower and energy projects in Nepal: construction tracking, asset monitoring, operations reporting and maintenance management.',
    intro:
      'Hydropower and energy projects involve long construction periods and decades of operation. We build software that supports both phases.',
    solutions: [
      'Project construction tracking',
      'Asset and equipment registers',
      'Generation and operations reporting',
      'Maintenance scheduling',
      'Management dashboards',
    ],
  },
  {
    slug: 'retail-finance-and-services',
    number: 'IND/06',
    title: 'Retail, Finance & Services',
    summary: 'ERP, inventory, billing and customer apps for growing businesses across Nepal.',
    metaTitle: 'Business Software for Retail, Finance & Services in Nepal',
    metaDescription:
      'Business software in Nepal for retail, finance and service companies: ERP, inventory, billing, customer apps and reporting.',
    intro:
      'Growing businesses outgrow spreadsheets quickly. We build practical systems for inventory, billing, customers and reporting that scale as you do.',
    solutions: [
      'ERP and inventory management',
      'Billing and invoicing systems',
      'Customer and loyalty apps',
      'Booking and appointment systems',
      'Reporting and analytics dashboards',
    ],
  },
];
