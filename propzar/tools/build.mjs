// Propzar · static site generator. Run: node tools/build.mjs
// Builds every page from tools/site-data.mjs so content lives in one place.
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { SITE, LOCATIONS, TYPES, SEGMENTS, PROJECTS, FAQ, SERVICES } from './site-data.mjs';
import { ICONS } from './icons.mjs';

const ROOT = new URL('../', import.meta.url).pathname;
const I = ICONS;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const loc = id => LOCATIONS.find(l => l.id === id);
const typ = id => TYPES.find(t => t.id === id);
const seg = id => SEGMENTS.find(s => s.id === id);
const stem = p => p.old || p.slug;
const photo = (p, i = 0, sm = false) => `assets/photos/${stem(p)}-${p.imgs[i]}${sm ? '-sm' : ''}.webp`;
const where = p => p.area === 'delhi' ? `${p.sector}, New Delhi` : `${p.sector}, Gurugram`;
const wa = t => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(t)}`;
const ic = (n, cls = 'ic') => I[n].replace('<svg', `<svg class="${cls}"`);
const year = new Date().getFullYear();

// ── head ──
function head({ b, title, desc, canonical, robots = 'index, follow, max-image-preview:large', image, ld = [], intro = false }) {
  const gate = `(function(){var d=document.documentElement;d.classList.add('js');var fr=false;try{fr=window.self!==window.top}catch(e){fr=true}if(fr){d.classList.add('framed');d.dataset.intro='none';setTimeout(function(){if(!d.classList.contains('motion-ok'))d.classList.add('motion-fallback')},3000);return}try{var q=location.search.indexOf('shot=')>-1;var r=matchMedia('(prefers-reduced-motion: reduce)').matches;var pt=sessionStorage.getItem('pz-pt-label');d.dataset.intro=(${intro ? 'q||r||pt' : 'true'})?'none':(sessionStorage.getItem('pz-intro')?'short':'long');if(pt&&!r)d.classList.add('pt-arriving')}catch(e){d.dataset.intro='none'}setTimeout(function(){if(!d.classList.contains('motion-ok'))d.classList.add('motion-fallback')},6000)})();`;
  const org = { '@type': 'RealEstateAgent', '@id': SITE.url + '#agent', name: SITE.name, url: SITE.url, telephone: '+91-98129-41928', email: SITE.email, image: SITE.url + 'assets/img/og.png',
    address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' }, areaServed: ['Gurugram', 'Sohna', 'Dwarka Expressway', 'New Gurgaon'] };
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
${b === '/' ? `<script>document.write('<base href="'+(/github\\.io$/.test(location.hostname)?'/'+location.pathname.split('/')[1]+'/':'/')+'">');</script>` : ''}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#d9d1f2">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
<meta property="og:image" content="${image || SITE.url + 'assets/img/og.png'}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${b === '/' ? '' : b}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${b === '/' ? '' : b}assets/img/apple-touch-icon.png">
<link rel="preload" href="${b === '/' ? '' : b}assets/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${b === '/' ? '' : b}assets/fonts/fraunces-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>${gate}</script>
<link rel="stylesheet" href="${b === '/' ? '' : b}assets/css/main.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, ...ld] })}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;
}

// ── chrome ──
const brand = b => `<a class="brand" href="${b}index.html" data-label="Home" aria-label="${SITE.name}, home">
    <svg class="brand__mark" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5h22v22H5z"/><path d="M13 27v-7h6v7"/><circle cx="27" cy="5" r="3.4" fill="#4a3f7a" stroke="none"/></svg>
    <span class="brand__word">Propzar<small>Realtors</small></span></a>`;

function chrome(b, active = '') {
  const resi = SEGMENTS.filter(s => s.id !== 'commercial');
  const gLocs = LOCATIONS.filter(l => l.inMap);
  return `
<div class="sheet" aria-hidden="true"><span class="sheet__label">Propzar</span><span class="sheet__bead"></span></div>
<div class="topbar">
  <div class="wrap topbar__in">
    <a href="tel:${SITE.tel}">${ic('phone')}${SITE.phone}</a>
    <a href="mailto:${SITE.email}" class="topbar__mail">${ic('mail')}${SITE.email}</a>
    <span class="topbar__sp"></span>
    <span class="topbar__note">Real estate consultants in Gurugram</span>
    <a href="${wa('Hello Propzar, I would like to know about properties in Gurugram.')}" target="_blank" rel="noopener">${ic('chat')}WhatsApp</a>
  </div>
</div>
<header class="hdr">
  <div class="wrap hdr__in">
    ${brand(b)}
    <nav class="nav" aria-label="Main">
      <a href="${b}index.html" data-label="Home"${active === 'home' ? ' aria-current="page"' : ''}>Home</a>
      <div class="dd"><button type="button" class="dd__btn" aria-expanded="false">Residential${ic('chevron')}</button>
        <div class="dd__menu">${resi.map(s => `<a href="${b}projects.html?seg=${s.id}" data-label="${s.name}">${s.name}</a>`).join('')}</div></div>
      <a href="${b}projects.html?seg=commercial" data-label="Commercial">Commercial</a>
      <div class="dd"><button type="button" class="dd__btn" aria-expanded="false">Locations${ic('chevron')}</button>
        <div class="dd__menu dd__menu--2">${LOCATIONS.map(l => `<a href="${b}locations/${l.id}.html" data-label="${l.name}">${l.long}</a>`).join('')}</div></div>
      <a href="${b}projects.html" data-label="Projects"${active === 'projects' ? ' aria-current="page"' : ''}>All projects</a>
      <a href="${b}index.html#services" data-label="Home">Services</a>
      <a href="${b}index.html#enquire" data-label="Home">Contact</a>
    </nav>
    <div class="hdr__cta">
      <button class="btn btn--accent" type="button" data-modal data-magnet><span class="roll"><span data-t="Enquire now">Enquire now</span></span></button>
      <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mnav">${I.menu}</button>
    </div>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="Mobile">
  <a class="mnav__link" href="${b}index.html" data-label="Home">Home</a>
  <details class="mnav__grp"><summary class="mnav__link">Residential ${ic('chevron')}</summary>${resi.map(s => `<a href="${b}projects.html?seg=${s.id}" data-label="${s.name}">${s.name}</a>`).join('')}</details>
  <a class="mnav__link" href="${b}projects.html?seg=commercial" data-label="Commercial">Commercial</a>
  <details class="mnav__grp"><summary class="mnav__link">Locations ${ic('chevron')}</summary>${LOCATIONS.map(l => `<a href="${b}locations/${l.id}.html" data-label="${l.name}">${l.long}</a>`).join('')}</details>
  <a class="mnav__link" href="${b}projects.html" data-label="Projects">All projects</a>
  <a class="mnav__link" href="${b}index.html#enquire" data-label="Home">Contact</a>
  <div class="mnav__foot">
    <a class="btn btn--solid" href="tel:${SITE.tel}">${ic('phone')}Call ${SITE.phone}</a>
    <a class="btn btn--line" href="${wa('Hello Propzar')}" target="_blank" rel="noopener">${ic('chat')}WhatsApp</a>
  </div>
