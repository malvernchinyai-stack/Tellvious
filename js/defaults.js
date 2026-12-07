/* Tellvious Docs — company defaults and the starting price list.
   All of these can be changed in the app (Settings, Price list). */
'use strict';

const DEFAULT_SETTINGS = {
  companyName: 'Tellvious Paving & Construction',
  address: '16934 Sunningdale 2, Harare, Zimbabwe',
  phone1: '+263 77 457 8040',
  phone2: '+263 77 103 3116',
  email: '',
  website: '',
  regNo: '',
  tin: '',
  vatNo: '',
  bankDetails: '',
  currency: 'USD',
  vatEnabled: false,
  vatRate: 15.5,
  prefixQuotation: 'QT',
  prefixInvoice: 'INV',
  prefixBoq: 'BOQ',
  prefixReceipt: 'RCT',
  quoteValidDays: 30,
  invoiceDueDays: 14,
  termsQuotation:
    '1. This quotation is valid until the date shown above; material prices may change after that date.\n' +
    '2. A deposit of 60% is required before work starts. The balance is due on completion.\n' +
    '3. Areas are measured on site. The final invoice is based on the actual area paved.\n' +
    '4. The quotation covers only the work described. Extra work will be quoted separately.\n' +
    '5. The client is to provide site access and water unless stated otherwise.\n' +
    '6. Completion dates are estimates and may be affected by rain or material supply.',
  termsInvoice:
    '1. Payment is due by the date shown above.\n' +
    '2. Please use the invoice number as your payment reference.\n' +
    '3. Materials supplied remain the property of Tellvious Paving & Construction until paid in full.',
  termsBoq:
    'Quantities are measured from drawings or on site and may change. Rates include supply and installation unless stated.',
  footerNote: 'Thank you for choosing Tellvious Paving & Construction.',
  lastBackupAt: null,
  lastChangeAt: null
};

const CURRENCIES = { USD: 'US$', ZiG: 'ZiG', ZAR: 'R' };

const UNITS = ['m²', 'm', 'm³', 'no.', 'bag', 'load', 'ton', 'day', 'hr', 'sum', 'item', 'trip', 'litre', 'kg'];

const SECTIONS = ['Preliminaries', 'Site preparation', 'Earthworks', 'Sub-base & bedding', 'Paving', 'Kerbs & edging',
  'Drainage', 'Concrete works', 'Brickwork', 'Labour', 'Transport', 'Sundries'];

/* Starting price list. SAMPLE RATES ONLY (USD): set your own prices in Price list. */
const DEFAULT_RATES = [
  ['Preliminaries', 'Site establishment and setting out', 'sum', 100],
  ['Preliminaries', 'Transport of materials and equipment', 'trip', 60],
  ['Site preparation', 'Clear site of vegetation and debris', 'm²', 1.0],
  ['Site preparation', 'Weed killer / soil poisoning before paving', 'm²', 0.5],
  ['Earthworks', 'Excavate to formation level (box cut)', 'm³', 8.0],
  ['Earthworks', 'Load and cart away excavated material', 'm³', 10.0],
  ['Sub-base & bedding', 'G5 gravel sub-base, supply, spread, water and compact', 'm³', 25.0],
  ['Sub-base & bedding', 'Plate compaction of formation and sub-base', 'm²', 0.8],
  ['Sub-base & bedding', 'River sand bedding layer, supply and screed', 'm³', 22.0],
  ['Paving', 'Interlocking pavers 60mm, grey, supply', 'm²', 10.0],
  ['Paving', 'Interlocking pavers 60mm, charcoal / colour, supply', 'm²', 12.0],
  ['Paving', 'Interlocking pavers 80mm heavy duty, supply', 'm²', 14.0],
  ['Paving', 'Rectangular / brick pavers 50mm, supply', 'm²', 9.0],
  ['Paving', 'Lay pavers, cut edges and compact', 'm²', 3.0],
  ['Paving', 'Joint sand, brush in and final compaction', 'm²', 0.4],
  ['Kerbs & edging', 'Road kerb (semi-mountable), supply and lay', 'm', 9.0],
  ['Kerbs & edging', 'Garden / edge kerb, supply and lay', 'm', 5.0],
  ['Kerbs & edging', 'Concrete haunching to kerbs', 'm', 2.5],
  ['Drainage', 'Concrete V-drain / stormwater channel', 'm', 12.0],
  ['Drainage', 'Precast catch pit with grating', 'no.', 85.0],
  ['Concrete works', 'Cement 50kg', 'bag', 11.0],
  ['Concrete works', 'Mass concrete 15MPa, supply and place', 'm³', 120.0],
  ['Labour', 'General labour', 'day', 15.0],
  ['Labour', 'Skilled paver layer', 'day', 25.0]
];

/* Paving calculator: which price-list lines it uses (matched by description). */
const PAVING_PRESET = {
  clear: 'Clear site of vegetation and debris',
  poison: 'Weed killer / soil poisoning before paving',
  excavate: 'Excavate to formation level (box cut)',
  cartAway: 'Load and cart away excavated material',
  base: 'G5 gravel sub-base, supply, spread, water and compact',
  compact: 'Plate compaction of formation and sub-base',
  sand: 'River sand bedding layer, supply and screed',
  lay: 'Lay pavers, cut edges and compact',
  joint: 'Joint sand, brush in and final compaction',
  haunch: 'Concrete haunching to kerbs'
};
