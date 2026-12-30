"""Builds every HTML page of the Lord Real Estate website into ../site/.

Run:  python3 src/build.py
To rename the business, change BRAND below (and KE.brand in site/assets/js/data.js),
replace the logo files in site/assets/brand/, then run this script again.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, "site")

BRAND = {
    "name": "Lord Real Estate",
    "short": "Lord",
    "city": "Akot",
    "phone": "+91 00000 00000",      # sample: replace
    "email": "hello@example.com",    # sample: replace
    "logo": "assets/brand/lord-logo-horizontal.svg",
    "logo_white": "assets/brand/lord-logo-horizontal-white.svg",
}

HOT = """<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>"""

STACK = """<script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script>"""

ICON = {
    "heart": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3.1 5 6.6 5c2 0 3.4 1.1 4.4 2.5h2C14 6.1 15.4 5 17.4 5c3.5 0 5.6 3.4 4.2 6.7C19.5 16.4 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    "cmp": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v16M16 4v16M3 8h5M16 16h5M3 16h5M16 8h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    "menu": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    "close": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    "up": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    "left": '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    "right": '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
}

NAV = [
    ("dd", "Properties", "properties", [
        ("properties.html#buy", "Buy", "Homes, villas and plots for sale"),
        ("properties.html#rent", "Rent", "Homes and spaces to rent"),
        ("commercial.html", "Commercial", "Offices, shops and warehouses"),
        ("farmland.html", "Agricultural land", "Farmland, orchards and land records"),
        ("trends.html", "Price trends", "Rates by city and locality"),
        ("list-property.html", "List your property", "Sell or rent out with us"),
    ]),
    ("a", "Projects", "projects", "projects.html"),
    ("dd", "Services", "services", [
        ("services.html", "Our services", "Buying, selling, loans and legal"),
        ("services.html#valuation", "Free valuation", "Estimate what your home is worth"),
        ("tools.html", "Calculators", "EMI, affordability and stamp duty"),
    ]),
    ("a", "Insights", "insights", "insights.html"),
    ("dd", "Company", "company", [
        ("about.html", "About us", "Who we are and how we work"),
        ("careers.html", "Careers", "Join our team"),
        ("contact.html", "Contact", "Offices, phone and enquiries"),
        ("broker.html", "Broker portal", "Partner brokers: log in and list properties"),
    ]),
]
SECTION = {"index": "", "properties": "properties", "property": "properties", "commercial": "properties", "list-property": "properties",
           "compare": "properties", "farmland": "properties", "trends": "properties", "broker": "company", "admin": "company", "saved": "properties", "projects": "projects", "services": "services", "tools": "services",
           "insights": "insights", "article": "insights", "about": "company", "careers": "company", "contact": "company"}


def header(page):
    sec = SECTION.get(page, "")
    items = []
    for it in NAV:
        if it[0] == "a":
            cur = ' aria-current="page"' if it[2] == sec else ""
            items.append(f'<a href="{it[3]}"{cur}>{it[1]}</a>')
        else:
            on = " on" if it[2] == sec else ""
            links = "".join(f'<a href="{h}">{t}<small>{s}</small></a>' for h, t, s in it[3])
            items.append(f'<div class="dd{on}"><button type="button" aria-expanded="false">{it[1]}</button><div class="menu">{links}</div></div>')
    return f"""<a class="sr skip" href="#main">Skip to content</a>
<div class="notice"><b>Sample website.</b> Listings, projects, figures, reviews and contact details are placeholders.</div>
<header class="top"><div class="wrap">
  <a class="logo" href="index.html" aria-label="{BRAND['name']} home"><img class="light-logo" src="{BRAND['logo']}" alt="{BRAND['name']}" width="230" height="46"><img class="dark-logo" src="{BRAND['logo_white']}" alt="{BRAND['name']}" width="230" height="46"></a>
  <nav class="nav" id="nav" aria-label="Main">
    <button class="iconbtn closenav" id="closeNav" type="button" aria-label="Close menu">{ICON['close']}</button>
    {''.join(items)}
    <a class="navbroker" href="list-property.html">Post property, free</a>
    <a class="navbroker" href="broker.html">Broker login</a>
  </nav>
  <div class="tools">
    <a class="iconbtn" href="saved.html" aria-label="Saved properties">{ICON['heart']}<span class="count" data-count="favs"></span></a>
    <a class="iconbtn" href="compare.html" aria-label="Compare properties">{ICON['cmp']}<span class="count" data-count="cmp"></span></a>
    <a class="postfree" href="list-property.html">Post property <span class="free">Free</span></a>
    <a class="btn alt sm brokerlink" href="broker.html" style="margin-inline-start:6px">Broker login</a>
    <a class="btn sm talk" href="contact.html">Talk to us</a>
    <button class="iconbtn burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">{ICON['menu']}</button>
  </div>
</div></header>"""


def footer():
    return f"""<footer class="foot"><div class="wrap">
  <div class="cols">
    <div>
      <a class="logo" href="index.html" aria-label="{BRAND['name']} home"><img src="{BRAND['logo_white']}" alt="{BRAND['name']}" width="280" height="56"></a>
      <p style="margin-top:16px">Homes, plots and business spaces in Akot, Akola and Amravati, with advice you can rely on from first visit to registration.</p>
      <p class="small">Phone (sample): {BRAND['phone']}<br>Email (sample): {BRAND['email']}</p>
      <form id="newsForm" aria-label="Newsletter">
        <div class="field" style="margin:0;flex:1"><label class="sr" for="newsEmail">Email address</label><input id="newsEmail" name="email" type="email" placeholder="Your email for monthly updates" data-rules="required email"><div class="err"></div></div>
        <button class="btn" type="submit">Subscribe</button>
      </form>
    </div>
    <div><h4>Explore</h4><ul>
      <li><a href="properties.html#buy">Buy a home</a></li><li><a href="properties.html#rent">Rent a home</a></li>
      <li><a href="commercial.html">Commercial spaces</a></li><li><a href="farmland.html">Agricultural land</a></li><li><a href="projects.html">Our projects</a></li>
      <li><a href="list-property.html">List your property</a></li><li><a href="broker.html">Broker login</a></li></ul></div>
    <div><h4>Company</h4><ul>
      <li><a href="about.html">About us</a></li><li><a href="services.html">Services</a></li>
      <li><a href="careers.html">Careers</a></li><li><a href="insights.html">Insights</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h4>Help</h4><ul>
      <li><a href="tools.html">Calculators</a></li><li><a href="trends.html">Price trends</a></li><li><a href="saved.html">Saved properties</a></li>
      <li><a href="compare.html">Compare</a></li><li><a href="admin.html">Admin approvals</a></li><li><a href="privacy.html">Privacy policy</a></li><li><a href="terms.html">Terms of use</a></li></ul></div>
  </div>
  <div class="popular" aria-label="Popular searches"><h4>Popular searches</h4>
    <div><b>Akot</b><a href="properties.html#buy-akot-apartment">Flats for sale in Akot</a><a href="properties.html#buy-akot-villa">Houses for sale in Akot</a><a href="properties.html#plot-akot">Plots in Akot</a><a href="properties.html#farmland-akot">Agricultural land in Akot</a><a href="properties.html#rent-akot">Homes for rent in Akot</a></div>
    <div><b>Akola</b><a href="properties.html#buy-akola-apartment">Flats for sale in Akola</a><a href="properties.html#buy-akola-villa">Houses for sale in Akola</a><a href="properties.html#plot-akola">Plots in Akola</a><a href="properties.html#farmland-akola">Agricultural land in Akola</a><a href="properties.html#rent-akola">Homes for rent in Akola</a></div>
    <div><b>Amravati</b><a href="properties.html#buy-amravati-apartment">Flats for sale in Amravati</a><a href="properties.html#plot-amravati">Plots in Amravati</a><a href="properties.html#farmland-amravati">Agricultural land in Amravati</a><a href="properties.html#rent-amravati">Homes for rent in Amravati</a><a href="properties.html#buy-2bhk">2 BHK flats</a><a href="properties.html#buy-3bhk">3 BHK homes</a></div>
  </div>
  <div class="base"><span>© <span data-year>2026</span> {BRAND['name']}. All rights reserved.</span><span>MahaRERA agent registration number: to be added</span></div>
</div></footer>
<div class="tray" id="tray" hidden role="region" aria-label="Compare tray"><span id="trayText"></span><a class="btn sm light" href="compare.html">Compare now</a><button class="btn sm ghost" id="clearCmp" type="button">Clear</button></div>
<button class="iconbtn totop" id="toTop" type="button" aria-label="Back to top" hidden>{ICON['up']}</button>"""


def page(pid, title, desc, search, body, full_title=None, portal=False):
    t = full_title or f"{title} | {BRAND['name']}"
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title>
<meta name="claude:search" content="{search}">
<meta name="description" content="{desc}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{desc}">
<meta name="theme-color" content="#0A2A5E">
<link rel="icon" href="assets/brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/brand/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap">
<link rel="stylesheet" href="assets/css/style.css">
<style>.skip:focus{{position:fixed;left:12px;top:12px;width:auto;height:auto;clip:auto;z-index:100;background:#fff;color:#0A2A5E;padding:10px 14px;border-radius:10px}}</style>
{STACK}
</head>
<body data-page="{pid}">
{header(pid)}
<main id="main">
{body}
</main>
{footer()}
<script src="assets/js/data.js"></script>
<script src="assets/js/art.js"></script>
<script src="assets/js/core.js"></script>
<script src="assets/js/config.js"></script>
<script src="assets/js/backend.js"></script>
{'<script src="assets/js/portal.js"></script>' if portal else ''}
<script src="assets/js/pages.js"></script>
{HOT}
</body>
</html>
"""


def phero(h1, lead, crumbs, art="tower:11"):
    c = " / ".join(f'<a href="{h}">{t}</a>' if h else t for h, t in crumbs)
    return f"""<section class="phero"><div class="art" data-art="{art}"></div><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / {c}</nav>
  <h1>{h1}</h1><p>{lead}</p></div></section>"""


def field(fid, label, inp, hint="", wide=False):
    h = f'<div class="hint">{hint}</div>' if hint else ""
    return f'<div class="field"><label for="{fid}">{label}</label>{inp}{h}<div class="err" aria-live="polite"></div></div>'


CITY_OPTS = '<option value="">All cities</option><option value="akot">Akot</option><option value="akola">Akola</option><option value="amravati">Amravati</option>'
TYPE_OPTS = '<option value="">Any type</option><option value="apartment">Apartment</option><option value="villa">Villa or bungalow</option><option value="penthouse">Penthouse</option><option value="rowhouse">Row house</option><option value="plot">Plot</option><option value="office">Office space</option><option value="retail">Shop or showroom</option><option value="warehouse">Warehouse</option><option value="farmland">Agricultural land</option>'

