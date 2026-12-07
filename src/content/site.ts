export const SITE = {
  shortName: 'GTN',
  name: 'Global Transport Network',
  tagline: 'Your World. Connected.',
  description:
    'Global Transport Network (GTN) is an international courier and logistics brand. Explore sea, air and road freight, customs coordination and shipment support.',
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const serviceNav: NavItem[] = [
  {
    label: 'Sea Freight',
    href: '/services/sea-freight',
    description: 'Ocean movement for larger consignments and planned schedules.',
  },
  {
    label: 'Air Freight',
    href: '/services/air-freight',
    description: 'Time-sensitive movement where speed is the priority.',
  },
  {
    label: 'Road Freight',
    href: '/services/road-freight',
    description: 'Regional, domestic and cross-border ground movement.',
  },
  {
    label: 'Customs Logistics',
    href: '/services/customs-logistics',
    description: 'Documentation and broker coordination for clearance.',
  },
];

export const companyNav: NavItem[] = [
  { label: 'About GTN', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Careers', href: '/careers' },
];

export const supportNav: NavItem[] = [
  { label: 'Support Hub', href: '/support' },
  { label: 'Tracking Help', href: '/support/tracking-help' },
  { label: 'Accessibility', href: '/accessibility' },
];

export const legalNav: NavItem[] = [
  { label: 'Terms of Use', href: '/legal/terms' },
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Cookies', href: '/legal/cookies' },
  { label: 'Restricted Items', href: '/legal/restricted-items' },
  { label: 'Claims', href: '/legal/claims' },
];

export const footerGroups: { title: string; items: NavItem[] }[] = [
  {
    title: 'Services',
    items: [{ label: 'All Services', href: '/services' }, ...serviceNav],
  },
  {
    title: 'Support',
    items: supportNav,
  },
  {
    title: 'Company',
    items: companyNav,
  },
  {
    title: 'Legal',
    items: legalNav,
  },
];

// Business Fact Register F-01 / F-06: legal identity, registration, contact
// channels and operating locations are not confirmed yet. Do not invent them.
export const CONTACT_CHANNELS = {
  email: null,
  phone: null,
  address: null,
} as const;

export const PENDING_BUSINESS_DETAILS = [
  'Registered legal entity and company number',
  'Head office location and operating countries',
  'Telephone, email and postal contact channels',
  'Service coverage, lane availability and transit commitments',
  'Pricing, duties and tax responsibility',
  'Licences, certifications and insurance details',
] as const;

export const MOTION_STORAGE_KEY = 'gtn:motion';
export const MOTION_PAUSED_STORAGE_KEY = 'gtn:motion:paused';
