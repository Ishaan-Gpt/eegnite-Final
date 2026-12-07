// ABC · all site content. Project facts are taken from the client's existing project pages (abc-realtors.com);
// nothing here is invented. Prices are not published, so every listing says "Price on request".

export const SITE = {
  name: 'ABC Realtors',
  url: 'https://eegnite.in/references/realEstate/',
  phone: '+91 00000 00000',
  tel: '+910000000000',
  wa: '910000000000',
  email: 'info@abc-realtors.example',
  city: 'Gurugram, Haryana'
};

export const LOCATIONS = [
  { id: 'sohna', name: 'Sohna', long: 'Sohna, South of Gurugram', img: 'loc-sohna', inMap: true,
    blurb: 'South of Gurugram at the foot of the Aravallis, Sohna is where much of the city\'s affordable and mid-segment housing is being built. Sohna Road and the elevated Gurugram–Sohna road connect it to the city.' },
  { id: 'dwarka', name: 'Dwarka Expressway', long: 'Dwarka Expressway', img: 'loc-dwarka', inMap: true,
    blurb: 'The expressway linking Gurugram with Dwarka in Delhi, lined with new high-rise sectors and a short drive from IGI Airport.' },
  { id: 'new-gurgaon', name: 'New Gurgaon', long: 'New Gurgaon', img: 'loc-new-gurgaon', inMap: true,
    blurb: 'Planned residential sectors along NH-48 west of the city, with schools, malls and newer, larger layouts.' },
  { id: 'gcx', name: 'Golf Course Ext. Road', long: 'Golf Course Extension Road', img: 'loc-gcx', inMap: true,
    blurb: 'A wide arterial road south of Golf Course Road, home to premium towers, offices and well-connected sectors.' },
  { id: 'gc', name: 'Golf Course Road', long: 'Golf Course Road', img: 'loc-gc', inMap: true,
    blurb: 'Gurugram\'s most established luxury address, with Rapid Metro access, offices and the city\'s best-known towers.' },
  { id: 'spr', name: 'SPR', long: 'Southern Peripheral Road (SPR)', img: 'loc-spr', inMap: true,
    blurb: 'The Southern Peripheral Road connects NH-48 with Golf Course Extension Road and Sohna Road through fast-growing sectors.' },
  { id: 'sohna-road', name: 'Sohna Road', long: 'Sohna Road', img: 'loc-sohna-road', inMap: true,
    blurb: 'The established corridor from Gurugram towards Sohna, lined with offices, malls, schools and gated societies.' },
  { id: 'pataudi', name: 'Pataudi Road', long: 'Pataudi Road', img: 'signature-global-roselia-2', inMap: true,
    blurb: 'West of New Gurgaon, Pataudi Road is opening up with affordable housing and plotted developments.' },
  { id: 'delhi', name: 'New Delhi', long: 'Patel Nagar, New Delhi', img: 'delhi-mall-complex-1', inMap: false,
    blurb: 'Commercial addresses in central Delhi for investors looking at retail and entertainment space.' }
];

export const TYPES = [
  { id: 'flats', name: 'Flats', plural: 'Apartments', line: 'Apartments in gated towers, from affordable housing to large family homes.' },
  { id: 'floors', name: 'Builder floors', plural: 'Builder floors', line: 'A whole floor of a low-rise building, with your own entrance.' },
  { id: 'plots', name: 'Plots', plural: 'Plots', line: 'Residential plots in licensed townships, ready to build on.' },
  { id: 'villas', name: 'Villas', plural: 'Villas', line: 'Independent homes with a garden, a terrace and room to grow.' },
  { id: 'shops', name: 'Shops', plural: 'Commercial', line: 'Retail units on high streets and in malls with steady footfall.' },
  { id: 'sco', name: 'SCOs', plural: 'SCO plots', line: 'Shop-cum-office plots: a storefront below, offices above.' },
  { id: 'farms', name: 'Farmhouses', plural: 'Farmhouses', line: 'Weekend land near the Aravallis, an hour from the city.' },
  { id: 'land', name: 'Land', plural: 'Land', line: 'Land parcels for investment or development, papers checked first.' }
];

export const SEGMENTS = [
  { id: 'affordable', name: 'Affordable housing' },
  { id: 'premium', name: 'Premium apartments' },
  { id: 'luxury', name: 'Luxury apartments' },
  { id: 'floors', name: 'Builder floors' },
  { id: 'plots', name: 'Plots' },
  { id: 'commercial', name: 'Commercial' }
];