_SI = {
    "key": '<path d="M15 7a4 4 0 1 1-3.9 4.9L4 19v-3h3v-3h3l1.1-1.1A4 4 0 0 1 15 7z"/>',
    "tag": '<path d="M3 12V4h8l9 9-8 8-9-9zM7.5 8.5h.01"/>',
    "doc": '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
    "bank": '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
    "building": '<path d="M5 21V4h10v17M15 9h4v12M8 8h4M8 12h4M8 16h4M3 21h18"/>',
    "leaf": '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15H5zM5 19l8-8"/>',
}
SICON = {k: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{v}</svg>' for k, v in _SI.items()}

PAGES = {}

# ---------------- HOME ----------------
PAGES["index"] = page("index", "Home", "Lord Real Estate helps you buy, sell and rent homes, plots and commercial spaces in Akot, Akola and Amravati.",
    "The home page of a corporate real estate company website for Akot and Akola district, with a property search, featured listings, projects, services, an EMI calculator and client reviews. Navy and red brand on an illustrated city skyline, like a premium property developer's site.",
    f"""
<section class="hero photo"><div class="art"><img src="assets/img/hero-villa.jpg" srcset="assets/img/hero-villa-1400.jpg 1400w, assets/img/hero-villa.jpg 2400w" sizes="100vw" alt="" fetchpriority="high"></div><div class="wrap">
  <h1>Homes and land you can trust in Akot and Akola district</h1>
  <p>Verified homes, plots and business spaces in Akot, Akola and Amravati, with one advisor beside you from the first visit to registration.</p>
  <div class="search">
    <div class="tabs" role="tablist" aria-label="What are you looking for" id="heroTabs">
      <button class="tab" role="tab" aria-selected="true" data-intent="buy" type="button">Buy</button>
      <button class="tab" role="tab" aria-selected="false" data-intent="rent" type="button">Rent</button>
      <button class="tab" role="tab" aria-selected="false" data-intent="plots" type="button">Plots</button>
      <button class="tab" role="tab" aria-selected="false" data-intent="farmland" type="button">Agricultural land</button>
      <button class="tab" role="tab" aria-selected="false" data-intent="commercial" type="button">Commercial</button>
      <button class="tab" role="tab" aria-selected="false" data-intent="projects" type="button">New projects</button>
    </div>
    <form id="heroSearch">
      <label>City<select id="hsCity">{CITY_OPTS}</select></label>
      <label id="hsTypeWrap">Property type<select id="hsType">{TYPE_OPTS}</select></label>
      <label id="hsBudgetWrap">Budget<select id="hsBudget"></select></label>
      <label>Locality or keyword<input id="hsQ" placeholder="For example, Gokul Colony or garden"></label>
      <button class="btn" type="submit">Search</button>
    </form>
    <div class="quick"><span>Popular:</span><a href="properties.html#buy-akot-2bhk">2 BHK in Akot</a><a href="properties.html#plot-akola">Plots in Akola</a><a href="properties.html#farmland-akot">Farmland near Akot</a><a href="properties.html#ready-buy">Ready to move</a><a href="properties.html#owner">Posted by owners</a></div>
  </div>
</div></section>

<section class="shortcuts" aria-label="Quick services"><div class="wrap"><div class="srow">
  <a href="list-property.html"><span class="ic">{SICON["tag"]}</span><b>Post property</b><small>Free listing</small></a><a href="tools.html#emi"><span class="ic">{SICON["bank"]}</span><b>Home loan EMI</b><small>Calculator</small></a><a href="services.html#legal"><span class="ic">{SICON["doc"]}</span><b>Title check</b><small>Lawyer review</small></a><a href="services.html#valuation"><span class="ic">{SICON["key"]}</span><b>Free valuation</b><small>What it's worth</small></a><a href="farmland.html#convert"><span class="ic">{SICON["leaf"]}</span><b>Area converter</b><small>Acre, guntha, sq ft</small></a><a href="trends.html"><span class="ic">{SICON["building"]}</span><b>Price trends</b><small>Rates by area</small></a>
</div></div></section>

<section class="band tint"><div class="wrap">
  <div class="grid four">
    <div class="reveal"><h3>Verified listings</h3><p class="muted">An advisor visits every home and checks ownership papers before it is listed.</p></div>
    <div class="reveal"><h3>RERA-checked projects</h3><p class="muted">We review registrations, approvals and timelines for every new project we sell.</p></div>
    <div class="reveal"><h3>Loan and legal help</h3><p class="muted">Bank offers compared for you, and title checks by empanelled lawyers.</p></div>
    <div class="reveal"><h3>A local team</h3><p class="muted">Advisors who live in the city they sell in and speak Marathi, Hindi and English.</p></div>
  </div>
  <div class="stats" id="statsBand" aria-label="Figures from the listings on this site"></div>
</div></section>

<section class="band"><div class="wrap">
  <div class="head"><div><h2>Featured properties</h2><p class="muted">Hand-picked homes and spaces our advisors recommend this month.</p></div>
    <div class="railnav"><button class="iconbtn" id="featPrev" type="button" aria-label="Previous properties">{ICON['left']}</button><button class="iconbtn" id="featNext" type="button" aria-label="Next properties">{ICON['right']}</button><a class="btn alt" href="properties.html">View all properties</a></div></div>
  <div class="rail" id="featRail" aria-label="Featured properties"></div>
</div></section>

<section class="band"><div class="wrap">
  <div class="head"><div><h2>Explore by property type</h2><p class="muted">Homes, plots, farmland and business spaces in one place.</p></div></div>
  <div class="tgrid" id="typeGrid"></div>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap ctas">
  <div class="cta own"><div><h3>Own a property? Post it free</h3><p>List your home, plot, shop or farmland at no cost. An advisor visits, checks the papers and marks it Verified.</p></div><a class="btn" href="list-property.html">Post your property free</a></div>
  <div class="cta brk"><div><h3>Are you a broker? Join as a partner</h3><p>Register with your MahaRERA number, upload listings with photos, and go live once our team approves them.</p></div><a class="btn light" href="broker.html">Register as a partner</a></div>
</div></section>

<section class="band tint"><div class="wrap">
  <div class="head"><div><h2>Explore by city</h2><p class="muted">Akot is home. We also work in Akola and Amravati.</p></div></div>
  <div class="grid" id="cityGrid"></div>
</div></section>

<section class="band"><div class="wrap">
  <div class="head"><div><h2>Our projects</h2><p class="muted">Developments we have built or are building, with live construction progress.</p></div><a class="btn alt" href="projects.html">All projects</a></div>
  <div class="grid" id="homeProjects"></div>
</div></section>

<section class="landband"><div class="art" data-art="landscape:21"></div><div class="wrap">
  <h2>Agricultural land around Akot</h2>
  <p>Farmland and orchards with water and road access, checked against the 7/12 and 8A records before we list them.</p>
  <a class="btn light" href="farmland.html">Explore agricultural land</a>
</div></section>
<section class="band tint" style="padding-top:40px"><div class="wrap">
  <div class="head"><div><h2>Farmland for sale</h2><p class="muted">Sample listings. Replace them with your own.</p></div><a class="btn alt" href="properties.html#farmland">All agricultural land</a></div>
  <div class="grid" id="homeFarms"></div>
</div></section>

<section class="band navy"><div class="wrap grid two">
  <div>
    <h2>One advisor, start to finish</h2>
    <p class="lead">You won't be passed between departments. The advisor who shows you the home is the one who sits with you at registration.</p>
    <a class="btn light" href="contact.html">Book a free consultation</a>
  </div>
  <div class="steps">
    <div class="step"><b>Tell us what you need</b><span class="muted">Budget, area, size and timing.</span></div>
    <div class="step"><b>Visit a shortlist</b><span class="muted">Five good options, not fifty.</span></div>
    <div class="step"><b>Check and negotiate</b><span class="muted">Papers verified, price agreed.</span></div>
    <div class="step"><b>Register and move in</b><span class="muted">Loan, deed and keys handled.</span></div>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <div class="head"><div><h2>What we do</h2><p class="muted">Everything you need to buy, sell, rent or invest, under one roof.</p></div><a class="btn alt" href="services.html">All services</a></div>
  <div class="grid four" id="homeServices"></div>
</div></section>

<section class="band tint"><div class="wrap grid two">
  <div>
    <h2>Work out your EMI in seconds</h2>
    <p class="lead">Move the sliders to see the monthly instalment for a home loan. For a full breakdown, open the calculators page.</p>
    <div class="field"><div class="rangeval"><label for="qeAmt">Loan amount</label><b id="qeAmtV"></b></div><input type="range" id="qeAmt" min="500000" max="20000000" step="100000" value="2500000"></div>
    <div class="field"><div class="rangeval"><label for="qeRate">Interest rate, % a year</label><b id="qeRateV"></b></div><input type="range" id="qeRate" min="6" max="14" step="0.05" value="8.5"></div>
    <div class="field"><div class="rangeval"><label for="qeYears">Tenure, years</label><b id="qeYearsV"></b></div><input type="range" id="qeYears" min="5" max="30" step="1" value="20"></div>
  </div>
  <div class="out" aria-live="polite">
    <div class="muted">Your monthly EMI</div><div class="big" id="qeOut">₹0</div>
    <div class="lines"><div><span>Total interest</span><b id="qeInt"></b></div><div><span>Total amount paid</span><b id="qeTot"></b></div></div>
    <a class="btn light" href="tools.html#emi" style="margin-top:18px">Open the full calculator</a>
  </div>
</div></section>

<section class="band navy"><div class="wrap">
  <div class="stats">
    <div class="stat reveal"><b>1,200+</b><span>families helped to find a home</span></div>
    <div class="stat reveal"><b>6</b><span>projects built and under way</span></div>
    <div class="stat reveal"><b>3</b><span>towns and cities with a local office or desk</span></div>
    <div class="stat reveal"><b>48 hrs</b><span>to arrange your first site visits</span></div>
  </div>
  <p class="tagline" style="color:#9fb0cc">Sample figures. Replace with your own verified numbers.</p>
</div></section>

<section class="band"><div class="wrap">
  <div class="head"><div><h2>What clients say</h2><p class="muted">Sample reviews for this demo. Replace with real client reviews before going live.</p></div>
    <div class="railnav"><button class="iconbtn" id="qPrev" type="button" aria-label="Previous review">{ICON['left']}</button><button class="iconbtn" id="qNext" type="button" aria-label="Next review">{ICON['right']}</button></div></div>
  <div class="rail" id="quoteRail" aria-label="Client reviews"></div>
</div></section>

<section class="band tint"><div class="wrap">
  <div class="head"><div><h2>Insights and guides</h2><p class="muted">Plain-language help for buyers, sellers and investors.</p></div><a class="btn alt" href="insights.html">All articles</a></div>
  <div class="grid" id="homeArticles"></div>
</div></section>

<section class="band"><div class="wrap grid two">
  <div class="card" style="background:var(--navy);color:#fff;border:0;padding:36px"><h2>Selling or renting out?</h2><p style="color:#c6d2e8">List your property in five short steps. We'll call to plan photos and a fair price.</p><a class="btn light" href="list-property.html">List your property</a></div>
  <div class="card" style="padding:36px"><h2>Not sure where to start?</h2><p class="muted">Tell us your budget and the area you like. An advisor will call you back within one working day.</p><a class="btn" href="contact.html">Request a call back</a></div>
</div></section>
""", full_title=f"{BRAND['name']} | Homes, plots and commercial spaces in Akot")

# ---------------- PROPERTIES ----------------
PAGES["properties"] = page("properties", "Properties for sale and rent", "Search homes, plots and commercial spaces for sale and rent in Akot, Akola and Amravati.",
    "A property search page with filters for buying or renting, city, type, bedrooms, budget and status, and results shown as a grid, a list or an illustrated map. People can save, compare and sort listings, like a property portal's search page.",
    phero("Find a property", "Filter by city, budget and size. Save the ones you like, or tick Compare to see up to three side by side.", [(None, "Properties")], "rowhouse:4") + f"""
<section class="band" style="padding-top:40px"><div class="wrap listing">
  <aside class="filters" id="filters" aria-label="Filters">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">Filters</h3><button class="iconbtn showfilters" id="closeFilters" type="button" aria-label="Close filters">{ICON['close']}</button></div>
    <form id="filterForm" style="margin-top:14px">
      <div class="field"><span class="lbl">Looking to</span><div class="seg" id="fIntent" role="group" aria-label="Looking to">
        <button type="button" data-v="" aria-pressed="true">All</button><button type="button" data-v="buy" aria-pressed="false">Buy</button><button type="button" data-v="rent" aria-pressed="false">Rent</button></div></div>
      {field("fCity", "City", f'<select id="fCity">{CITY_OPTS}</select>')}
      {field("fType", "Property type", f'<select id="fType">{TYPE_OPTS}</select>')}
      <div class="field" id="acresField" hidden><label for="fAcres">Land size</label><select id="fAcres"><option value="">Any size</option><option value="2">2 acres or more</option><option value="5">5 acres or more</option><option value="10">10 acres or more</option><option value="20">20 acres or more</option></select><div class="err"></div></div>
      <div class="field"><span class="lbl">Bedrooms</span><div class="chips" id="fBeds">
        <button type="button" class="chip" data-v="0" aria-pressed="true">Any</button><button type="button" class="chip" data-v="1" aria-pressed="false">1+</button><button type="button" class="chip" data-v="2" aria-pressed="false">2+</button><button type="button" class="chip" data-v="3" aria-pressed="false">3+</button><button type="button" class="chip" data-v="4" aria-pressed="false">4+</button></div></div>
      <div class="row2">{field("fMin", "Min budget", '<select id="fMin"></select>')}{field("fMax", "Max budget", '<select id="fMax"></select>')}</div>
      {field("fStatus", "Status", '<select id="fStatus"><option value="">Any</option><option value="ready">Ready to move</option><option value="construction">Under construction</option></select>')}
      {field("fFurn", "Furnishing", '<select id="fFurn"><option value="">Any</option><option value="furnished">Furnished</option><option value="semi">Semi-furnished</option><option value="unfurnished">Unfurnished</option></select>')}
      {field("fBy", "Posted by", '<select id="fBy"><option value="">Anyone</option><option value="lord">Lord advisor</option><option value="owner">Owner</option><option value="broker">Partner broker</option></select>')}
      {field("fQ", "Keyword", '<input id="fQ" placeholder="Locality, feature or title">')}
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn alt" type="button" id="fReset">Reset</button><button class="btn showfilters" type="button" id="fApply">Show results</button></div>
    </form>
  </aside>
  <div>
    <div class="toolbar">
      <div><b id="resultCount" aria-live="polite">0 properties</b></div>
      <div class="right">
        <button class="btn alt sm showfilters" type="button" id="openFilters">Filters</button>
        <button class="btn alt sm" type="button" id="saveSearch">Save this search</button>
        <label class="sr" for="sort">Sort by</label>
        <select id="sort"><option value="new">Newest first</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="area">Largest first</option><option value="sqft">Best value per sq ft</option></select>
        <div class="seg" id="viewSeg" role="group" aria-label="View"><button type="button" data-v="grid" aria-pressed="true">Grid</button><button type="button" data-v="list" aria-pressed="false">List</button><button type="button" data-v="map" aria-pressed="false">Map</button></div>
      </div>
    </div>
    <div class="chips" id="activeChips" style="margin-bottom:16px"></div>
    <div id="results" class="grid"></div>
    <div id="mapWrap" hidden>
      <div class="chips" id="mapCities" style="margin-bottom:12px"></div>
      <div class="mapbox" id="mapBox"></div>
      <p class="small muted" style="margin-top:8px">Illustrative map. Pins open the listing. Connect Google Maps or OpenStreetMap when the site goes live.</p>
    </div>
    <div class="pager" id="pager"></div>
  </div>
</div></section>
""")

# ---------------- PROPERTY DETAIL ----------------
PAGES["property"] = page("property", "Property details", "Photos, price, features, location and an enquiry form for a property listed with Lord Real Estate.",
    "A property detail page with a photo gallery, price, key facts, amenities, a floor plan, location, an indicative cost sheet, an EMI estimate and a form to schedule a site visit. Like a listing page on a property portal.",
    """
<section class="band" style="padding-top:28px"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb" style="color:var(--muted)"><a href="index.html">Home</a> / <a href="properties.html">Properties</a> / <span id="crumbTitle">Property</span></nav>
  <div class="detail">
    <div id="detailMain"><p>Loading the property…</p></div>
    <aside class="aside" id="aside">
      <div class="formcard" id="priceCard"></div>
      <div class="formcard" id="visit">
        <h3>Schedule a site visit</h3>
        <form id="visitForm">
          <div class="field"><label for="vName">Your name</label><input id="vName" name="name" autocomplete="name" data-rules="required"><div class="err"></div></div>
          <div class="field"><label for="vPhone">Mobile number</label><input id="vPhone" name="phone" type="tel" autocomplete="tel" inputmode="tel" data-rules="required phone"><div class="err"></div></div>
          <div class="field"><label for="vEmail">Email</label><input id="vEmail" name="email" type="email" autocomplete="email" data-rules="email"><div class="err"></div></div>
          <div class="row2">
            <div class="field"><label for="vDate">Preferred date</label><input id="vDate" name="date" type="date" data-rules="required future"><div class="err"></div></div>
            <div class="field"><label for="vSlot">Time</label><select id="vSlot" name="slot"><option>Morning, 10 to 12</option><option>Afternoon, 12 to 3</option><option>Evening, 4 to 7</option></select><div class="err"></div></div>
          </div>
          <div class="field"><label for="vMode">Visit type</label><select id="vMode" name="mode"><option>In person</option><option>Video call walkthrough</option></select></div>
          <div class="field"><label class="check"><input type="checkbox" id="vConsent" name="consent" data-rules="required" data-msg="Please agree so we can contact you."> I agree to be contacted about this property by phone, SMS or WhatsApp.</label><div class="err"></div></div>
          <button class="btn block" type="submit">Request visit</button>
        </form>
      </div>
      <div class="formcard" id="agentCard"></div>
    </aside>
  </div>
</div></section>
<section class="band tint"><div class="wrap"><div class="head"><h2>Similar properties</h2></div><div class="grid" id="similar"></div></div></section>
""")

# ---------------- COMPARE ----------------
PAGES["compare"] = page("compare", "Compare properties", "Compare up to three properties side by side: price, price per square foot, size, status and amenities.",
    "A side-by-side comparison table of up to three properties, showing price, price per square foot, area, bedrooms, status, possession and amenities, with the best value highlighted. Like a product comparison page.",
    phero("Compare properties", "Put up to three properties side by side. The best price per square foot and the largest home are marked for you.", [("properties.html", "Properties"), (None, "Compare")], "villa:9") + """
<section class="band" style="padding-top:40px"><div class="wrap">
  <div class="toolbar"><div class="field" style="margin:0;min-width:260px"><label for="cmpAdd">Add a property</label><select id="cmpAdd"></select></div><button class="btn alt sm" id="cmpClear" type="button">Clear all</button></div>
  <div id="cmpWrap"></div>
</div></section>
""")

# ---------------- SAVED ----------------
PAGES["saved"] = page("saved", "Saved properties", "Your shortlisted properties, saved searches and recently viewed listings on this device.",
    "A personal shortlist page showing saved properties, saved searches and recently viewed listings, stored in the visitor's own browser. Like a wishlist or favourites page.",
    phero("Your shortlist", "Saved properties, searches and recent views are kept in this browser only, so nobody else can see them.", [(None, "Saved")], "villa:21") + """
<section class="band" style="padding-top:40px"><div class="wrap">
  <div class="head"><h2>Saved properties</h2><button class="btn alt sm" id="clearFavs" type="button">Clear shortlist</button></div>
  <div class="grid" id="savedGrid"></div>
</div></section>
<section class="band tint"><div class="wrap"><div class="head"><h2>Saved searches</h2></div><div id="searchList"></div></div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Recently viewed</h2></div><div class="grid" id="recentGrid"></div></div></section>
""")

# ---------------- PROJECTS ----------------
PAGES["projects"] = page("projects", "Our projects", "Residential, plotted and commercial developments by Lord Real Estate, with construction progress, price lists and floor plans.",
    "A page of real estate developments grouped as ongoing, completed and upcoming, each with construction progress bars, configurations, starting prices and a details window with price list, milestones and a brochure request form.",
    phero("Our projects", "Homes, plots and business spaces we have built or are building, with construction progress you can follow.", [(None, "Projects")], "tower:31") + """
<section class="band" style="padding-top:40px"><div class="wrap">
  <div class="chips ptabs" id="projTabs" role="group" aria-label="Filter projects">
    <button class="chip" type="button" data-v="" aria-pressed="true">All</button><button class="chip" type="button" data-v="ongoing" aria-pressed="false">Ongoing</button><button class="chip" type="button" data-v="completed" aria-pressed="false">Completed</button><button class="chip" type="button" data-v="upcoming" aria-pressed="false">Upcoming</button>
  </div>
  <div class="grid" id="projGrid"></div>
  <p class="tagline">Sample projects. RERA numbers, approvals and prices here are placeholders.</p>
</div></section>
<dialog id="projDlg" aria-labelledby="projTitle">
  <div class="dhead"><h2 id="projTitle">Project</h2><button class="iconbtn" type="button" id="projClose" aria-label="Close">""" + ICON["close"] + """</button></div>
  <div class="dbody"><div id="projBody"></div>
    <div class="formcard" style="margin-top:20px"><h3>Request the brochure and price sheet</h3>
      <form id="brochureForm">
        <div class="row2">
          <div class="field"><label for="bName">Name</label><input id="bName" name="name" autocomplete="name" data-rules="required"><div class="err"></div></div>
          <div class="field"><label for="bPhone">Mobile number</label><input id="bPhone" name="phone" type="tel" autocomplete="tel" data-rules="required phone"><div class="err"></div></div>
        </div>
        <div class="field"><label for="bEmail">Email</label><input id="bEmail" name="email" type="email" autocomplete="email" data-rules="required email"><div class="err"></div></div>
        <button class="btn" type="submit">Send me the brochure</button>
      </form></div>
  </div>
</dialog>
""")

# ---------------- COMMERCIAL ----------------
PAGES["commercial"] = page("commercial", "Commercial real estate and investors", "Offices, shops, showrooms and warehouses to buy or lease, plus a rental yield calculator and investor desk.",
    "A commercial real estate page for offices, shops and warehouses with filterable listings, a rental yield and return calculator, investment highlights and an enquiry form for businesses and investors.",
    phero("Commercial spaces and investments", "Offices, shops, showrooms and warehouses to buy or lease, with honest numbers for investors.", [("properties.html", "Properties"), (None, "Commercial")], "office:5") + f"""
<section class="band"><div class="wrap">
  <div class="grid four">
    <div class="card reveal"><h3>Offices</h3><p class="muted">Ready offices and business suites on main roads, with parking and power backup.</p></div>
    <div class="card reveal"><h3>Shops and showrooms</h3><p class="muted">Street-facing retail with visibility and steady footfall.</p></div>
    <div class="card reveal"><h3>Warehousing</h3><p class="muted">Godowns and warehouses near market yards and highway links.</p></div>
    <div class="card reveal"><h3>Pre-leased assets</h3><p class="muted">Spaces with tenants in place, for investors who want rental income from day one.</p></div>
  </div>
</div></section>
<section class="band tint"><div class="wrap">
  <div class="head"><div><h2>Available commercial spaces</h2></div>
    <div class="seg" id="comSeg" role="group" aria-label="Type"><button type="button" data-v="" aria-pressed="true">All</button><button type="button" data-v="office" aria-pressed="false">Offices</button><button type="button" data-v="retail" aria-pressed="false">Shops</button><button type="button" data-v="warehouse" aria-pressed="false">Warehouses</button></div></div>
  <div class="grid" id="comGrid"></div>
</div></section>
<section class="band" id="yield"><div class="wrap">
  <h2>Rental yield and return calculator</h2>
  <p class="lead">See what a commercial property could earn. Change any number and the results update as you type.</p>
  <div class="calc" style="margin-top:24px">
    <div class="formcard">
      <div class="row2">
        {field("yPrice", "Purchase price, ₹", '<input id="yPrice" type="number" inputmode="numeric" min="0" step="10000" value="3200000">')}
        {field("yCost", "Stamp duty, fees and fit-out, ₹", '<input id="yCost" type="number" inputmode="numeric" min="0" step="10000" value="240000">')}
        {field("yRent", "Monthly rent, ₹", '<input id="yRent" type="number" inputmode="numeric" min="0" step="500" value="20000">')}
        {field("yMaint", "Yearly maintenance and tax, ₹", '<input id="yMaint" type="number" inputmode="numeric" min="0" step="1000" value="24000">')}
        {field("yVac", "Empty months a year", '<input id="yVac" type="number" inputmode="decimal" min="0" max="12" step="0.5" value="1">')}
        {field("yRise", "Rent increase, % a year", '<input id="yRise" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="5">')}
        {field("yGrow", "Value growth, % a year", '<input id="yGrow" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="5">')}
        {field("yYears", "Holding period, years", '<input id="yYears" type="number" inputmode="numeric" min="1" max="30" step="1" value="10">')}
      </div>
    </div>
    <div class="out" aria-live="polite">
      <div class="muted">Net rental yield in year one</div><div class="big" id="yNet">0%</div>
      <div class="lines"><div><span>Gross yield</span><b id="yGross"></b></div><div><span>Rent collected over the period</span><b id="yRentTot"></b></div><div><span>Estimated value at the end</span><b id="yEnd"></b></div><div><span>Total gain, rent plus value</span><b id="yGain"></b></div><div><span>Average return a year</span><b id="yAvg"></b></div></div>
      <div class="yearbars" id="yBars"></div>
      <p class="small muted" style="margin-top:12px">Estimates only, before income tax and loan costs. Speak to a tax adviser before investing.</p>
    </div>
  </div>
</div></section>
<section class="band navy"><div class="wrap grid two">
  <div><h2>Investor desk</h2><p class="lead">We help investors build rental income from shops, offices and warehouses, with tenant search, lease drafting and yearly reviews.</p>
    <ul class="amen" style="margin-top:18px"><li>Pre-leased options with tenant details shared before you buy</li><li>Lease drafting with rent escalation and lock-in terms</li><li>Property management and rent collection</li><li>A yearly report on rent, upkeep and value</li></ul></div>
  <div class="formcard" style="color:var(--ink)"><h3>Talk to our commercial team</h3>
    <form id="comForm">
      <div class="row2">
        {field("cName", "Name", '<input id="cName" name="name" autocomplete="name" data-rules="required">')}
        {field("cPhone", "Mobile number", '<input id="cPhone" name="phone" type="tel" autocomplete="tel" data-rules="required phone">')}
      </div>
      {field("cCompany", "Company (optional)", '<input id="cCompany" name="company" autocomplete="organization">')}
      <div class="row2">
        {field("cNeed", "I'm looking to", '<select id="cNeed" name="need"><option>Lease a space</option><option>Buy for my business</option><option>Invest for rental income</option><option>Lease out my space</option></select>')}
        {field("cSize", "Size needed, sq ft", '<input id="cSize" name="size" type="number" inputmode="numeric" min="0">')}
      </div>
      <button class="btn" type="submit">Send enquiry</button>
    </form></div>
</div></section>
""")

# ---------------- SERVICES ----------------
PAGES["services"] = page("services", "Real estate services", "Buying, selling, renting, property management, home loans, legal checks and a free property valuation.",
    "A services page for a real estate company listing buying, selling, renting, property management, home loans, legal and NRI services, a step-by-step process, a property valuation estimator and frequently asked questions.",
    phero("Our services", "From the first site visit to the keys, and long after, if you want us to look after your property.", [(None, "Services")], "villa:13") + f"""
<section class="band"><div class="wrap"><div class="grid four" id="svcGrid"></div></div></section>
<section class="band navy"><div class="wrap">
  <h2>How it works</h2>
  <div class="steps" style="margin-top:24px">
    <div class="step"><b>A first conversation</b><span class="muted">We listen to your budget, timing and must-haves.</span></div>
    <div class="step"><b>A shortlist</b><span class="muted">Verified options that fit, with honest notes on each.</span></div>
    <div class="step"><b>Site visits</b><span class="muted">Planned around your week, in person or on video.</span></div>
    <div class="step"><b>Checks and offer</b><span class="muted">Title checked, price negotiated, terms written down.</span></div>
    <div class="step"><b>Registration</b><span class="muted">Loan, stamp duty and the deed handled with you.</span></div>
  </div>
</div></section>
<section class="band" id="valuation"><div class="wrap">
  <h2>Free property valuation</h2>
  <p class="lead">Get an instant estimate of what your property may sell for. An advisor can then visit for a detailed valuation at no cost.</p>
  <div class="calc" style="margin-top:24px">
    <form class="formcard" id="valForm">
      <div class="row2">
        {field("vaCity", "City", '<select id="vaCity"><option value="akot">Akot</option><option value="akola">Akola</option><option value="amravati">Amravati</option></select>')}
        {field("vaType", "Property type", '<select id="vaType"><option value="apartment">Apartment</option><option value="villa">Villa or bungalow</option><option value="rowhouse">Row house</option><option value="plot">Plot</option><option value="office">Office</option><option value="retail">Shop</option><option value="farmland">Agricultural land</option></select>')}
        {field("vaArea", "Carpet area, sq ft", '<input id="vaArea" type="number" inputmode="numeric" min="100" value="1100">')}
        {field("vaAge", "Age of the building", '<select id="vaAge"><option value="1.05">New or under 2 years</option><option value="1" selected>2 to 5 years</option><option value="0.93">5 to 10 years</option><option value="0.85">Over 10 years</option></select>')}
        {field("vaLoc", "Location within the city", '<select id="vaLoc"><option value="1.18">Prime, on or near a main road</option><option value="1" selected>Established residential area</option><option value="0.86">Developing area</option></select>')}
        {field("vaCond", "Condition", '<select id="vaCond"><option value="1.05">Renovated recently</option><option value="1" selected>Good</option><option value="0.92">Needs work</option></select>')}
      </div>
    </form>
    <div class="out" aria-live="polite">
      <div class="muted">Estimated market value</div><div class="big" id="vaOut">₹0</div>
      <div class="lines"><div><span>Likely range</span><b id="vaRange"></b></div><div><span id="vaRateL">Price per sq ft used</span><b id="vaRate"></b></div><div><span id="vaRentL">Likely monthly rent</span><b id="vaRent"></b></div></div>
      <a class="btn light" href="list-property.html" style="margin-top:18px">List this property</a>
      <p class="small muted" style="margin-top:12px">Indicative only, using sample rates. Replace the rates in data.js with your own market data.</p>
    </div>
  </div>
</div></section>
<section class="band tint"><div class="wrap" style="max-width:860px"><h2>Frequently asked questions</h2><div id="faqList"></div></div></section>
""")

# ---------------- TOOLS ----------------
PAGES["tools"] = page("tools", "Home loan and property calculators", "EMI calculator, home loan affordability, stamp duty and registration estimate, and rent versus buy comparison.",
    "A set of property calculators: home loan EMI with a year-by-year chart, affordability based on income, Maharashtra stamp duty and registration estimate, and a rent versus buy comparison. Like a bank's loan calculator page.",
    phero("Calculators", "Plan your purchase with real numbers. Your inputs stay on this page and are not sent anywhere.", [("services.html", "Services"), (None, "Calculators")], "tower:44") + f"""
<section class="band" style="padding-top:36px"><div class="wrap">
  <div class="tabs" role="tablist" aria-label="Calculators" id="toolTabs" style="margin-bottom:24px">
    <button class="tab" role="tab" type="button" data-t="emi" aria-selected="true">EMI</button>
    <button class="tab" role="tab" type="button" data-t="afford" aria-selected="false">Affordability</button>
    <button class="tab" role="tab" type="button" data-t="stamp" aria-selected="false">Stamp duty</button>
    <button class="tab" role="tab" type="button" data-t="rentbuy" aria-selected="false">Rent or buy</button>
  </div>

  <div class="calc" data-panel="emi">
    <div class="formcard">
      <h2 style="font-size:28px">Home loan EMI</h2>
      <div class="field"><div class="rangeval"><label for="eAmt">Loan amount, ₹</label><input id="eAmt" type="number" inputmode="numeric" min="100000" step="50000" value="4000000"></div><input type="range" id="eAmtR" min="100000" max="30000000" step="50000" value="4000000" aria-label="Loan amount slider"></div>
      <div class="field"><div class="rangeval"><label for="eRate">Interest rate, % a year</label><input id="eRate" type="number" inputmode="decimal" min="1" max="20" step="0.05" value="8.5"></div><input type="range" id="eRateR" min="5" max="15" step="0.05" value="8.5" aria-label="Interest rate slider"></div>
      <div class="field"><div class="rangeval"><label for="eYears">Tenure, years</label><input id="eYears" type="number" inputmode="numeric" min="1" max="30" step="1" value="20"></div><input type="range" id="eYearsR" min="1" max="30" step="1" value="20" aria-label="Tenure slider"></div>
    </div>
    <div class="out" aria-live="polite">
      <div class="muted">Monthly EMI</div><div class="big" id="eOut"></div>
      <div class="split"><i id="ePrinBar" style="background:#fff"></i><i id="eIntBar" style="background:var(--red)"></i></div>
      <div class="legend"><span style="--c:#fff">Principal <b id="ePrin"></b></span><span style="--c:var(--red)">Interest <b id="eInt"></b></span></div>
      <div class="lines" style="margin-top:10px"><div><span>Total amount paid</span><b id="eTot"></b></div></div>
      <h4 style="margin-top:18px">Loan balance at the end of each year</h4>
      <div class="yearbars" id="eYearsBars"></div>
    </div>
  </div>

  <div class="calc" data-panel="afford" hidden>
    <div class="formcard">
      <h2 style="font-size:28px">How much can I borrow?</h2>
      <div class="row2">
        {field("aInc", "Monthly take-home income, ₹", '<input id="aInc" type="number" inputmode="numeric" min="0" step="1000" value="60000">')}
        {field("aEmi", "Existing EMIs, ₹ a month", '<input id="aEmi" type="number" inputmode="numeric" min="0" step="500" value="5000">')}
        {field("aRate", "Interest rate, % a year", '<input id="aRate" type="number" inputmode="decimal" min="1" max="20" step="0.05" value="8.5">')}
        {field("aYears", "Tenure, years", '<input id="aYears" type="number" inputmode="numeric" min="1" max="30" value="20">')}
        {field("aShare", "Share of income for EMIs, %", '<input id="aShare" type="number" inputmode="numeric" min="10" max="70" value="45">', "Lenders often allow 40 to 50 percent.")}
        {field("aDown", "Savings for down payment, ₹", '<input id="aDown" type="number" inputmode="numeric" min="0" step="10000" value="800000">')}
      </div>
    </div>
    <div class="out" aria-live="polite">
      <div class="muted">You could buy a home worth about</div><div class="big" id="aOut"></div>
      <div class="lines"><div><span>Affordable EMI</span><b id="aEmiOut"></b></div><div><span>Loan you may get</span><b id="aLoan"></b></div><div><span>Your down payment</span><b id="aDownOut"></b></div><div><span>Keep aside for stamp duty and fees</span><b id="aFees"></b></div></div>
      <a class="btn light" href="properties.html#buy" id="aSearch" style="margin-top:16px">See homes in this budget</a>
      <p class="small muted" style="margin-top:12px">Banks also look at your credit score, age and job. Treat this as a starting point.</p>
    </div>
  </div>

  <div class="calc" data-panel="stamp" hidden>
    <div class="formcard">
      <h2 style="font-size:28px">Stamp duty and registration</h2>
      {field("sVal", "Property value as per agreement, ₹", '<input id="sVal" type="number" inputmode="numeric" min="0" step="10000" value="3500000">')}
      <div class="row2">
        {field("sRate", "Stamp duty rate, %", '<input id="sRate" type="number" inputmode="decimal" min="0" max="15" step="0.5" value="6">', "Includes local body cess where it applies.")}
        {field("sReg", "Registration fee, %", '<input id="sReg" type="number" inputmode="decimal" min="0" max="5" step="0.1" value="1">')}
        {field("sCap", "Registration fee cap, ₹", '<input id="sCap" type="number" inputmode="numeric" min="0" step="1000" value="30000">', "Leave 0 for no cap.")}
        {field("sGst", "GST for under-construction homes, %", '<input id="sGst" type="number" inputmode="decimal" min="0" max="18" step="1" value="0">', "Usually 5% for under-construction homes, 1% for affordable ones, 0 for ready homes.")}
      </div>
      <label class="check"><input type="checkbox" id="sWoman"> The buyer is a woman (1% lower stamp duty under the current Maharashtra concession, subject to its conditions)</label>
    </div>
    <div class="out" aria-live="polite">
      <div class="muted">Total government charges</div><div class="big" id="sOut"></div>
      <div class="lines"><div><span>Stamp duty</span><b id="sDuty"></b></div><div><span>Registration fee</span><b id="sRegOut"></b></div><div><span>GST</span><b id="sGstOut"></b></div><div><span>Total cost of the home</span><b id="sAll"></b></div></div>
      <p class="small muted" style="margin-top:12px">Indicative defaults. Rates differ by area and change from time to time, so confirm on the IGR Maharashtra website or with your lawyer.</p>
    </div>
  </div>

  <div class="calc" data-panel="rentbuy" hidden>
    <div class="formcard">
      <h2 style="font-size:28px">Rent or buy?</h2>
      <div class="row2">
        {field("rPrice", "Home price, ₹", '<input id="rPrice" type="number" inputmode="numeric" min="0" step="10000" value="3500000">')}
        {field("rRent", "Rent for a similar home, ₹ a month", '<input id="rRent" type="number" inputmode="numeric" min="0" step="500" value="9000">')}
        {field("rDown", "Down payment, %", '<input id="rDown" type="number" inputmode="numeric" min="0" max="100" value="20">')}
        {field("rRate", "Loan rate, % a year", '<input id="rRate" type="number" inputmode="decimal" min="1" max="20" step="0.05" value="8.5">')}
        {field("rGrow", "Home value growth, % a year", '<input id="rGrow" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="5">')}
        {field("rRise", "Rent increase, % a year", '<input id="rRise" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="5">')}
        {field("rInv", "Return on savings if you rent, % a year", '<input id="rInv" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="7">')}
        {field("rYears", "Years you plan to stay", '<input id="rYears" type="number" inputmode="numeric" min="1" max="30" value="10">')}
      </div>
    </div>
    <div class="out" aria-live="polite">
      <div class="muted">Over this period, it works out better to</div><div class="big" id="rOut"></div>
      <div class="lines"><div><span>Your wealth if you buy</span><b id="rBuy"></b></div><div><span>Your wealth if you rent and invest</span><b id="rRentW"></b></div><div><span>Difference</span><b id="rDiff"></b></div></div>
      <p class="small muted" style="margin-top:12px">A simplified model: it counts EMIs, rent, the home's value and the return on money you don't spend. It leaves out tax, upkeep and selling costs.</p>
    </div>
  </div>
</div></section>
""")

# ---------------- INSIGHTS ----------------
PAGES["insights"] = page("insights", "Insights and guides", "Guides on buying, home loans, RERA, NRI investment and commercial leasing, written in plain language.",
    "A blog index of real estate guides and articles with category filters and search, covering buying a first home, RERA, home loans, carpet area, buying from abroad and office leasing. Like a company's insights or knowledge centre.",
    phero("Insights and guides", "Plain-language help for buyers, sellers, tenants and investors.", [(None, "Insights")], "tower:8") + """
<section class="band" style="padding-top:36px"><div class="wrap">
  <div class="toolbar"><div class="chips" id="catChips" role="group" aria-label="Category"></div>
    <div class="field" style="margin:0;min-width:240px"><label class="sr" for="artSearch">Search articles</label><input id="artSearch" type="search" placeholder="Search articles"></div></div>
  <div class="grid" id="artGrid"></div>
</div></section>
""")

PAGES["article"] = page("article", "Article", "A guide from Lord Real Estate.",
    "An article page from a real estate company's insights section, with a table of contents, reading time, the full guide and related articles.",
    """
<section class="band" style="padding-top:36px"><div class="wrap">
  <article class="article" id="article"><p>Loading the article…</p></article>
</div></section>
<section class="band tint"><div class="wrap"><div class="head"><h2>Keep reading</h2></div><div class="grid" id="related"></div></div></section>
""")

# ---------------- ABOUT ----------------
PAGES["about"] = page("about", "About us", "Who Lord Real Estate is, what we stand for and how we work with buyers, sellers and investors.",
    "An about-us page for a real estate company in Akot, with its story, mission, values, leadership team placeholders, ways of working and client reviews.",
    phero("About Lord Real Estate", "A real estate firm from Akot, built on local knowledge, clear paperwork and honest advice.", [(None, "About us")], "villa:3") + """
<section class="band"><div class="wrap grid two">
  <div>
    <h2>Our story</h2>
    <p class="lead">Lord Real Estate was founded in Akot on a simple idea: buying or selling property should feel safe, clear and fair. We look after the biggest purchase most families ever make as if it were our own.</p>
    <p>We started by helping people in Akot buy homes and plots with clear titles and fair prices. Today we sell and lease homes, plots, shops and godowns across Akola district and in Amravati, and we build our own projects. What hasn't changed is how we work: the same advisor from the first call to the keys, and nothing promised that isn't written down.</p>
    <p class="small muted">Edit this story with your own history, founding year and milestones.</p>
  </div>
  <div class="mapbox" data-art="villa:27" style="aspect-ratio:20/13"></div>
</div></section>
<section class="band tint"><div class="wrap">
  <div class="grid">
    <div class="card"><h3>Our mission</h3><p class="muted">To make buying, selling and renting property simple, transparent and fair for every family and business we work with.</p></div>
    <div class="card"><h3>Our vision</h3><p class="muted">To be the most trusted name in real estate across Akola district, known for homes built well and deals done right.</p></div>
    <div class="card"><h3>Our promise</h3><p class="muted">Verified listings, written terms, no hidden charges and an advisor who answers the phone.</p></div>
  </div>
</div></section>
<section class="band"><div class="wrap">
  <div class="head"><div><h2>What we stand for</h2></div></div>
  <div class="grid four">
    <div><h3>Clarity</h3><p class="muted">Every fee, every clause and every timeline explained before you sign.</p></div>
    <div><h3>Integrity</h3><p class="muted">We list what we have checked, and we tell you when a property isn't right for you.</p></div>
    <div><h3>Quality</h3><p class="muted">Our projects use approved materials, inspected at every stage of construction.</p></div>
    <div><h3>Care</h3><p class="muted">We stay in touch after handover, for repairs, rentals or resale.</p></div>
  </div>
</div></section>
<section class="band tint"><div class="wrap">
  <div class="head"><div><h2>Leadership</h2><p class="muted">Add names, photos and short introductions for your leadership team.</p></div></div>
  <div class="grid four" id="leaderGrid"></div>
</div></section>
<section class="band navy"><div class="wrap">
  <div class="stats">
    <div class="stat"><b>1,200+</b><span>families helped</span></div><div class="stat"><b>6</b><span>projects</span></div><div class="stat"><b>3</b><span>offices</span></div><div class="stat"><b>40+</b><span>people on the team</span></div>
  </div>
  <p class="tagline" style="color:#9fb0cc">Sample figures. Replace with your own verified numbers.</p>
</div></section>
<section class="band"><div class="wrap">
  <div class="head"><div><h2>What clients say</h2><p class="muted">Sample reviews for this demo. Replace with real client reviews before going live.</p></div></div>
  <div class="grid" id="aboutQuotes"></div>
</div></section>
""")

# ---------------- CAREERS ----------------
PAGES["careers"] = page("careers", "Careers", "Open roles at Lord Real Estate in sales, projects, marketing and customer care.",
    "A careers page for a real estate company with reasons to join, benefits, open roles filtered by team and city, job details and an application form with a resume upload.",
    phero("Careers", "Help families and businesses make one of their biggest decisions well. We hire for character and train for the rest.", [("about.html", "Company"), (None, "Careers")], "office:17") + """
<section class="band"><div class="wrap">
  <div class="grid four">
    <div class="card"><h3>Learn on the job</h3><p class="muted">Training in sales, law, finance and construction from people who do it every day.</p></div>
    <div class="card"><h3>Fair incentives</h3><p class="muted">A clear incentive plan on top of a fixed salary, paid every quarter.</p></div>
    <div class="card"><h3>Health cover</h3><p class="muted">Medical insurance for you and your family from the first month.</p></div>
    <div class="card"><h3>Grow with us</h3><p class="muted">Most of our team leads started as advisors or site engineers.</p></div>
  </div>
</div></section>
<section class="band tint"><div class="wrap">
  <div class="head"><div><h2>Open roles</h2><p class="muted" id="jobCount"></p></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <label class="sr" for="jobDept">Team</label><select id="jobDept" style="width:auto"><option value="">All teams</option></select>
      <label class="sr" for="jobCity">City</label><select id="jobCity" style="width:auto"><option value="">All cities</option></select>
    </div></div>
  <div id="jobList"></div>
  <p class="tagline">Sample roles for this demo.</p>
</div></section>
<dialog id="applyDlg" aria-labelledby="applyTitle">
  <div class="dhead"><h2 id="applyTitle">Apply</h2><button class="iconbtn" type="button" id="applyClose" aria-label="Close">""" + ICON["close"] + """</button></div>
  <div class="dbody">
    <form id="applyForm">
      <div class="field"><label for="apRole">Role</label><select id="apRole" name="role"></select></div>
      <div class="row2">
        <div class="field"><label for="apName">Full name</label><input id="apName" name="name" autocomplete="name" data-rules="required"><div class="err"></div></div>
        <div class="field"><label for="apPhone">Mobile number</label><input id="apPhone" name="phone" type="tel" autocomplete="tel" data-rules="required phone"><div class="err"></div></div>
        <div class="field"><label for="apEmail">Email</label><input id="apEmail" name="email" type="email" autocomplete="email" data-rules="required email"><div class="err"></div></div>
        <div class="field"><label for="apExp">Years of experience</label><select id="apExp" name="exp"><option>Fresher</option><option>1 to 2</option><option>3 to 5</option><option>6 to 10</option><option>More than 10</option></select></div>
      </div>
      <div class="field"><label for="apLink">LinkedIn or portfolio link (optional)</label><input id="apLink" name="link" type="url" placeholder="https://" data-rules="url"><div class="err"></div></div>
      <div class="field"><label for="apCv">Resume</label><input id="apCv" name="cv" type="file" accept=".pdf,.doc,.docx,.rtf" data-rules="required doc" data-msg="Please attach your resume."><div class="hint">PDF or Word, up to 5 MB.</div><div class="err"></div></div>
      <div class="field"><label for="apNote">Why this role? (optional)</label><textarea id="apNote" name="note" rows="4"></textarea></div>
      <button class="btn" type="submit">Submit application</button>
    </form>
  </div>
</dialog>
""")

# ---------------- CONTACT ----------------
PAGES["contact"] = page("contact", "Contact us", "Call, email or visit Lord Real Estate offices in Akot, Akola and Amravati, or send an enquiry.",
    "A contact page for a real estate company with an enquiry form, office addresses and hours for each city, an illustrated map and answers to common questions.",
    phero("Contact us", "Tell us what you're looking for. An advisor will call you back within one working day.", [(None, "Contact")], "office:23") + f"""
<section class="band"><div class="wrap grid two" style="align-items:start">
  <div class="formcard">
    <h2 style="font-size:30px">Send an enquiry</h2>
    <form id="contactForm">
      <div class="row2">
        {field("ctName", "Full name", '<input id="ctName" name="name" autocomplete="name" data-rules="required">')}
        {field("ctPhone", "Mobile number", '<input id="ctPhone" name="phone" type="tel" autocomplete="tel" inputmode="tel" data-rules="required phone">')}
      </div>
      {field("ctEmail", "Email", '<input id="ctEmail" name="email" type="email" autocomplete="email" data-rules="required email">')}
      <div class="row2">
        {field("ctType", "I want to", '<select id="ctType" name="type"><option>Buy a home</option><option>Rent a home</option><option>Sell my property</option><option>Rent out my property</option><option>Lease or buy commercial space</option><option>Invest</option><option>Something else</option></select>')}
        {field("ctCity", "City", '<select id="ctCity" name="city"><option>Akot</option><option>Akola</option><option>Amravati</option></select>')}
      </div>
      {field("ctMsg", "Message", '<textarea id="ctMsg" name="message" rows="5" data-rules="required min:10" placeholder="Budget, preferred areas, size and when you plan to move"></textarea>')}
      <div class="field"><label class="check"><input type="checkbox" id="ctConsent" name="consent" data-rules="required" data-msg="Please agree so we can reply to you."> I agree to be contacted by phone, email or WhatsApp about my enquiry, as described in the <a href="privacy.html">privacy policy</a>.</label><div class="err"></div></div>
      <button class="btn" type="submit">Send enquiry</button>
    </form>
  </div>
  <div>
    <h2 style="font-size:30px">Our offices</h2>
    <div class="grid" id="officeGrid" style="grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr))"></div>
    <div class="mapbox" id="contactMap" style="margin-top:22px"></div>
    <p class="small muted" style="margin-top:8px">Illustrative map. Add a Google Maps embed with your real address when the site goes live.</p>
  </div>
</div></section>
<section class="band tint"><div class="wrap" style="max-width:860px"><h2>Common questions</h2><div id="contactFaq"></div></div></section>
""")

# ---------------- LIST PROPERTY ----------------
PAGES["list-property"] = page("list-property", "List your property", "List a home, plot or commercial space for sale or rent with Lord Real Estate in five short steps.",
    "A five-step form for owners to list a property for sale or rent: basics, details, photos, contact and a review screen, with progress shown at the top and the draft kept in the browser.",
    phero("List your property", "Sell or rent out your home, plot or shop in five short steps. We'll call to plan photos and a fair price.", [("properties.html", "Properties"), (None, "List your property")], "rowhouse:19") + f"""
<section class="band" style="padding-top:40px"><div class="wrap" style="max-width:860px">
  <ol class="wsteps" id="wSteps"><li class="on">Basics</li><li>Details</li><li>Photos</li><li>Contact</li><li>Review</li></ol>
  <form class="formcard" id="wizard" novalidate>
    <fieldset class="wstep" data-step="0" style="border:0;padding:0;margin:0">
      <legend class="sr">Basics</legend><h2 style="font-size:28px">What would you like to do?</h2>
      <div class="row2">
        {field("wIntent", "I want to", '<select id="wIntent" name="intent" data-rules="required"><option value="">Choose one</option><option value="sell">Sell</option><option value="rent">Rent out</option></select>')}
        {field("wType", "Property type", '<select id="wType" name="type" data-rules="required"><option value="">Choose one</option><option>Apartment</option><option>Villa or bungalow</option><option>Row house</option><option>Plot</option><option>Office</option><option>Shop or showroom</option><option>Warehouse</option><option>Agricultural land</option></select>')}
        {field("wCity", "City", '<select id="wCity" name="city" data-rules="required"><option value="">Choose one</option><option>Akot</option><option>Akola</option><option>Amravati</option><option>Other</option></select>')}
        {field("wLoc", "Locality", '<input id="wLoc" name="locality" data-rules="required" placeholder="For example, Mahesh Colony">')}
      </div>
    </fieldset>
    <fieldset class="wstep" data-step="1" hidden style="border:0;padding:0;margin:0">
      <legend class="sr">Details</legend><h2 style="font-size:28px">Tell us about it</h2>
      <div class="row2">
        <div class="field"><label for="wArea">Area</label><div style="display:flex;gap:8px"><input id="wArea" name="area" type="number" inputmode="decimal" min="0" step="any" data-rules="required number"><label class="sr" for="wUnit">Unit</label><select id="wUnit" name="unit" style="width:auto"><option>sq ft</option><option>acres</option><option>guntha</option><option>hectares</option></select></div><div class="hint">Use acres or guntha for agricultural land.</div><div class="err" aria-live="polite"></div></div>
        {field("wBeds", "Bedrooms", '<select id="wBeds" name="beds"><option>Not applicable</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5 or more</option></select>')}
        {field("wPrice", "Expected price or monthly rent, ₹", '<input id="wPrice" name="price" type="number" inputmode="numeric" min="1" data-rules="required number">')}
        {field("wFurn", "Furnishing", '<select id="wFurn" name="furnishing"><option>Not applicable</option><option>Unfurnished</option><option>Semi-furnished</option><option>Furnished</option></select>')}
        {field("wWater", "Water source, for farmland", '<select id="wWater" name="water"><option>Not applicable</option><option>Open well</option><option>Borewell</option><option>Canal</option><option>Drip irrigation</option><option>Rain-fed only</option></select>')}
        {field("wRecords", "Land records, for farmland", '<select id="wRecords" name="records"><option>Not applicable</option><option>7/12 and 8A in my name</option><option>Joint owners on the 7/12</option><option>Mutation entry pending</option><option>Not sure</option></select>')}
        {field("wAge", "Age of the property", '<select id="wAge" name="age"><option>Under construction</option><option>Under 2 years</option><option>2 to 5 years</option><option>5 to 10 years</option><option>Over 10 years</option></select>')}
        {field("wAvail", "Available from", '<input id="wAvail" name="available" type="date">')}
      </div>
      {field("wDesc", "Description", '<textarea id="wDesc" name="description" rows="4" data-rules="required min:20" placeholder="What makes it special: light, view, schools nearby, or for land, soil, crops and road access"></textarea>')}
    </fieldset>
    <fieldset class="wstep" data-step="2" hidden style="border:0;padding:0;margin:0">
      <legend class="sr">Photos</legend><h2 style="font-size:28px">Add photos</h2>
      <p class="muted">Add up to 10 photos. Daylight photos of every room work best. You can also skip this and we'll take professional photos for free.</p>
      {field("wPhotos", "Photos", '<input id="wPhotos" name="photos" type="file" accept="image/*" multiple>', "JPG or PNG, up to 10 files.")}
      <div class="previews" id="photoPrev"></div>
    </fieldset>
    <fieldset class="wstep" data-step="3" hidden style="border:0;padding:0;margin:0">
      <legend class="sr">Contact</legend><h2 style="font-size:28px">How can we reach you?</h2>
      <div class="row2">
        {field("wName", "Owner's name", '<input id="wName" name="name" autocomplete="name" data-rules="required">')}
        {field("wPhone", "Mobile number", '<input id="wPhone" name="phone" type="tel" autocomplete="tel" data-rules="required phone">')}
        {field("wEmail", "Email", '<input id="wEmail" name="email" type="email" autocomplete="email" data-rules="required email">')}
        {field("wTime", "Best time to call", '<select id="wTime" name="calltime"><option>Morning</option><option>Afternoon</option><option>Evening</option></select>')}
      </div>
      <div class="field"><label class="check"><input type="checkbox" id="wOwner" name="owner" data-rules="required" data-msg="Please confirm before continuing."> I own this property or have the owner's permission to list it.</label><div class="err"></div></div>
    </fieldset>
    <fieldset class="wstep" data-step="4" hidden style="border:0;padding:0;margin:0">
      <legend class="sr">Review</legend><h2 style="font-size:28px">Check your details</h2>
      <div id="wReview"></div>
    </fieldset>
    <div style="display:flex;justify-content:space-between;gap:10px;margin-top:20px;flex-wrap:wrap">
      <button class="btn alt" type="button" id="wBack" hidden>Back</button>
      <span></span>
      <button class="btn" type="button" id="wNext">Continue</button>
      <button class="btn" type="submit" id="wSubmit" hidden>Submit listing</button>
    </div>
    <div class="done" id="wDone" hidden></div>
  </form>
  <p class="small muted" style="margin-top:10px">Your draft is kept in this browser until you submit, so you can come back to it.</p>
</div></section>
""")


# ---------------- AGRICULTURAL LAND ----------------
PAGES["farmland"] = page("farmland", "Agricultural land", "Farmland and orchards for sale and lease around Akot, with a guide to buying agricultural land in Maharashtra and an area converter.",
    "An agricultural land page for a real estate company in Akot: farmland and orchard listings to buy or lease, the checks done on land records, an acres, guntha and hectare converter, a plain-language guide to buying farmland in Maharashtra and an enquiry form.",
    f"""
<section class="hero land"><div class="art" data-art="landscape:7"></div><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="properties.html">Properties</a> / Agricultural land</nav>
  <h1>Agricultural land around Akot</h1>
  <p>Farmland and orchards with water and road access, checked against the 7/12 and 8A records before we list them.</p>
  <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px"><a class="btn" href="#land">See land available</a><a class="btn ghost" href="#guide">Read the buying guide</a></p>
</div></section>
<section class="band" style="padding-top:40px" id="land"><div class="wrap">
  <div class="head"><div><h2>Land available now</h2><p class="muted">Sample listings. Replace them with your own.</p></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><div class="seg" id="farmSeg" role="group" aria-label="Buy or lease"><button type="button" data-v="buy" aria-pressed="true">Buy</button><button type="button" data-v="rent" aria-pressed="false">Lease</button></div><a class="btn alt sm" href="properties.html#farmland">Search with filters</a></div></div>
  <div class="grid" id="farmGrid"></div>
</div></section>
<section class="band tint"><div class="wrap">
  <h2>What we check before we list land</h2>
  <div class="grid four" style="margin-top:24px">
    <div class="card"><h3>Land records</h3><p class="muted">The 7/12 and 8A extracts and the mutation history, so the seller's name, survey number and area match.</p></div>
    <div class="card"><h3>Measurement</h3><p class="muted">Boundaries walked with the seller, and a measurement by the land records office or a licensed surveyor on request.</p></div>
    <div class="card"><h3>Water and power</h3><p class="muted">Wells, borewells, canal rights, drip lines and the farm power connection, seen on site.</p></div>
    <div class="card"><h3>Road access</h3><p class="muted">Whether the approach road is a recorded right of way, so you can always reach your land.</p></div>
  </div>
</div></section>
<section class="band" id="convert"><div class="wrap">
  <h2>Land area converter</h2>
  <p class="lead">Convert between acres, guntha, hectares, square feet and square metres. One acre is 40 guntha.</p>
  <div class="calc" style="margin-top:24px">
    <div class="formcard"><div class="row2">
      {field("cvVal", "Area", '<input id="cvVal" type="number" inputmode="decimal" min="0" step="any" value="5">')}
      {field("cvUnit", "Unit", '<select id="cvUnit"><option value="acre">Acres</option><option value="guntha">Guntha</option><option value="hectare">Hectares</option><option value="sqft">Square feet</option><option value="sqm">Square metres</option></select>')}
    </div></div>
    <div class="out" aria-live="polite"><div class="muted">Converting</div><div class="big" id="cvBig"></div><div class="lines" id="cvOut"></div></div>
  </div>
</div></section>
<section class="band tint" id="guide"><div class="wrap" style="max-width:860px">
  <h2>Buying agricultural land in Maharashtra</h2>
  <p class="lead">The basics in plain words. Open each heading to read more.</p>
  <div id="farmGuide"></div>
  <div class="card" style="margin-top:20px"><p style="margin:0"><b>Please verify before you buy.</b> This is general information, not legal advice. Land laws and procedures change, and every piece of land has its own history. Check the records and your eligibility with a lawyer and the local revenue office, the talathi or tehsil office, before you pay any advance.</p></div>
  <p style="margin-top:16px"><a class="link" href="article.html#agricultural-land-guide">Read the guide as an article</a></p>
</div></section>
<section class="band"><div class="wrap" style="max-width:860px">
  <div class="formcard"><h2 style="font-size:30px">Talk to our agricultural land desk</h2>
    <form id="farmForm">
      <div class="row2">
        {field("fmName", "Name", '<input id="fmName" name="name" autocomplete="name" data-rules="required">')}
        {field("fmPhone", "Mobile number", '<input id="fmPhone" name="phone" type="tel" autocomplete="tel" data-rules="required phone">')}
        {field("fmNeed", "I want to", '<select id="fmNeed" name="need"><option>Buy farmland</option><option>Sell my land</option><option>Lease out my land</option><option>Take land on lease</option><option>Get my land records checked</option></select>')}
        {field("fmAcres", "Area, acres (optional)", '<input id="fmAcres" name="acres" type="number" inputmode="decimal" min="0" step="any">')}
      </div>
      {field("fmMsg", "Village, taluka and anything else we should know", '<textarea id="fmMsg" name="message" rows="4"></textarea>')}
      <div class="field"><label class="check"><input type="checkbox" id="fmConsent" name="consent" data-rules="required" data-msg="Please agree so we can call you."> I agree to be contacted about my enquiry, as described in the <a href="privacy.html">privacy policy</a>.</label><div class="err"></div></div>
      <button class="btn" type="submit">Send enquiry</button>
    </form>
  </div>
</div></section>
""")


# ---------------- BROKER PORTAL ----------------
PAGES["trends"] = page("trends", "Property price trends", "Average property rates per square foot and farmland rates per acre in Akot, Akola and Amravati, with locality prices.",
    "A price trends page with city rate cards, line charts of home and farmland rates over five years, and a locality table, like a property portal's price insights page.",
    phero("Property price trends", "Average rates for homes and farmland in Akot, Akola and Amravati, and how each locality compares.", [(None, "Price trends")], "plot:9") + """
<section class="band" style="padding-top:40px"><div class="wrap">
  <p class="small muted">Sample figures for illustration. Replace them with your own market data before the site goes live.</p>
  <div class="grid" id="trendCards"></div>
</div></section>
<section class="band tint"><div class="wrap grid two">
  <div class="card"><h3>Homes: average rate per sq ft</h3><div class="chart" id="chartHome"></div></div>
  <div class="card"><h3>Farmland: average rate per acre</h3><div class="chart" id="chartFarm"></div></div>
</div></section>
<section class="band"><div class="wrap">
  <div class="head"><div><h2>Prices by locality</h2><p class="muted">Worked out from the homes for sale on this site, compared with the city average.</p></div></div>
  <div class="tablewrap"><table class="loctable"><thead><tr><th>Locality</th><th>City</th><th>Average per sq ft</th><th>Against city average</th><th>Listings</th></tr></thead><tbody id="locRows"></tbody></table></div>
</div></section>
""")

PAGES["broker"] = page("broker", "Broker login", "Partner brokers can log in, upload property photos and details, and track approval by Lord Real Estate.",
    "A broker portal for a real estate company: brokers register or log in, add and edit property listings with photos, and see whether each listing is waiting for review, live or sent back with a note. Like a partner dashboard on a property portal.",
    phero("Broker login and agent registration", "Registered agents and brokers can list properties on our website. Our team approves every agent and checks every listing before it goes live.", [("about.html", "Company"), (None, "Broker login")], "office:29") + """
<section class="band" style="padding-top:36px"><div class="wrap">
  <div id="modeBar" style="margin-bottom:20px"></div>
  <div id="authBox" class="formcard" style="max-width:760px" hidden></div>
  <div id="dash" hidden>
    <div class="head"><div><h2 id="dashHello">Your listings</h2><p class="muted" id="dashSub"></p></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="newListing">Add a listing</button><button class="btn alt" type="button" id="signOut">Sign out</button></div></div>
    <div class="acctnote" id="acctNote" hidden></div>
    <div class="formcard" id="docsCard" hidden style="margin-bottom:20px"></div>
    <div class="stats3" id="myStats"></div>
    <div id="myList"></div>
    <div class="card" style="margin-top:24px"><h3>How approval works</h3><p class="muted" style="margin:0">Each new listing, and every change to a live listing, goes to our team first. We check the details and photos, usually within one working day. If something needs fixing, you'll see our note here. Edit the listing and submit it again.</p></div>
  </div>
</div></section>
<dialog id="listingDlg" aria-labelledby="lfTitleH">
  <div class="dhead"><h2 id="lfTitleH">Add a listing</h2><button class="iconbtn" type="button" id="lfClose" aria-label="Close">""" + ICON["close"] + """</button></div>
  <div class="dbody">
    <p class="acctnote small" id="lfEditNote" hidden>This listing is live. Saving changes sends it back for review, and it stays off the site until our team approves it again.</p>
    <form id="listingForm">
      <input type="hidden" id="lfId">
      <div class="field"><label for="lfTitle">Listing title</label><input id="lfTitle" maxlength="120" placeholder="For example, 3 BHK house with garden in Gokul Colony" data-rules="required min:5"><div class="err"></div></div>
      <div class="row2">
        <div class="field"><label for="lfIntent">Listing for</label><select id="lfIntent"><option value="buy">Sale</option><option value="rent">Rent or lease</option></select></div>
        <div class="field"><label for="lfType">Property type</label><select id="lfType"><option value="apartment">Apartment</option><option value="villa">Villa or bungalow</option><option value="penthouse">Penthouse</option><option value="rowhouse">Row house</option><option value="plot">Plot</option><option value="farmland">Agricultural land</option><option value="office">Office space</option><option value="retail">Shop or showroom</option><option value="warehouse">Warehouse or godown</option></select></div>
        <div class="field"><label for="lfCity">City</label><select id="lfCity"><option value="akot">Akot</option><option value="akola">Akola</option><option value="amravati">Amravati</option></select></div>
        <div class="field"><label for="lfLocality">Locality or road</label><input id="lfLocality" maxlength="80" data-rules="required" placeholder="For example, Akola Road"><div class="err"></div></div>
        <div class="field"><label for="lfPrice">Price, ₹</label><input id="lfPrice" type="number" inputmode="numeric" min="1" data-rules="required number"><div class="err"></div></div>
        <div class="field notfarm"><label for="lfArea">Area, sq ft</label><input id="lfArea" type="number" inputmode="numeric" min="1" data-rules="required number"><div class="err"></div></div>
        <div class="field farmonly" hidden><label for="lfAcres">Area, acres</label><input id="lfAcres" type="number" inputmode="decimal" min="0" step="any"><div class="hint">One acre is 40 guntha.</div><div class="err"></div></div>
        <div class="field homeonly"><label for="lfBeds">Bedrooms</label><input id="lfBeds" type="number" inputmode="numeric" min="0" max="20" value="2"></div>
        <div class="field homeonly"><label for="lfBaths">Bathrooms</label><input id="lfBaths" type="number" inputmode="numeric" min="0" max="20" value="2"></div>
        <div class="field notfarm"><label for="lfStatus">Status</label><select id="lfStatus"><option value="ready">Ready to move</option><option value="construction">Under construction</option></select></div>
        <div class="field homeonly"><label for="lfFurn">Furnishing</label><select id="lfFurn"><option value="unfurnished">Unfurnished</option><option value="semi">Semi-furnished</option><option value="furnished">Furnished</option></select></div>
      </div>
      <div class="row2 farmonly" hidden>
        <div class="field"><label for="lfIrr">Water source</label><input id="lfIrr" maxlength="80" placeholder="For example, borewell and drip"></div>
        <div class="field"><label for="lfSoil">Soil</label><input id="lfSoil" maxlength="60" placeholder="For example, medium black soil"></div>
        <div class="field"><label for="lfCrops">Recent crops, separated by commas</label><input id="lfCrops" maxlength="120" placeholder="Cotton, soybean, tur"></div>
        <div class="field"><label for="lfRoad">Road access</label><input id="lfRoad" maxlength="80" placeholder="For example, tar road frontage"></div>
        <div class="field"><label for="lfRecords">Land records</label><input id="lfRecords" maxlength="120" placeholder="For example, 7/12 and 8A in owner's name"></div>
      </div>
      <div class="field"><label for="lfDesc">Description</label><textarea id="lfDesc" rows="4" maxlength="2000" data-rules="required min:30" placeholder="What a buyer should know: layout, light, nearby schools and markets, parking, or for land, soil, water and access"></textarea><div class="err"></div></div>
      <div class="field"><label for="lfAmen">Features, separated by commas</label><input id="lfAmen" maxlength="300" placeholder="Covered parking, power backup, garden"></div>
      <div class="field"><label for="lfPhotos">Photos</label><input id="lfPhotos" type="file" accept="image/jpeg,image/png,image/webp" multiple><div class="hint">Up to 10 photos, JPG, PNG or WebP. Large photos are resized before upload.</div><div class="small muted" id="lfPhotoCount"></div><div class="photogrid" id="lfPhotoList"></div></div>
      <div class="field"><label class="check"><input type="checkbox" id="lfConsent" data-rules="required" data-msg="Please confirm before submitting."> I have the owner's permission to list this property, the details are accurate, and I have the right to use these photos.</label><div class="err"></div></div>
      <button class="btn" type="submit" id="lfSubmit">Submit for approval</button> <span class="small" id="lfMsg" role="status" style="color:var(--red-ink)"></span>
    </form>
  </div>
</dialog>
""", portal=True)

PAGES["admin"] = page("admin", "Admin approvals", "Review and approve broker listings before they appear on the Lord Real Estate website.",
    "An admin approval dashboard for a real estate website: a review queue of broker listings with photos and details, approve or send back with a note, a filter for all listings, and broker account management.",
    phero("Listing approvals", "Review broker listings before they appear on the website, and manage broker accounts.", [("about.html", "Company"), (None, "Admin approvals")], "office:41") + """
<section class="band" style="padding-top:36px"><div class="wrap">
  <div id="modeBar" style="margin-bottom:20px"></div>
  <div id="authBox" class="formcard" style="max-width:640px" hidden></div>
  <div id="adminDash" hidden>
    <div class="head"><div><h2>Review and approve</h2><p class="muted">Approved listings appear in the property search straight away.</p></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn alt sm" type="button" id="resetDemo" hidden>Reset demo data</button><button class="btn alt sm" type="button" id="admSignOut">Sign out</button></div></div>
    <div class="tabs" role="tablist" id="admTabs" aria-label="Admin views" style="margin-bottom:18px">
      <button class="tab" role="tab" type="button" data-t="queue" aria-selected="true">Review queue<span id="qCount"></span></button>
      <button class="tab" role="tab" type="button" data-t="all" aria-selected="false">All listings</button>
      <button class="tab" role="tab" type="button" data-t="brokers" aria-selected="false">Brokers<span id="bCount"></span></button>
    </div>
    <div id="admFilterWrap" hidden style="margin-bottom:16px;max-width:280px"><label class="sr" for="admFilter">Show</label><select id="admFilter"><option value="">All statuses</option><option value="pending">Waiting for review</option><option value="approved">Live on the site</option><option value="rejected">Sent back</option></select></div>
    <div id="admOut"></div>
  </div>
</div></section>
<dialog id="docDlg" aria-labelledby="docTitle">
  <div class="dhead"><h2 id="docTitle">Documents</h2><button class="iconbtn" type="button" id="docClose" aria-label="Close">""" + ICON["close"] + """</button></div>
  <div class="dbody" id="docBody"></div>
</dialog>
<dialog id="rejectDlg" aria-labelledby="rjTitle">
  <div class="dhead"><h2 id="rjTitle">Send back with a note</h2></div>
  <div class="dbody"><form id="rjForm">
    <div class="field"><label for="rjNote">What should the broker change?</label><textarea id="rjNote" rows="4" maxlength="500" data-rules="required min:10" placeholder="For example, please add photos of every room and confirm the carpet area."></textarea><div class="hint">The broker sees this note in their portal.</div><div class="err"></div></div>
    <button class="btn" type="submit">Send back</button> <button class="btn alt" type="button" id="rjCancel">Cancel</button>
  </form></div>
</dialog>
""", portal=True)

# ---------------- LEGAL ----------------
LEGAL_NOTE = '<p class="small muted">Template text for this sample website. Have a lawyer review it before the site goes live.</p>'
PAGES["privacy"] = page("privacy", "Privacy policy", "How Lord Real Estate collects, uses and protects personal information.",
    "A privacy policy page for a real estate company website, explaining what information is collected through enquiry forms, how it is used and stored, and how people can ask for it to be corrected or deleted.",
    phero("Privacy policy", "How we collect, use and protect your information.", [(None, "Privacy policy")], "tower:2") + f"""
<section class="band"><div class="wrap article">{LEGAL_NOTE}
<h2>What we collect</h2><p>When you send an enquiry, book a visit, list a property or apply for a job, we collect the details you type in: usually your name, phone number, email address and what you are looking for. Job applicants also share a resume.</p>
<h2>How we use it</h2><p>We use your details to reply to you, arrange visits, prepare documents you ask for and, if you agree, send occasional updates. We don't sell your information.</p>
<h2>Who we share it with</h2><p>Only with people who help us serve you, such as a partner bank when you ask for loan help, or a lawyer for title checks, and only what they need.</p>
<h2>Saved properties</h2><p>Your shortlist, comparisons and saved searches stay in your own browser and are not sent to us.</p>
<h2>How long we keep it</h2><p>We keep enquiry records for as long as we need them to serve you or as the law requires, then delete them.</p>
<h2>Your choices</h2><p>You can ask us to show, correct or delete your information, or stop messages, at any time by contacting us.</p>
<h2>Contact</h2><p>Grievance officer (sample): {BRAND['email']}</p>
</div></section>""")
PAGES["terms"] = page("terms", "Terms of use", "Terms for using the Lord Real Estate website.",
    "A terms of use page for a real estate company website covering listing accuracy, calculators being estimates, intellectual property and governing law.",
    phero("Terms of use", "The ground rules for using this website.", [(None, "Terms of use")], "tower:6") + f"""
<section class="band"><div class="wrap article">{LEGAL_NOTE}
<h2>Listings</h2><p>We take care to check every listing, but prices, availability and details can change. Please confirm details with your advisor and in the documents before you decide.</p>
<h2>Calculators and estimates</h2><p>Calculator results and valuations are estimates for planning only. They are not loan offers, legal advice or formal valuations.</p>
<h2>Projects</h2><p>Images and plans of projects are artist's impressions. The approved plans registered with MahaRERA are the binding reference.</p>
<h2>Use of content</h2><p>Text, logos and images on this website belong to {BRAND['name']} and may not be copied without permission.</p>
<h2>Governing law</h2><p>These terms are governed by the laws of India, with courts in Akola district, Maharashtra having jurisdiction.</p>
</div></section>""")

PAGES["404"] = page("404", "Page not found", "This page could not be found.",
    "A page-not-found message for a real estate website with links back to the home page and property search.",
    """<section class="band center"><div class="wrap"><h1>We couldn't find that page</h1><p class="lead">It may have moved, or the link may be mistyped.</p>
<p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="index.html">Go to the home page</a><a class="btn alt" href="properties.html">Search properties</a></p></div></section>""")

os.makedirs(SITE, exist_ok=True)
for name, html in PAGES.items():
    with open(os.path.join(SITE, f"{name}.html"), "w") as f:
        f.write(html)
print("built", len(PAGES), "pages")
