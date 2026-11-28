/**
 * Mock data shaped like Salesforce records.
 *
 * Each object mirrors what the app would read through the Salesforce REST or
 * GraphQL API. Field names follow the standard objects where one exists
 * (Account, Asset, Case, CampaignMember, MessagingSession) and use
 * custom fields (__c) where a real project would add them. Swapping this
 * module for API calls is the only change needed to go live.
 *
 * Persons, IDs and serial numbers are fictitious.
 */
import { brand, images } from '../brand/brand';

/* ---------- Account (Person Account) ---------- */
export const account = {
  attributes: { type: 'Account' },
  Id: '001Pr00000AM042',
  IsPersonAccount: true,
  Salutation: 'Mx.',
  FirstName: 'Alex',
  LastName: 'Morgan',
  PersonEmail: 'alex.morgan@example.com',
  PersonMobilePhone: '+49 170 0000042',
  PersonMailingCity: 'Munich',
  PreferredLanguage__c: 'en_US',
  PreferredContactChannel__c: 'In-app message',
  CommunicationStyle__c: 'Proactive',
  InterestAreas__c: 'Events;Product insights;Driving experiences',
  PreferredPartner__c: 'Meridian House Munich',
  AccessStatus__c: 'Activated',
  InvitedBy__c: '005Pr00000JL001'
};

/* ---------- Personal contact (User) ---------- */
export const advisor = {
  attributes: { type: 'User' },
  Id: '005Pr00000JL001',
  Name: 'Jordan Lee',
  Title: 'Client Advisor',
  UserRole: { Name: 'Client Advisor DE' },
  City: 'Munich',
  Market__c: 'Germany · Meridian House Munich',
  Languages__c: 'English, German, French',
  Availability__c: 'Mon–Sat, 8 am–8 pm · emergencies 24/7'
};

/* ---------- Product definition (Product2 / VehicleDefinition) ---------- */
export const assetDefinition = {
  attributes: { type: 'Product2' },
  Id: '01tPr0000AERO01',
  Name: brand.product,
  ProductCode: 'AERO-27',
  Family: 'Limited Edition',
  LimitedEditionSize__c: brand.limitedTo
};

/* ---------- The customer's asset with its configuration ---------- */
export const configuration = [
  { label: 'Exterior', value: 'Graphite matte', code: 'GR01', swatch: 'linear-gradient(135deg,#8d8f93,#4a4c50)' },
  { label: 'Wheels', value: '21" forged, black', code: 'WH21', swatch: 'linear-gradient(135deg,#2a2a2c,#0c0c0d)' },
  {
    label: 'Interior',
    value: 'Leather Stone / Alcantara Ash',
    code: 'IN07',
    swatch: 'linear-gradient(135deg,#8a857c,#4e4b46)'
  },
  { label: 'Trim', value: 'Brushed titanium', code: 'TR03', swatch: 'linear-gradient(135deg,#b9b9bb,#6d6d70)' },
  { label: 'Personalisation', value: 'Initials “AM” embossed in the headrests', code: 'PX01' }
];

export const asset = {
  attributes: { type: 'Asset' },
  Id: '02iPr00000AER042',
  Name: `${brand.product} No. ${brand.serial}`,
  SerialNumber: `MRD-AERO-${brand.serial}-${brand.limitedTo}`,
  Product2Id: assetDefinition.Id,
  AccountId: account.Id,
  EditionNumber__c: `${brand.serial} / ${brand.limitedTo}`,
  ConfigurationCode__c: 'MRD7-AERO-042',
  Exterior__c: 'Graphite matte (GR01)',
  Wheels__c: '21" forged, black',
  Interior__c: 'Leather Stone / Alcantara Ash',
  Personalization__c: 'Initials “AM” embossed in the headrests',
  Packages__c: 'Carbon Exterior;Track Telemetry;Premium Sound',
  JourneyStage__c: 'Production scheduled',
  PlannedHandoverDate__c: '2027-05-14',
  HandoverLocation__c: 'Meridian Atelier, Munich'
};

export type GalleryImage = { Id: string; Title: string; Url: string; View__c: string };

export const gallery: GalleryImage[] = [
  { Id: 'gi01', Title: '3/4 front', Url: images.front34, View__c: 'Exterior' },
  { Id: 'gi02', Title: 'Front', Url: images.front, View__c: 'Exterior' },
  { Id: 'gi03', Title: 'Side', Url: images.side, View__c: 'Exterior' },
  { Id: 'gi04', Title: 'Rear', Url: images.rear, View__c: 'Exterior' },
  { Id: 'gi05', Title: 'Detail', Url: images.detail, View__c: 'Detail' },
  { Id: 'gi06', Title: 'Interior', Url: images.interior, View__c: 'Interior' },
  { Id: 'gi07', Title: 'On the road', Url: images.lifestyle, View__c: 'Lifestyle' }
];

/* ---------- Journey milestones (custom object) ---------- */
export const journey = [
  { Id: 'a0JPr01', Name: 'Invitation accepted', Date__c: '2026-06-18', Status__c: 'Done' },
  { Id: 'a0JPr02', Name: 'Configuration confirmed', Date__c: '2026-09-02', Status__c: 'Done' },
  { Id: 'a0JPr03', Name: 'Production slot assigned', Date__c: '2026-11-20', Status__c: 'Done' },
  { Id: 'a0JPr04', Name: 'Production start', Date__c: '2027-03-15', Status__c: 'Planned' },
  { Id: 'a0JPr05', Name: 'Quality check', Date__c: '2027-04-26', Status__c: 'Planned' },
  { Id: 'a0JPr06', Name: 'Handover', Date__c: '2027-05-14', Status__c: 'Planned' }
];