</nav>
<div class="float" aria-label="Quick contact">
  <a class="float__btn float__btn--wa" href="${wa('Hello Propzar, I would like to know about properties in Gurugram.')}" target="_blank" rel="noopener" aria-label="WhatsApp us">${I.chat}</a>
  <a class="float__btn" href="tel:${SITE.tel}" aria-label="Call us">${I.phone}</a>
</div>
<button class="qtab" type="button" data-modal>Drop a query</button>
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modal-h" hidden>
  <div class="modal__bg" data-close></div>
  <div class="modal__card">
    <button class="modal__x" type="button" data-close aria-label="Close">${I.close}</button>
    <div class="modal__art"><img src="${b}assets/photos/navraj-the-antalyas-1-sm.webp" alt="" width="720" height="480" loading="lazy"><p class="modal__art-cap">Shortlists, site visits, legal checks and home loans: one number for all of it.</p></div>
    <form class="modal__form" data-wa novalidate>
      <h2 class="display h3" id="modal-h">Register for a <em>site visit</em></h2>
      <p class="modal__lede">Leave your number and we will call you back to plan a visit.</p>
      ${formFields('m', true)}
      <button class="btn btn--accent btn--wide" type="submit"><span class="spin" aria-hidden="true"></span><span class="lbl">Send on WhatsApp</span>${ic('arrow', 'ic arrow')}</button>
      <p class="form__note">We never share your personal information.</p>
      ${formDone()}
    </form>
  </div>
</div>`;
}

function formFields(id, compact = false, project = '') {
  return `<div class="field"><label for="${id}-name">Name</label><input id="${id}-name" name="name" autocomplete="name" placeholder="Full name" required><span class="field__err">Please add your name.</span></div>
      <div class="field"><label for="${id}-phone">Phone</label><input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile" required><span class="field__err">A 10-digit Indian mobile number, please.</span></div>
      ${compact ? '' : `<div class="field"><label for="${id}-msg">Message</label><textarea id="${id}-msg" name="msg" rows="3" placeholder="Bedrooms, budget, timeline…">${project ? esc(`I am interested in ${project}.`) : ''}</textarea></div>`}
      ${project ? `<input type="hidden" name="project" value="${esc(project)}">` : ''}`;
}
const formDone = () => `<div class="form__done" role="status" aria-live="polite">
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 10h44v44H10z" stroke-dasharray="3 4"/><path d="M27 54V40h10v14"/><path d="m22 26 7 7 14-15" stroke="#4a3f7a" stroke-width="2.4"/></svg>
        <h3 class="display h3">Your message is ready.</h3>
        <p>Press send in WhatsApp and we will call you back, usually the same day.</p>
        <button class="btn btn--line" type="button" data-again>Send another</button>
      </div>`;

function footer(b) {
  const feat = PROJECTS.filter(p => p.featured).slice(0, 7);
  return `
<section class="cta" data-bg="dark">
  <div class="wrap cta__in">
    <h2 class="display h2" data-reveal>Speak to <em>our experts.</em></h2>
    <div class="cta__btns" data-reveal style="--d:100ms">
      <a class="btn btn--accent" href="tel:${SITE.tel}" data-magnet>${ic('phone')}<span class="roll"><span data-t="Call now">Call now</span></span></a>
      <a class="btn btn--ghost" href="${wa('Hello Propzar, I would like to speak to an expert.')}" target="_blank" rel="noopener">${ic('chat')}WhatsApp</a>
    </div>
  </div>
</section>
<footer class="foot" data-bg="dark">
  <svg class="foot__sky" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true" fill="currentColor"><path d="M0 120V96h40V80h18v16h30V60h22v-8h20v8h14v36h26V70h30v26h22V40h10v-6h16v6h10v56h30V84h24v12h20V58h34v38h18V74h26v22h40V30h8v-8h22v8h8v66h26V66h24v30h28V88h40V50h30v46h20V76h22v20h36V36h12v-10h20v10h12v60h22V70h30v26h24V60h18v-6h18v6h18v36h40V82h26v14h28V46h24v50h18V72h34v24h30V54h26v42h22V80h30v16h40V64h22v-8h18v8h16v32h36V76h28v20h24V44h30v52h20V86h40v34z"/></svg>
  <div class="foot__main">
    <div class="wrap foot__grid">
      <div class="foot__about">
        ${brand(b)}
        <p>Real estate consultants in Gurugram. Flats, builder floors, plots and commercial spaces, with site visits, legal advice and home loan assistance.</p>
        <p class="foot__contact"><a href="tel:${SITE.tel}">${ic('phone')}${SITE.phone}</a><a href="mailto:${SITE.email}">${ic('mail')}${SITE.email}</a><span>${ic('pin')}${SITE.city}</span></p>
      </div>
      <div><h3>Quick links</h3><ul>
        <li><a href="${b}index.html" data-label="Home">Home</a></li><li><a href="${b}projects.html" data-label="Projects">All projects</a></li><li><a href="${b}index.html#services" data-label="Home">Our services</a></li><li><a href="${b}index.html#faq" data-label="Home">FAQs</a></li><li><a href="${b}index.html#enquire" data-label="Home">Contact us</a></li><li><a href="${b}sitemap.xml">Sitemap</a></li></ul></div>
      <div><h3>Featured projects</h3><ul>${feat.map(p => `<li><a href="${b}projects/${p.slug}.html" data-label="${esc(p.name)}">${p.name}</a></li>`).join('')}</ul></div>
      <div><h3>Projects by location</h3><ul>${LOCATIONS.map(l => `<li><a href="${b}locations/${l.id}.html" data-label="${l.name}">Property in ${l.name}</a></li>`).join('')}</ul></div>
      <div><h3>By type</h3><ul>${SEGMENTS.map(s => `<li><a href="${b}projects.html?seg=${s.id}" data-label="${s.name}">${s.name} Gurugram</a></li>`).join('')}<li><a href="https://haryanarera.gov.in" target="_blank" rel="noopener">Check HRERA</a></li></ul></div>
    </div>
    <div class="wrap foot__legal"><span>© ${year} ${SITE.name}. Project names, images and trademarks belong to their respective developers.</span><span>Details and availability change; check each project's HRERA registration before booking.</span></div>
  </div>
