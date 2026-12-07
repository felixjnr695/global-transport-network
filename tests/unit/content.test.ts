import { describe, expect, it } from 'vitest';
import { footerGroups, legalNav, serviceNav, supportNav } from '../../src/content/site';
import { services } from '../../src/content/services';
import { legalPages } from '../../src/content/legal';
import { generalFaqs, trackingHelpFaqs } from '../../src/content/support';

const contentPages = [
  '/',
  '/track',
  '/quote',
  '/services',
  ...services.map((service) => `/services/${service.slug}`),
  '/about',
  '/contact',
  '/support',
  '/support/tracking-help',
  '/legal/terms',
  '/legal/privacy',
  '/legal/cookies',
  '/legal/restricted-items',
  '/legal/claims',
  '/accessibility',
  '/careers',
  '/404',
];

function linkedHrefs(): string[] {
  return [
    ...serviceNav.map((item) => item.href),
    ...supportNav.map((item) => item.href),
    ...legalNav.map((item) => item.href),
    ...footerGroups.flatMap((group) => group.items.map((item) => item.href)),
  ];
}

describe('content inventory', () => {
  it('links only to approved routes', () => {
    const approved = new Set(contentPages);
    for (const href of linkedHrefs()) {
      expect(approved.has(href), `unexpected link: ${href}`).toBe(true);
    }
  });

  it('has four unique services with honest boundary notes', () => {
    expect(services).toHaveLength(4);
    expect(new Set(services.map((service) => service.slug)).size).toBe(4);
    for (const service of services) {
      expect(service.boundaries.length).toBeGreaterThan(0);
      expect(service.summary.length).toBeGreaterThan(40);
    }
  });

  it('keeps legal pages in draft status', () => {
    expect(legalPages).toHaveLength(5);
    for (const page of legalPages) {
      expect(page.status).toBe('draft');
      expect(page.sections.length).toBeGreaterThan(0);
    }
  });

  it('includes support answers for both hubs', () => {
    expect(generalFaqs.length).toBeGreaterThan(0);
    expect(trackingHelpFaqs.length).toBeGreaterThan(0);
  });
});
