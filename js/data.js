/* ------------------------------------------------------------------
   SITE + PROJECT CONTENT  — edit this file only.
   Nothing here is placeholder copy: leave a field empty and it is hidden.
   ------------------------------------------------------------------ */
window.SITE = {
  name: 'Spinelli Real Estate',
  tagline: 'Prestige Division',
  email: 'adam@spinellire.com',
  phone: '02 4296 0047',
  offices: [{ name:'Spinelli Real Estate Prestige', address:['Shellharbour City Centre','NSW 2529'], phone:'02 4296 0047', email:'adam@spinellire.com' }],
  heroImage: 'img/elevation-77.webp'
};

/* One object per project you market. Fields:
   slug, name, suburb, status ('selling' | 'soon' | 'sold' | 'managed'),
   type ('duplex' | 'townhouse' | 'apartments' | 'mixed' | 'land'),
   image ('img/name.webp' — optional), description: ['paragraph', 'paragraph'] */
window.PROJECTS = [
  { slug:'cascadia', name:'Cascadia', suburb:'Calderwood Valley', status:'selling', type:'land', image:'img/cascadia.webp',
    description:['Shawood by Sekisui House at Cascadia, Calderwood Valley. Architecturally crafted homes and elevated land lots with escarpment-to-ocean views, surrounded by parks, reserves and tree-lined walks.'] },
  { slug:'elevation-77', name:'Elevation 77', suburb:'Shellharbour City Centre', status:'sold', type:'apartments', image:'img/elevation-77.webp',
    description:['A landmark mixed-use tower in the heart of Shellharbour City Centre. Over 50 apartments sold off the plan, premium residences above an activated ground-floor retail precinct.','Eight storeys, 70 homes. Practical completion achieved December 2022, with secure basement parking, lift access and ground-floor retail tenancies.'] },
  { slug:'bluewater', name:'Bluewater', suburb:'Kiama', status:'sold', type:'apartments', image:'img/bluewater.webp',
    description:['A boutique coastal apartment building capturing panoramic ocean and harbour views across Kiama\u2019s iconic blowhole headland. 23 residences designed for the discerning coastal buyer.','Full-width glazing and north-facing terraces open every residence to the sea. Sold out in March 2021, completed November 2022.'] },
  { slug:'greenacre', name:'Greenacre', suburb:'Wollongong', status:'managed', type:'duplex', image:'img/greenacre.webp',
    description:['A considered duplex residence on a tree-lined street in Wollongong: space, light, and a neighbourhood that actually feels like one.','Close to the ocean, the arts precinct and the train to Sydney. Completed March 2023 and now under management.'] }
];

window.STATUSES = { selling: 'Now Selling', soon: 'Coming Soon', sold: 'Sold Out', managed: 'Under Management' };
window.TYPES = { duplex:'Duplexes', townhouse:'Townhouses', apartments:'Multi-level Apartments', mixed:'Mixed Use & Commercial', land:'Land Subdivision' };