</footer>`;
}

const scripts = (b, extra = []) => ['vendor/gsap.min.js', 'vendor/ScrollTrigger.min.js', 'vendor/lenis.min.js', 'js/data.js', 'js/main.js', ...extra]
  .map(s => `<script src="${b}assets/${s}" defer></script>`).join('\n') + '\n</body>\n</html>\n';

// ── cards ──
function card(p, b, i = 0, extraCls = '') {
  const l = loc(p.area);
  return `<a class="pcard ${extraCls}" href="${b}projects/${p.slug}.html" data-label="${esc(p.name)}" data-reveal style="--d:${(i % 4) * 70}ms" data-type="${p.type}" data-seg="${p.seg}" data-area="${p.area}" data-status="${p.status ? p.status.toLowerCase().replace(/\s+/g, '-') : ''}" data-name="${esc((p.name + ' ' + p.dev + ' ' + p.sector + ' ' + l.long).toLowerCase())}">
  <div class="pcard__img"><img src="${b}${photo(p, 0, true)}" alt="${esc(p.name)}, ${esc(where(p))}" width="720" height="480" loading="lazy" decoding="async"><span class="pcard__seg">${seg(p.seg).name}</span>${p.status ? `<span class="pcard__status">${p.status}</span>` : ''}</div>
  <div class="pcard__body">
    <h3 class="pcard__name">${p.name}</h3>
    <p class="pcard__dev">by ${p.dev}</p>
    <p class="pcard__meta"><span>${ic('pin')}${where(p)}</span><span>${ic(p.type === 'shops' ? 'shops' : p.type)}${p.config}</span></p>
    <div class="pcard__foot"><span class="pcard__price">Price on request</span><span class="pcard__go">Details${ic('arrow', 'ic arrow')}</span></div>
  </div>
</a>`;
}
function rowCard(p, b, i = 0) {
  return `<a class="rcard" href="${b}projects/${p.slug}.html" data-label="${esc(p.name)}" data-reveal style="--d:${(i % 2) * 80}ms" data-status="${p.status ? p.status.toLowerCase().replace(/\s+/g, '-') : 'other'}">
  <div class="rcard__img"><img src="${b}${photo(p, 0, true)}" alt="${esc(p.name)}" width="720" height="480" loading="lazy" decoding="async">${p.status ? `<span class="pcard__status">${p.status}</span>` : ''}</div>
  <div class="rcard__body"><h3>${p.name}</h3><p class="rcard__where">${ic('pin')}${where(p)}</p>
    <span class="rcard__price">Price on request</span>
    <p class="rcard__meta"><span>${ic('flats')}${p.config}</span><span>${ic('key')}${p.dev}</span></p>
    <span class="rcard__more">More details${ic('arrow', 'ic arrow')}</span></div>
</a>`;
}

// ── pages ──
const out = (path, html) => { const f = ROOT + path; mkdirSync(f.replace(/\/[^/]+$/, ''), { recursive: true }); writeFileSync(f, html); };

function home() {
  const b = '';
  const slides = ['navraj-the-antalyas', 'godrej-nature-plus', 'signature-global-park-45', 'eldeco-accolade'].map(s => PROJECTS.find(p => p.slug === s));
  const feat = PROJECTS.filter(p => p.featured);
  const affAll = PROJECTS.filter(p => p.seg === 'affordable'); const aff = affAll.filter(p => p.status).concat(affAll.filter(p => !p.status)).slice(0, 8);
  const gLocs = LOCATIONS.filter(l => l.inMap);
  const counts = {}; gLocs.forEach(l => counts[l.id] = PROJECTS.filter(p => p.area === l.id).length);
  const sohnaN = counts.sohna, affN = affAll.length, readyN = PROJECTS.filter(p => p.status).length, devN = new Set(PROJECTS.map(p => p.dev)).size;
  const ld = [{ '@type': 'WebSite', '@id': SITE.url + '#site', url: SITE.url, name: SITE.name, potentialAction: { '@type': 'SearchAction', target: SITE.url + 'projects.html?q={search_term_string}', 'query-input': 'required name=search_term_string' } },
    { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const html = head({ b, intro: true, title: 'Propzar Realtors | Property in Gurugram: Flats, Floors, Plots &amp; Affordable Housing', desc: 'Buy flats, builder floors, plots and affordable housing in Gurugram with Propzar Realtors. Projects in Sohna, Dwarka Expressway, New Gurgaon and Golf Course Extension Road, with site visits, legal advice and home loan help.', canonical: SITE.url, ld })
  + `
