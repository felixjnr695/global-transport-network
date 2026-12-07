export type ServiceMode = 'sea' | 'air' | 'road' | 'customs';

export type Service = {
  slug: string;
  mode: ServiceMode;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  intro: string[];
  includes: { title: string; body: string }[];
  boundaries: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: 'sea-freight',
    mode: 'sea',
    name: 'Sea Freight',
    eyebrow: 'Service 01 — Ocean',
    headline: 'Steady movement for volume that needs room.',
    summary:
      'Ocean freight for larger consignments where planning, documentation and coordinated handovers matter more than raw speed.',
    intro: [
      'Sea freight is a transport mode built around vessels, ports and schedules. It is often considered when volume, weight or cost efficiency matter more than the fastest possible arrival.',
      'This page describes the kind of work a sea freight service typically involves. GTN lane availability, carrier relationships, schedules and commercial terms are still being confirmed and are not presented here as live offers.',
    ],
    includes: [
      {
        title: 'Port-to-port coordination',
        body: 'Aligning collection, export handling, ocean movement and destination release as a connected sequence.',
      },
      {
        title: 'Documentation readiness',
        body: 'Checking that commercial invoices, packing lists and transport documents are prepared before cargo moves.',
      },
      {
        title: 'Consolidation considerations',
        body: 'Reviewing whether shared container space or a dedicated container is the more appropriate structure.',
      },
      {
        title: 'Milestone visibility',
        body: 'Designing updates around the moments that matter, without claiming live tracking that is not yet connected.',
      },
    ],
    boundaries: [
      'Transit times are indicative and depend on carrier schedules, routing and port conditions.',
      'Coverage, port pairs, container types and pricing require confirmation before any commitment.',
      'Customs outcomes remain subject to the relevant authorities.',
    ],
    related: ['air-freight', 'customs-logistics'],
  },
  {
    slug: 'air-freight',
    mode: 'air',
    name: 'Air Freight',
    eyebrow: 'Service 02 — Air',
    headline: 'When time is the deciding factor.',
    summary:
      'Air freight for time-sensitive consignments where speed, careful handling and clear priorities justify the cost.',
    intro: [
      'Air freight moves goods through airports and scheduled or chartered aircraft. It is typically considered when speed matters more than cost per kilogram, or when the value of arriving sooner is significant.',
      'Air movement is also the most schedule-sensitive mode. Capacity, handling requirements and security screening all shape what is possible. GTN air service details, airline relationships and pricing are pending confirmation.',
    ],
    includes: [
      {
        title: 'Uplift planning',
        body: 'Matching the consignment to available capacity and the window in which it needs to move.',
      },
      {
        title: 'Handling requirements',
        body: 'Reviewing dimensions, weight, packaging and any special handling needs before booking.',
      },
      {
        title: 'Documentation readiness',
        body: 'Preparing air waybill inputs and commercial documents so screening and export checks are not delayed.',
      },
      {
        title: 'Exception communication',
        body: 'Keeping the people responsible for the shipment informed when schedules or checks change.',
      },
    ],
    boundaries: [
      'Lift, routing and rates depend on capacity that must be confirmed per shipment.',
      'Restrictions on dangerous goods, perishables and high-value items apply.',
      'No guaranteed delivery time is stated on this website.',
    ],
    related: ['sea-freight', 'customs-logistics'],
  },
  {
    slug: 'road-freight',
    mode: 'road',
    name: 'Road Freight',
    eyebrow: 'Service 03 — Road',
    headline: 'The ground beneath the journey.',
    summary:
      'Road freight for regional, domestic and cross-border movement, planned around access, load and handover.',
    intro: [
      'Road freight carries goods between warehouses, ports, borders and final destinations. It is the connective mode that often completes a journey started by sea or air.',
      'Good road planning starts with the practical details: where the vehicle can stop, how the load is secured, what paperwork crosses the border and who signs at handover. GTN road coverage and operating arrangements are pending confirmation.',
    ],
    includes: [
      {
        title: 'Route and access planning',
        body: 'Confirming vehicle suitability, loading access and delivery windows before dispatch.',
      },
      {
        title: 'Load matching',
        body: 'Considering whether a full load or a shared load better fits the volume and timing.',
      },
      {
        title: 'Cross-border documentation',
        body: 'Preparing the documents a border crossing is likely to require and flagging gaps early.',
      },
      {
        title: 'Delivery coordination',
        body: 'Aligning arrival, unloading and proof-of-delivery expectations with the receiver.',
      },
    ],
    boundaries: [
      'Domestic and cross-border coverage must be confirmed lane by lane.',
      'Permits, vehicle compliance and driver requirements depend on jurisdiction.',
      'Transit times are estimates until a route and schedule are confirmed.',
    ],
    related: ['sea-freight', 'customs-logistics'],
  },
  {
    slug: 'customs-logistics',
    mode: 'customs',
    name: 'Customs Logistics',
    eyebrow: 'Service 04 — Customs',
    headline: 'The detail that lets goods move.',
    summary:
      'Customs coordination focused on documentation, classification inputs and communication with the right specialists.',
    intro: [
      'Customs is a regulatory process, not simply a set of forms. The quality of the information prepared before goods arrive often determines how smoothly clearance can proceed.',
      'GTN presents customs logistics as a coordination service. The operating model, broker relationships and any licensing arrangements are still being confirmed and must not be assumed from this page.',
    ],
    includes: [
      {
        title: 'Document checklists',
        body: 'Identifying the commercial, transport and regulatory documents a shipment is likely to need.',
      },
      {
        title: 'Classification inputs',
        body: 'Gathering the product information needed for tariff classification by the responsible specialist.',
      },
      {
        title: 'Broker coordination',
        body: 'Structuring communication between the shipper, carrier and licensed customs professionals.',
      },
      {
        title: 'Cost transparency',
        body: 'Making clear which duties, taxes and fees are payable, and by whom, once commercial terms are confirmed.',
      },
    ],
    boundaries: [
      'GTN does not claim to be a licensed customs broker on this website.',
      'Classification and valuation decisions remain the responsibility of the appropriate parties and authorities.',
      'Who pays duties and taxes is a commercial term that must be agreed per shipment.',
    ],
    related: ['sea-freight', 'air-freight'],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
  return service.related
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is Service => Boolean(item));
}
