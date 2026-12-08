/* ------------------------------------------------------------------
   SITE + PRESTIGE LISTING CONTENT  — edit this file, then run: node tools/build.js
   ------------------------------------------------------------------ */
window.SITE = {
  name: 'Spinelli Real Estate',
  tagline: 'Prestige',
  email: 'adam@spinellire.com',
  phone: '02 4296 0047',
  offices: [{ name:'Spinelli Real Estate Prestige', address:['Shellharbour City Centre','NSW 2529'], phone:'02 4296 0047', email:'adam@spinellire.com' }],
  heroImage: 'img/32-larkins-lane.webp'
};

/* One object per prestige listing. status: 'selling' | 'soon' | 'sold'; type: 'acreage' | 'house' | 'apartment' */
window.PROJECTS = [
  { slug:'32-larkins-lane', name:'32 Larkins Lane', suburb:'Yallah', status:'selling', type:'acreage', image:'img/32-larkins-lane.webp',
    description:['An outstanding quality-built acreage residence on 1.24 hectares within one of the area\u2019s most exclusive and tightly held estates.'] },
  { slug:'12-nautica-crescent', name:'12 Nautica Crescent', suburb:'Shell Cove', status:'selling', type:'house', image:'img/12-nautica-crescent.webp',
    description:['A sunlit, as-new Hamptons-style residence with a plunge pool, 700m from South Beach and a short stroll to the Marina.'] }
];

/* Home page slideshow: one frame per photo of the listing */
window.SLIDES = [
  {slug:'32-larkins-lane', name:'32 Larkins Lane', suburb:'Yallah', status:'selling', image:'img/32-larkins-lane.webp'},
  {slug:'12-nautica-crescent', name:'12 Nautica Crescent', suburb:'Shell Cove', status:'selling', image:'img/12-nautica-crescent.webp'},
  {slug:'32-larkins-lane', name:'32 Larkins Lane', suburb:'Yallah', status:'selling', image:'img/32-larkins-lane/3.webp'},
  {slug:'12-nautica-crescent', name:'12 Nautica Crescent', suburb:'Shell Cove', status:'selling', image:'img/12-nautica-crescent/1.webp'}
];

window.STATUSES = { selling: 'For Sale', soon: 'Coming Soon', sold: 'Sold' };
window.TYPES = { acreage:'Acreage Residence', house:'Residence', apartment:'Apartments' };

window.SERVICES = [
 { "title":"Appraisal & Pricing Strategy",
   "body":"A prestige property is priced on its own merits, not on a suburb average. We analyse comparable sales, current buyer demand and the rarity of what you are offering to recommend a price position and sale method that attracts the right buyers.",
   "detail":["Comparable sales analysis and buyer-demand read","Sale method advice: private treaty, auction or EOI","Price guidance that protects your result"] },
 { "title":"Presentation & Styling",
   "body":"The first impression is made long before an inspection. We guide preparation of the home and grounds so the scale, light and quality of the property are seen at their best.",
   "detail":["Pre-market preparation advice room by room","Styling and landscaping recommendations","Trusted local trades to complete the work"] },
 { "title":"Photography, Film & Collateral",
   "body":"We commission architectural photography, aerial footage and film that show the property as it is lived in, then build a refined suite of brochures, floor plans and digital assets around it.",
   "detail":["Architectural stills, twilight and drone imagery","Cinematic property film","Brochure, floor plan and signage suite"] },
 { "title":"Property Website & Listing Presence",
   "body":"Every residence is presented on its own considered page, with full gallery, features, location and a seamless enquiry flow, alongside premium placement on the major portals.",
   "detail":["Dedicated property page with gallery and film","Premium portal placement","Enquiry flow direct to your agent"] },
 { "title":"Private & Targeted Campaign",
   "body":"The best buyers are rarely scrolling listings. We combine our Illawarra and national database, off-market introductions and targeted digital and print to put your property in front of qualified buyers.",
   "detail":["Private database and off-market introductions","Targeted digital, social and print","Interstate and international buyer reach"] },
 { "title":"Buyer Qualification",
   "body":"We qualify every buyer on finance position, intent and timeline before inspections and offers, so your time is spent with people who can and will transact.",
   "detail":["Finance and intent checked up front","Private inspections by appointment","Status updates on every serious buyer"] },
 { "title":"Negotiation & Contracts",
   "body":"Experienced, discreet negotiation from first offer to exchange. We manage competing interest, protect your position and work with your solicitor to deliver a clean contract.",
   "detail":["Expert negotiation on your behalf","Competing-offer and auction management","Liaison with solicitors and conveyancers"] },
 { "title":"Reporting & Settlement",
   "body":"You know where your campaign stands at all times, and we stay engaged from exchange through to settlement, keeping the buyer, solicitors and lenders aligned until keys are handed over.",
   "detail":["Regular campaign and feedback reports","Exchange-to-settlement coordination","Direct line to your agent throughout"] }
];
(function(){
  var short=['An honest read on price and the right sale method for a rare property.',
   'Preparing the home and grounds so scale, light and quality are seen at their best.',
   'Architectural photography, film and a refined suite of collateral.',
   'A dedicated property page and premium portal placement.',
   'Private database, off-market introductions and targeted media.',
   'Finance, intent and timeline checked before inspections and offers.',
   'Discreet, experienced negotiation through to exchange.',
   'Regular reporting and coordination from exchange to settlement.'];
  var phase=['Plan','Plan','Launch','Launch','Sell','Sell','Sell','Settle'];
  SERVICES.forEach(function(s,i){s.short=short[i];s.phase=phase[i]});
})();