// imgs: photo file stems in assets/photos (the first is the listing photo)
export const PROJECTS = [
  { slug: 'navraj-the-antalyas', name: 'Navraj The Antalyas', dev: 'Navraj', area: 'dwarka', sector: 'Sector 37D', type: 'flats', seg: 'luxury', config: '3 & 4 BHK', featured: true,
    imgs: [0, 1, 2, 3, 4], facts: [['Land area', '5.5 acres'], ['Clubhouse', '1 lakh sq ft'], ['Swimming pools', '5']],
    desc: ['A high-rise residential project in Sector 37D on Dwarka Expressway, offering 3 and 4 BHK homes designed for a luxury lifestyle.', 'The location gives quick access to Dwarka Expressway, the upcoming metro, schools, hospitals and shopping.'],
    conn: ['14 km to NH-48 (Delhi–Jaipur Highway)', '8 km to Sapphire 83 Mall, Sector 83', '7 km to Genesis Hospital, Sector 84', '26 km to Indira Gandhi International Airport', 'Close to KR Mangalam and GD Goenka universities'] },
  { slug: 'godrej-nature-plus', name: 'Godrej Nature Plus', dev: 'Godrej Properties', area: 'sohna', sector: 'Sohna', type: 'flats', seg: 'premium', config: 'Apartments', featured: true,
    imgs: [0, 1, 2, 3, 4, 5], facts: [],
    desc: ['Homes planned around the well-being of the whole family, from everyday needs to fitness, in a green setting south of Gurugram.'] },
  { slug: 'central-park-3-floors', name: 'Central Park 3 Floors', dev: 'Central Park', area: 'sohna', sector: 'Sohna', type: 'floors', seg: 'floors', config: 'Builder floors', featured: true,
    imgs: [0, 1, 2, 3, 4], facts: [['Township feature', 'Landscaped flower gardens']],
    desc: ['Low-rise floors inside the Central Park township in Sohna, giving the privacy and space of an independent home with township amenities and security.'] },
  { slug: 'signature-global-park-45', name: 'Signature Global Park 4 & 5', dev: 'Signature Global', area: 'sohna', sector: 'Sohna', type: 'floors', seg: 'floors', config: 'Premium floors', featured: true,
    imgs: [0, 1, 2, 3, 4], facts: [['Setting', 'Aravalli foothills']],
    desc: ['Premium floors in the foothills of the Aravallis, planned for natural light in every home, away from the city\'s noise.'] },
  { slug: 'conscient-habitat-102', name: 'Conscient Habitat 102', dev: 'Conscient', area: 'dwarka', sector: 'Sector 102', type: 'flats', seg: 'affordable', config: '2 & 3 BHK', featured: true,
    imgs: [0, 1, 2, 3, 4], facts: [['Land area', '9.3 acres'], ['Homes', '800 apartments'], ['Carpet area', '2 BHK 580 sq ft · 3 BHK 645 sq ft']],
    desc: ['A RERA-approved affordable housing project in Sector 102 on Dwarka Expressway, with 2 and 3 BHK apartments overlooking landscaped greens.'] },
  { slug: 'signature-global-prime', name: 'Signature Global Prime', dev: 'Signature Global', area: 'gcx', sector: 'Sector 63A', type: 'flats', seg: 'affordable', config: 'Affordable apartments', featured: true,
    imgs: [0, 1, 2, 3, 4, 5], facts: [['Home loan', 'Up to 90%, as per eligibility']],
    desc: ['Affordable housing in Sector 63A off Golf Course Extension Road, with easy access to NH-48. Eligible buyers may also benefit from PMAY interest subsidy.'] },
  { slug: 'eldeco-accolade', name: 'Eldeco Accolade', dev: 'Eldeco', area: 'sohna', sector: 'Sohna', type: 'flats', seg: 'premium', config: '2 & 3 BHK', featured: true,
    imgs: [0, 1, 2, 3, 5], facts: [['Land area', '13 acres'], ['Homes', '809 apartments']],
    desc: ['Premium 2 and 3 bedroom apartments across 13 acres, with large balconies, private gardens, views of the hills and plenty of natural light.'] },
  { slug: 'silverglades-the-melia', name: 'Silverglades The Melia', dev: 'Silverglades', area: 'sohna', sector: 'Sector 35, Sohna', type: 'flats', seg: 'premium', config: 'Apartments', featured: true,
    imgs: [0, 1, 2, 3, 4, 5], facts: [['Land area', '17 acres']],
    desc: ['Spread over 17 acres in Sector 35, Sohna, a short drive from Golf Course Extension Road, The Melia is planned as a safe, family-first community.'] },
  { slug: 'ashiana-anmol', name: 'Ashiana Anmol', dev: 'Ashiana Housing', area: 'sohna', sector: 'Sohna', type: 'flats', seg: 'premium', config: 'Apartments',
    imgs: [0, 1, 2, 3, 4], facts: [['Design focus', 'Child-centric community']],
    desc: ['A community in Sohna designed with children at its heart, with play, learning and safety built into the layout.'] },
  { slug: 'ashiana-mulberry', name: 'Ashiana Mulberry', dev: 'Ashiana Housing', area: 'sohna', sector: 'Sector 2, Sohna Road', type: 'flats', seg: 'premium', config: 'Apartments',
    imgs: [0, 1, 2, 3, 4], facts: [['Frontage', '200 ft wide Sohna Road']],
    desc: ['A residential project in Sector 2 on the 200 ft wide Sohna Road, designed for comfortable everyday living.'] },
  { slug: 'bonheur-avenue', name: 'ATS Bonheur Avenue', dev: 'ATS Homekraft', area: 'sohna', sector: 'Sector 35, Sohna', type: 'plots', seg: 'plots', config: 'Residential plots',
    imgs: [0, 1, 2, 3, 4, 5], facts: [['Plot types', 'Multiple sizes']],
    desc: ['Residential plots in a gated community: build the house you want, with a garden of your own and the comfort of a close neighbourhood.'] },
  { slug: 'ganga-realty-tathastu', name: 'Ganga Realty Tathastu', dev: 'Ganga Realty', area: 'sohna', sector: 'Sector 5, Sohna', type: 'flats', seg: 'premium', config: 'Residences',
    imgs: [0, 1, 2, 3, 4, 5], facts: [],
    desc: ['A well-designed residential project in a quiet part of Sector 5, Sohna, with functional living spaces and generous balconies.'] },
  { slug: 'breez-global-hill-view', name: 'Breez Global Hill View', dev: 'Breez Global', area: 'sohna', sector: 'Sector 11, Sohna', type: 'flats', seg: 'affordable', config: 'Affordable apartments', status: 'Ready to move',
    imgs: [0, 1, 2, 3, 4, 5], facts: [['Policy', 'Haryana Affordable Housing Policy 2013']],
    desc: ['A ready-to-move affordable housing project in Sector 11, Sohna, built under the Haryana Affordable Housing Policy 2013.'] },
  { slug: 'global-heights', name: 'Breez Global Heights', dev: 'Breez Global', area: 'sohna', sector: 'Sector 33, Sohna', type: 'flats', seg: 'affordable', config: '1 & 2 BHK', status: 'Ready to move',
    imgs: [0, 1, 2, 3, 4, 5], facts: [['Policy', 'Haryana Affordable Housing Policy']],
    desc: ['Ready-to-move 1 and 2 BHK homes in Sector 33, Sohna, under the Haryana government\'s affordable housing scheme.'] },
  { slug: 'gls-arawali-homes-ii', name: 'GLS Arawali Homes II', dev: 'GLS Infratech', area: 'sohna', sector: 'Sector 4, Sohna', type: 'flats', seg: 'affordable', config: 'Affordable apartments',
    imgs: [0, 1, 2, 3, 4], facts: [['Policy', 'Haryana Affordable Housing Policy 2013'], ['Planning area', 'Sohna Master Plan 2031']],
    desc: ['Affordable housing in Sector 4, Sohna, part of the Sohna Master Plan 2031, close to Sohna Road and a proposed 60 m sector road towards Golf Course Extension Road.'] },
  { slug: 'hcbs-sports-ville', name: 'HCBS Sports Ville', dev: 'HCBS Developments', area: 'sohna', sector: 'Sectors 2 & 35, Sohna', type: 'flats', seg: 'affordable', config: '1 & 2 BHK', status: 'Ready to move', old: 'hcbs',
    imgs: [0, 1, 2, 3, 4], facts: [['Neighbour', 'GD Goenka University']],
    desc: ['Ready-to-move 1 and 2 BHK affordable homes in Sohna, next to GD Goenka University off Sohna Road.'] },
  { slug: 'hcbs-auroville', name: 'HCBS Auroville', dev: 'HCBS Developments', area: 'dwarka', sector: 'Sector 103', type: 'flats', seg: 'affordable', config: '2 & 3 BHK', rera: '67 of 2021',
    imgs: [0, 1, 3, 4, 2], facts: [['RERA no.', '67 of 2021']],
    desc: ['A RERA-approved affordable housing project in Sector 103 on Dwarka Expressway, offering 2 and 3 BHK apartments.'] },
  { slug: 'mvn-athens', name: 'MVN Athens', dev: 'MVN Infrastructure', area: 'sohna', sector: 'Sector 5, Sohna', type: 'flats', seg: 'affordable', config: '1 & 2 BHK', status: 'Ready to move',
    imgs: [0, 1, 2, 3], facts: [['Land area', '6.5 acres'], ['Homes', '1,078 units'], ['Towers', '9 towers, 14 floors each'], ['Open space', '50%']],
    desc: ['A ready-to-move, RERA-registered project in Sector 5, Sohna, with 1 and 2 BHK apartments and half the site given to open space.'] },
  { slug: 'tulsiani-easy-in-homes', name: 'Tulsiani Easy in Homes', dev: 'Tulsiani Group', area: 'sohna', sector: 'Sector 35, Sohna', type: 'flats', seg: 'affordable', config: '1 & 2 BHK', status: 'Nearing possession',
    imgs: [0, 1, 2, 3, 4], facts: [['Neighbour', 'GD Goenka University']],
    desc: ['A RERA-approved affordable project in Sector 35, Sohna, next to GD Goenka University, surrounded by the Aravalli hills.'] },
  { slug: 'pyramid-heights', name: 'Pyramid Heights', dev: 'Pyramid Infratech', area: 'new-gurgaon', sector: 'Sector 85', type: 'flats', seg: 'affordable', config: '1 & 2 BHK',
    imgs: [0, 1, 2, 3, 4], facts: [['Land area', '5.025 acres'], ['Open space', '50%']],
    desc: ['Affordable housing in Sector 85, New Gurgaon, near Dwarka Expressway, NH-48 and IMT Manesar, with half the site kept open.'] },
  { slug: 'pyramid-urban-homes-67a', name: 'Pyramid Urban Homes 67A', dev: 'Pyramid Infratech', area: 'spr', sector: 'Sector 67A', type: 'flats', seg: 'affordable', config: 'Affordable apartments', old: 'pyramid-urban',
    imgs: [0, 1, 2, 3, 4, 5], facts: [],
    desc: ['Affordable homes in Sector 67A with road links to Sohna Road, Golf Course Extension Road and NH-48, close to a proposed metro station.'] },
  { slug: 'signature-the-roselia', name: 'Signature The Roselia', dev: 'Signature Global', area: 'pataudi', sector: 'Sector 95A', type: 'flats', seg: 'affordable', config: 'Affordable apartments', old: 'signature-global-roselia',
    imgs: [0, 1, 2, 3, 4], facts: [['Frontage', '150 m Pataudi Road']],
    desc: ['Affordable housing in Sector 95A on the 150 m Pataudi Road, close to Dwarka Expressway and NH-48.'] },
  { slug: 'trisara-our-homes-3', name: 'Trisara Our Homes 3', dev: 'Trisara', area: 'sohna', sector: 'Sohna', type: 'flats', seg: 'affordable', config: 'Affordable apartments',
    imgs: [0, 1, 2, 3, 4, 5], facts: [],
    desc: ['An affordable housing project in Sohna that puts good architecture first, using contemporary materials for comfortable homes.'] },
  { slug: 'raheja-the-delhi-mall', name: 'Raheja The Delhi Mall', dev: 'Raheja Developers', area: 'delhi', sector: 'Patel Nagar', type: 'shops', seg: 'commercial', config: 'Retail & multiplex', old: 'delhi-mall-complex',
    imgs: [0, 1, 2, 3, 4], facts: [['Multiplex', '9-screen INOX'], ['Basement', 'Triple-level parking']],
    desc: ['A commercial project in Patel Nagar, New Delhi, with retail, a 9-screen multiplex and three basement levels of parking.'],
    conn: ['About 3 km from Karol Bagh', 'About 3 km from Moti Nagar', 'About 3 km from Punjabi Bagh', 'About 3 km from Kirti Nagar', 'About 3 km from Rajinder Nagar'] }
];