<div class="intro" aria-hidden="true">
  <div class="intro__grid"></div>
  <span class="intro__corner intro__corner--tl mono">Propzar Realtors</span>
  <span class="intro__corner intro__corner--tr mono">Gurugram, Haryana</span>
  <svg class="intro__svg" viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-linecap="round">
    <path class="guide" d="M200 10V390M10 200H390" stroke-width=".8" stroke-dasharray="3 6" opacity=".5"/>
    <circle class="guide" cx="200" cy="200" r="172" stroke-width=".8" stroke-dasharray="2 7" opacity=".5"/>
    <path class="draw" pathLength="1" d="M90 90H310V310H90Z" stroke-width="2"/>
    <path class="draw" pathLength="1" d="M90 66H310M90 58V74M310 58V74" stroke-width="1"/>
    <path class="draw" pathLength="1" d="M180 310V250H220V310" stroke-width="1.6"/>
    <circle class="peg" cx="90" cy="90" r="7" fill="currentColor" stroke="none"/><circle class="peg" cx="310" cy="90" r="7" fill="currentColor" stroke="none"/>
    <circle class="peg" cx="90" cy="310" r="7" fill="currentColor" stroke="none"/><circle class="peg" cx="310" cy="310" r="8.5" fill="#4a3f7a" stroke="none"/>
  </svg>
  <div class="intro__cap mono"><span data-coord>0.0000° N  0.0000° E</span><div class="intro__status"><div><span>Surveying the plot</span><span class="accent">Gurugram, measured.</span></div></div></div>
