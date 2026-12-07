export type FaqItem = {
  question: string;
  answer: string;
};

export const generalFaqs: FaqItem[] = [
  {
    question: 'How do I request a quote?',
    answer:
      'Use the quote form to describe the shipment. In this build, the form is not connected to a receiving service, so no quote is generated and no details are transmitted.',
  },
  {
    question: 'Can I track a shipment on this website?',
    answer:
      'The tracking page is a prepared interface, but live tracking is not connected yet. The form explains that no live shipment data can be shown.',
  },
  {
    question: 'Which services does GTN offer?',
    answer:
      'The services section describes sea, air and road freight and customs coordination. Availability, coverage, transit times and pricing are still being confirmed.',
  },
  {
    question: 'Where is GTN based?',
    answer:
      'Business registration, head office and operating locations are pending confirmation. They will be published once verified.',
  },
  {
    question: 'How do I report an accessibility barrier?',
    answer:
      'The accessibility page explains the current approach. You can also use the contact form, though message routing is not connected in this build.',
  },
];

export const trackingHelpFaqs: FaqItem[] = [
  {
    question: 'Where can I find my tracking reference?',
    answer:
      'A tracking reference usually appears on the booking confirmation or receipt issued when the shipment was accepted. Formats vary by carrier and service.',
  },
  {
    question: 'Why does tracking say it is not connected?',
    answer:
      'This website build includes the tracking interface but not a live provider connection. No shipment data is stored or displayed, and no reference is sent anywhere.',
  },
  {
    question: 'What should I do if I do not have a reference?',
    answer:
      'Contact the sender or the party that arranged the shipment. Avoid guessing references, because a wrong match could expose another shipment’s details.',
  },
  {
    question: 'Is a tracking reference sensitive?',
    answer:
      'Treat it with care. A tracking reference can reveal route and delivery information, so avoid posting it publicly.',
  },
  {
    question: 'What will tracking show once connected?',
    answer:
      'A future integration should show verified status updates from the responsible provider. The exact fields and update frequency depend on that provider and are not promised here.',
  },
];