/* Services (from the existing Project Marketing page) */
window.SERVICES = [
 {
  "title": "Feasibility & Pricing Advice",
  "body": "Before a single brick is laid, we give developers an honest read on what the market will bear. We analyse comparable sales, current buyer demand, and absorption rates to help you price your project confidently and structure an offering that sells.",
  "detail": [
   "Comparable sales analysis and current absorption data",
   "Product mix and price-per-sqm recommendations by type",
   "Staged release strategy to protect long-term price integrity"
  ]
 },
 {
  "title": "Project Naming & Branding",
  "body": "A project needs an identity buyers can connect with. We work with you on the name, visual brand, colour palette, and tone of voice — the foundation everything else sits on. Done right, it drives enquiry before the renders are finished.",
  "detail": [
   "Name, tagline, and project narrative development",
   "Logo, type hierarchy, colour palette, and tone of voice",
   "Full brand standards applied across every touchpoint"
  ]
 },
 {
  "title": "Renders & Marketing Collateral",
  "body": "We brief and manage your render team, ensuring the imagery captures what buyers actually want to see — natural light, proportions, finishes, and lifestyle. We then build a full suite of collateral: brochures, digital assets, signage, and display materials.",
  "detail": [
   "End-to-end briefing and management of your render studio",
   "Lifestyle-led imagery focused on light, proportion, and finish",
   "Full suite: brochures, digital assets, signage, display materials"
  ]
 },
 {
  "title": "Project Website & Landing Page",
  "body": "Every project gets its own dedicated digital presence — built to convert. Clean design, compelling copy, floor plan downloads, and a seamless enquiry flow. We handle the build and keep it live through the entire campaign.",
  "detail": [
   "Purpose-built site with floor plan downloads and enquiry flow",
   "Conversion-focused design and copywriting throughout",
   "Maintained and updated live for the duration of the campaign"
  ]
 },
 {
  "title": "Off-the-Plan Sales Campaign",
  "body": "We run end-to-end sales campaigns across digital, social, database, and signage. Our active Illawarra buyer database means genuine enquiry from day one — not just impressions. We manage all inbound leads, conduct inspections, and present contracts.",
  "detail": [
   "Multi-channel campaign: digital, social, database, and signage",
   "Access to Spinelli's active Illawarra buyer database from day one",
   "Full lead management, inspections, and contract presentation"
  ]
 },
 {
  "title": "Buyer Qualification",
  "body": "Volume of enquiry means nothing if buyers can't settle. We pre-qualify every buyer against finance position, intent, and timeline before a contract is issued. This keeps your solicitor's time focused on deals that will actually proceed.",
  "detail": [
   "Finance position, intent, and timeline checked before every contract",
   "Reduces fall-through risk and keeps solicitor time on live deals",
   "Regular status updates on every buyer in the pipeline"
  ]
 },
 {
  "title": "Settlements Management",
  "body": "We stay engaged from exchange all the way through to keys in hand. Buyer communication, finance check-ins, pre-settlement inspections, and defect co-ordination — we manage the relationship so your builder can focus on delivery.",
  "detail": [
   "Buyer communication and finance check-ins throughout",
   "Pre-settlement inspections and defect co-ordination",
   "We manage the buyer relationship so your builder stays focused"
  ]
 },
 {
  "title": "Reporting & Developer Updates",
  "body": "Transparent, regular reporting throughout the campaign — enquiry volumes, lead quality, contract status, and market feedback. You always know exactly where the project stands.",
  "detail": [
   "Weekly enquiry volumes, lead quality, and contract status",
   "Real-time market feedback from active buyers",
   "Full transparency on where every deal stands at all times"
  ]
 }
];

/* Short summaries + phase for the homepage overview */
(function(){
  var short=['An honest read on what the market will bear, from comparable sales to staged release.',
   'An identity buyers connect with: name, visual brand and tone of voice.',
   'Briefing your render team, then building brochures, signage and display materials.',
   'A dedicated project site, built to convert and kept live through the campaign.',
   'Digital, social, database and signage, with every lead managed through to contract.',
   'Finance, intent and timeline checked before any contract is issued.',
   'Buyer communication, finance check-ins and inspections through to keys in hand.',
   'Regular reporting on enquiry volume, lead quality and contract status.'];
  var phase=['Plan','Launch','Launch','Launch','Sell','Sell','Settle','Settle'];
  SERVICES.forEach(function(s,i){s.short=short[i];s.phase=phase[i]});
})();

