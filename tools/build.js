/* Static build: node tools/build.js
   Reads js/data.js + src/*.html and writes the final, fully pre-rendered pages
   (index, projects, services, contact, 404, projects/<slug>) plus sitemap.xml.
   Run `python3 tools/images.py` first if photos changed. Edit content in js/data.js, then rebuild. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..');
const URL_='https://prestige.spinellirealestate.com.au';
const TODAY=new Date().toISOString().slice(0,10);
const ctx={};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(ROOT,'js/data.js'),'utf8'),ctx);
const {SITE,PROJECTS,PAGES,STATUSES,TYPES,SERVICES}=ctx;
const DIMS=JSON.parse(fs.readFileSync(path.join(__dirname,'dims.json'),'utf8'));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const abs=p=>p.startsWith('http')?p:URL_+'/'+p.replace(/^\//,'');
const rootp=p=>'/'+p.replace(/^\//,'');
const o0=SITE.offices[0];
const tel=SITE.phone.replace(/[^\d+]/g,'').replace(/^0/,'+61');
const year=new Date().getFullYear();

/* ---------- images ---------- */
function img(src,alt,{sizes='100vw',lazy=true,priority=false,cls=''}={}){
  const s=rootp(src),d=DIMS[s];
  if(!d) return `<img src="${s}" alt="${esc(alt)}"${cls?` class="${cls}"`:''} loading="lazy" decoding="async">`;
  const base=s.replace(/\.webp$/,''),set=[];
  [640,1280].forEach(w=>{if(d[0]>w)set.push(`${base}-${w}.webp ${w}w`)});set.push(`${s} ${d[0]}w`);
  return `<img src="${s}" srcset="${set.join(', ')}" sizes="${sizes}" width="${d[0]}" height="${d[1]}" alt="${esc(alt)}"${cls?` class="${cls}"`:''} ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}
function preload(src,sizes='100vw'){
  const s=rootp(src),d=DIMS[s],base=s.replace(/\.webp$/,''),set=[];
  [640,1280].forEach(w=>{if(d[0]>w)set.push(`${base}-${w}.webp ${w}w`)});set.push(`${s} ${d[0]}w`);
  return `<link rel="preload" as="image" href="${s}" imagesrcset="${set.join(', ')}" imagesizes="${sizes}" fetchpriority="high">`;
}

/* ---------- schema ---------- */
const AREAS=['Illawarra','South Coast NSW','Shellharbour','Kiama','Wollongong','Calderwood Valley'].map(n=>({'@type':'Place',name:n}));
const ORG={'@type':['RealEstateAgent','LocalBusiness'],'@id':URL_+'/#org',name:SITE.name+' Prestige Division',alternateName:['Spinelli Real Estate Prestige'],
  url:URL_+'/',logo:{'@type':'ImageObject',url:abs('img/brand/monogram-black.png')},image:abs('img/og/site.jpg'),telephone:tel,email:SITE.email,
  address:{'@type':'PostalAddress',addressLocality:o0.address[0],addressRegion:'NSW',postalCode:'2529',addressCountry:'AU'},areaServed:AREAS,
  description:'Specialist project marketing and off-the-plan sales for residential and mixed-use developments across the Illawarra and South Coast of NSW.'};
const WEBSITE={'@type':'WebSite','@id':URL_+'/#website',url:URL_+'/',name:SITE.name+' Prestige',inLanguage:'en-AU',publisher:{'@id':URL_+'/#org'}};
const crumbs=list=>({'@type':'BreadcrumbList',itemListElement:list.map((c,i)=>({'@type':'ListItem',position:i+1,name:c[0],item:URL_+c[1]}))});

/* ---------- head / header / footer ---------- */
function head(o){
  const url=URL_+o.path,ogImg=abs(o.og||'img/og/site.jpg'),ld={'@context':'https://schema.org','@graph':[ORG,WEBSITE,...(o.ld||[])]};
  return `<!DOCTYPE html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title><meta name="description" content="${esc(o.desc)}">
<meta name="robots" content="${o.noindex?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#ffffff"><meta name="geo.region" content="AU-NSW"><meta name="geo.placename" content="Shellharbour City Centre, NSW"><meta name="author" content="${esc(SITE.name)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(SITE.name)} Prestige"><meta property="og:locale" content="en_AU">
<meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImg}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(o.ogAlt||o.title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(o.title)}"><meta name="twitter:description" content="${esc(o.desc)}"><meta name="twitter:image" content="${ogImg}">
<link rel="icon" type="image/png" href="/img/brand/favicon.png"><link rel="apple-touch-icon" href="/img/brand/favicon.png">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
${o.preload||''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Source+Serif+4:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head><body id="top" data-page="${o.page}">`;
}
const NAV=[['/projects','Projects','projects'],['/services','Services','services'],['/contact','Contact','contact']];
const header=page=>`<header class="site-header"><div class="in">
<a class="logo" href="/" aria-label="${esc(SITE.name)} Prestige, home"><img class="mono" src="/img/brand/monogram-black.png" alt="Spinelli" width="64" height="64"><span>Prestige</span></a>
<button class="burger" aria-label="Menu"><i></i><i></i></button>
<nav aria-label="Main"><ul class="nav">${NAV.map(n=>`<li><a href="${n[0]}"${page===n[2]?' class="on" aria-current="page"':''}>${n[1]}</a></li>`).join('')}</ul></nav></div></header>`;
const footer=()=>`<footer class="site-footer" itemscope itemtype="https://schema.org/RealEstateAgent"><meta itemprop="url" content="${URL_}/">
<div class="ft-grid">
<div class="ft-about"><h2><a href="/" aria-label="${esc(SITE.name)} home"><img src="/img/brand/wordmark-black.png" alt="Spinelli" width="900" height="105"></a><em>Prestige</em></h2>
<p>Specialist project marketing and off-the-plan sales for residential and mixed-use developments across the Illawarra and South Coast of NSW.</p></div>
<nav aria-label="Projects"><h3>Projects</h3><ul>${PROJECTS.map(p=>`<li><a href="/projects/${p.slug}">${esc(p.name)}<small>${esc(p.suburb)}</small></a></li>`).join('')}<li><a href="/projects">All projects</a></li></ul></nav>
<nav aria-label="Services"><h3><a href="/services">Services</a></h3><ul>${SERVICES.map(x=>`<li><a href="/services">${esc(x.title)}</a></li>`).join('')}</ul></nav>
<div><h3>Contact</h3><address><strong itemprop="name">${esc(SITE.name)} Prestige</strong>
<span itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">${o0.address.map(l=>`<span>${esc(l)}</span>`).join('')}</span>
<a href="tel:${tel}" itemprop="telephone">${esc(SITE.phone)}</a><a href="mailto:${SITE.email}" itemprop="email">${esc(SITE.email)}</a>
<a class="btn" href="/contact">Enquire</a></address></div></div>
<div class="ft-base"><span>© ${year} ${esc(SITE.name)}. All rights reserved.</span><span>Renders and images are indicative only.</span><a href="#top">Back to top ↑</a></div></footer>`;
const scripts=extra=>`<script src="/js/data.js" defer></script><script src="/js/site.js" defer></script>${extra||''}`;

/* ---------- shared blocks ---------- */
const tile=(p,lazy=true)=>`<a class="tile" id="${p.slug}" href="/projects/${p.slug}"><div class="ph">${img(p.image,`${p.name}, ${p.suburb}: ${TYPES[p.type]||'project'}`,{sizes:'(max-width:700px) 100vw,(max-width:1000px) 50vw,33vw'})}<span class="view">VIEW</span></div><h3>${esc(p.name)}, ${esc(p.suburb)}</h3></a>`;
const page=(o,body,extraScripts)=>head(o)+header(o.page)+body.replace('</main>','</main>'+footer())+'';

function write(rel,html){const f=path.join(ROOT,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,html)}
const src=n=>fs.readFileSync(path.join(ROOT,'src',n+'.html'),'utf8').replace(/\n*<\/body><\/html>\s*$/,'');
const finish=(o,body,extra)=>write(o.file,head(o)+header(o.page)+body.replace('</main>','</main>'+footer())+scripts(extra)+'</body></html>');
const trunc=(s,n=158)=>s.length<=n?s:s.slice(0,n-1).replace(/\s+\S*$/,'')+'…';


/* ---------- reach map (world land from Natural Earth, equirectangular) ---------- */
function reachSection(){
  const land=JSON.parse(fs.readFileSync(path.join(__dirname,'au.json'),'utf8'));
  /* Australia only: equirectangular with cos(lat) correction; map sits on the right, leaving room for text */
  const SX=21.4,SY=24,X=lon=>(lon-112)*SX,Y=lat=>(-10-lat)*SY+90,W=1700,H=950,X0=-640;
  let d='';
  land.forEach(poly=>{const r=poly[0];if(r.every(p=>p[0]<126&&p[1]>-11))return;d+='M'+r.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join('L')+'Z'});
  const hx=X(150.87),hy=Y(-34.58),M=ctx.REACH.markets,places=[...new Set(PROJECTS.map(p=>p.suburb))];
  const slug=n=>n.toLowerCase().replace(/\W+/g,'-');
  const arcs=M.map((m,i)=>{const x=X(m.lon),y=Y(m.lat),dist=Math.hypot(hx-x,hy-y),cx=(hx+x)/2,cy=Math.min(hy,y)-dist*.28;
    return {m,i,x,y,dpath:`M${hx.toFixed(1)},${hy.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`}});
  const lab=(a)=>{const o={t:[0,-8,'middle'],b:[0,14,'middle'],l:[-8,3,'end'],r:[8,3,'start']}[a.m.side||'t'];return `<text x="${(a.x+o[0]).toFixed(1)}" y="${(a.y+o[1]).toFixed(1)}" text-anchor="${o[2]}">${esc(a.m.name)}</text>`};
  const stats=[[PROJECTS.length,'Projects marketed'],[M.length,'Cities connected'],[places.length,'Local project locations']];
  return `<section class="reach" id="reach" aria-labelledby="reach-h"><div class="reach-in">
<h2 id="reach-h" class="reach-lead">Our database connects Shellharbour to buyers and agents in ${M.length} cities across Australia, so every project is seen well beyond the Illawarra.</h2>
<dl class="reach-stats">${stats.map(s=>`<div><dt>${s[1]}</dt><dd>${s[0]}</dd></div>`).join('')}</dl></div>
<svg class="reach-map" viewBox="${X0} 0 ${W} ${H}" role="group" aria-label="Map of Australia showing the Spinelli Real Estate Prestige database connected from the Illawarra to ${M.length} cities"><defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#5dc2e6" stop-opacity=".5"/><stop offset="1" stop-color="#5dc2e6" stop-opacity=".16"/></linearGradient></defs>
<path d="${d}" fill="url(#rg)"/>
${arcs.map(a=>`<path id="arc-${slug(a.m.name)}" class="arc" data-m="${slug(a.m.name)}" style="--i:${a.i}" pathLength="1" d="${a.dpath}"/>`).join('')}
${arcs.map(a=>`<circle class="dot" data-m="${slug(a.m.name)}" r="2.4"><animateMotion dur="${(3.2+a.i*.37).toFixed(1)}s" begin="${(a.i*.3).toFixed(1)}s" repeatCount="indefinite"><mpath href="#arc-${slug(a.m.name)}"/></animateMotion></circle>`).join('')}
${arcs.map(a=>`<g class="node" data-m="${slug(a.m.name)}" tabindex="0" role="button" aria-label="${esc(a.m.name)}"><circle class="hit" cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="9"/><circle class="pt" cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="3.4"/>${lab(a)}</g>`).join('')}
<g class="pin"><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="9" class="ring"/><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="4" fill="#fff"/><text x="${(hx+8).toFixed(1)}" y="${(hy+12).toFixed(1)}" text-anchor="middle">Illawarra, NSW</text></g></svg></section>`;
}


function homeCta(){
  const opts=['I\u2019m considering a project','I\u2019m looking to buy','General enquiry'];
  return `<section class="hc" aria-labelledby="hc-h"><div class="hc-l"><h2 id="hc-h">Expect more with Spinelli Prestige</h2>
<p class="lead-serif">Are you looking for a sales and marketing partner with the experience, strategic expertise and drive to help your residential development stand out? One committed to maximising your project\u2019s success from before launch? We\u2019d love to start the conversation.</p></div>
<form id="homeform" class="hc-f" novalidate><div class="hc-two"><input name="first" placeholder="First name*" aria-label="First name" required autocomplete="given-name"><input name="last" placeholder="Last name*" aria-label="Last name" required autocomplete="family-name"></div>
<div class="hc-two"><input name="email" type="email" placeholder="Email address*" aria-label="Email address" required autocomplete="email"><input name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" autocomplete="tel"></div>
<div class="hc-two"><div class="dd" id="hdd"><input type="hidden" name="project" value=""><button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="dd-val ph">How can we help?</span><svg width="14" height="8" viewBox="0 0 14 8" aria-hidden="true"><path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button><ul class="dd-list" role="listbox" tabindex="-1">${opts.map(o=>`<li role="option" data-v="${esc(o)}" aria-selected="false">${esc(o)}</li>`).join('')}</ul></div><input name="msg" placeholder="Comments" aria-label="Comments"></div>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn solid hc-go" type="submit">Submit</button><div class="ok" role="status" aria-live="polite" tabindex="-1"></div></form></section>`;
}

/* ---------- home ---------- */
{
  const P=PROJECTS.filter(p=>p.image);
  let b=src('index');
  const slides=P.map((p,i)=>`<a class="s${i?'':' on'}" href="/projects/${p.slug}" aria-label="${esc(p.name)}, ${esc(p.suburb)}">${img(p.image,`${p.name}, ${p.suburb}`,{priority:!i,lazy:!!i})}</a>`).join('')+
   `<div class="cap"><div><div class="cn" id="cn">${esc(P[0].name)}</div><small id="cs">${esc([P[0].suburb,STATUSES[P[0].status]].filter(Boolean).join(' · '))}</small></div><div class="dots">${P.map((_,i)=>`<button aria-label="Slide ${i+1}" data-i="${i}"${i?'':' class="on"'}></button>`).join('')}</div></div>`;
  const feat=P.slice(0,3).map(p=>`<a href="/projects/${p.slug}"><div class="ph">${img(p.image,`${p.name}, ${p.suburb}`,{sizes:'(max-width:800px) 100vw,33vw'})}</div><h3>${esc(p.name)}</h3><small>${esc([p.suburb,TYPES[p.type]].filter(Boolean).join(' · '))}</small><em>${esc(STATUSES[p.status])}</em></a>`).join('');
  const ph=SERVICES.map((x,i)=>`<a class="svc-card" href="/services"><div class="top"><i>0${i+1}</i><em>${esc(x.phase)}</em></div><div class="bot"><b>${esc(x.title)}</b><span>${esc(x.short)}</span></div></a>`).join('');
  const loc='Current and recent campaigns include '+PROJECTS.map(p=>`${p.name} in ${p.suburb}`).join(', ').replace(/, ([^,]*)$/,' and $1')+'.';
  b=b.replace('<!--SLIDES-->',slides).replace('<!--FEATURED-->',feat).replace('<!--REACH-->',reachSection()).replace('<!--LOCATIONS-->',esc(loc)).replace('<!--HOMECTA-->',homeCta()).replace('<!--CTALINE-->',`<a href="mailto:${SITE.email}">${esc(SITE.email)}</a>  ·  <a href="tel:${tel}">${esc(SITE.phone)}</a>`);
  b=b.replace('<main>','<main><h1 class="sr-only">Spinelli Real Estate Prestige: project marketing and off-the-plan sales across the Illawarra and South Coast</h1>');
  finish({file:'index.html',page:'home',path:'/',
    title:'Project Marketing & Off-the-Plan Sales, Illawarra & South Coast | Spinelli Real Estate',
    desc:'Spinelli Real Estate Prestige Division markets residential and mixed-use developments across the Illawarra and South Coast: apartments, duplexes, townhouses and land in Shellharbour, Kiama, Wollongong and Calderwood.',
    og:'img/og/site.jpg',ogAlt:'Elevation 77, Shellharbour City Centre',preload:preload(P[0].image),
    ld:[{'@type':'WebPage','@id':URL_+'/#webpage',url:URL_+'/',name:'Spinelli Real Estate Prestige',isPartOf:{'@id':URL_+'/#website'},about:{'@id':URL_+'/#org'},inLanguage:'en-AU'}]},b,'<script src="/js/home.js" defer></script><script src="/js/reach.js" defer></script><script src="/js/home-form.js" defer></script>');
}

/* ---------- projects index ---------- */
{
  const hero=img(SITE.heroImage,'Elevation 77, Shellharbour City Centre',{priority:true});
  let b=src('projects').replace('<!--HERO-->',`<div style="width:100%;height:100%">${hero}</div>`).replace('<!--GRID-->',PROJECTS.map(p=>tile(p)).join(''));
  finish({file:'projects.html',page:'projects',path:'/projects',
    title:'Our Projects: Apartments, Duplexes & Land, Illawarra | Spinelli Real Estate',
    desc:'Projects marketed by Spinelli Real Estate: Cascadia in Calderwood Valley, Elevation 77 in Shellharbour City Centre, Bluewater in Kiama and Greenacre in Wollongong.',
    og:'img/og/site.jpg',preload:preload(SITE.heroImage),
    ld:[{'@type':'CollectionPage','@id':URL_+'/projects#webpage',url:URL_+'/projects',name:'Projects',isPartOf:{'@id':URL_+'/#website'},inLanguage:'en-AU',
        mainEntity:{'@type':'ItemList',itemListElement:PROJECTS.map((p,i)=>({'@type':'ListItem',position:i+1,url:`${URL_}/projects/${p.slug}`,name:`${p.name}, ${p.suburb}`}))}},
        crumbs([['Home','/'],['Projects','/projects']])]},b);
}

/* ---------- services ---------- */
{
  const band=PROJECTS.filter(p=>p.image).slice(-1)[0];
  let b=src('services').replace('<!--BAND-->',img(band.image,`${band.name}, ${band.suburb}`,{priority:false}));
  finish({file:'services.html',page:'services',path:'/services',
    title:'Project Marketing Services: Pricing, Branding & Off-the-Plan Sales | Spinelli Real Estate',
    desc:'End-to-end project marketing for developers in the Illawarra and South Coast: feasibility and pricing advice, branding, renders, project websites, off-the-plan sales, buyer qualification and settlements.',
    og:'img/og/site.jpg',
    ld:[{'@type':'WebPage','@id':URL_+'/services#webpage',url:URL_+'/services',name:'Project marketing services',isPartOf:{'@id':URL_+'/#website'},inLanguage:'en-AU'},
        {'@type':'Service','@id':URL_+'/services#service',serviceType:'Real estate project marketing',name:'Project marketing and off-the-plan sales',provider:{'@id':URL_+'/#org'},areaServed:AREAS,
         hasOfferCatalog:{'@type':'OfferCatalog',name:'Project marketing services',itemListElement:SERVICES.map(x=>({'@type':'Offer',itemOffered:{'@type':'Service',name:x.title,description:x.body}}))}},
        crumbs([['Home','/'],['Services','/services']])]},b);
}

/* ---------- contact ---------- */
{
  let b=src('contact').replace(/\{\{EMAIL\}\}/g,SITE.email).replace('{{PHONE}}',esc(SITE.phone));
  finish({file:'contact.html',page:'contact',path:'/contact',
    title:'Contact & Project Enquiries | Spinelli Real Estate Prestige',
    desc:'Enquire about a project or talk to Spinelli Real Estate about marketing your development in the Illawarra and South Coast. Shellharbour City Centre, NSW.',
    og:'img/og/site.jpg',
    ld:[{'@type':'ContactPage','@id':URL_+'/contact#webpage',url:URL_+'/contact',name:'Contact',isPartOf:{'@id':URL_+'/#website'},inLanguage:'en-AU'},crumbs([['Home','/'],['Contact','/contact']])]},b);
}

/* ---------- 404 ---------- */
write('404.html',head({page:'404',path:'/404',noindex:true,title:'Page not found | Spinelli Real Estate Prestige',desc:'This page could not be found.'})+header('')+
 `<main><section class="pj-info"><h1 class="sr-only">Page not found</h1><h2>Page not found</h2><div><p class="lead-serif">That page doesn’t exist or has moved.</p><a class="btn" href="/projects">View projects</a></div></section></main>`+footer()+scripts()+'</body></html>');

/* ---------- project pages ---------- */
const mediaH=(m,alt)=>!m?'':m.layout==='full'?`<div class="pj-full">${img(m.imgs[0],alt,{sizes:'100vw'})}</div>`:m.layout==='inset'?`<div class="pj-inset">${img(m.imgs[0],alt,{sizes:'100vw'})}</div>`:`<div class="pj-pair">${m.imgs.map(x=>img(x,alt,{sizes:'(max-width:700px) 100vw,50vw'})).join('')}</div>`;
PROJECTS.forEach(p=>{
  const d=PAGES[p.slug],others=PROJECTS.filter(x=>x.slug!==p.slug),url=`${URL_}/projects/${p.slug}`;
  const title=`${p.name}, ${p.suburb}: ${d.category} | Spinelli Real Estate Prestige`;
  const desc=trunc(`${d.headline} ${d.intro}`);
  const alt=`${p.name}, ${p.suburb}`;
  const imgs=[d.hero,...(d.lead?d.lead.imgs:[]),...d.sections.flatMap(s=>s.media?s.media.imgs:[])];
  const street=/^\d/.test(d.address)?d.address.split(',')[0]:undefined;
  const place={'@type':'Place','@id':url+'#place',name:`${p.name}, ${p.suburb}`,description:d.headline+' '+d.intro,
    address:{'@type':'PostalAddress',...(street?{streetAddress:street}:{}),addressLocality:p.suburb,addressRegion:'NSW',addressCountry:'AU'},image:imgs.map(abs),url};
  const body=`<main>
<section class="pj-hero">${img(d.hero,alt,{priority:true})}<h1>${esc(p.name)}<span>${esc(p.suburb)}</span></h1></section>
<section class="pj-info">
<dl class="pj-facts"><div><dt>Address</dt><dd>${esc(d.address)}</dd></div><div><dt>Project type</dt><dd>${esc(d.category)}</dd></div><div><dt>Status</dt><dd>${esc(STATUSES[p.status])}</dd></div>${d.price?`<div><dt>Details</dt><dd>${esc(d.price)}</dd></div>`:''}</dl>
<div><h2>${esc(d.headline)}</h2><p class="lead-serif">${esc(d.intro)}</p>${p.status==='selling'||p.status==='soon'?`<a class="btn" href="/contact?project=${encodeURIComponent(p.name)}">Enquire</a>`:`<a class="btn" href="/contact">Contact our team</a>`}</div>
</section>
${mediaH(d.lead,alt)}
${d.sections.map(s=>`<section class="pj-sec"><h3>${esc(s.h)}</h3><p class="lead-serif">${esc(s.p)}</p></section>${mediaH(s.media,alt)}`).join('\n')}
<section class="pj-more"><div class="pj-more-h"><h2>Projects</h2><div class="pj-arrows"><button type="button" aria-label="Previous" data-d="-1">&larr;</button><button type="button" aria-label="Next" data-d="1">&rarr;</button></div></div>
<div class="pj-track" id="pjtrack">${others.map(x=>tile(x)).join('')}</div></section>
</main>`;
  finish({file:`projects/${p.slug}.html`,page:'projects',path:`/projects/${p.slug}`,title,desc,og:`img/og/${p.slug}.jpg`,ogAlt:alt,preload:preload(d.hero),
    ld:[{'@type':'WebPage','@id':url+'#webpage',url,name:title,description:desc,isPartOf:{'@id':URL_+'/#website'},primaryImageOfPage:{'@type':'ImageObject',url:abs(d.hero)},mainEntity:{'@id':url+'#place'},inLanguage:'en-AU'},
        place,crumbs([['Home','/'],['Projects','/projects'],[p.name,`/projects/${p.slug}`]])]},body,'<script src="/js/project.js" defer></script>');
});

/* ---------- sitemap ---------- */
const urls=[['/',[SITE.heroImage]],['/projects',[]],['/services',[]],['/contact',[]],...PROJECTS.map(p=>[`/projects/${p.slug}`,[PAGES[p.slug].hero,...(PAGES[p.slug].lead?PAGES[p.slug].lead.imgs:[]),...PAGES[p.slug].sections.flatMap(s=>s.media?s.media.imgs:[])]])];
const alts={};PROJECTS.forEach(p=>alts[p.slug]=`${p.name}, ${p.suburb}`);
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`+
 urls.map(([u,ims])=>{const slug=u.split('/')[2];return `  <url>\n    <loc>${URL_}${u==='/'?'/':u}</loc>\n    <lastmod>${TODAY}</lastmod>\n`+[...new Set(ims)].map(i=>`    <image:image><image:loc>${abs(i)}</image:loc>${slug&&alts[slug]?`<image:title>${esc(alts[slug])}</image:title>`:''}</image:image>\n`).join('')+`  </url>\n`}).join('')+`</urlset>\n`);
console.log('built',urls.length,'pages');