</div>
${chrome(b, 'home')}
<main id="main">
  <section class="hero" data-bg="dark" aria-label="Find a property">
    <div class="hero__slides" aria-hidden="true">
      ${slides.map((p, i) => `<div class="hero__slide${i === 0 ? ' is-on' : ''}"><img src="${photo(p, 0)}" alt="" width="1400" height="900" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`).join('')}
    </div>
    <div class="hero__shade" aria-hidden="true"></div>
    <div class="wrap hero__in">
      <h1 class="display h1" data-hero><span class="ln">Homes in Gurugram,</span> <span class="ln"><em>measured twice.</em></span></h1>
      <p class="lede" data-hero>Flats, builder floors, plots and affordable housing across Sohna, Dwarka Expressway and New Gurgaon, shortlisted, visited and checked with you.</p>
      <form class="search" id="search" role="search" aria-label="Search projects" data-hero>
        <label class="search__type"><span class="sr-only">Property type</span><select name="seg"><option value="">All property types</option>${SEGMENTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select>${ic('chevron')}</label>
        <label class="search__q">${ic('search')}<span class="sr-only">Search</span><input name="q" type="search" placeholder="Search by project, builder or locality" autocomplete="off"></label>
        <button class="btn btn--accent" type="submit">Search</button>
      </form>
      <div class="hero__quick" data-hero>${gLocs.slice(0, 5).map(l => `<a href="locations/${l.id}.html" data-label="${l.name}">${l.name}</a>`).join('')}</div>
    </div>
    <div class="hero__cap wrap">
      <div class="hero__dots" role="group" aria-label="Choose slide">${slides.map((p, i) => `<button type="button" class="${i === 0 ? 'is-on' : ''}" aria-label="Show ${esc(p.name)}"><i></i></button>`).join('')}</div>
      <a class="hero__now" href="projects/${slides[0].slug}.html" data-label="${esc(slides[0].name)}"><span class="mono" data-now-n>01 / 0${slides.length}</span><span data-now-t>${slides[0].name} · ${where(slides[0])}</span>${ic('arrowUR')}</a>
    </div>
    <script type="application/json" id="slides">${JSON.stringify(slides.map(p => ({ t: `${p.name} · ${where(p)}`, h: `projects/${p.slug}.html`, n: p.name })))}</script>
  </section>

  <section class="services" id="services" data-bg="dark" aria-label="Our services">
    <div class="wrap services__in">${SERVICES.map(([k, t], i) => `<div class="svc" data-reveal style="--d:${i * 70}ms">${ic(k, 'svc__ic')}<span>${t}</span></div>`).join('')}</div>
  </section>

  <section class="sec" id="featured" data-bg="light" aria-labelledby="feat-h">
    <div class="wrap">
      <div class="sec__head sec__head--row">
        <div><h2 class="display h2" id="feat-h" data-reveal>Featured <em>projects</em></h2><p class="lede" data-reveal style="--d:80ms">Hand-picked homes we are working on this season, from affordable housing to luxury towers.</p></div>
        <div class="car__nav" data-reveal><button type="button" class="car__btn" data-car="prev" aria-label="Previous projects">${I.arrowL}</button><button type="button" class="car__btn" data-car="next" aria-label="Next projects">${I.arrow}</button></div>
      </div>
      <div class="car" id="car" tabindex="0" aria-label="Featured projects">${feat.map((p, i) => card(p, b, i, 'car__item')).join('')}</div>
      <div class="car__bar" aria-hidden="true"><i></i></div>
    </div>
  </section>

  <section class="sec sec--tint" id="neighbourhoods" data-bg="light" aria-labelledby="nb-h">
    <div class="wrap">
      <div class="sec__head sec__head--center">
        <h2 class="display h2" id="nb-h" data-reveal>The best neighbourhoods <em>in Gurugram</em></h2>
        <p class="lede" data-reveal style="--d:80ms">Pick a corridor to see every project we have there.</p>
        <div class="tabs" role="tablist" aria-label="Property type" data-reveal style="--d:140ms">
          <button type="button" role="tab" aria-selected="true" data-seg="">All</button>${SEGMENTS.filter(s => s.id !== 'commercial').map(s => `<button type="button" role="tab" aria-selected="false" data-seg="${s.id}">${s.name}</button>`).join('')}
        </div>
      </div>
      <div class="mosaic">${gLocs.map((l, i) => {
        const bySeg = {}; SEGMENTS.forEach(s => bySeg[s.id] = PROJECTS.filter(p => p.area === l.id && p.seg === s.id).length);
        return `<a class="tile tile--${i}" href="locations/${l.id}.html" data-label="${l.name}" data-reveal style="--d:${(i % 4) * 70}ms" data-all="${counts[l.id]}" data-counts='${JSON.stringify(bySeg)}'>
          <img src="assets/photos/${l.img}-sm.webp" alt="${esc(l.long)}" width="720" height="480" loading="lazy" decoding="async">
          <span class="tile__txt"><b>${l.name}</b><span class="tile__n"><i data-n>${counts[l.id] || 'Enquire'}</i>${counts[l.id] ? (counts[l.id] === 1 ? ' project' : ' projects') : ''}</span></span></a>`;
      }).join('')}</div>
    </div>
  </section>

  <section class="diff" data-bg="dark" aria-labelledby="diff-h">
    <div class="wrap diff__in">
      <div>
        <h2 class="display h2" id="diff-h" data-reveal>What makes us <em>different</em></h2>
        <ul class="diff__list">
          ${['Trust and reliability: we only share projects we would visit ourselves', 'End-to-end assistance, from shortlist to keys', 'Secure, transparent transactions with papers checked first', 'Value-added services: home loans, legal advice, after-sales', 'Honest advice for both end users and investors'].map((t, i) => `<li data-reveal style="--d:${i * 60}ms">${ic('check')}${t}</li>`).join('')}
        </ul>
      </div>
      <div class="diff__stats">
        <div data-reveal><b data-count="${PROJECTS.length}">${PROJECTS.length}</b><span>projects on our sheet</span></div>
        <div data-reveal style="--d:80ms"><b data-count="${devN}">${devN}</b><span>developers we work with</span></div>
        <div data-reveal style="--d:160ms"><b data-count="${gLocs.length}">${gLocs.length}</b><span>Gurugram corridors covered</span></div>
        <div data-reveal style="--d:240ms"><b data-count="${SERVICES.length}">${SERVICES.length}</b><span>services under one roof</span></div>
      </div>
    </div>
  </section>

  <section class="sec" id="affordable" data-bg="light" aria-labelledby="aff-h">
    <div class="wrap">
      <div class="sec__head sec__head--row">
        <div><h2 class="display h2" id="aff-h" data-reveal>Affordable housing <em>in Gurugram</em></h2><p class="lede" data-reveal style="--d:80ms">Projects under the Haryana Affordable Housing Policy, many of them ready to move in.</p></div>
        <div class="chips" data-reveal role="group" aria-label="Status"><button type="button" class="chip is-on" data-st="">All</button><button type="button" class="chip" data-st="ready-to-move">Ready to move</button><button type="button" class="chip" data-st="nearing-possession">Nearing possession</button></div>
      </div>
      <div class="rgrid" id="affList">${aff.map((p, i) => rowCard(p, b, i)).join('')}</div>
      <p class="sec__more"><a class="btn btn--line" href="projects.html?seg=affordable" data-label="Affordable housing"><span class="roll"><span data-t="View all affordable housing">View all affordable housing</span></span>${ic('arrow', 'ic arrow')}</a></p>
    </div>
  </section>

  ${methodChapter()}

  <section class="sec sec--tint" id="about-south" data-bg="light" aria-labelledby="south-h">
    <div class="wrap south">
      <div>
        <h2 class="display h2" id="south-h" data-reveal>About <em>South of Gurugram</em></h2>
        <div class="south__txt" data-reveal style="--d:80ms">
          <p>South of Gurugram, around Sohna and Sohna Road, has become one of the city's busiest residential markets. The Aravalli hills give it greener, more open surroundings, and the elevated Gurugram–Sohna road has brought the city centre much closer.</p>
          <p>Much of Haryana's affordable group housing has been built here, alongside premium apartments, builder floors and plotted townships. That makes it a sensible place to start for first-time buyers and families who want more space for their budget.</p>
          <p>We cover the whole belt, from Sohna Road and SPR to Golf Course Extension Road and Dwarka Expressway, so you can compare corridors side by side before you visit.</p>
        </div>
        <a class="btn btn--solid" href="locations/sohna.html" data-label="Sohna" data-reveal><span class="roll"><span data-t="Property in Sohna">Property in Sohna</span></span>${ic('arrow', 'ic arrow')}</a>
      </div>
      <div class="south__stats">
        <div data-reveal>${ic('flats', 'south__ic')}<b>${sohnaN}</b><span>projects in Sohna on our sheet</span></div>
        <div data-reveal style="--d:80ms">${ic('loan', 'south__ic')}<b>${affN}</b><span>affordable housing projects</span></div>
        <div data-reveal style="--d:160ms">${ic('key', 'south__ic')}<b>${readyN}</b><span>ready or nearing possession</span></div>
        <div data-reveal style="--d:240ms">${ic('pin', 'south__ic')}<b>${counts.dwarka}</b><span>projects on Dwarka Expressway</span></div>
      </div>
    </div>
  </section>

  <section class="sec" id="faq" data-bg="light" aria-labelledby="faq-h">
    <div class="wrap faq">
      <div><h2 class="display h2" id="faq-h" data-reveal>Questions buyers <em>ask us</em></h2><p class="lede" data-reveal style="--d:80ms">Short answers on affordable housing, DDJAY, RERA and home loans. Ask us anything else on a call.</p></div>
      <div class="faq__list">${FAQ.map(([q, a], i) => `<details class="qa" data-reveal style="--d:${i * 50}ms"${i === 0 ? ' open' : ''}><summary>${q}${ic('plus', 'qa__ic')}</summary><p>${a}</p></details>`).join('')}</div>
    </div>
  </section>

  <section class="enq" id="enquire" data-bg="dark" aria-labelledby="enq-h">
    <div class="wrap enq__grid">
      <div>
        <h2 class="display h2" id="enq-h" data-reveal>Tell us where <em>you want to wake up.</em></h2>
        <p class="lede" data-reveal style="--d:100ms">Share a few details and we will call you back with a shortlist. Prefer to talk now? We pick up.</p>
        <div class="enq__direct" data-reveal style="--d:200ms">
          <a href="tel:${SITE.tel}"><span><small class="mono">Call</small>${SITE.phone}</span>${I.phone}</a>
          <a href="${wa('Hello Propzar')}" target="_blank" rel="noopener"><span><small class="mono">WhatsApp</small>Message us any time</span>${I.chat}</a>
          <a href="mailto:${SITE.email}"><span><small class="mono">Email</small>${SITE.email}</span>${I.mail}</a>
        </div>
      </div>
      <form class="form" data-wa novalidate data-reveal style="--d:150ms">
        <div class="form__row">${formFields('f', true)}</div>
        <div class="form__row">
          <div class="field"><label for="f-seg">Looking for</label><select id="f-seg" name="seg"><option value="">Not sure yet</option>${SEGMENTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
          <div class="field"><label for="f-area">Around</label><select id="f-area" name="area"><option value="">Anywhere in Gurugram</option>${LOCATIONS.map(l => `<option value="${l.id}">${l.long}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label for="f-budget">Budget</label><select id="f-budget" name="budget"><option value="">Prefer to discuss</option><option>Under ₹50 lakh</option><option>₹50 lakh – ₹1 crore</option><option>₹1 – 2 crore</option><option>₹2 – 5 crore</option><option>Above ₹5 crore</option></select></div>
        <div class="field"><label for="f-msg">Anything else</label><textarea id="f-msg" name="msg" rows="3" placeholder="Bedrooms, possession timeline, a project you have in mind…"></textarea></div>
        <button class="btn btn--accent btn--wide" type="submit"><span class="spin" aria-hidden="true"></span><span class="lbl">Send on WhatsApp</span>${ic('arrow', 'ic arrow')}</button>
        <p class="form__note">Opens WhatsApp with your message ready to send. We never share your number.</p>
        ${formDone()}
      </form>
    </div>
  </section>
</main>
${footer(b)}
${scripts(b, ['js/home.js'])}`;
  out('index.html', html);
}

function methodChapter() {
  // the scroll-told chapter from the first version: plot → plan → papers → keys
  const prev = readFileSync(ROOT + 'tools/method.html', 'utf8');
  return prev;
}

function projectsPage() {
  const b = '';
  const html = head({ b, title: 'Projects in Gurugram: Flats, Floors, Plots &amp; Affordable Housing | Propzar Realtors', desc: 'Search every project Propzar Realtors works on in Gurugram: affordable housing, premium and luxury apartments, builder floors, plots and commercial. Filter by location, type and status.', canonical: SITE.url + 'projects.html',
    ld: [{ '@type': 'ItemList', itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE.url + 'projects/' + p.slug + '.html', name: p.name })) }] })
  + chrome(b, 'projects') + `
<main id="main">
  <section class="pagehead" data-bg="light">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html" data-label="Home">Home</a><span>/</span><span aria-current="page">Projects</span></nav>
      <h1 class="display h1" data-reveal>Find your <em>home</em></h1>
      <p class="lede" data-reveal style="--d:80ms">Every project on our sheet, with photos, location and key facts. Ask us for current prices and availability.</p>
    </div>
  </section>
  <section class="wrap finder" aria-label="Search and filters">
    <form class="finder__bar" id="finder" role="search">
      <label class="finder__q">${ic('search')}<span class="sr-only">Keyword</span><input id="q" name="q" type="search" placeholder="Project, builder or sector" autocomplete="off"></label>
      <label class="finder__sel"><span class="sr-only">Type</span><select id="seg" name="seg"><option value="">All types</option>${SEGMENTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></label>
      <label class="finder__sel"><span class="sr-only">Location</span><select id="area" name="area"><option value="">All locations</option>${LOCATIONS.map(l => `<option value="${l.id}">${l.long}</option>`).join('')}</select></label>
      <label class="finder__sel"><span class="sr-only">Status</span><select id="st" name="st"><option value="">Any status</option><option value="ready-to-move">Ready to move</option><option value="nearing-possession">Nearing possession</option></select></label>
      <button class="btn btn--line" type="button" id="reset">Reset</button>
    </form>
    <p class="count mono" id="count" aria-live="polite">${PROJECTS.length} projects</p>
    <div class="pgrid" id="list">${PROJECTS.map((p, i) => card(p, b, i)).join('')}</div>
    <div class="empty" id="empty">${ic('emptyPlot', 'empty__ic')}<h2 class="display h3">This plot is empty, <em>for now.</em></h2><p>Nothing matches those filters. Inventory changes every month, so tell us what you need.</p>
      <p class="empty__btns"><button class="btn btn--line" type="button" data-reset>Clear filters</button><a class="btn btn--solid" href="${wa('Hello Propzar, I am looking for a property in Gurugram.')}" target="_blank" rel="noopener">${ic('chat')}Ask on WhatsApp</a></p></div>
    <p class="disclaim">Project names, images and trademarks belong to their respective developers and are shown for reference. Prices, configurations and availability change often; we share current details on request. Always check a project's HRERA registration before booking.</p>
  </section>
</main>
${footer(b)}
${scripts(b, ['js/projects.js'])}`;
  out('projects.html', html);
}