/* Individual project pages. media layouts: 'full' (edge to edge), 'inset' (one image, padded), 'pair' (two side by side). */
window.PAGES = {
 'cascadia': { address:'Cascadia, Calderwood Valley NSW', category:'Land & Home', price:'Land from $657,000 · Homes from $1,335,000',
  hero:'img/cascadia/11.webp', headline:'Architecturally crafted homes in the heart of Calderwood Valley.',
  intro:'Shawood by Sekisui House brings Japanese precision and sustainable design to Cascadia: elevated lots with escarpment-to-ocean views, surrounded by parks, reserves and tree-lined walks.',
  lead:{layout:'full', imgs:['img/cascadia/10.webp']},
  sections:[
   {h:'The Community', p:'Cascadia is Calderwood Valley’s newest master-planned community, and one of the Illawarra’s most anticipated addresses. Elevated above the valley floor, the first release of generous lots sits against the backdrop of Johnsons Spur, with views stretching from the escarpment all the way to the ocean shore.', media:{layout:'pair', imgs:['img/cascadia/7.webp','img/cascadia/8.webp']}},
   {h:'Shawood by Sekisui House', p:'Shawood homes are built by Sekisui House, one of Australia’s most respected residential builders and the holder of a 4 Gold Star iCIRT rating, the industry’s highest benchmark for trustworthiness and build quality. Each home is individually crafted, architecturally designed and finished to a standard that reflects decades of Japanese innovation applied to Australian living.', media:{layout:'pair', imgs:['img/cascadia/3.webp','img/cascadia/4.webp']}},
   {h:'Living at Cascadia', p:'Parks and reserves are woven through the estate, schools and a future town centre are walkable from your door, and Shellharbour’s beaches and the Royal National Park are a short drive away. Land lots range from 439 to 926 sqm, with both land-only and home and land packages available. First release is now selling.', media:{layout:'full', imgs:['img/cascadia/9.webp']}}
  ]},
 'elevation-77': { address:'77 Shellharbour Road, Shellharbour City Centre NSW', category:'Multi-Level Residential', price:'Sold over 50 off the plan',
  hero:'img/elevation-77.webp', headline:'A landmark mixed-use tower in the heart of Shellharbour City Centre.',
  intro:'Eight storeys, 70 homes. Premium residences above an activated ground-floor retail precinct, with secure basement parking and lift access. Practical completion was achieved in December 2022.',
  lead:{layout:'full', imgs:['img/elevation-77/6.webp']},
  sections:[
   {h:'Life at Elevation 77', p:'Life at Elevation 77 is defined by the moments between. Morning coffee from the café below, evenings on your balcony as the sun drops behind the escarpment, weekends spent walking to the lake or the village without once touching your car. This is urban living on the Illawarra coast: unhurried, elevated, and entirely your own.', media:{layout:'pair', imgs:['img/elevation-77/2.webp','img/elevation-77/3.webp']}},
   {h:'The Residences', p:'Each residence has been designed to bring the outside in, with generous glazing, north-facing aspects and premium finishes that make every room feel like a considered choice. The rooftop terrace becomes a natural extension of your home, a space to entertain, to unwind, or simply to take in the view.', media:{layout:'pair', imgs:['img/elevation-77/4.webp','img/elevation-77/5.webp']}},
   {h:'Sold Out', p:'Elevation 77 achieved outstanding results with over 50 apartments sold off the plan, a testament to the strength of the Illawarra market and the quality of the development. Contact our projects team to hear about upcoming Spinelli developments.'}
  ]},
 'bluewater': { address:'9 Bong Bong Street, Kiama NSW', category:'Multi-Level Residential', price:'23 apartments',
  hero:'img/bluewater.webp', headline:'A boutique coastal apartment building above Kiama’s iconic blowhole headland.',
  intro:'23 residences designed for the discerning coastal buyer, capturing panoramic ocean and harbour views. Sold out in March 2021 and completed in November 2022.',
  lead:{layout:'full', imgs:['img/bluewater/6.webp']},
  sections:[
   {h:'Coastal Living', p:'Kiama is a town that gets under your skin. The sound of the blowhole on a still morning. The smell of salt in the air as you walk to the farmers market. The way the light sits on the harbour at dusk: golden, unhurried, entirely its own.', media:{layout:'pair', imgs:['img/bluewater/2.webp','img/bluewater/3.webp']}},
   {h:'The Residences', p:'Bluewater was designed for those who have found this place and decided they never want to leave. Each residence opens to the ocean through full-width glazing and north-facing terraces, so that the sea is never a backdrop. It is the view you wake up to, the one you come home to.', media:{layout:'pair', imgs:['img/bluewater/4.webp','img/bluewater/5.webp']}}
  ]},
 'greenacre': { address:'16a Greenacre Road, Wollongong NSW', category:'Duplex', price:'Completed March 2023',
  hero:'img/greenacre.webp', headline:'A considered duplex residence on a tree-lined street in Wollongong.',
  intro:'Space, light, and a neighbourhood that actually feels like one. Close to the ocean, the arts precinct and the train to Sydney. Completed March 2023 and now under management.',
  lead:{layout:'full', imgs:['img/greenacre/6.webp']},
  sections:[
   {h:'The Neighbourhood', p:'Wollongong is a city that has quietly become one of the most compelling places to live on the east coast. The ocean is minutes away. The escarpment rises behind you. The food scene has arrived, the arts precinct is alive, and the train to Sydney means you can have it all without sacrificing any of it.', media:{layout:'pair', imgs:['img/greenacre/2.webp','img/greenacre/3.webp']}},
   {h:'The Residence', p:'Greenacre places you at the heart of this, on a tree-lined street where the pace slows and the city noise fades, but everything you need is still within reach. This is Wollongong living at its most considered.', media:{layout:'pair', imgs:['img/greenacre/4.webp','img/greenacre/5.webp']}}
  ]}
};

/* Reach map: places in Australia our database connects to. EDIT THIS LIST to match reality.
   side = where the label sits relative to the pin: t, b, l, r */
window.REACH = { markets: [
  {name:'Sydney',lat:-33.87,lon:151.21,side:'t'},{name:'Newcastle',lat:-32.93,lon:151.78,side:'r'},{name:'Canberra',lat:-35.28,lon:149.13,side:'l'},
  {name:'Gold Coast',lat:-28.0,lon:153.43,side:'r'},{name:'Brisbane',lat:-27.47,lon:153.03,side:'l'},{name:'Melbourne',lat:-37.81,lon:144.96,side:'b'},
  {name:'Hobart',lat:-42.88,lon:147.33,side:'b'},{name:'Adelaide',lat:-34.93,lon:138.6,side:'b'},{name:'Perth',lat:-31.95,lon:115.86,side:'t'},{name:'Darwin',lat:-12.46,lon:130.84,side:'t'}
] };