/** "Today" for countdowns, fixed so screenshots stay stable. */
export const DEMO_TODAY = '2026-11-27';

/* ---------- Cases (requests) ---------- */
export type CaseStatus = 'New' | 'In progress (central)' | 'In progress (local)' | 'Closed';
export type CaseType = 'Question' | 'Service request' | 'Problem';
export type CaseRecord = {
  Id: string;
  CaseNumber: string;
  Subject: string;
  Type: CaseType;
  Status: CaseStatus;
  CreatedDate: string;
  Owner: string;
};

export const initialCases: CaseRecord[] = [
  {
    Id: '500Pr0001',
    CaseNumber: '00042013',
    Subject: 'Handover at the atelier with a guest',
    Type: 'Service request',
    Status: 'In progress (local)',
    CreatedDate: '2026-11-21',
    Owner: advisor.Name
  },
  {
    Id: '500Pr0002',
    CaseNumber: '00041922',
    Subject: 'Home charging installation',
    Type: 'Question',
    Status: 'Closed',
    CreatedDate: '2026-10-08',
    Owner: 'Concierge team'
  }
];

/* ---------- Upcoming event ---------- */
/** The customer's invitation to an event: CampaignMember of an event Campaign - core CRM, no add-on licence. */
export const nextEvent = {
  attributes: { type: 'CampaignMember' },
  Id: '00vPr0000EVT042',
  ContactId: '003Pr00000AM042',
  Status: 'Accepted',
  Campaign: {
    Id: '701Pr0000PRV001',
    Name: 'Private preview at the Meridian design studio',
    Type: 'Event',
    StartDate: '2026-12-12',
    EventStart__c: '2026-12-12T18:30:00',
    Location__c: 'Meridian Design Studio, Munich'
  }
};

/* ---------- Chat (MessagingSession / ConversationEntry) ---------- */
export type ChatMessage = { id: string; from: 'customer' | 'advisor' | 'system'; text: string; time: string };

export const initialChat: ChatMessage[] = [
  { id: 'm0', from: 'system', text: 'Wednesday, 25 November', time: '' },
  {
    id: 'm1',
    from: 'advisor',
    text: `Good morning, Alex. Good news: your ${brand.product} No. ${brand.serial} has its production slot. Production starts on 15 March 2027.`,
    time: '10:12'
  },
  { id: 'm2', from: 'customer', text: 'Wonderful, thank you! Can I bring a guest to the handover?', time: '10:40' },
  {
    id: 'm3',
    from: 'advisor',
    text: 'Of course. I have reserved a private atelier tour with dinner for both of you - the details are under “My requests”.',
    time: '10:52'
  }
];

/**
 * Scripted replies for the live demo, matched by keyword. Write them for the
 * questions the audience is likely to ask, in the customer's language.
 */
export function advisorReply(input: string): string {
  const t = input.toLowerCase();
  if (/(charg|battery|wallbox)/.test(t))
    return 'At a home wallbox the battery is full in about 90 minutes. Shall I send you our certified installation partner for your garage?';
  if (/(appointment|meet|training|track|test drive)/.test(t))
    return 'With pleasure. The next driver training has a free slot on 18 April 2027 - shall I reserve it for you?';
  if (/(deliver|handover|when|status|production|built)/.test(t))
    return 'Production starts on 15 March 2027 and the handover is planned for 14 May 2027. I will keep you posted at every milestone.';
  if (/(colou?r|paint|config|change|wheel)/.test(t))
    return 'Configuration changes are possible until 15 January 2027. I can arrange a personal session at the design studio.';
  if (/(thank|great|perfect)/.test(t)) return 'My pleasure, Alex. I am here whenever you need me.';
  return 'Thank you for your message. I will take care of it personally and get back to you within the hour.';
}

/* ---------- Technical data ---------- */
export type SpecGroup = { title: string; rows: [string, string][] };

/** Take real values from the brand's press kit; mark estimates with * and say so on screen. */
export const specs: SpecGroup[] = [
  {
    title: 'Powertrain',
    rows: [
      ['Drive', 'Plug-in hybrid, all-wheel drive'],
      ['System output', '620 kW (843 PS)'],
      ['Torque', '900 Nm'],
      ['Transmission', '8-speed dual-clutch'],
      ['Battery', '8.0 kWh']
    ]
  },
  {
    title: 'Performance',
    rows: [
      ['0–100 km/h', '2.9 s'],
      ['Top speed', '330 km/h'],
      ['Electric range*', 'approx. 15 km']
    ]
  },
  {
    title: 'Dimensions & weight',
    rows: [
      ['Length', '4,650 mm'],
      ['Width', '1,960 mm'],
      ['Height*', '1,220 mm'],
      ['Kerb weight', '1,690 kg'],
      ['Seats', '2']
    ]
  }
];

export const headlineStats: [string, string][] = [
  ['843', 'PS system output'],
  ['2.9 s', '0–100 km/h'],
  ['330', 'km/h top speed'],
  [String(brand.limitedTo), 'units worldwide']
];
