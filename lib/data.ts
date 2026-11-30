import { Service, Location, FAQ } from './types';

export const services: Service[] = [
  {
    id: 'burglar-alarms',
    name: 'Burglar Alarms',
    slug: 'burglar-alarms',
    description: 'Professional burglar alarm installation and monitoring services',
    category: 'alarms',
    features: ['Wireless & wired systems', '24/7 monitoring', 'Smart phone app control', 'Police response eligible', 'Pet-friendly detectors'],
    benefits: ['Deterrent effect', 'Insurance discounts', 'Peace of mind', 'Remote monitoring', 'Quick emergency response']
  },
  {
    id: 'cctv-systems',
    name: 'CCTV Systems',
    slug: 'cctv-systems',
    description: 'High-definition CCTV installation and maintenance',
    category: 'cctv',
    features: ['4K resolution cameras', 'Night vision', 'Remote viewing', 'Cloud storage', 'Motion detection'],
    benefits: ['Crime prevention', 'Evidence collection', 'Remote monitoring', 'Staff protection', 'Property security']
  },
  {
    id: 'fire-alarms',
    name: 'Fire Alarms',
    slug: 'fire-alarms',
    description: 'Commercial and residential fire alarm systems',
    category: 'fire',
    features: ['BS 5839-1 compliant', 'Smoke & heat detectors', 'Automatic monitoring', 'Emergency lighting', '6-monthly servicing'],
    benefits: ['Life protection', 'Property protection', 'Insurance compliance', 'Legal compliance', 'Early detection']
  },
  {
    id: 'access-control',
    name: 'Access Control',
    slug: 'access-control',
    description: 'Door entry and access control systems',
    category: 'access',
    features: ['Key fobs & cards', 'Biometric readers', 'Video intercoms', 'Magnetic locks', 'Audit trails'],
    benefits: ['Restricted access', 'Employee tracking', 'Visitor management', 'Enhanced security', 'Remote control']
  },
  {
    id: 'security-lighting',
    name: 'Security Lighting',
    slug: 'security-lighting',
    description: 'External security and emergency lighting systems',
    category: 'lighting',
    features: ['PIR sensors', 'LED technology', 'Timer controls', 'Emergency backup', 'Weather resistant'],
    benefits: ['Crime deterrent', 'Safe navigation', 'Energy efficient', 'Automatic operation', 'Long lifespan']
  },
  {
    id: 'fire-risk-assessments',
    name: 'Fire Risk Assessments',
    slug: 'fire-risk-assessments',
    description: 'Fire risk assessments with remedial works by our own engineers, from our Brentwood base across Essex and Greater London',
    category: 'fire',
    features: [
      'Assessor holds AIFSM, TMIFPO and NEBOSH',
      'Communal areas, escape routes and fire doors assessed',
      'Written report with a prioritised action plan',
      'Remedial works carried out in-house',
      'Essex and Greater London coverage'
    ],
    benefits: [
      'Meets the Fire Safety Order duty',
      'One provider from assessment to completed works',
      'Evidence for insurers and licensing',
      'Faster route to a compliant building',
      'J&L are BAFE-accredited for fire alarm installation and maintenance'
    ]
  }
];