function projectPage(p) {
  const b = '../', l = loc(p.area), t = typ(p.type), s = seg(p.seg);
  const url = SITE.url + 'projects/' + p.slug + '.html';
  const similar = PROJECTS.filter(x => x.slug !== p.slug && (x.area === p.area || x.seg === p.seg)).sort((a, c) => (c.area === p.area) - (a.area === p.area));
  for (const x of PROJECTS) if (similar.length < 3 && x.slug !== p.slug && x.featured && !similar.includes(x)) similar.push(x);
  similar.length = Math.min(similar.length, 3);
  const placeType = { flats: 'ApartmentComplex', floors: 'Residence', plots: 'Place', shops: 'ShoppingCenter' }[p.type] || 'Place';
  const facts = [['Developer', p.dev], ['Location', where(p)], ['Corridor', l.long], ['Property type', s.name], ['Configuration', p.config], ...(p.status ? [['Status', p.status]] : []), ...p.facts.filter(f => f[0] !== 'RERA no.'), ...(p.rera ? [['HRERA no.', p.rera]] : []), ['Price', 'On request']];
  const ld = [
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url }, { '@type': 'ListItem', position: 2, name: 'Projects', item: SITE.url + 'projects.html' }, { '@type': 'ListItem', position: 3, name: l.long, item: SITE.url + 'locations/' + l.id + '.html' }, { '@type': 'ListItem', position: 4, name: p.name, item: url }] },
    { '@type': placeType, name: p.name, description: p.desc.join(' '), url, image: SITE.url + photo(p, 0), address: { '@type': 'PostalAddress', addressLocality: p.area === 'delhi' ? 'New Delhi' : 'Gurugram', addressRegion: p.area === 'delhi' ? 'Delhi' : 'Haryana', addressCountry: 'IN', streetAddress: p.sector } }
  ];
  const mapQ = encodeURIComponent(`${p.name}, ${p.sector}, ${p.area === 'delhi' ? 'New Delhi' : 'Gurugram'}`);
  const html = head({ b, title: `${p.name}, ${esc(where(p))} | ${p.config} | Propzar Realtors`, desc: `${p.name} by ${p.dev} in ${where(p)}: ${p.config}. ${p.desc[0]} Photos, key facts and location. Enquire with Propzar Realtors for price and availability.`.slice(0, 300), canonical: url, image: SITE.url + photo(p, 0), ld })
  + chrome(b) + `
<main id="main" class="proj">
  <section class="wrap proj__head" data-bg="light">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html" data-label="Home">Home</a><span>/</span><a href="../projects.html" data-label="Projects">Projects</a><span>/</span><a href="../locations/${l.id}.html" data-label="${l.name}">${l.name}</a><span>/</span><span aria-current="page">${p.name}</span></nav>
    <div class="proj__title">
      <div>
        <h1 class="display h2" data-reveal>${p.name}</h1>
        <p class="proj__sub" data-reveal style="--d:60ms">by ${p.dev}<span>${ic('pin')}${where(p)}</span></p>
        <div class="proj__chips" data-reveal style="--d:120ms"><span>${s.name}</span><span>${p.config}</span>${p.status ? `<span class="is-st">${p.status}</span>` : ''}${p.rera ? `<span>HRERA ${p.rera}</span>` : ''}</div>
      </div>
      <div class="proj__price" data-reveal><small>Price</small><b>On request</b><button class="btn btn--accent" type="button" data-modal data-project="${esc(p.name)}">Get price details</button></div>
    </div>
  </section>
  <section class="wrap gal" aria-label="Photos of ${esc(p.name)}">
    <div class="gal__main">
      ${p.imgs.map((n, i) => `<figure class="gal__slide${i === 0 ? ' is-on' : ''}"><img src="../assets/photos/${stem(p)}-${n}.webp" alt="${esc(p.name)} photo ${i + 1}" width="1400" height="900" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></figure>`).join('')}
      <button class="gal__btn gal__btn--p" type="button" aria-label="Previous photo">${I.arrowL}</button><button class="gal__btn gal__btn--n" type="button" aria-label="Next photo">${I.arrow}</button>
      <span class="gal__n mono"><i>1</i> / ${p.imgs.length}</span>
    </div>
    <div class="gal__thumbs">${p.imgs.map((n, i) => `<button type="button" class="${i === 0 ? 'is-on' : ''}" aria-label="Show photo ${i + 1}"><img src="../assets/photos/${stem(p)}-${n}-sm.webp" alt="" width="720" height="480" loading="lazy" decoding="async"></button>`).join('')}</div>
  </section>
  <div class="wrap proj__grid">
    <div class="proj__main">
      <section class="block" data-reveal><h2 class="display h3">Overview</h2>${p.desc.map(d => `<p>${d}</p>`).join('')}</section>
      <section class="block" data-reveal><h2 class="display h3">Key facts</h2><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
      ${p.conn ? `<section class="block" data-reveal><h2 class="display h3">Connectivity</h2><ul class="conn">${p.conn.map(c => `<li>${ic('pin')}${c}</li>`).join('')}</ul></section>` : ''}
      <section class="block" data-reveal><h2 class="display h3">Location</h2><p>${p.name} is in ${where(p)}, on the ${l.long} corridor. ${l.blurb}</p>
        <div class="mapbox"><iframe title="Map of ${esc(p.name)}" data-src="https://maps.google.com/maps?q=${mapQ}&amp;z=14&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a class="mapbox__open" href="https://www.google.com/maps/search/?api=1&amp;query=${mapQ}" target="_blank" rel="noopener">${ic('pin')}Open in Google Maps</a></div></section>
      <section class="block" data-reveal><h2 class="display h3">How we help</h2><div class="helps">${SERVICES.map(([k, t2]) => `<span>${ic(k)}${t2}</span>`).join('')}</div></section>
    </div>
    <aside class="proj__side">
      <form class="form form--light" data-wa novalidate>
        <h2 class="display h3">Enquire about <em>${p.name}</em></h2>
        ${formFields('s', false, p.name)}
        <button class="btn btn--accent btn--wide" type="submit"><span class="spin" aria-hidden="true"></span><span class="lbl">Send on WhatsApp</span>${ic('arrow', 'ic arrow')}</button>
        <div class="side__or"><a href="tel:${SITE.tel}">${ic('phone')}${SITE.phone}</a></div>
        ${formDone()}
      </form>
    </aside>
  </div>
  <section class="sec" data-bg="light" aria-labelledby="sim-h">
    <div class="wrap"><div class="sec__head sec__head--row"><h2 class="display h2" id="sim-h" data-reveal>Similar <em>projects</em></h2><a class="btn btn--line" href="../locations/${l.id}.html" data-label="${l.name}">All in ${l.name}${ic('arrow', 'ic arrow')}</a></div>
      <div class="pgrid pgrid--3">${similar.map((x, i) => card(x, b, i)).join('')}</div></div>
  </section>
</main>
${footer(b)}
${scripts(b, ['js/project.js'])}`;
  out(`projects/${p.slug}.html`, html);
}

