export type LegalSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export type LegalPage = {
  slug: string;
  title: string;
  description: string;
  status: 'draft';
  sections: LegalSection[];
};

export const LEGAL_REVIEW_NOTICE =
  'This page is a working structure prepared for legal review. It is not final legal terms, and no policy should be relied upon until the legal entity, jurisdiction and approved wording are confirmed.';

export const legalPages: LegalPage[] = [
  {
    slug: 'terms',
    title: 'Terms of Use',
    description:
      'The working structure for GTN website terms. Legal entity details, jurisdiction and final wording are pending legal review.',
    status: 'draft',
    sections: [
      {
        heading: 'Status of these terms',
        body: [
          'These terms are a draft structure for the GTN website. They have not been approved for legal use, and the legal entity responsible for the website has not yet been confirmed on this page.',
          'Nothing on this website is an offer capable of acceptance, a quotation, or a promise of carriage. Submitting a form does not create a booking or a contract.',
        ],
      },
      {
        heading: 'Use of this website',
        body: [
          'You may use this website to learn about GTN and its proposed services. You must not misuse the site, attempt to disrupt it, or use it for unlawful purposes.',
          'Content may change as services and business details are confirmed. Draft pages are marked where relevant.',
        ],
      },
      {
        heading: 'Quotes, bookings and tracking',
        body: [
          'The quote form and tracking form on this website are not yet connected to a live service. They do not transmit shipment data and do not return live quotes or live tracking information.',
          'Any future booking will require separate terms, confirmed availability and a written agreement with the responsible legal entity.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          'The GTN name, visual identity, written content and site design are presented for this project. No licence to reuse them is granted by accessing the website.',
        ],
      },
      {
        heading: 'Liability and governing law',
        body: [
          'Liability provisions, the governing law and the dispute process must be drafted and approved after the operating jurisdiction and legal entity are confirmed.',
          'Nothing in this draft is intended to limit rights that cannot lawfully be limited.',
        ],
      },
      {
        heading: 'Contact',
        body: [
          'Questions about these draft terms can be raised through the contact form. Contact routing is not yet connected, so no message will be transmitted in this build.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Notice',
    description:
      'How GTN intends to handle personal information, with data controller details and final policy terms pending.',
    status: 'draft',
    sections: [
      {
        heading: 'Status of this notice',
        body: [
          'This privacy notice is a draft prepared for review. The data controller identity, contact details, retention periods and lawful bases depend on the final legal entity and jurisdiction and are not yet confirmed.',
        ],
      },
      {
        heading: 'Who is responsible',
        body: [
          'The controller of personal data collected through this website has not been confirmed. A legal entity name, registration number and privacy contact must be added before launch.',
        ],
      },
      {
        heading: 'Information this website may collect',
        body: [
          'In this build, the quote, contact and tracking forms do not transmit the information entered into them. The only preference stored in the browser is the visitor’s motion setting, which stays on the device.',
          'Hosting infrastructure may process technical request data such as IP address and browser type. The hosting provider and its retention practices are pending confirmation.',
        ],
      },
      {
        heading: 'How information would be used',
        body: [
          'Once forms are connected, information would be used to respond to enquiries, prepare quotes, support shipments and meet legal obligations. The specific purposes, lawful bases and sharing arrangements must be approved before collection begins.',
        ],
      },
      {
        heading: 'Retention and security',
        body: [
          'Retention periods have not been set. Reasonable technical and organisational safeguards will be required, but no system can be guaranteed to be completely secure.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'Privacy rights depend on the visitor’s location and the applicable law. A final notice must explain how to exercise those rights and how requests will be handled.',
        ],
      },
      {
        heading: 'Contact',
        body: [
          'A privacy contact has not yet been confirmed. The contact form is available, but it is not connected to a receiving service in this build.',
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Notice',
    description:
      'What this website currently stores in the browser, and the review required before any analytics or advertising cookies are added.',
    status: 'draft',
    sections: [
      {
        heading: 'Status of this notice',
        body: [
          'This cookie notice is a draft. No analytics, advertising or third-party tracking cookies are intentionally enabled in this build. The final notice must be updated if that changes.',
        ],
      },
      {
        heading: 'What this site stores',
        body: [
          'The motion control stores a preference in the browser’s local storage so the site can remember whether the visitor chose reduced or paused motion. This preference is not sent to a server by the website code.',
          'Essential hosting or security mechanisms may exist at the infrastructure level. Their details depend on the hosting provider, which is not yet confirmed.',
        ],
      },
      {
        heading: 'If cookies are added later',
        body: [
          'Any non-essential cookie must be documented here before use, with its purpose, duration and provider. Consent must be collected where the applicable law requires it.',
        ],
      },
      {
        heading: 'Managing preferences',
        body: [
          'You can clear local storage through your browser settings. You can also change motion preferences at any time using the controls in the site header or footer.',
        ],
      },
    ],
  },
  {
    slug: 'restricted-items',
    title: 'Restricted and Prohibited Items',
    description:
      'General guidance on goods that commonly require checks. The list is not exhaustive and carrier rules always apply.',
    status: 'draft',
    sections: [
      {
        heading: 'Status of this page',
        body: [
          'This is general guidance, not a complete list of restricted or prohibited goods. Rules vary by country, carrier, route and mode, and they change. Always check before shipping.',
        ],
      },
      {
        heading: 'The general principle',
        body: [
          'You are responsible for ensuring that a shipment is lawful, accurately described and acceptable to every carrier and authority involved. GTN cannot accept goods that are prohibited by applicable law or carrier conditions.',
        ],
      },
      {
        heading: 'Items that commonly require checks',
        body: [
          'The following categories frequently require additional permission, packaging, documentation or specialist handling:',
        ],
        list: [
          'Dangerous goods, including lithium batteries, flammables, aerosols and pressured containers',
          'Perishable food, plants, live animals and temperature-controlled goods',
          'Pharmaceuticals, medical devices and controlled substances',
          'Weapons, ammunition and items that resemble them',
          'Cash, negotiable instruments and bearer securities',
          'Counterfeit, stolen or illegally sourced goods',
          'Personal data, identity documents and devices containing sensitive information',
          'High-value or irreplaceable items',
        ],
      },
      {
        heading: 'Your responsibility',
        body: [
          'Provide an accurate description of the goods, declare their value and contents honestly, and follow packaging and documentation requirements. Do not conceal restricted contents.',
        ],
      },
      {
        heading: 'Ask before you ship',
        body: [
          'If you are unsure whether an item can move, ask before handing it over. The contact form is available, but it is not connected to a receiving service in this build, so no approval is implied by using it.',
        ],
      },
    ],
  },
  {
    slug: 'claims',
    title: 'Claims',
    description:
      'The working structure for reporting loss or damage. Time limits, liability and the claims process are pending confirmation.',
    status: 'draft',
    sections: [
      {
        heading: 'Status of this page',
        body: [
          'The claims process, time limits and liability position depend on the carrier terms, the applicable conventions and the responsible legal entity. None of those are confirmed on this page yet.',
        ],
      },
      {
        heading: 'If something goes wrong',
        body: [
          'Report a potential loss or damage as soon as it is discovered. A final process will need a shipment reference, a description of the issue, photographs where possible, and the original packaging and documents.',
          'The contact form is available, but it is not connected to a receiving service in this build. No claim is registered by submitting it.',
        ],
      },
      {
        heading: 'Information to keep',
        body: ['Preserve the following until a claim is resolved:'],
        list: [
          'The shipment reference and booking documents',
          'Photographs of the packaging, labels and damage',
          'Commercial invoices and proof of value',
          'Delivery receipts and correspondence with the carrier',
        ],
      },
      {
        heading: 'Time limits',
        body: [
          'Claims are often subject to strict time limits. Those limits must be confirmed before launch and should be stated clearly here. Do not assume that reporting through this website pauses any deadline.',
        ],
      },
      {
        heading: 'What this page does not do',
        body: [
          'This page does not admit liability, guarantee compensation, or replace the terms of carriage that will apply to a future shipment.',
        ],
      },
    ],
  },
];

export function getLegalPageBySlug(slug: string): LegalPage | undefined {
  return legalPages.find((page) => page.slug === slug);
}