export const locations: Location[] = [
  {
    id: 'ilford',
    name: 'Ilford',
    slug: 'ilford',
    county: 'Greater London',
    postcode: 'IG1-IG6',
    nearbyAreas: ['Seven Kings', 'Goodmayes', 'Redbridge', 'Gants Hill'],
    landmarks: ['Ilford Station', 'Exchange Ilford', 'Valentines Park']
  },
  {
    id: 'romford',
    name: 'Romford',
    slug: 'romford',
    county: 'Greater London',
    postcode: 'RM1-RM3, RM5, RM7',
    nearbyAreas: ['Hornchurch', 'Upminster', 'Emerson Park', 'Harold Wood', 'Dagenham'],
    landmarks: ['Romford Station', 'The Liberty Shopping Centre', 'Raphael Park']
  },
  {
    id: 'chelmsford',
    name: 'Chelmsford',
    slug: 'chelmsford',
    county: 'Essex',
    postcode: 'CM1-CM3',
    nearbyAreas: ['Brentwood', 'Billericay', 'Great Baddow', 'Galleywood'],
    landmarks: ['Chelmsford Cathedral', 'High Chelmer Shopping Centre', 'Hylands Park']
  },
  {
    id: 'brentwood',
    name: 'Brentwood',
    slug: 'brentwood',
    county: 'Essex',
    postcode: 'CM13-CM15',
    nearbyAreas: ['Billericay', 'Wickford', 'Shenfield', 'Hutton'],
    landmarks: ['Brentwood High Street', 'Thorndon Country Park', 'Brentwood Centre']
  },
  {
    id: 'basildon',
    name: 'Basildon',
    slug: 'basildon',
    county: 'Essex',
    postcode: 'SS13-SS16',
    nearbyAreas: ['Wickford', 'Billericay', 'Laindon', 'Pitsea'],
    landmarks: ['Eastgate Shopping Centre', 'Basildon Sporting Village', 'Wat Tyler Country Park']
  },
  {
    id: 'hornchurch',
    name: 'Hornchurch',
    slug: 'hornchurch',
    county: 'Greater London',
    postcode: 'RM11-RM12',
    nearbyAreas: ['Upminster', 'Emerson Park', 'Elm Park', 'Rainham', 'Dagenham'],
    landmarks: ['Hornchurch Country Park', 'Queen Elizabeth II Country Park', "St Andrew's Church"]
  },
  {
    id: 'barking',
    name: 'Barking',
    slug: 'barking',
    county: 'Greater London',
    postcode: 'IG11',
    nearbyAreas: ['Dagenham', 'Ilford', 'Chadwell Heath', 'East Ham', 'Goodmayes'],
    landmarks: ['Barking Station', 'Barking Park', 'Barking Abbey Ruins']
  },
  {
    id: 'dagenham',
    name: 'Dagenham',
    slug: 'dagenham',
    county: 'Greater London',
    postcode: 'RM8-RM10',
    nearbyAreas: ['Barking', 'Rainham', 'Romford', 'Hornchurch', 'Chadwell Heath'],
    landmarks: ['Central Park Dagenham', 'Dagenham Civic Centre', 'Beam Parklands']
  },
  {
    id: 'redbridge',
    name: 'Redbridge',
    slug: 'redbridge',
    county: 'Greater London',
    postcode: 'IG1-IG8, E11, E12, E18',
    nearbyAreas: ['Ilford', 'Wanstead', 'Woodford', 'Gants Hill', 'Barkingside'],
    landmarks: ['Redbridge Town Hall', 'Valentines Park', 'Gants Hill Station']
  },
  {
    id: 'enfield',
    name: 'Enfield',
    slug: 'enfield',
    county: 'Greater London',
    postcode: 'EN1-EN3',
    nearbyAreas: ['Barnet', 'Waltham Forest', 'Chingford', 'Waltham Abbey', 'Southgate'],
    landmarks: ['Enfield Town Station', 'Forty Hall Estate', 'Chase Farm Hospital']
  },
  {
    id: 'stratford',
    name: 'Stratford',
    slug: 'stratford',
    county: 'Greater London',
    postcode: 'E15',
    nearbyAreas: ['West Ham', 'Forest Gate', 'Leyton', 'Bow', 'Canary Wharf'],
    landmarks: ['Westfield Stratford City', 'Queen Elizabeth Olympic Park', 'Stratford International Station']
  },
  {
    id: 'canary-wharf',
    name: 'Canary Wharf',
    slug: 'canary-wharf',
    county: 'Greater London',
    postcode: 'E14',
    nearbyAreas: ['Docklands', 'Isle of Dogs', 'Greenwich', 'Bermondsey', 'Poplar'],
    landmarks: ['Canary Wharf Tower', 'Jubilee Line Station', 'West India Quay', 'Elizabeth line station']
  },
  {
    id: 'greenwich',
    name: 'Greenwich',
    slug: 'greenwich',
    county: 'Greater London',
    postcode: 'SE10',
    nearbyAreas: ['Woolwich', 'Lewisham', 'Deptford', 'Blackheath', 'Charlton'],
    landmarks: ['Royal Observatory', 'National Maritime Museum', 'Cutty Sark', 'The O2 Arena']
  },
  {
    id: 'harlow',
    name: 'Harlow',
    slug: 'harlow',
    county: 'Essex',
    postcode: 'CM17-CM20',
    nearbyAreas: ['Epping', 'Bishops Stortford', 'Sawbridgeworth', 'Loughton', 'Hoddesdon'],
    landmarks: ['The Harvey Centre', 'Harlow Town Park', 'Gibberd Garden', 'Harlow Town Station']
  },
  {
    id: 'epping',
    name: 'Epping',
    slug: 'epping',
    county: 'Essex',
    postcode: 'CM16',
    nearbyAreas: ['Harlow', 'Loughton', 'Buckhurst Hill', 'Chigwell', 'Ongar', 'Waltham Abbey'],
    landmarks: ['Epping Forest', 'Epping Station', 'Epping High Street', 'Copped Hall']
  },
  {
    id: 'islington',
    name: 'Islington',
    slug: 'islington',
    county: 'Greater London',
    postcode: 'N1, N5, N7, EC1V',
    nearbyAreas: ['Hackney', 'Camden', 'Highbury', 'Finsbury', 'Holloway'],
    landmarks: ['Angel Underground Station', 'Sadler\'s Wells Theatre', 'Emirates Stadium', 'Upper Street']
  },
  {
    id: 'hackney',
    name: 'Hackney',
    slug: 'hackney',
    county: 'Greater London',
    postcode: 'E2, E5, E8, E9, N16',
    nearbyAreas: ['Islington', 'Clapton', 'Dalston', 'Stoke Newington', 'Shoreditch'],
    landmarks: ['Hackney Empire', 'Victoria Park', 'Hackney Town Hall', 'Hackney Central Station']
  },
  {
    id: 'clapton',
    name: 'Clapton',
    slug: 'clapton',
    county: 'Greater London',
    postcode: 'E5',
    nearbyAreas: ['Hackney', 'Stoke Newington', 'Stamford Hill', 'Leyton', 'Walthamstow'],
    landmarks: ['Clapton Pond', 'Lea Bridge', 'Millfields Park', 'Clapton Station']
  },
  {
    id: 'dalston',
    name: 'Dalston',
    slug: 'dalston',
    county: 'Greater London',
    postcode: 'E8',
    nearbyAreas: ['Hackney', 'Stoke Newington', 'Islington', 'Hoxton', 'Shoreditch'],
    landmarks: ['Dalston Junction Station', 'Ridley Road Market', 'Dalston Square', 'Kingsland High Street']
  },
  {
    id: 'camden',
    name: 'Camden',
    slug: 'camden',
    county: 'Greater London',
    postcode: 'NW1, NW3, NW5',
    nearbyAreas: ['Kentish Town', 'Primrose Hill', 'Belsize Park', 'Hampstead', 'Islington'],
    landmarks: ['Camden Market', 'Camden Town Underground Station', 'Regent\'s Canal', 'Roundhouse']
  },
  {
    id: 'southwark',
    name: 'Southwark',
    slug: 'southwark',
    county: 'Greater London',
    postcode: 'SE1, SE15, SE16, SE17',
    nearbyAreas: ['Bermondsey', 'Camberwell', 'Peckham', 'Walworth', 'Elephant and Castle'],
    landmarks: ['Tate Modern', 'The Shard', 'Borough Market', 'Southwark Cathedral']
  },
  {
    id: 'woolwich',
    name: 'Woolwich',
    slug: 'woolwich',
    county: 'Greater London',
    postcode: 'SE18',
    nearbyAreas: ['Greenwich', 'Plumstead', 'Charlton', 'Eltham', 'Thamesmead'],
    landmarks: ['Woolwich Arsenal Station', 'Royal Arsenal Riverside', 'Woolwich Ferry', 'General Gordon Square']
  },
  {
    id: 'westminster',
    name: 'Westminster',
    slug: 'westminster',
    county: 'Greater London',
    postcode: 'SW1, W1, W2, WC1, WC2',
    nearbyAreas: ['Mayfair', 'Marylebone', 'Pimlico', 'Belgravia', 'Soho', 'Chelsea and Kensington'],
    landmarks: ['Houses of Parliament', 'Westminster Abbey', 'Buckingham Palace', 'Trafalgar Square']
  },
  {
    id: 'hammersmith',
    name: 'Hammersmith',
    slug: 'hammersmith',
    county: 'Greater London',
    postcode: 'W6, W12, W14',
    nearbyAreas: ['Fulham', 'Chiswick', 'Shepherd\'s Bush', 'Chelsea and Kensington', 'Olympia'],
    landmarks: ['Hammersmith Apollo', 'Hammersmith Bridge', 'Westfield London', 'Charing Cross Hospital']
  },
  {
    id: 'battersea',
    name: 'Battersea',
    slug: 'battersea',
    county: 'Greater London',
    postcode: 'SW8, SW11',
    nearbyAreas: ['Clapham', 'Chelsea and Kensington', 'Fulham', 'Wandsworth', 'Kennington'],
    landmarks: ['Battersea Power Station', 'Battersea Park', 'Clapham Junction Station', 'US Embassy, Nine Elms'],
    noTimePromises: true
  },
  {
    id: 'fulham',
    name: 'Fulham',
    slug: 'fulham',
    county: 'Greater London',
    postcode: 'SW6, SW10',
    nearbyAreas: ['Hammersmith', 'Chelsea and Kensington', 'Putney', 'Battersea'],
    landmarks: ['Fulham Palace', 'Craven Cottage', 'Stamford Bridge', 'Bishops Park'],
    noTimePromises: true
  },
  {
    id: 'streatham',
    name: 'Streatham',
    slug: 'streatham',
    county: 'Greater London',
    postcode: 'SW2, SW16',
    nearbyAreas: ['Clapham', 'Brixton', 'Tooting', 'Norbury', 'Crystal Palace'],
    landmarks: ['Streatham Common', 'Streatham High Road', 'Streatham Hill Station', 'The Rookery'],
    noTimePromises: true
  },
  {
    id: 'clapham',
    name: 'Clapham',
    slug: 'clapham',
    county: 'Greater London',
    postcode: 'SW4, SW9, SW12',
    nearbyAreas: ['Battersea', 'Streatham', 'Brixton', 'Vauxhall', 'Tooting'],
    landmarks: ['Clapham Common', 'Clapham Common Bandstand', 'Holy Trinity Church', 'Clapham High Street'],
    noTimePromises: true
  },
  {
    id: 'chelsea-and-kensington',
    name: 'Chelsea and Kensington',
    slug: 'chelsea-and-kensington',
    county: 'Greater London',
    postcode: 'SW3, SW5, SW7, SW10',
    nearbyAreas: ['Fulham', 'Battersea', 'Westminster', 'Hammersmith'],
    landmarks: ['Royal Hospital Chelsea', 'Natural History Museum', 'Victoria and Albert Museum', 'Brompton Cemetery'],
    noTimePromises: true
  },
  {
    id: 'finchley',
    name: 'Finchley',
    slug: 'finchley',
    county: 'Greater London',
    postcode: 'N2, N3, N12',
    nearbyAreas: ['Barnet', 'Whetstone', 'Muswell Hill', 'Hampstead Garden Suburb', 'Hendon'],
    landmarks: ['Finchley Central Station', 'Victoria Park Finchley', 'Avenue House', 'North Finchley High Road']
  },
  {
    id: 'barnet',
    name: 'Barnet',
    slug: 'barnet',
    county: 'Greater London',
    postcode: 'EN4, EN5, N20',
    nearbyAreas: ['Finchley', 'Whetstone', 'Cockfosters', 'Totteridge', 'New Barnet'],
    landmarks: ['High Barnet Station', 'Barnet Hospital', 'Hadley Wood', 'Barnet Market']
  }
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'How quickly can you respond to emergency callouts?',
    answer: '24/7 emergency callouts are available, depending on location and the system fault. Customers on a maintenance contract get same-day attendance, and fire alarm maintenance customers get a response within 4 hours. For all other callouts, how soon we attend depends on the type of job and how urgent it is.',
    category: 'general'
  },
  {
    id: '2',
    question: 'Do you charge for security surveys?',
    answer: 'Surveys are free depending on location and the type of service required. If a fee is charged, it is a nominal fee which is deducted from the final invoice. Surveys carry no obligation. Our engineers will assess your property and recommend the most suitable security solutions.',
    category: 'general'
  },
  {
    id: '3',
    question: 'What warranties do you offer on installations?',
    answer: 'All our installations come with comprehensive warranties: 2 years on equipment, 12 months on labour, and lifetime technical support. We also offer extended warranty options.',
    category: 'warranty'
  },
  {
    id: '4',
    question: 'How often should fire alarms be serviced?',
    answer: 'Professional fire alarm servicing is typically performed every 6 months to align with BS 5839-1 recommendations. Recent 2025 updates allow a 5-7 month window for scheduled visits, with weekly user tests advised.',
    category: 'fire-alarms'
  },
  {
    id: '5',
    question: 'Can you takeover existing alarm systems?',
    answer: 'Yes, we specialise in taking over existing systems from other providers. We\'ll assess your current setup and can often upgrade or maintain it without full replacement.',
    category: 'alarms'
  },
  {
    id: '6',
    question: 'Do your systems qualify for insurance discounts?',
    answer: 'Many of our SSAIB approved systems qualify for insurance premium discounts. We\'ll provide certification documentation to submit to your insurer.',
    category: 'insurance'
  },
  {
    id: '7',
    question: 'What CCTV resolution do you recommend?',
    answer: '4K cameras provide excellent detail for identification purposes. However, we\'ll recommend the optimal resolution based on your specific requirements and budget.',
    category: 'cctv'
  },
  {
    id: '8',
    question: 'Can I control my security system remotely?',
    answer: 'Yes, most of our modern systems include smartphone app control, allowing you to arm/disarm alarms, view CCTV footage, and receive alerts remotely.',
    category: 'technology'
  }
];