function locationPage(l) {
  const b = '../';
  const list = PROJECTS.filter(p => p.area === l.id);
  const url = SITE.url + 'locations/' + l.id + '.html';
  const others = LOCATIONS.filter(x => x.id !== l.id);
  const html = head({ b, title: `Property in ${l.name}${l.id === 'delhi' ? '' : ', Gurugram'}: ${list.length} Projects | Propzar Realtors`, desc: `Flats, floors, plots and affordable housing in ${l.long}. ${l.blurb} See ${list.length} projects with photos and key facts.`.slice(0, 300), canonical: url, image: SITE.url + 'assets/photos/' + l.img + '.webp',
    ld: [{ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url }, { '@type': 'ListItem', position: 2, name: 'Locations', item: SITE.url + 'projects.html' }, { '@type': 'ListItem', position: 3, name: l.long, item: url }] }] })
  + chrome(b) + `
<main id="main">
  <section class="lochero" data-bg="dark">
    <img src="../assets/photos/${l.img}.webp" alt="${esc(l.long)}" width="1400" height="900" fetchpriority="high">
    <div class="lochero__shade"></div>
    <div class="wrap lochero__in">
      <nav class="crumbs crumbs--light" aria-label="Breadcrumb"><a href="../index.html" data-label="Home">Home</a><span>/</span><a href="../projects.html" data-label="Projects">Projects</a><span>/</span><span aria-current="page">${l.name}</span></nav>
      <h1 class="display h1" data-reveal>Property in <em>${l.name}</em></h1>
      <p class="lede" data-reveal style="--d:80ms">${l.blurb}</p>
      <p class="lochero__n mono" data-reveal style="--d:140ms">${list.length} ${list.length === 1 ? 'project' : 'projects'} on our sheet</p>
    </div>
  </section>
  <section class="sec" data-bg="light">
    <div class="wrap">
      ${list.length ? `<div class="pgrid">${list.map((p, i) => card(p, b, i)).join('')}</div>` : `<div class="empty is-on">${ic('emptyPlot', 'empty__ic')}<h2 class="display h3">Nothing pinned here <em>yet.</em></h2><p>Projects on ${l.long} change month to month. Call us and we will tell you what is open right now.</p><p class="empty__btns"><a class="btn btn--solid" href="tel:${SITE.tel}">${ic('phone')}${SITE.phone}</a><a class="btn btn--line" href="${wa(`Hello Propzar, what is available on ${l.long}?`)}" target="_blank" rel="noopener">${ic('chat')}Ask on WhatsApp</a></p></div>`}
      <div class="otherlocs"><h2 class="display h3">Other <em>locations</em></h2><div class="otherlocs__row">${others.map(o => `<a href="${o.id}.html" data-label="${o.name}">${o.long}${ic('arrowUR')}</a>`).join('')}</div></div>
    </div>
  </section>
</main>
${footer(b)}
${scripts(b)}`;
  out(`locations/${l.id}.html`, html);
}

