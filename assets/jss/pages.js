/* Lord Real Estate — page behaviour. Each page's <body data-page> picks its init below. */
{
  const { $, $$, esc, inr, num, full } = KE;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    key: '<path d="M15 7a4 4 0 1 1-3.9 4.9L4 19v-3h3v-3h3l1.1-1.1A4 4 0 0 1 15 7z"/>',
    tag: '<path d="M3 12V4h8l9 9-8 8-9-9zM7.5 8.5h.01"/>',
    door: '<path d="M6 21V4h12v17M3 21h18M14 12h.01"/>',
    tool: '<path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 0-2-2z"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
    doc: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
    globe: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    building: '<path d="M5 21V4h10v17M15 9h4v12M8 8h4M8 12h4M8 16h4M3 21h18"/>',
    leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15H5zM5 19l8-8"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.key}</svg>`;

  const budgets = {
    buy: [0, 1000000, 1500000, 2500000, 4000000, 6000000, 8000000, 10000000, 15000000, 25000000, 50000000],
    rent: [0, 10000, 15000, 25000, 40000, 75000, 150000, 300000]
  };

  const artCard = a => `<article class="pcard">
    <div class="pic">${KE.art(a.cat === "Land" ? "farmland" : ["tower", "villa", "office", "plot", "rowhouse", "retail"][KE.articles.indexOf(a) % 6], 300 + KE.articles.indexOf(a) * 17, { label: "", crop: "cotton" })}<div class="badge"><span>${esc(a.cat)}</span></div></div>
    <div class="body"><div class="small muted">${KE.date(a.date)} · ${a.mins} min read</div><h3><a href="article.html#${a.slug}">${esc(a.title)}</a></h3><p class="muted small" style="margin:0">${esc(a.lead)}</p></div></article>`;

  const projCard = p => `<article class="pcard proj">
    <div class="pic">${KE.art(p.kind, p.seed, { label: esc(p.name) })}<div class="badge"><span class="${p.status === "ongoing" ? "hot" : ""}">${{ ongoing: "Under construction", completed: "Completed", upcoming: "Launching soon" }[p.status]}</span></div></div>
    <div class="body"><h3><a href="projects.html#${p.slug}" data-proj="${p.slug}">${esc(p.name)}</a></h3>
      <div class="loc">${esc(p.locality)}, ${KE.cityName(p.city)}</div>
      <div><b>${esc(p.configs)}</b> · from <b>${inr(p.from)}</b></div>
      ${p.status === "upcoming" ? `<div class="meta"><span>${esc(p.possession)}</span></div>` : `<div class="meta"><span>Construction ${p.progress}%</span><span>${esc(p.possession)}</span></div><div class="bar" role="img" aria-label="${p.progress}% complete"><i style="width:${p.progress}%"></i></div>`}
    </div></article>`;

  const quoteCard = q => `<figure class="quote" style="margin:0"><p>“${esc(q.text)}”</p><span>${esc(q.who)} · sample review</span></figure>`;
  const faqs = list => list.map(([q, a]) => `<details class="acc"><summary>${esc(q)}</summary><div>${esc(a)}</div></details>`).join("");

  /* ---------- HOME ---------- */
  function home() {
    let intent = "buy";
    const fillBudget = () => {
      const k = intent === "rent" ? "rent" : "buy";
      $("#hsBudget").innerHTML = `<option value="">Any budget</option>` + budgets[k].slice(1).map(v => `<option value="${v}">Up to ${inr(v)}${k === "rent" ? " a month" : ""}</option>`).join("");
    };
    $$("#heroTabs .tab").forEach(t => t.addEventListener("click", () => {
      intent = t.dataset.intent;
      $$("#heroTabs .tab").forEach(x => x.setAttribute("aria-selected", x === t));
      const ty = $("#hsType");
      if (intent === "commercial" && !KE.commercialTypes.includes(ty.value)) ty.value = "office";
      if (intent !== "commercial" && KE.commercialTypes.includes(ty.value)) ty.value = "";
      if (intent === "plots") ty.value = "plot";
      if (intent === "farmland") ty.value = "farmland";
      if (["buy", "rent"].includes(intent) && ["plot", "farmland"].includes(ty.value)) ty.value = "";
      $("#hsTypeWrap").hidden = intent === "projects";
      $("#hsBudgetWrap").hidden = intent === "projects";
      fillBudget();
    }));
    fillBudget();
    $("#heroSearch").addEventListener("submit", e => {
      e.preventDefault();
      if (intent === "projects") { location.href = "projects.html"; return; }
      const f = { intent: ["buy", "rent"].includes(intent) ? intent : intent === "plots" ? "buy" : "", city: $("#hsCity").value, type: $("#hsType").value, max: $("#hsBudget").value, q: $("#hsQ").value.trim() };
      if (intent === "commercial") { KE.store.sset("ab-search", f); location.href = "commercial.html"; return; }
      KE.store.sset("ab-search", f);
      location.href = "properties.html";
    });

    $("#featRail").innerHTML = KE.properties.filter(p => p.featured).map(KE.card).join("");
    KE.rail($("#featRail"), $("#featPrev"), $("#featNext"));

    $("#cityGrid").innerHTML = Object.entries(KE.cities).map(([k, c], i) => {
      const n = KE.properties.filter(p => p.city === k).length;
      return `<a class="city" href="properties.html#${k}">${KE.art(["tower", "villa", "rowhouse", "office"][i], 900 + i * 13, { sky: [2, 1, 0, 3][i], label: "" })}<span class="cap"><b>${c.name}</b>${n} properties</span></a>`;
    }).join("");

    $("#homeProjects").innerHTML = KE.projects.slice(0, 3).map(projCard).join("");
    // explore by type, with live counts
    const tiles = [["apartment", "Flats and apartments", "building"], ["villa", "Villas and bungalows", "door"], ["plot", "Residential plots", "tag"], ["farmland", "Agricultural land", "leaf"], ["retail", "Shops and showrooms", "bank"], ["office", "Offices", "doc"]];
    $("#typeGrid").innerHTML = tiles.map(([k, l, ic]) => {
      const n = KE.properties.filter(p => p.type === k).length;
      return `<a class="ttile" href="properties.html#${k}"><span class="ic">${icon(ic)}</span><b>${l}</b><span class="muted small">${n} ${n === 1 ? "listing" : "listings"}</span></a>`;
    }).join("");
    // trust figures worked out from the listings on the site
    const P = KE.properties, acres = P.filter(p => p.farm).reduce((a, p) => a + p.farm.acres, 0);
    $("#statsBand").innerHTML = [[P.length, "properties listed"], [P.filter(p => p.verified).length, "visited and verified"], [Object.keys(KE.cities).length, "cities covered"], [acres, "acres of farmland"]]
      .map(([v, l]) => `<div><b>${num(v)}</b><span>${l}</span></div>`).join("");
    $("#homeFarms").innerHTML = KE.properties.filter(p => p.type === "farmland" && p.intent === "buy").slice(0, 3).map(KE.card).join("");
    $("#homeServices").innerHTML = KE.services.slice(0, 4).map(s => `<a class="card" href="services.html#${s.id}" style="text-decoration:none"><div class="ic">${icon(s.icon)}</div><h3>${esc(s.name)}</h3><p class="muted" style="margin:0">${esc(s.text)}</p></a>`).join("");
    $("#quoteRail").innerHTML = KE.testimonials.map(quoteCard).join("");
    KE.rail($("#quoteRail"), $("#qPrev"), $("#qNext"));
    $("#homeArticles").innerHTML = KE.articles.slice(0, 3).map(artCard).join("");

    const q = () => {
      const P = +$("#qeAmt").value, r = +$("#qeRate").value, y = +$("#qeYears").value, m = KE.emi(P, r, y);
      $("#qeAmtV").textContent = inr(P); $("#qeRateV").textContent = r.toFixed(2) + "%"; $("#qeYearsV").textContent = y + " years";
      $("#qeOut").textContent = full(m); $("#qeInt").textContent = inr(m * y * 12 - P); $("#qeTot").textContent = inr(m * y * 12);
    };
    ["#qeAmt", "#qeRate", "#qeYears"].forEach(s => $(s).addEventListener("input", q)); q();
  }

  /* ---------- PROPERTIES ---------- */
  function properties() {
    const st = { intent: "", city: "", type: "", beds: 0, acres: "", min: "", max: "", status: "", furn: "", by: "", q: "", sort: "new", view: "grid", page: 1, mapCity: "akot" };
    const per = 9;
    // incoming: home search (session), then hash
    const incoming = KE.store.sget("ab-search", null);
    if (incoming) { Object.assign(st, incoming); KE.store.sset("ab-search", null); try { sessionStorage.removeItem("ab-search"); } catch { } }
    const fromHash = () => {
      // a hash can combine words, for example #buy-akot-apartment-2bhk or #plot-akola
      location.hash.slice(1).toLowerCase().split("-").forEach(h => {
        if (h === "buy" || h === "rent") st.intent = h;
        else if (KE.cities[h]) { st.city = h; st.mapCity = h; }
        else if (KE.types[h]) st.type = h;
        else if (/^[1-4]bhk$/.test(h)) st.beds = +h[0];
        else if (h === "owner" || h === "broker" || h === "lord") st.by = h;
        else if (h === "ready" || h === "construction") st.status = h;
      });
    };
    fromHash();
    const saved = KE.store.get("ab-view", null);
    if (saved) st.view = saved;

    const fillBudgets = () => {
      const k = st.intent === "rent" ? "rent" : "buy", list = budgets[k];
      const opts = (lbl) => `<option value="">${lbl}</option>` + list.slice(1).map(v => `<option value="${v}">${inr(v)}${k === "rent" ? " / mo" : ""}</option>`).join("");
      $("#fMin").innerHTML = opts("No min"); $("#fMax").innerHTML = opts("No max");
      $("#fMin").value = list.includes(+st.min) ? st.min : ""; $("#fMax").value = list.includes(+st.max) ? st.max : "";
      if (!$("#fMax").value && st.max) { $("#fMax").insertAdjacentHTML("beforeend", `<option value="${st.max}">${inr(st.max)}</option>`); $("#fMax").value = st.max; }
    };
    const toForm = () => {
      $$("#fIntent button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st.intent));
      $("#fCity").value = st.city; $("#fType").value = st.type; $("#fAcres").value = st.acres; $("#acresField").hidden = st.type !== "farmland"; $("#fStatus").value = st.status; $("#fFurn").value = st.furn; $("#fBy").value = st.by; $("#fQ").value = st.q; $("#sort").value = st.sort;
      $$("#fBeds .chip").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === +st.beds));
      $$("#viewSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st.view));
      fillBudgets();
    };
    const match = p => (!st.intent || p.intent === st.intent) && (!st.city || p.city === st.city) && (!st.type || p.type === st.type)
      && (!+st.beds || p.beds >= +st.beds) && (!+st.acres || (p.farm && p.farm.acres >= +st.acres)) && (!st.min || p.price >= +st.min) && (!st.max || p.price <= +st.max)
      && (!st.status || p.status === st.status) && (!st.furn || p.furnishing === st.furn) && (!st.by || (p.postedBy || "lord") === st.by)
      && (!st.q || `${p.title} ${p.locality} ${KE.cityName(p.city)} ${KE.types[p.type]} ${p.amenities.join(" ")} ${p.farm ? p.farm.crops.join(" ") + " " + p.farm.irrigation + " farm agricultural" : ""}`.toLowerCase().includes(st.q.toLowerCase()));
    const sorters = { new: (a, b) => b.listed - a.listed, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, area: (a, b) => b.area - a.area, sqft: (a, b) => (a.intent === "rent" || !!a.farm) - (b.intent === "rent" || !!b.farm) || a.price / a.area - b.price / b.area };

    const chipList = () => {
      const c = [];
      if (st.intent) c.push(["intent", st.intent === "buy" ? "For sale" : "For rent"]);
      if (st.city) c.push(["city", KE.cityName(st.city)]);
      if (st.type) c.push(["type", KE.types[st.type]]);
      if (+st.beds) c.push(["beds", st.beds + "+ BHK"]);
      if (+st.acres) c.push(["acres", st.acres + "+ acres"]);
      if (st.min) c.push(["min", "From " + inr(st.min)]);
      if (st.max) c.push(["max", "Up to " + inr(st.max)]);
      if (st.status) c.push(["status", st.status === "ready" ? "Ready to move" : "Under construction"]);
      if (st.furn) c.push(["furn", { furnished: "Furnished", semi: "Semi-furnished", unfurnished: "Unfurnished" }[st.furn]]);
      if (st.by) c.push(["by", "Posted by " + { lord: "Lord advisor", owner: "owner", broker: "partner broker" }[st.by]]);
      if (st.q) c.push(["q", `“${st.q}”`]);
      return c;
    };
    const chips = () => {
      const c = chipList();
      $("#activeChips").innerHTML = c.map(([k, l]) => `<button class="chip on" type="button" data-k="${k}" aria-label="Remove filter ${esc(l)}">${esc(l)} <span class="x" aria-hidden="true">×</span></button>`).join("") + (c.length ? `<button class="chip" type="button" data-k="all">Clear all</button>` : "");
    };

    const render = () => {
      const list = KE.properties.filter(match).sort(sorters[st.sort]);
      $("#resultCount").textContent = `${list.length} ${list.length === 1 ? "property" : "properties"}`;
      chips();
      const res = $("#results"), mw = $("#mapWrap"), pager = $("#pager");
      res.className = st.view === "list" ? "grid list" : "grid";
      res.style.gridTemplateColumns = st.view === "list" ? "1fr" : "";
      if (st.view === "map") {
        res.hidden = true; pager.innerHTML = ""; mw.hidden = false;
        const cities = Object.keys(KE.cities).filter(k => list.some(p => p.city === k));
        if (!cities.includes(st.mapCity)) st.mapCity = cities[0] || "akot";
        $("#mapCities").innerHTML = cities.map(k => `<button class="chip" type="button" data-city="${k}" aria-pressed="${k === st.mapCity}">${KE.cityName(k)} (${list.filter(p => p.city === k).length})</button>`).join("");
        $("#mapBox").innerHTML = list.length ? KE.cityMap(KE.cityName(st.mapCity), list.filter(p => p.city === st.mapCity)) : "";
        if (!list.length) $("#mapBox").innerHTML = `<div class="empty"><h3>No properties match</h3></div>`;
        return;
      }
      res.hidden = false; mw.hidden = true;
      const pages = Math.max(1, Math.ceil(list.length / per));
      st.page = Math.min(st.page, pages);
      res.innerHTML = list.length ? list.slice((st.page - 1) * per, st.page * per).map(KE.card).join("")
        : `<div class="empty" style="grid-column:1/-1"><h3>No properties match these filters</h3><p class="muted">Try a wider budget or another city, or ask us to look for you.</p><p><button class="btn alt" type="button" id="emptyReset">Clear filters</button> <a class="btn" href="contact.html">Ask an advisor</a></p></div>`;
      pager.innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button type="button" data-p="${i + 1}" aria-current="${i + 1 === st.page}" aria-label="Page ${i + 1}">${i + 1}</button>`).join("") : "";
      $("#emptyReset")?.addEventListener("click", reset);
    };
    const reset = () => { Object.assign(st, { intent: "", city: "", type: "", beds: 0, acres: "", min: "", max: "", status: "", furn: "", by: "", q: "", page: 1 }); toForm(); render(); };
    const update = () => { st.page = 1; render(); };

    $$("#fIntent button").forEach(b => b.addEventListener("click", () => { st.intent = b.dataset.v; st.min = st.max = ""; toForm(); update(); }));
    $$("#fBeds .chip").forEach(b => b.addEventListener("click", () => { st.beds = +b.dataset.v; toForm(); update(); }));
    [["#fCity", "city"], ["#fType", "type"], ["#fAcres", "acres"], ["#fMin", "min"], ["#fMax", "max"], ["#fStatus", "status"], ["#fFurn", "furn"], ["#fBy", "by"], ["#sort", "sort"]].forEach(([s, k]) => $(s).addEventListener("change", e => { st[k] = e.target.value; if (k === "city" && st.city) st.mapCity = st.city; if (k === "type") { if (st.type !== "farmland") st.acres = ""; toForm(); } update(); }));
    let qt; $("#fQ").addEventListener("input", e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value.trim(); update(); }, 200); });
    $("#filterForm").addEventListener("submit", e => e.preventDefault());
    $("#fReset").addEventListener("click", reset);
    $$("#viewSeg button").forEach(b => b.addEventListener("click", () => { st.view = b.dataset.v; KE.store.set("ab-view", st.view); toForm(); render(); }));
    $("#activeChips").addEventListener("click", e => {
      const b = e.target.closest("[data-k]"); if (!b) return;
      const k = b.dataset.k;
      if (k === "all") return reset();
      st[k] = k === "beds" ? 0 : ""; if (k === "type") st.acres = ""; toForm(); update();
    });
    $("#pager").addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (!b) return; st.page = +b.dataset.p; render(); $("#results").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); });
    $("#mapCities").addEventListener("click", e => { const b = e.target.closest("[data-city]"); if (!b) return; st.mapCity = b.dataset.city; render(); });
    const fl = $("#filters");
    $("#openFilters").addEventListener("click", () => { fl.classList.add("open"); $("#closeFilters").focus(); });
    $("#closeFilters").addEventListener("click", () => fl.classList.remove("open"));
    $("#fApply").addEventListener("click", () => fl.classList.remove("open"));
    $("#saveSearch").addEventListener("click", () => {
      const s = KE.store.get("ab-searches", []);
      const keep = { intent: st.intent, city: st.city, type: st.type, beds: st.beds, acres: st.acres, min: st.min, max: st.max, status: st.status, furn: st.furn, by: st.by, q: st.q };
      const label = chipList().map(c => c[1]).join(", ") || "All properties";
      s.unshift({ label, f: keep, at: Date.now() });
      KE.store.set("ab-searches", s.slice(0, 10));
      KE.toast("Search saved. Find it under Saved.");
    });
    addEventListener("hashchange", () => { reset(); fromHash(); toForm(); render(); });
    toForm(); render();
  }

  /* ---------- PROPERTY DETAIL ---------- */
  function property() {
    const id = location.hash.slice(1);
    const p = KE.byId(id) || null;
    const main = $("#detailMain");
    if (!p) {
      main.innerHTML = `<div class="empty"><h2>We couldn't find that property</h2><p class="muted">It may have been sold or rented out.</p><a class="btn" href="properties.html">Browse all properties</a></div>`;
      $("#aside").hidden = true; return;
    }
    document.title = `${p.title}, ${p.locality} | ${KE.brand.name}`;
    $("#crumbTitle").textContent = p.title;
    KE.recent(p.id);
    const slides = [
      ...(p.photos && p.photos.length ? p.photos.map((u, i) => [`Photo ${i + 1}`, `<img src="${esc(u)}" alt="Photo ${i + 1} of ${esc(p.title)}">`]) : [[p.farm ? "The land" : "Exterior", KE.pic(p, p.farm ? "View of the land" : "Exterior view")]]),
      ...(p.photos && p.photos.length ? [] : p.farm ? [["Fields", KE.art("farmland", p.seed + 5, { label: "Fields", crop: KE.crop(p) })], ["Water source", KE.art("farmland", p.seed + 9, { label: "Water source and farm hut", crop: "" })]] : p.beds ? [["Living room", KE.room("living", p.seed, "Living room")], ["Kitchen", KE.room("kitchen", p.seed, "Kitchen")], ["Bedroom", KE.room("bedroom", p.seed, "Bedroom")]] : [["Another view", KE.art(p.type, p.seed + 3, { label: "Another view" })], ["Surroundings", KE.art(p.type, p.seed + 11, { label: "Surroundings" })]]),
      p.farm ? ["Land sketch", KE.farmPlan(p, "Sketch of the land")] : ["Floor plan", KE.plan(p.beds, "Floor plan")]
    ];
    const ag = KE.agent(p.agent);
    const cityRate = KE.cities[p.city].rate;
    const nearby = (p.farm ? [["Village", 1.2], ["Akot town", 9], ["Market yard (APMC)", 10], ["Tar road", 0.4], ["Nearest bank", 6]] : [["School", 0.8], ["Hospital", 1.6], ["Market", 0.6], ["Bus or railway station", 3.2], ["Highway", 4.5]]).map(([n, d], i) => [n, (d * (0.6 + ((p.seed >> i) % 7) / 10)).toFixed(1)]);
    const facts = p.farm ? [
      ["Type", "Agricultural land"], ["Area", `${p.farm.acres} acres (${p.farm.acres * 40} guntha)`], p.intent === "buy" ? ["Price per acre", inr(p.price / p.farm.acres)] : ["Lease", "One crop year"],
      ["Water", p.farm.irrigation], ["Soil", p.farm.soil], ["Recent crops", p.farm.crops.join(", ")], ["Road access", p.farm.road], ["Power", p.farm.power], ["Land records", p.farm.records]
    ] : [
      ["Type", KE.types[p.type]], p.beds ? ["Bedrooms", p.beds + " BHK"] : null, p.baths ? ["Bathrooms", p.baths] : null,
      ["Carpet area", num(p.area) + " sq ft"], p.intent === "buy" ? ["Price per sq ft", "₹" + num(p.price / p.area)] : null,
      ["Status", p.status === "ready" ? "Ready to move" : "Under construction"], ["Possession", p.possession],
      ["Furnishing", { furnished: "Furnished", semi: "Semi-furnished", unfurnished: "Unfurnished" }[p.furnishing]],
      ["Floor", p.floor], ["Facing", p.facing], ["Parking", p.parking ? p.parking + (p.parking > 1 ? " spaces" : " space") : "None"], ["Age", p.age]
    ].filter(Boolean);
    const gst = p.status === "construction" && p.intent === "buy" ? 5 : 0;
    const stampDefault = p.farm ? 5 : 6;
    main.innerHTML = `
      <div class="gallery">
        <div class="track" id="track" tabindex="0" aria-label="Photo gallery, use arrow keys">${slides.map(s => `<div role="group" aria-label="${s[0]}">${s[1]}</div>`).join("")}</div>
        <button class="gnav prev" type="button" id="gPrev" aria-label="Previous photo">‹</button><button class="gnav next" type="button" id="gNext" aria-label="Next photo">›</button>
      </div>
      <div class="thumbs" id="thumbs">${slides.map((s, i) => `<button type="button" aria-label="Show ${s[0]}" aria-current="${!i}">${s[1]}</button>`).join("")}</div>
      <p class="small muted" style="margin-top:6px">${p.photos && p.photos.length ? "Photos supplied by the listing broker and reviewed by our team." : "Illustrations for this sample listing. Real photos go here."}</p>
      <div style="margin-top:20px"><div class="chips">${[p.intent === "rent" ? "For rent" : "For sale", p.verified ? "Verified by Lord" : "", "Posted by " + KE.postedLabel(p).toLowerCase().replace("lord advisor", "a Lord advisor"), p.featured ? "Featured" : "", p.rera ? "RERA registered" : ""].filter(Boolean).map(t => `<span class="chip">${t}</span>`).join("")}</div>
        <h1 style="font-size:clamp(28px,4vw,42px);margin-top:14px">${esc(p.title)}</h1>
        <div class="loc" style="font-size:16px">${esc(p.locality)}, ${KE.cityName(p.city)}</div></div>
      <div class="facts">${facts.map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div>
      <div class="sect"><h2>About this property</h2><p>${esc(p.desc)}</p><p class="muted">Located in ${esc(p.locality)}, one of ${KE.cityName(p.city)}'s ${["most sought-after", "well-connected", "fast-growing", "established"][p.seed % 4]} neighbourhoods. ${p.rera ? `${esc(p.rera)}. Check the registration on the MahaRERA website.` : ""}</p></div>
      <div class="sect"><h2>Amenities</h2><ul class="amen">${p.amenities.map(a => `<li>${esc(a)}</li>`).join("")}</ul></div>
      <div class="sect"><h2>Location</h2><div class="mapbox">${KE.cityMap(KE.cityName(p.city), KE.properties.filter(x => x.city === p.city), p.id)}</div>
        <table style="margin-top:14px"><thead><tr><th>Nearby</th><th class="num">Distance</th></tr></thead><tbody>${nearby.map(([n, d]) => `<tr><td>${n}</td><td class="num">${d} km</td></tr>`).join("")}</tbody></table>
        <p class="small muted">Sample distances. Replace with real ones.</p></div>
      ${p.intent === "buy" ? `<div class="sect"><h2>Indicative cost sheet</h2>
        <div class="row2"><div class="field"><label for="csStamp">Stamp duty, %</label><input id="csStamp" type="number" inputmode="decimal" step="0.5" min="0" value="${stampDefault}"></div><div class="field"><label for="csGst">GST, %</label><input id="csGst" type="number" inputmode="decimal" step="1" min="0" value="${gst}"></div></div>
        <table id="costTable"></table>
        <p class="small muted">Estimate only. Registration fee assumed at 1%, capped at ₹30,000. Confirm current rates with your lawyer.</p></div>
        ${p.farm ? `<div class="sect"><h2>Before you buy farmland</h2><p>Agricultural land in Maharashtra can generally be bought only by an agriculturist, and the 7/12 and 8A records must match the sale papers. Our <a class="link" href="farmland.html#guide">agricultural land guide</a> explains the checks. Banks lend for land purchase under separate farm loan schemes, so ask your bank about eligibility.</p></div>` : `<div class="sect"><h2>EMI estimate</h2>
        <div class="row2"><div class="field"><label for="dDown">Down payment, %</label><input id="dDown" type="number" inputmode="numeric" min="0" max="100" value="20"></div><div class="field"><label for="dRate">Interest rate, %</label><input id="dRate" type="number" inputmode="decimal" step="0.05" min="1" value="8.5"></div><div class="field"><label for="dYears">Tenure, years</label><input id="dYears" type="number" inputmode="numeric" min="1" max="30" value="20"></div></div>
        <div class="out"><div class="muted">Estimated monthly EMI</div><div class="big" id="dEmi"></div><div class="muted" id="dLoan"></div></div></div>`}` : ""}
      <div class="sect"><h2>Market snapshot</h2>
        ${p.farm ? `<p class="muted">Sample average farmland rate around ${KE.cityName(p.city)}: ${inr(KE.cities[p.city].farmRate)} per acre.${p.intent === "buy" ? ` This land: ${inr(p.price / p.farm.acres)} per acre.` : ""}</p>` : `<p class="muted">Sample average rate in ${KE.cityName(p.city)}: ₹${num(cityRate)} per sq ft.</p>`}
        ${p.intent === "buy" && !p.farm ? `<div class="bar" style="height:14px"><i style="width:${Math.min(100, (p.price / p.area) / (cityRate * 2) * 100)}%"></i></div><p class="small muted" style="margin-top:6px">This home: ₹${num(p.price / p.area)} per sq ft, ${p.price / p.area > cityRate ? Math.round((p.price / p.area / cityRate - 1) * 100) + "% above" : Math.round((1 - p.price / p.area / cityRate) * 100) + "% below"} the city average.</p>` : ""}
      </div>`;

    // gallery
    const track = $("#track"), thumbs = $$("#thumbs button");
    const go = i => { i = (i + slides.length) % slides.length; track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? "auto" : "smooth" }); };
    const cur = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    $("#gPrev").onclick = () => go(cur() - 1); $("#gNext").onclick = () => go(cur() + 1);
    thumbs.forEach((b, i) => b.onclick = () => go(i));
    track.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); go(cur() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(cur() - 1); } });
    track.addEventListener("scroll", () => { const c = cur(); thumbs.forEach((b, i) => b.setAttribute("aria-current", i === c)); }, { passive: true });

    // price card
    $("#priceCard").innerHTML = `<div class="price" style="font-size:32px">${KE.priceLabel(p)}</div>
      <div class="muted small">${p.farm ? (p.intent === "buy" ? inr(p.price / p.farm.acres) + " per acre · " : "Yearly lease · ") + p.farm.acres + " acres" : (p.intent === "buy" ? "₹" + num(p.price / p.area) + " per sq ft · " : "Deposit usually 2 to 3 months · ") + num(p.area) + " sq ft carpet"}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px">
        <button class="btn alt sm fav-detail" type="button" id="dFav"></button>
        <button class="btn alt sm" type="button" id="dCmp"></button>
        <button class="btn alt sm" type="button" id="dShare">Copy link</button>
        <a class="btn sm" href="#visit">Book a visit</a>
      </div>`;
    const favLbl = () => $("#dFav").textContent = KE.isFav(p.id) ? "Saved" : "Save";
    const cmpLbl = () => $("#dCmp").textContent = KE.cmp().includes(p.id) ? "In compare" : "Compare";
    favLbl(); cmpLbl();
    $("#dFav").onclick = () => { KE.toggleFav(p.id); favLbl(); };
    $("#dCmp").onclick = () => { KE.toggleCmp(p.id); cmpLbl(); };
    $("#dShare").onclick = () => KE.copy(location.href);

    if (p.broker) $("#agentCard").innerHTML = `<div class="agent"><div class="avatar">${esc(p.broker.name.split(" ").map(w => w[0] || "").slice(0, 2).join(""))}</div><div><b>Listed by ${esc(p.broker.name)}</b><div class="small muted">${esc(p.broker.agency || "Partner broker")}</div><div class="small muted">Checked and approved by ${esc(KE.brand.name)}</div></div></div>
      <p class="small" style="margin:14px 0 0">Phone (sample): ${esc(KE.brand.phone)}<br>Email (sample): ${esc(KE.brand.email)}</p>`;
    else $("#agentCard").innerHTML = `<div class="agent"><div class="avatar">${esc(ag.name.split(" ").map(w => w[0]).slice(0, 2).join(""))}</div><div><b>${esc(ag.name)}</b><div class="small muted">${esc(ag.role)}</div><div class="small muted">Speaks ${esc(ag.langs)}</div></div></div>
      <p class="small" style="margin:14px 0 0">Phone (sample): ${esc(KE.brand.phone)}<br>Email (sample): ${esc(KE.brand.email)}</p>`;
    $("#vDate").min = KE.today();
    KE.form($("#visitForm"), d => `Thank you, ${esc(d.name)}. We've noted your request to see ${esc(p.title)} on ${KE.date(d.date)}, ${esc(d.slot).toLowerCase()} (${esc(d.mode).toLowerCase()}). An advisor will call to confirm.`);

    // cost sheet and EMI
    if (p.intent === "buy") {
      const cost = () => {
        const s = +$("#csStamp").value || 0, g = +$("#csGst").value || 0;
        const rows = [["Agreement value", p.price], ["Stamp duty", p.price * s / 100], ["Registration fee", Math.min(p.price * .01, 30000)], ["GST", p.price * g / 100]];
        const tot = rows.reduce((a, r) => a + r[1], 0);
        $("#costTable").innerHTML = `<tbody>${rows.map(([k, v]) => `<tr><td>${k}</td><td class="num">${full(v)}</td></tr>`).join("")}<tr><td><b>Total cost</b></td><td class="num"><b>${full(tot)}</b></td></tr></tbody>`;
      };
      const emi = () => {
        const d = +$("#dDown").value || 0, loan = p.price * (1 - d / 100);
        $("#dEmi").textContent = full(KE.emi(loan, +$("#dRate").value || 0, +$("#dYears").value || 0));
        $("#dLoan").textContent = `On a loan of ${inr(loan)}`;
      };
      ["#csStamp", "#csGst"].forEach(s => $(s).addEventListener("input", cost));
      cost();
      if ($("#dEmi")) { ["#dDown", "#dRate", "#dYears"].forEach(s => $(s).addEventListener("input", emi)); emi(); }
    }
    const sim = KE.properties.filter(x => x.id !== p.id && (x.city === p.city || x.type === p.type) && x.intent === p.intent).slice(0, 3);
    $("#similar").innerHTML = sim.map(KE.card).join("") || `<p class="muted">No similar listings right now.</p>`;
    addEventListener("hashchange", () => location.reload());
  }

  /* ---------- COMPARE ---------- */
  function compare() {
    const render = () => {
      const ids = KE.cmp(), list = ids.map(KE.byId).filter(Boolean);
      $("#cmpAdd").innerHTML = `<option value="">Choose a property to add</option>` + KE.properties.filter(p => !ids.includes(p.id)).map(p => `<option value="${p.id}">${esc(p.title)}, ${esc(p.locality)} (${inr(p.price)})</option>`).join("");
      $("#cmpAdd").disabled = ids.length >= 3;
      if (!list.length) { $("#cmpWrap").innerHTML = `<div class="empty"><h3>Nothing to compare yet</h3><p class="muted">Tick Compare on up to three listings, or add one above.</p><a class="btn" href="properties.html">Browse properties</a></div>`; return; }
      const buys = list.filter(p => p.intent === "buy" && !p.farm);
      const bestSqft = buys.length > 1 ? Math.min(...buys.map(p => p.price / p.area)) : null;
      const bigArea = list.length > 1 ? Math.max(...list.map(p => p.area)) : null;
      const rows = [
        ["", p => `<div class="pic" style="aspect-ratio:16/10;border-radius:12px;overflow:hidden">${KE.pic(p, "")}</div><a href="property.html#${p.id}"><b>${esc(p.title)}</b></a><div><button class="btn alt sm" type="button" data-rm="${p.id}" style="margin-top:8px">Remove</button></div>`],
        ["Price", p => KE.priceLabel(p)],
        ["Price per sq ft", p => p.farm ? (p.intent === "buy" ? inr(p.price / p.farm.acres) + " per acre" : "Lease") : p.intent === "rent" ? "Rental" : `<span class="${bestSqft && p.price / p.area === bestSqft ? "best" : ""}">₹${num(p.price / p.area)}${bestSqft && p.price / p.area === bestSqft ? " · best value" : ""}</span>`],
        ["Location", p => `${esc(p.locality)}, ${KE.cityName(p.city)}`],
        ["Type", p => KE.types[p.type]],
        ["Area", p => `<span class="${bigArea && p.area === bigArea ? "best" : ""}">${p.farm ? p.farm.acres + " acres" : num(p.area) + " sq ft"}${bigArea && p.area === bigArea ? " · largest" : ""}</span>`],
        ["Water and soil", p => p.farm ? esc(p.farm.irrigation + ", " + p.farm.soil.toLowerCase()) : "Not applicable"],
        ["Bedrooms", p => p.beds ? p.beds + " BHK" : "Not applicable"],
        ["Bathrooms", p => p.baths || "Not applicable"],
        ["Status", p => p.status === "ready" ? "Ready to move" : "Under construction"],
        ["Possession", p => p.possession],
        ["Furnishing", p => ({ furnished: "Furnished", semi: "Semi-furnished", unfurnished: "Unfurnished" }[p.furnishing])],
        ["Parking", p => p.parking || "None"],
        ["Facing", p => p.facing],
        ["Amenities", p => p.amenities.join(", ")]
      ];
      $("#cmpWrap").innerHTML = `<div class="scroll"><table class="cmpt"><tbody>${rows.map(([k, f]) => `<tr><th scope="row" class="name">${k}</th>${list.map(p => `<td>${f(p)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    };
    $("#cmpWrap").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) { KE.toggleCmp(b.dataset.rm); render(); } });
    $("#cmpAdd").addEventListener("change", e => { if (e.target.value) { KE.toggleCmp(e.target.value); render(); } });
    $("#cmpClear").addEventListener("click", () => { KE.store.set("ab-compare", []); KE.syncCounts(); render(); });
    render();
  }

  /* ---------- SAVED ---------- */
  function saved() {
    const render = () => {
      const favs = KE.favs().map(KE.byId).filter(Boolean);
      $("#savedGrid").innerHTML = favs.length ? favs.map(KE.card).join("") : `<div class="empty" style="grid-column:1/-1"><h3>Your shortlist is empty</h3><p class="muted">Tap the heart on any listing to save it here.</p><a class="btn" href="properties.html">Browse properties</a></div>`;
      const ss = KE.store.get("ab-searches", []);
      $("#searchList").innerHTML = ss.length ? `<div class="grid">${ss.map((s, i) => `<div class="card"><b>${esc(s.label)}</b><div class="small muted">Saved ${new Date(s.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn sm" type="button" data-run="${i}">Show results</button><button class="btn alt sm" type="button" data-del="${i}">Delete</button></div></div>`).join("")}</div>` : `<p class="muted">No saved searches. On the properties page, choose filters and press Save this search.</p>`;
      const rec = KE.store.get("ab-recent", []).map(KE.byId).filter(Boolean);
      $("#recentGrid").innerHTML = rec.length ? rec.map(KE.card).join("") : `<p class="muted">Properties you open will appear here.</p>`;
    };
    $("#searchList").addEventListener("click", e => {
      const ss = KE.store.get("ab-searches", []);
      const r = e.target.closest("[data-run]"), d = e.target.closest("[data-del]");
      if (r) { KE.store.sset("ab-search", ss[+r.dataset.run].f); location.href = "properties.html"; }
      if (d) { ss.splice(+d.dataset.del, 1); KE.store.set("ab-searches", ss); render(); }
    });
    $("#clearFavs").addEventListener("click", () => { KE.store.set("ab-favs", []); KE.syncCounts(); render(); });
    document.addEventListener("click", e => { if (e.target.closest(".fav[data-id]")) setTimeout(render, 0); });
    render();
  }

  /* ---------- PROJECTS ---------- */
  function projects() {
    let f = "";
    const dlg = $("#projDlg");
    const render = () => { $("#projGrid").innerHTML = KE.projects.filter(p => !f || p.status === f).map(projCard).join(""); };
    $$("#projTabs .chip").forEach(b => b.addEventListener("click", () => { f = b.dataset.v; $$("#projTabs .chip").forEach(x => x.setAttribute("aria-pressed", x === b)); render(); }));
    const open = slug => {
      const p = KE.projects.find(x => x.slug === slug); if (!p) return;
      $("#projTitle").textContent = p.name;
      $("#projBody").innerHTML = `<div class="mapbox" style="aspect-ratio:16/8">${KE.art(p.kind, p.seed, { label: esc(p.name) })}</div>
        <p class="lead" style="margin-top:16px">${esc(p.about)}</p>
        <div class="facts">${[["Location", `${p.locality}, ${KE.cityName(p.city)}`], ["Homes or units", num(p.units)], ["Land", p.acres + " acres"], p.towers ? ["Towers", p.towers] : null, ["Possession", p.possession], ["Starting price", inr(p.from)]].filter(Boolean).map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div>
        <h3>Price list</h3>
        <table class="stack"><thead><tr><th>Configuration</th><th class="num">Carpet area</th><th class="num">Price from</th><th class="num">EMI from</th></tr></thead><tbody>${p.prices.map(([c, a, v]) => `<tr><td>${esc(c)}</td><td class="num">${num(a)} sq ft</td><td class="num">${inr(v)}</td><td class="num">${full(KE.emi(v * .8, 8.5, 20))} a month</td></tr>`).join("")}</tbody></table>
        <p class="small muted">EMI assumes an 80% loan at 8.5% for 20 years. Sample prices.</p>
        <h3 style="margin-top:20px">Construction progress</h3>
        <div class="milestones">${p.milestones.map(([m, v]) => `<div><span>${m}</span><div class="bar"><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join("")}</div>
        ${p.prices[0] && p.kind !== "plot" && p.kind !== "office" ? `<h3 style="margin-top:20px">Typical floor plan</h3><div class="mapbox">${KE.plan(parseInt(p.prices[0][0]) || 3, "Typical floor plan")}</div>` : ""}
        <p class="small muted" style="margin-top:12px">Sample RERA ID: to be added. Images are illustrations.</p>`;
      if (!dlg.open) dlg.showModal();
      if (location.hash.slice(1) !== slug) history.replaceState(null, "", "#" + slug);
    };
    document.addEventListener("click", e => { const a = e.target.closest("[data-proj]"); if (a) { e.preventDefault(); open(a.dataset.proj); } });
    const close = () => { dlg.close(); };
    $("#projClose").onclick = close;
    dlg.addEventListener("close", () => { if (location.hash) history.replaceState(null, "", location.pathname); });
    dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
    KE.form($("#brochureForm"), d => `Thank you, ${esc(d.name)}. We'll email the brochure and price sheet for ${esc($("#projTitle").textContent)} to ${esc(d.email)}.`);
    render();
    if (location.hash) open(location.hash.slice(1));
    addEventListener("hashchange", () => location.hash && open(location.hash.slice(1)));
  }

  /* ---------- COMMERCIAL ---------- */
  function commercial() {
    let t = "";
    const incoming = KE.store.sget("ab-search", null);
    if (incoming && KE.commercialTypes.includes(incoming.type)) t = incoming.type;
    try { sessionStorage.removeItem("ab-search"); } catch { }
    const render = () => {
      $$("#comSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === t));
      $("#comGrid").innerHTML = KE.properties.filter(p => KE.commercialTypes.includes(p.type) && (!t || p.type === t)).map(KE.card).join("") || `<p class="muted">No spaces of this type right now. <a class="link" href="#comForm">Tell us what you need.</a></p>`;
    };
    $$("#comSeg button").forEach(b => b.addEventListener("click", () => { t = b.dataset.v; render(); }));
    render();
    const y = () => {
      const v = id => Math.max(0, +$(id).value || 0);
      const price = v("#yPrice"), cost = v("#yCost"), rent = v("#yRent"), maint = v("#yMaint"), vac = Math.min(12, v("#yVac")), rise = v("#yRise") / 100, grow = v("#yGrow") / 100, years = Math.max(1, Math.round(v("#yYears")));
      const invest = price + cost;
      const gross = price ? rent * 12 / price * 100 : 0;
      const net1 = invest ? (rent * (12 - vac) - maint) / invest * 100 : 0;
      let tot = 0; const bars = [];
      for (let i = 0; i < years; i++) { const r = rent * (1 + rise) ** i * (12 - vac) - maint * 1.05 ** i; tot += r; bars.push(r); }
      const end = price * (1 + grow) ** years, gain = tot + end - invest;
      const avg = invest ? ((tot + end) / invest) ** (1 / years) - 1 : 0;
      $("#yNet").textContent = net1.toFixed(2) + "%"; $("#yGross").textContent = gross.toFixed(2) + "%";
      $("#yRentTot").textContent = inr(tot); $("#yEnd").textContent = inr(end); $("#yGain").textContent = inr(gain); $("#yAvg").textContent = (avg * 100).toFixed(1) + "%";
      const mx = Math.max(...bars, 1);
      $("#yBars").innerHTML = `<h4 style="margin:14px 0 4px">Net rent by year</h4>` + bars.map((b, i) => `<div><span>Year ${i + 1}</span><span class="b"><i style="width:${Math.max(0, b / mx * 100)}%;background:var(--red)"></i></span><span style="text-align:right">${inr(b)}</span></div>`).join("");
    };
    $$("#yield input").forEach(i => i.addEventListener("input", y)); y();
    KE.form($("#comForm"), d => `Thank you, ${esc(d.name)}. Our commercial team will call you about your request to ${esc(d.need).toLowerCase()}.`);
  }

  /* ---------- SERVICES ---------- */
  function services() {
    $("#svcGrid").innerHTML = KE.services.map(s => `<div class="card reveal in" id="${s.id}"><div class="ic">${icon(s.icon)}</div><h3>${esc(s.name)}</h3><p class="muted">${esc(s.text)}</p><a class="link" href="contact.html">Ask about this</a></div>`).join("");
    $("#faqList").innerHTML = faqs(KE.faqs);
    const typeF = { apartment: 1, villa: 1.25, rowhouse: 1.1, plot: 0.55, office: 1.35, retail: 1.8 };
    const v = () => {
      const city = $("#vaCity").value, type = $("#vaType").value, area = Math.max(0, +$("#vaArea").value || 0);
      const farm = type === "farmland";
      $("label[for=vaArea]").textContent = farm ? "Area, acres" : "Carpet area, sq ft";
      $("label[for=vaAge]").closest(".field").hidden = farm || type === "plot";
      $("label[for=vaCond]").textContent = farm ? "Water on the land" : "Condition";
      $$("#vaCond option").forEach((o, i) => o.textContent = farm ? ["Canal or drip irrigation", "Well or borewell", "Rain-fed only"][i] : ["Renovated recently", "Good", "Needs work"][i]);
      if (farm) {
        const perAcre = KE.cities[city].farmRate * +$("#vaLoc").value * +$("#vaCond").value, val = perAcre * area;
        $("#vaOut").textContent = inr(val); $("#vaRange").textContent = `${inr(val * .9)} to ${inr(val * 1.1)}`;
        $("#vaRate").textContent = inr(perAcre) + " per acre"; $("#vaRent").textContent = `${inr(perAcre * area * .01)} a year on lease`;
        $("#vaRateL").textContent = "Price per acre used"; $("#vaRentL").textContent = "Likely lease rent";
        return;
      }
      $("#vaRateL").textContent = "Price per sq ft used"; $("#vaRentL").textContent = "Likely monthly rent";
      const rate = KE.cities[city].rate * typeF[type] * (type === "plot" ? 1 : +$("#vaAge").value) * +$("#vaLoc").value * (type === "plot" ? 1 : +$("#vaCond").value);
      const val = rate * area;
      $("#vaOut").textContent = inr(val);
      $("#vaRange").textContent = `${inr(val * .92)} to ${inr(val * 1.08)}`;
      $("#vaRate").textContent = "₹" + num(rate);
      $("#vaRent").textContent = type === "plot" ? "Not usually rented" : `${inr(val * (["office", "retail"].includes(type) ? .0065 : .0028))} a month`;
    };
    $$("#valForm input, #valForm select").forEach(e => e.addEventListener("input", v));
    $("#valForm").addEventListener("submit", e => e.preventDefault());
    v();
    if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 50);
  }

  /* ---------- TOOLS ---------- */
  function tools() {
    const tabs = $$("#toolTabs .tab"), panels = $$("[data-panel]");
    const show = t => {
      if (!panels.some(p => p.dataset.panel === t)) t = "emi";
      tabs.forEach(b => b.setAttribute("aria-selected", b.dataset.t === t));
      panels.forEach(p => p.hidden = p.dataset.panel !== t);
    };
    tabs.forEach(b => b.addEventListener("click", () => { history.replaceState(null, "", "#" + b.dataset.t); show(b.dataset.t); }));
    addEventListener("hashchange", () => show(location.hash.slice(1)));
    show(location.hash.slice(1));
    const v = id => Math.max(0, +$(id).value || 0);

    // EMI: number and slider stay in step
    [["#eAmt", "#eAmtR"], ["#eRate", "#eRateR"], ["#eYears", "#eYearsR"]].forEach(([n, r]) => {
      $(n).addEventListener("input", () => { $(r).value = $(n).value; emi(); });
      $(r).addEventListener("input", () => { $(n).value = $(r).value; emi(); });
    });
    function emi() {
      const P = v("#eAmt"), rate = v("#eRate"), yrs = Math.max(1, Math.round(v("#eYears")));
      const m = KE.emi(P, rate, yrs), tot = m * yrs * 12, int = tot - P;
      $("#eOut").textContent = full(m); $("#ePrin").textContent = inr(P); $("#eInt").textContent = inr(int); $("#eTot").textContent = inr(tot);
      $("#ePrinBar").style.width = (tot ? P / tot * 100 : 50) + "%"; $("#eIntBar").style.width = (tot ? int / tot * 100 : 50) + "%";
      let bal = P; const r = rate / 1200, rows = [];
      for (let y = 1; y <= yrs; y++) { for (let k = 0; k < 12; k++) bal = Math.max(0, bal * (1 + r) - m); rows.push([y, bal]); }
      const step = yrs > 15 ? 2 : 1;
      $("#eYearsBars").innerHTML = rows.filter(([y]) => y % step === 0 || y === yrs).map(([y, b]) => `<div><span>Year ${y}</span><span class="b"><i style="width:${P ? b / P * 100 : 0}%;background:#fff"></i></span><span style="text-align:right">${inr(b)}</span></div>`).join("");
    }
    emi();

    const aff = () => {
      const inc = v("#aInc"), other = v("#aEmi"), rate = v("#aRate"), yrs = Math.max(1, v("#aYears")), share = v("#aShare") / 100, down = v("#aDown");
      const e = Math.max(0, inc * share - other);
      const r = rate / 1200, n = yrs * 12;
      const loan = r ? e * ((1 + r) ** n - 1) / (r * (1 + r) ** n) : e * n;
      const price = (loan + down) / 1.07;
      $("#aOut").textContent = inr(price); $("#aEmiOut").textContent = full(e) + " a month"; $("#aLoan").textContent = inr(Math.min(loan, price * .9));
      $("#aDownOut").textContent = inr(down); $("#aFees").textContent = inr(price * .07);
      $("#aSearch").onclick = ev => { ev.preventDefault(); KE.store.sset("ab-search", { intent: "buy", max: Math.round(price) }); location.href = "properties.html"; };
    };
    $$('[data-panel="afford"] input').forEach(i => i.addEventListener("input", aff)); aff();

    const stamp = () => {
      const val = v("#sVal"), rate = Math.max(0, v("#sRate") - ($("#sWoman").checked ? 1 : 0)), reg = v("#sReg"), cap = v("#sCap"), g = v("#sGst");
      const duty = val * rate / 100, regFee = cap ? Math.min(val * reg / 100, cap) : val * reg / 100, gst = val * g / 100;
      $("#sDuty").textContent = full(duty); $("#sRegOut").textContent = full(regFee); $("#sGstOut").textContent = full(gst);
      $("#sOut").textContent = full(duty + regFee + gst); $("#sAll").textContent = full(val + duty + regFee + gst);
    };
    $$('[data-panel="stamp"] input').forEach(i => i.addEventListener("input", stamp)); stamp();

    const rb = () => {
      const price = v("#rPrice"), rent = v("#rRent"), dp = Math.min(100, v("#rDown")) / 100, rate = v("#rRate"), g = v("#rGrow") / 100, rr = v("#rRise") / 100, inv = v("#rInv") / 100, yrs = Math.max(1, Math.round(v("#rYears")));
      const loan = price * (1 - dp), m = KE.emi(loan, rate, 20), r = rate / 1200;
      let bal = loan, invested = price * dp + price * .07, renterPot = invested, buyerPot = 0, curRent = rent;
      for (let y = 0; y < yrs; y++) {
        for (let k = 0; k < 12; k++) {
          bal = Math.max(0, bal * (1 + r) - m);
          const diff = m - curRent;           // money the renter saves (or the buyer saves) each month
          if (diff > 0) renterPot += diff; else buyerPot += -diff;
          renterPot *= 1 + inv / 12; buyerPot *= 1 + inv / 12;
        }
        curRent *= 1 + rr;
      }
      const buyW = price * (1 + g) ** yrs - bal + buyerPot;
      const better = buyW >= renterPot ? "buy" : "rent";
      $("#rOut").textContent = better === "buy" ? "Buy" : "Rent and invest";
      $("#rBuy").textContent = inr(buyW); $("#rRentW").textContent = inr(renterPot); $("#rDiff").textContent = inr(Math.abs(buyW - renterPot));
    };
    $$('[data-panel="rentbuy"] input').forEach(i => i.addEventListener("input", rb)); rb();
  }

  /* ---------- INSIGHTS ---------- */
  function insights() {
    let cat = "", q = "";
    const cats = ["", ...new Set(KE.articles.map(a => a.cat))];
    $("#catChips").innerHTML = cats.map(c => `<button class="chip" type="button" data-c="${c}" aria-pressed="${c === ""}">${c || "All"}</button>`).join("");
    const render = () => {
      const list = KE.articles.filter(a => (!cat || a.cat === cat) && (!q || (a.title + a.lead + a.body.flat().join(" ")).toLowerCase().includes(q)));
      $("#artGrid").innerHTML = list.map(artCard).join("") || `<div class="empty" style="grid-column:1/-1"><h3>No articles found</h3><p class="muted">Try another word.</p></div>`;
    };
    $("#catChips").addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (!b) return; cat = b.dataset.c; $$("#catChips .chip").forEach(x => x.setAttribute("aria-pressed", x === b)); render(); });
    $("#artSearch").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); render(); });
    render();
  }
  function article() {
    const a = KE.articles.find(x => x.slug === location.hash.slice(1));
    if (!a) { $("#article").innerHTML = `<div class="empty"><h2>Article not found</h2><a class="btn" href="insights.html">All articles</a></div>`; $("#related").innerHTML = ""; return; }
    document.title = `${a.title} | ${KE.brand.name}`;
    const sid = i => "s" + (i + 1);
    $("#article").innerHTML = `<nav class="crumbs" style="color:var(--muted)"><a href="index.html">Home</a> / <a href="insights.html">Insights</a> / ${esc(a.cat)}</nav>
      <h1>${esc(a.title)}</h1><p class="muted">${KE.date(a.date)} · ${a.mins} min read · ${esc(a.cat)}</p>
      <div class="mapbox" style="aspect-ratio:16/7;margin:20px 0">${KE.art(a.cat === "Land" ? "farmland" : ["tower", "villa", "office", "plot", "rowhouse", "retail"][KE.articles.indexOf(a) % 6], 300 + KE.articles.indexOf(a) * 17, { label: "", crop: "cotton" })}</div>
      <p class="lead" style="font-size:20px">${esc(a.lead)}</p>
      <nav class="toc" aria-label="In this article">${a.body.map(([h], i) => `<a class="chip" href="#${sid(i)}" data-toc="${sid(i)}">${esc(h)}</a>`).join("")}</nav>
      ${a.body.map(([h, t], i) => `<h2 id="${sid(i)}">${esc(h)}</h2><p>${esc(t)}</p>`).join("")}
      <div class="card" style="margin-top:32px"><h3>Need advice on your situation?</h3><p class="muted">Talk to an advisor for free. We'll answer in plain language.</p><a class="btn" href="contact.html">Talk to us</a> <button class="btn alt" type="button" id="copyArt">Copy link</button></div>
      <p class="small muted" style="margin-top:16px">General information, not legal or tax advice.</p>`;
    // in-page section links must not change the article hash
    $$("[data-toc]").forEach(l => l.addEventListener("click", e => { e.preventDefault(); $("#" + l.dataset.toc).scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }));
    $("#copyArt").onclick = () => KE.copy(location.href);
    $("#related").innerHTML = KE.articles.filter(x => x !== a).sort((x, y) => (y.cat === a.cat) - (x.cat === a.cat)).slice(0, 3).map(artCard).join("");
    addEventListener("hashchange", () => { if (KE.articles.some(x => x.slug === location.hash.slice(1))) { article(); scrollTo(0, 0); } });
  }

  /* ---------- ABOUT ---------- */
  function about() {
    $("#leaderGrid").innerHTML = KE.leaders.map(l => `<div class="card"><div class="avatar" style="width:72px;height:72px;font-size:22px;margin-bottom:14px">LR</div><h3>${esc(l.name)}</h3><div class="small" style="color:var(--red-ink);font-weight:600">${esc(l.role)}</div><p class="muted small" style="margin-top:8px">${esc(l.bio)}</p></div>`).join("");
    $("#aboutQuotes").innerHTML = KE.testimonials.slice(0, 3).map(quoteCard).join("");
  }

  /* ---------- CAREERS ---------- */
  function careers() {
    const dlg = $("#applyDlg");
    $("#jobDept").innerHTML += [...new Set(KE.jobs.map(j => j.dept))].map(d => `<option>${esc(d)}</option>`).join("");
    $("#jobCity").innerHTML += [...new Set(KE.jobs.map(j => j.city))].map(c => `<option value="${c}">${KE.cityName(c)}</option>`).join("");
    $("#apRole").innerHTML = KE.jobs.map(j => `<option value="${j.id}">${esc(j.title)}, ${KE.cityName(j.city)}</option>`).join("") + `<option value="general">Any suitable role</option>`;
    const render = () => {
      const d = $("#jobDept").value, c = $("#jobCity").value;
      const list = KE.jobs.filter(j => (!d || j.dept === d) && (!c || j.city === c));
      $("#jobCount").textContent = `${list.length} open ${list.length === 1 ? "role" : "roles"}`;
      $("#jobList").innerHTML = list.map(j => `<details class="acc"><summary>${esc(j.title)} <span class="muted" style="font-weight:400">· ${esc(j.dept)} · ${KE.cityName(j.city)} · ${esc(j.type)}</span></summary>
        <div><p>${esc(j.about)}</p><p><b>Experience:</b> ${esc(j.exp)}</p><h4>What we're looking for</h4><ul>${j.asks.map(a => `<li>${esc(a)}</li>`).join("")}</ul><button class="btn sm" type="button" data-apply="${j.id}">Apply for this role</button></div></details>`).join("") || `<p class="muted">No roles match. Send a general application and we'll keep it on file.</p><button class="btn sm" type="button" data-apply="general">Send a general application</button>`;
    };
    $("#jobDept").addEventListener("change", render); $("#jobCity").addEventListener("change", render);
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-apply]"); if (!b) return;
      $("#apRole").value = b.dataset.apply;
      $("#applyTitle").textContent = "Apply: " + ($("#apRole").selectedOptions[0]?.textContent || "General application");
      dlg.showModal();
    });
    $("#applyClose").onclick = () => dlg.close();
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    KE.form($("#applyForm"), d => `Thank you, ${esc(d.name)}. Your application is ready. Our hiring team replies within a week.`);
    render();
  }

  /* ---------- CONTACT ---------- */
  function contact() {
    $("#officeGrid").innerHTML = KE.offices.map(o => `<div class="card"><h3>${esc(o.label)}</h3><p class="muted small" style="margin-bottom:8px">${esc(o.addr)}</p><p class="small" style="margin:0">${esc(o.hours)}</p></div>`).join("");
    $("#contactMap").innerHTML = KE.cityMap("Akot", [{ id: "office", x: 46, y: 46, locality: "Head office, Akola Road", title: "Head office" }], "office");
    $("#contactFaq").innerHTML = faqs(KE.faqs.slice(0, 5));
    KE.form($("#contactForm"), d => `Thank you, ${esc(d.name)}. An advisor from our ${esc(d.city)} team will call you on ${esc(d.phone)} within one working day.`);
  }

  /* ---------- LIST YOUR PROPERTY (wizard) ---------- */
  function listProperty() {
    const form = $("#wizard"), steps = $$(".wstep", form), marks = $$("#wSteps li");
    let i = 0;
    const draftKey = "ab-listing-draft";
    const fields = $$("input:not([type=file]), select, textarea", form);
    const d = KE.store.get(draftKey, null);
    if (d) fields.forEach(f => { if (f.name in d) f.type === "checkbox" ? f.checked = d[f.name] : f.value = d[f.name]; });
    form.addEventListener("input", () => {
      const o = {}; fields.forEach(f => o[f.name] = f.type === "checkbox" ? f.checked : f.value); KE.store.set(draftKey, o);
      const bad = form.querySelector(".field.bad"); if (bad && bad.contains(document.activeElement)) { bad.classList.remove("bad"); const er = $(".err", bad); if (er) er.textContent = ""; }
    });
    let urls = [];
    $("#wPhotos").addEventListener("change", e => {
      urls.forEach(u => URL.revokeObjectURL(u));
      const files = [...e.target.files].filter(f => f.type.startsWith("image/")).slice(0, 10);
      if (e.target.files.length > 10) KE.toast("Only the first 10 photos were added.");
      urls = files.map(f => URL.createObjectURL(f));
      $("#photoPrev").innerHTML = urls.map((u, k) => `<img src="${u}" alt="Photo ${k + 1}">`).join("");
    });
    const show = n => {
      i = n;
      steps.forEach((s, k) => s.hidden = k !== i);
      marks.forEach((m, k) => { m.className = k === i ? "on" : k < i ? "done" : ""; });
      $("#wBack").hidden = i === 0; $("#wNext").hidden = i === steps.length - 1; $("#wSubmit").hidden = i !== steps.length - 1;
      if (i === steps.length - 1) {
        const lbl = f => form.querySelector(`label[for="${f.id}"]`)?.textContent.trim() || f.name;
        $("#wReview").innerHTML = `<table class="stack"><thead><tr><th>Detail</th><th>Your answer</th></tr></thead><tbody>${fields.filter(f => f.type !== "checkbox").map(f => `<tr><td>${esc(lbl(f))}</td><td>${esc(f.value || "Not given")}</td></tr>`).join("")}<tr><td>Photos</td><td>${$("#wPhotos").files.length} added</td></tr></tbody></table>`;
      }
      steps[i].querySelector("input,select,textarea")?.focus({ preventScroll: true });
      form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    $("#wNext").onclick = () => { if (KE.validate(steps[i])) show(i + 1); };
    $("#wBack").onclick = () => show(i - 1);
    form.addEventListener("submit", e => {
      e.preventDefault();
      for (let k = 0; k < steps.length - 1; k++) if (!KE.validate(steps[k])) return show(k);
      const name = $("#wName").value;
      $("#wDone").hidden = false;
      $("#wDone").innerHTML = `<b>Thank you, ${esc(name)}.</b> Your listing is ready for review. An advisor will call you to plan photos and agree the price.<div class="small muted" style="margin-top:6px">This is a sample website, so nothing was sent. Connect the form to an email or CRM service before going live.</div>`;
      try { localStorage.removeItem(draftKey); } catch { }
      form.reset(); $("#photoPrev").innerHTML = ""; show(0); $("#wDone").scrollIntoView({ block: "center" });
    });
    show(0);
  }

  /* ---------- AGRICULTURAL LAND ---------- */
  function farmland() {
    let intent = "buy";
    const render = () => {
      $$("#farmSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === intent));
      $("#farmGrid").innerHTML = KE.properties.filter(p => p.type === "farmland" && p.intent === intent).map(KE.card).join("") || `<p class="muted">No land of this kind right now. <a class="link" href="#farmForm">Tell us what you need.</a></p>`;
    };
    $$("#farmSeg button").forEach(b => b.addEventListener("click", () => { intent = b.dataset.v; render(); }));
    render();
    // area converter
    const toSqft = { acre: 43560, guntha: 1089, hectare: 107639.1, sqft: 1, sqm: 10.7639 };
    const names = { acre: "acres", guntha: "guntha", hectare: "hectares", sqft: "sq ft", sqm: "sq m" };
    const conv = () => {
      const v = Math.max(0, +$("#cvVal").value || 0), u = $("#cvUnit").value, sq = v * toSqft[u];
      $("#cvOut").innerHTML = Object.keys(toSqft).filter(k => k !== u).map(k => `<div><span>${names[k]}</span><b>${(sq / toSqft[k]).toLocaleString("en-IN", { maximumFractionDigits: k === "sqft" || k === "sqm" ? 0 : 2 })}</b></div>`).join("");
      $("#cvBig").textContent = `${v.toLocaleString("en-IN")} ${names[u]}`;
    };
    $("#cvVal").addEventListener("input", conv); $("#cvUnit").addEventListener("change", conv); conv();
    // guide from the shared article
    const a = KE.articles.find(x => x.slug === "agricultural-land-guide");
    $("#farmGuide").innerHTML = a.body.map(([h, t]) => `<details class="acc"><summary>${esc(h)}</summary><div><p style="margin:0">${esc(t)}</p></div></details>`).join("");
    KE.form($("#farmForm"), d => `Thank you, ${esc(d.name)}. Our agricultural land desk will call you on ${esc(d.phone)} within one working day.`);
    if (location.hash === "#guide") setTimeout(() => $("#guide").scrollIntoView(), 50);
  }

  /* ---------- PRICE TRENDS ---------- */
  function trends() {
    const Y = KE.trendYears, keys = Object.keys(KE.cities);
    const pct = a => Math.round((a[a.length - 1] / a[a.length - 2] - 1) * 1000) / 10;
    $("#trendCards").innerHTML = keys.map(k => {
      const t = KE.trends[k], c = KE.cities[k], n = KE.properties.filter(p => p.city === k).length;
      return `<article class="card"><h3>${esc(c.name)}</h3>
        <div class="tstat"><b>₹${num(t.home.at(-1))}</b><span>per sq ft, homes</span><em class="up">+${pct(t.home)}% in a year</em></div>
        <div class="tstat"><b>${inr(t.farm.at(-1))}</b><span>per acre, farmland</span><em class="up">+${pct(t.farm)}% in a year</em></div>
        <a class="link" href="properties.html#${k}">See ${n} properties in ${esc(c.name)}</a></article>`;
    }).join("");
    const chart = (field, fmt) => {
      const w = 640, h = 260, pl = 70, pr = 20, pt = 20, pb = 36;
      const all = keys.flatMap(k => KE.trends[k][field]), lo = Math.min(...all) * 0.9, hi = Math.max(...all) * 1.05;
      const X = i => pl + i * (w - pl - pr) / (Y.length - 1), Yp = v => pt + (1 - (v - lo) / (hi - lo)) * (h - pt - pb);
      const colors = ["#0A2A5E", "#D3121D", "#2f8f6b"];
      const grid = [0, 1, 2, 3].map(i => { const v = lo + (hi - lo) * i / 3; return `<line x1="${pl}" x2="${w - pr}" y1="${Yp(v)}" y2="${Yp(v)}" stroke="#e3e7ee"/><text x="${pl - 8}" y="${Yp(v) + 4}" text-anchor="end" font-size="12" fill="#667085">${fmt(v)}</text>`; }).join("");
      const xs = Y.map((y, i) => `<text x="${X(i)}" y="${h - 12}" text-anchor="middle" font-size="12" fill="#667085">${y}</text>`).join("");
      const lines = keys.map((k, j) => { const a = KE.trends[k][field]; return `<polyline fill="none" stroke="${colors[j]}" stroke-width="3" points="${a.map((v, i) => X(i) + "," + Yp(v)).join(" ")}"/>` + a.map((v, i) => `<circle cx="${X(i)}" cy="${Yp(v)}" r="4" fill="${colors[j]}"><title>${esc(KE.cities[k].name)} ${Y[i]}: ${fmt(v)}</title></circle>`).join(""); }).join("");
      const legend = keys.map((k, j) => `<span><i style="background:${colors[j]}"></i>${esc(KE.cities[k].name)}</span>`).join("");
      return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Price trend by year">${grid}${xs}${lines}</svg><div class="legend">${legend}</div>`;
    };
    $("#chartHome").innerHTML = chart("home", v => "₹" + num(Math.round(v / 50) * 50));
    $("#chartFarm").innerHTML = chart("farm", v => inr(v));
    // localities worked out from the listings on the site
    const map = {};
    KE.properties.filter(p => p.intent === "buy" && !p.farm && p.area).forEach(p => {
      const key = p.city + "|" + p.locality; (map[key] = map[key] || { city: p.city, loc: p.locality, n: 0, sum: 0 });
      map[key].n++; map[key].sum += p.price / p.area;
    });
    const rows = Object.values(map).sort((a, b) => a.city.localeCompare(b.city) || b.n - a.n);
    $("#locRows").innerHTML = rows.map(r => {
      const avg = r.sum / r.n, cr = KE.cities[r.city].rate, diff = Math.round((avg / cr - 1) * 100);
      return `<tr><td><b>${esc(r.loc)}</b></td><td>${esc(KE.cityName(r.city))}</td><td>₹${num(avg)}</td><td>${diff > 0 ? "+" : ""}${diff}%</td><td><button class="link" type="button" data-city="${r.city}" data-q="${esc(r.loc)}">${r.n} for sale</button></td></tr>`;
    }).join("");
    $("#locRows").addEventListener("click", e => {
      const b = e.target.closest("[data-q]"); if (!b) return;
      KE.store.sset("ab-search", { intent: "buy", city: b.dataset.city, q: b.dataset.q }); location.href = "properties.html";
    });
  }

  const inits = { trends, broker: KE.portal?.broker, admin: KE.portal?.admin, farmland, index: home, properties, property, compare, saved, projects, commercial, services, tools, insights, article, about, careers, contact, "list-property": listProperty };
  KE.initShell();
  const page = document.body.dataset.page;
  const run = () => { try { inits[page]?.(); } catch (err) { console.error(err); } KE.syncCounts(); };
  // pages that list properties wait for approved broker listings (they load within a few seconds at most)
  if (KE.ready && ["index", "properties", "property", "compare", "saved", "farmland", "commercial", "trends"].includes(page)) KE.ready.then(run, run); else run();
}