/* Listing pages. media layouts: 'full' (edge to edge), 'inset' (one image, padded), 'pair' (two side by side). */
window.PAGES = {
 '32-larkins-lane': { address:'32 Larkins Lane, Yallah NSW 2530', category:'Acreage Residence', price:'$2,200,000 \u2013 $2,400,000 \u00b7 4 bed \u00b7 2 bath \u00b7 3 car \u00b7 1.24 ha',
  hero:'img/32-larkins-lane.webp', headline:'An exceptional quality-built residence on 1.24 hectares in a tightly held Yallah estate.',
  intro:'Set within one of the area\u2019s most exclusive estates, this outstanding acreage residence offers a quality-built home on just over one hectare, a scale and setting seldom offered to the market.',
  lead:{layout:'full', imgs:['img/32-larkins-lane/3.webp']},
  sections:[
   {h:'The Residence', p:'Designed with longevity, space and liveability at its core, the home is defined by soaring high ceilings, generous proportions and a well-considered layout that enhances light, openness and everyday comfort. The build quality is immediately evident, delivering a solid and enduring residence that balances refined living with practical family functionality.', media:{layout:'pair', imgs:['img/32-larkins-lane/4.webp','img/32-larkins-lane/5.webp']}},
   {h:'The Land', p:'Expansive 1.24 hectare landholding offering flexibility, privacy and future lifestyle potential. A double garage, additional carport and a generous driveway provide ample off-street parking.', media:{layout:'full', imgs:['img/32-larkins-lane/6.webp']}},
   {h:'The Location', p:'Strategically positioned with excellent access north to Wollongong and south along the coast, a rare combination of acreage scale and central Illawarra connectivity. A long-term lifestyle residence of scale, quality and enduring appeal.', media:{layout:'pair', imgs:['img/32-larkins-lane/7.webp','img/32-larkins-lane/8.webp']}}
  ],
  features:['Exceptional quality-built residence set on 1.24 hectares of land','Located within a tightly held estate where properties are rarely offered to the market','Soaring high ceilings throughout, creating an enhanced sense of space and light','Thoughtfully designed floorplan prioritising comfort, longevity and everyday living','Double garage, additional carport and a generous driveway','Expansive landholding offering flexibility, privacy and future lifestyle potential','Solid, well-considered construction reflecting a home built to endure','Excellent access north to Wollongong and south along the coast']
 },
 '12-nautica-crescent': { address:'12 Nautica Crescent, Shell Cove NSW 2529', category:'Residence', price:'Price guide $1,950,000 \u00b7 4 bed \u00b7 3 bath \u00b7 2 car \u00b7 319 sqm',
  hero:'img/12-nautica-crescent.webp', headline:'Sunlit sophistication and a sought-after lifestyle in Shell Cove.',
  intro:'Sunlit sophistication meets coastal charm in this stunning, as-new residence. Within walking distance of the Marina and South Beach and spanning two levels, you\u2019ll be impressed from the moment you arrive.',
  lead:{layout:'full', imgs:['img/12-nautica-crescent/9.webp']},
  sections:[
   {h:'The Residence', p:'A grand entry welcomes you with a dramatic void, feature wall and dazzling chandelier, with Hamptons-style elegance continuing in the gourmet kitchen. The custom island and breakfast bar makes mealtimes easy, with a butler\u2019s pantry to keep mess out of sight. The main living and dining area wraps around this space, bathed in natural light through extensive glazing.', media:{layout:'pair', imgs:['img/12-nautica-crescent/8.webp','img/12-nautica-crescent/7.webp']}},
   {h:'Upstairs', p:'A second light-filled living area opens to a sunny balcony, a charming spot to retreat. Three bedrooms grace the top floor, including a spacious master suite with a walk-in robe and a stunning ensuite. A fourth bedroom and a third modern bathroom downstairs are ideal for guests.', media:{layout:'pair', imgs:['img/12-nautica-crescent/5.webp','img/12-nautica-crescent/2.webp']}},
   {h:'The Bathrooms', p:'The main bathroom features full-height tiling and a freestanding bath, while a heated towel rail adds a touch of indulgence to the ensuite.', media:{layout:'pair', imgs:['img/12-nautica-crescent/3.webp','img/12-nautica-crescent/4.webp']}},
   {h:'Indoors, Outdoors', p:'Pillarless corner sliding doors facilitate a seamless connection between indoors and out. Entertain guests on the covered alfresco, with strip heaters and a ceiling fan, overlooking the sparkling plunge pool, with an outdoor shower and easy-care gardens.', media:{layout:'pair', imgs:['img/12-nautica-crescent/6.webp','img/12-nautica-crescent/1.webp']}},
   {h:'The Location', p:'Stroll to South Beach or the Shellharbour pools, dine waterside at the nearby Marina or explore the Shellharbour Village cafes, award-winning restaurants and speciality boutiques. Parks, sporting fields, supermarkets and schools are close, with Shellharbour Public School and Stella Maris Catholic School within 1.5km.'}
  ],
  features:['Sunlit and sophisticated expression of Hamptons elegance','Sought-after location, 700m from the beach','Two levels, as-new, across a spacious 222m\u00b2 floor plan','Grand entry with void, feature wall and chandelier','Gourmet kitchen with custom island/breakfast bar, statement lighting and butler\u2019s pantry','Living and dining wraps around the kitchen with extensive glazing','Pillarless corner sliding doors to the covered alfresco','Second light-filled living area upstairs opening to a sunny balcony','Spacious master suite with walk-in robe and stunning ensuite','Full-height tiling, freestanding bath and heated towel rail','Ground floor bedroom with built-in robe and a third modern bathroom','Plunge pool, outdoor shower and easy-care gardens','Double garage and driveway parking']
 }
};
/* Reach map: places in Australia our database connects to. EDIT THIS LIST to match reality.
   side = where the label sits relative to the pin: t, b, l, r */
window.REACH = { markets: [
  {name:'Sydney',lat:-33.87,lon:151.21,side:'t'},{name:'Newcastle',lat:-32.93,lon:151.78,side:'r'},{name:'Canberra',lat:-35.28,lon:149.13,side:'l'},
  {name:'Gold Coast',lat:-28.0,lon:153.43,side:'r'},{name:'Brisbane',lat:-27.47,lon:153.03,side:'l'},{name:'Melbourne',lat:-37.81,lon:144.96,side:'b'},
  {name:'Hobart',lat:-42.88,lon:147.33,side:'b'},{name:'Adelaide',lat:-34.93,lon:138.6,side:'b'},{name:'Perth',lat:-31.95,lon:115.86,side:'t'},{name:'Darwin',lat:-12.46,lon:130.84,side:'t'}
] };