export const FAQ = [
  ['What does ABC Realtors do?', 'We are real estate consultants in Gurugram. We shortlist projects that fit your budget and needs, arrange site visits, help with legal checks and home loans, and support you after the purchase.'],
  ['What is affordable housing in Haryana?', 'Group housing built under the Haryana Affordable Housing Policy 2013. Apartments are sold at a rate fixed by the government per square foot of carpet area, allotted through a public draw, and paid for in instalments.'],
  ['What is Deen Dayal Jan Awas Yojana (DDJAY)?', 'A Haryana scheme from 2016 that allows affordable plotted colonies, typically offering residential plots and independent floors at lower prices than conventional townships.'],
  ['Which areas do you cover?', 'Gurugram\'s main corridors: Sohna, Sohna Road, Dwarka Expressway, New Gurgaon, Golf Course Road, Golf Course Extension Road, SPR and Pataudi Road, plus select commercial projects in New Delhi.'],
  ['How do I check if a project is RERA registered?', 'Every project must carry a registration number from the Haryana Real Estate Regulatory Authority (HRERA). Search the number on the HRERA website before you book, and ask us for it on any project we share.'],
  ['Can you help with a home loan?', 'Yes. We help you compare loan offers, check eligibility and prepare the paperwork, so you know your budget before you visit.']
];

export const SERVICES = [
  ['loan', 'Home loan assistance'], ['inventory', 'Exclusive inventory'], ['visit', 'Project site visit'], ['legal', 'Legal advice'], ['after', 'After-sales service']
];