// Service-Location combinations for the 50 pages
export const serviceLocationMatrix = [
  { service: 'Burglar Alarm Installation', location: 'Ilford', slug: 'burglar-alarm-installation-ilford' },
  { service: 'Burglar Alarm Servicing', location: 'Romford', slug: 'burglar-alarm-servicing-romford' },
  { service: 'Wireless Alarm Installation', location: 'Hornchurch', slug: 'wireless-alarm-installation-hornchurch' },
  { service: 'Alarm Repairs', location: 'Upminster', slug: 'alarm-repairs-upminster' },
  { service: 'Alarm Monitoring', location: 'Barking', slug: 'alarm-monitoring-barking' },
  { service: 'CCTV Installation', location: 'Goodmayes', slug: 'cctv-installation-goodmayes' },
  { service: 'CCTV Repairs', location: 'Seven Kings', slug: 'cctv-repairs-seven-kings' },
  { service: 'CCTV Maintenance', location: 'Dagenham', slug: 'cctv-maintenance-dagenham' },
  { service: 'Commercial CCTV Installation', location: 'Redbridge', slug: 'commercial-cctv-installation-redbridge' },
  { service: 'Home CCTV Installation', location: 'Wanstead', slug: 'home-cctv-installation-wanstead' },
  { service: 'Fire Alarm Installation (Commercial)', location: 'Brentwood', slug: 'fire-alarm-installation-brentwood' },
  { service: 'Fire Alarm Servicing (6-monthly)', location: 'Chelmsford', slug: 'fire-alarm-servicing-chelmsford' },
  { service: 'Fire Alarm Maintenance', location: 'Harlow', slug: 'fire-alarm-maintenance-harlow' },
  { service: 'HMO Fire Alarm Testing', location: 'Basildon', slug: 'hmo-fire-alarm-testing-basildon' },
  { service: 'Access Control Installation', location: 'Chigwell', slug: 'access-control-installation-chigwell' },
  { service: 'Door Entry Systems', location: 'Loughton', slug: 'door-entry-systems-loughton' },
  { service: 'Video Intercom Installation', location: 'Buckhurst Hill', slug: 'video-intercom-installation-buckhurst-hill' },
  { service: 'Security Lighting Installation', location: 'Woodford', slug: 'security-lighting-installation-woodford' },
  { service: 'Emergency Lighting Testing', location: 'Walthamstow', slug: 'emergency-lighting-testing-walthamstow' },
  { service: 'Smoke & Heat Detectors (Domestic)', location: 'South Woodford', slug: 'smoke-heat-detectors-south-woodford' },
  { service: 'Alarm Takeover & Upgrade', location: 'Emerson Park', slug: 'alarm-takeover-upgrade-emerson-park' },
  { service: 'Burglar Alarm Installation', location: 'Epping', slug: 'burglar-alarm-installation-epping' },
  { service: 'Burglar Alarm Repairs', location: 'Chadwell Heath', slug: 'burglar-alarm-repairs-chadwell-heath' },
  { service: 'Smart Alarm Installation', location: 'Hainault', slug: 'smart-alarm-installation-hainault' },
  { service: 'CCTV for Businesses', location: 'Enfield', slug: 'cctv-for-businesses-enfield' },
  { service: 'CCTV Upgrades to 4K', location: 'Stratford', slug: 'cctv-upgrades-4k-stratford' },
  { service: 'Fire Alarm Commissioning', location: 'Canary Wharf', slug: 'fire-alarm-commissioning-canary-wharf' },
  { service: 'Fire Alarm Fault Finding', location: 'City of London', slug: 'fire-alarm-fault-finding-city' },
  { service: 'Fire Alarm Monitoring', location: 'Greenwich', slug: 'fire-alarm-monitoring-greenwich' },
  { service: 'BS 5839-1 Compliance Audits', location: 'Docklands', slug: 'bs5839-compliance-docklands' },
  { service: 'Access Control Maintenance', location: 'Islington', slug: 'access-control-maintenance-islington' },
  { service: 'Keypad/Fob Systems', location: 'Barnet', slug: 'keypad-fob-systems-barnet' },
  { service: 'Video Door Entry', location: 'Ealing', slug: 'video-door-entry-ealing' },
  { service: 'Maglock Installation', location: 'Harrow', slug: 'maglock-installation-harrow' },
  { service: 'Emergency Locksmith', location: 'Romford', slug: 'emergency-locksmith-romford' },
  { service: 'BS3621 Locks Fitted', location: 'Ilford', slug: 'bs3621-locks-ilford' },
  { service: 'Safe Fitting', location: 'Brentwood', slug: 'safe-fitting-brentwood' },
  { service: 'Security Lighting Maintenance', location: 'Upminster', slug: 'security-lighting-maintenance-upminster' },
  { service: 'Emergency Lighting Installation', location: 'Billericay', slug: 'emergency-lighting-installation-billericay' },
  { service: 'Domestic Smoke Alarm Install', location: 'Basildon', slug: 'domestic-smoke-alarm-install-basildon' },
  { service: 'Interlinked Detectors', location: 'Chelmsford', slug: 'interlinked-detectors-chelmsford' },
  { service: 'Alarm Monitoring with App', location: 'Barking', slug: 'alarm-monitoring-app-barking' },
  { service: 'Police Response Eligibility', location: 'Redbridge', slug: 'police-response-eligibility-redbridge' },
  { service: 'Takeover Old Alarms', location: 'Dagenham', slug: 'takeover-old-alarms-dagenham' },
  { service: 'CCTV Remote Viewing Setup', location: 'Goodmayes', slug: 'cctv-remote-viewing-goodmayes' },
  { service: 'CCTV Annual Maintenance', location: 'Wanstead', slug: 'cctv-annual-maintenance-wanstead' },
  { service: 'Fire Alarm Annual Service', location: 'Harlow', slug: 'fire-alarm-annual-service-harlow' },
  { service: 'HMO Fire Alarm Packages', location: 'Stratford', slug: 'hmo-alarm-packages-stratford' },
  { service: 'Access Control Upgrades', location: 'Chigwell', slug: 'access-control-upgrades-chigwell' },
  { service: 'Door Entry Repairs', location: 'Loughton', slug: 'door-entry-repairs-loughton' }
];

/**
 * Canonical URL path for a service-location page.
 * The [service]/[location] route matches `${service}-${location}` against the
 * entry's slug, so any split works at request time; this helper fixes ONE split
 * (service prefix, location suffix) so the sitemap, static params and every
 * internal link agree on a single canonical URL per page.
 */
export function serviceLocationPath(item: { slug: string; location: string }): string {
  const locationSlug = item.location.toLowerCase().replace(/ /g, '-');
  if (item.slug.endsWith(`-${locationSlug}`)) {
    return `/${item.slug.slice(0, -(locationSlug.length + 1))}/${locationSlug}`;
  }
  const parts = item.slug.split('-');
  return `/${parts.slice(0, -1).join('-')}/${parts[parts.length - 1]}`;
}
