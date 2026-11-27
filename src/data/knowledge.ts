/**
 * Guides as Salesforce Knowledge articles (Knowledge__kav). Sample content -
 * replace with the customer's real topics, following the structure of their
 * owner's manual or help centre.
 */
import { images } from '../brand/brand';

export type ArticleSection = { heading: string; body: string[]; note?: { kind: 'info' | 'warning'; text: string } };

export type Article = {
  Id: string;
  UrlName: string;
  ArticleNumber: string;
  Title: string;
  Category: string;
  Summary: string;
  icon: string;
  minutes: number;
  image?: string;
  sections: ArticleSection[];
};

export const CATEGORIES = ['Getting started', 'Driving', 'Charging', 'Care & service'];

export const articles: Article[] = [
  {
    Id: 'ka0Pr001',
    UrlName: 'keys-and-access',
    ArticleNumber: '000001001',
    Title: 'Keys & access',
    Category: 'Getting started',
    Summary: 'Digital key, comfort key and opening the doors.',
    icon: 'key',
    minutes: 2,
    image: images.detail,
    sections: [
      {
        heading: 'Digital key',
        body: [
          'Set up your smartphone as a key in this app. Hold it to the door handle to unlock, and place it in the tray on the centre console to start.',
          'Share up to five digital keys with people you trust, with limits you choose - for example a maximum speed.'
        ],
        note: { kind: 'info', text: 'Your client advisor sets up the digital key with you at the handover.' }
      },
      {
        heading: 'Comfort key',
        body: [
          'With the key within about 1.5 m, touch the sensor area in the door handle to unlock. Walk away to lock.'
        ]
      }
    ]
  },
  {
    Id: 'ka0Pr002',
    UrlName: 'driving-modes',
    ArticleNumber: '000001002',
    Title: 'Driving modes',
    Category: 'Driving',
    Summary: 'Comfort, dynamic, performance and track at a glance.',
    icon: 'modes',
    minutes: 3,
    image: images.lifestyle,
    sections: [
      {
        heading: 'The four modes',
        body: [
          'Comfort: balanced set-up for everyday driving, quiet electric start.',
          'Dynamic: sharper throttle response and a sportier shift strategy.',
          'Performance: full system output, hybrid strategy tuned for constant boost.',
          'Track: for closed circuits only, with telemetry recording.'
        ],
        note: { kind: 'warning', text: 'Use track mode on closed circuits only.' }
      }
    ]
  },
  {
    Id: 'ka0Pr003',
    UrlName: 'charging',
    ArticleNumber: '000001003',
    Title: 'Charging the battery',
    Category: 'Charging',
    Summary: 'Charge at a wallbox or a household socket.',
    icon: 'charge',
    minutes: 2,
    sections: [
      {
        heading: 'Charging port',
        body: [
          'The Type 2 port sits behind the flap on the left side. Press the flap lightly to open it.',
          'At a 7.4 kW wallbox the battery is full in about 90 minutes, at a household socket in about 4 hours.'
        ],
        note: { kind: 'info', text: 'Your client advisor can arrange a certified partner for a wallbox at home.' }
      }
    ]
  },
  {
    Id: 'ka0Pr004',
    UrlName: 'care-and-service',
    ArticleNumber: '000001004',
    Title: 'Care & service',
    Category: 'Care & service',
    Summary: 'Service intervals, pick-up service and care tips.',
    icon: 'service',
    minutes: 2,
    image: images.rear,
    sections: [
      {
        heading: 'Service intervals',
        body: [
          'Service every 15,000 km or once a year. The app shows when the next one is due.',
          'An enclosed transporter collects the car and brings it back.'
        ]
      },
      {
        heading: 'Matte paint',
        body: ['Wash matte paint by hand with suitable products only. No car wash, no polish, no wax.']
      }
    ]
  },
  {
    Id: 'ka0Pr005',
    UrlName: 'warning-lights',
    ArticleNumber: '000001005',
    Title: 'Warning lights',
    Category: 'Care & service',
    Summary: 'What the most important symbols mean.',
    icon: 'warning',
    minutes: 2,
    sections: [
      {
        heading: 'Red: stop safely',
        body: [
          'Brake system: a fault in the brakes. Stop safely and contact the concierge.',
          'High-voltage system: a fault in the hybrid system. Keep your distance if you notice smoke or a smell.'
        ]
      },
      {
        heading: 'Yellow: visit a workshop',
        body: ['Tyre pressure: check and correct the pressure.', 'Emissions: you can drive on - book a service.'],
        note: { kind: 'info', text: '“Report a problem” sends the fault code and your location to your advisor.' }
      }
    ]
  }
];