function notFound() {
  const b = '/';
  const html = head({ b, title: 'Page not found | Propzar Realtors', desc: 'This page is not on our sheet. Find flats, floors and plots in Gurugram with Propzar Realtors.', robots: 'noindex' })
    .replace(/href="\/assets/g, 'href="assets') + chrome('') + `
<main id="main" class="lost" data-bg="light">
  <div>
    <svg class="lost__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 7 12 4l7.5 3v10L12 20l-7.5-3z" stroke-dasharray="1.4 1.6"/><circle cx="4.5" cy="7" r=".9"/><circle cx="19.5" cy="7" r=".9"/><circle cx="4.5" cy="17" r=".9"/><circle cx="19.5" cy="17" r=".9" fill="#4a3f7a" stroke="none"/></svg>
    <h1 class="display h2">This plot <em>is empty.</em></h1>
    <p class="lede">The page you were looking for is not on our sheet. It may have moved, or the link may be mistyped.</p>
    <p class="empty__btns"><a class="btn btn--solid" href="index.html" data-label="Home">Back home${ic('arrow', 'ic arrow')}</a><a class="btn btn--line" href="projects.html" data-label="Projects">See projects</a></p>
  </div>
</main>
${footer('')}
${scripts('')}`;
  out('404.html', html);
}

function sitemap() {
  const urls = ['', 'projects.html', ...PROJECTS.map(p => 'projects/' + p.slug + '.html'), ...LOCATIONS.map(l => 'locations/' + l.id + '.html')];
  out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE.url}${u}</loc><changefreq>weekly</changefreq><priority>${u === '' ? '1.0' : u.startsWith('projects/') ? '0.7' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
}

function clientData() {
  const data = { SITE, LOCATIONS: LOCATIONS.map(({ id, name, long }) => ({ id, name, long })), SEGMENTS, TYPES: TYPES.map(({ id, name }) => ({ id, name })), ICONS };
  out('assets/js/data.js', `/* generated by tools/build.mjs: do not edit */\nwindow.PZ = ${JSON.stringify(data)};\nPZ.waLink = function (t) { return 'https://wa.me/' + PZ.SITE.wa + '?text=' + encodeURIComponent(t); };\nPZ.seg = function (id) { for (var i = 0; i < PZ.SEGMENTS.length; i++) if (PZ.SEGMENTS[i].id === id) return PZ.SEGMENTS[i]; return null; };\nPZ.loc = function (id) { for (var i = 0; i < PZ.LOCATIONS.length; i++) if (PZ.LOCATIONS[i].id === id) return PZ.LOCATIONS[i]; return null; };\n`);
}

// sanity: every photo exists
for (const p of PROJECTS) for (const n of p.imgs) for (const sm of [false, true]) {
  const f = ROOT + `assets/photos/${stem(p)}-${n}${sm ? '-sm' : ''}.webp`;
  if (!existsSync(f)) throw new Error('missing photo ' + f);
}
for (const l of LOCATIONS) if (!existsSync(ROOT + `assets/photos/${l.img}.webp`)) throw new Error('missing location photo ' + l.img);

clientData(); home(); projectsPage(); PROJECTS.forEach(projectPage); LOCATIONS.forEach(locationPage); notFound(); sitemap();
console.log('built', 3 + PROJECTS.length + LOCATIONS.length, 'pages');
