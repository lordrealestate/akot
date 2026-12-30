/* Lord Real Estate — shared site behaviour */
window.KE = window.KE || {};
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  KE.$ = $; KE.$$ = $$;

  KE.esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Indian number formatting: ₹ 62 L, ₹ 1.45 Cr */
  KE.inr = n => {
    n = Number(n) || 0;
    if (n >= 1e7) return "₹" + (n / 1e7).toFixed(n % 1e7 ? 2 : 0).replace(/\.?0+$/, "") + " Cr";
    if (n >= 1e5) return "₹" + (n / 1e5).toFixed(2).replace(/\.?0+$/, "") + " L";
    return "₹" + Math.round(n).toLocaleString("en-IN");
  };
  KE.num = n => Math.round(Number(n) || 0).toLocaleString("en-IN");
  KE.full = n => "₹" + KE.num(n);
  KE.priceLabel = p => KE.inr(p.price) + (p.intent === "rent" ? (p.type === "farmland" ? "<small> / year</small>" : "<small> / month</small>") : "");
  KE.perSqft = p => p.intent === "rent" ? "" : p.farm ? KE.inr(p.price / p.farm.acres) + " per acre" : "₹" + KE.num(p.price / p.area) + " per sq ft";
  KE.crop = p => { const c = (p.farm?.crops || []).join(" ").toLowerCase(); return c.includes("orange") ? "orange" : c.includes("cotton") ? "cotton" : ""; };
  KE.pic = (p, label) => p.photos && p.photos.length
    ? `<img src="${KE.esc(p.photos[0])}" alt="${label || ""}" loading="lazy">`
    : KE.art(p.type, p.seed, { label, crop: KE.crop(p) });
  KE.cityName = k => KE.cities[k]?.name || k;
  KE.byId = id => KE.properties.find(p => p.id === id);
  KE.agent = id => KE.agents.find(a => a.id === id);
  KE.today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  KE.date = s => new Date(s + "T12:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  /* storage that never throws */
  KE.store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } },
    sget(k, d) { try { const v = sessionStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    sset(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { } }
  };

  /* favourites and compare */
  KE.favs = () => KE.store.get("ab-favs", []);
  KE.isFav = id => KE.favs().includes(id);
  KE.toggleFav = id => {
    let f = KE.favs();
    const on = !f.includes(id);
    f = on ? [...f, id] : f.filter(x => x !== id);
    KE.store.set("ab-favs", f);
    KE.toast(on ? "Saved to your shortlist" : "Removed from your shortlist");
    KE.syncCounts();
    return on;
  };
  KE.cmp = () => KE.store.get("ab-compare", []);
  KE.toggleCmp = id => {
    let c = KE.cmp();
    if (c.includes(id)) c = c.filter(x => x !== id);
    else if (c.length >= 3) { KE.toast("You can compare up to 3 properties. Remove one first."); return false; }
    else c = [...c, id];
    KE.store.set("ab-compare", c);
    KE.syncCounts();
    return c.includes(id);
  };
  KE.syncCounts = () => {
    const f = KE.favs().length, c = KE.cmp().length;
    $$("[data-count=favs]").forEach(e => { e.textContent = f || ""; e.dataset.n = f; });
    $$("[data-count=cmp]").forEach(e => { e.textContent = c || ""; e.dataset.n = c; });
    $$(".fav[data-id]").forEach(b => b.setAttribute("aria-pressed", KE.isFav(b.dataset.id)));
    $$("input.cmpbox[data-id]").forEach(b => b.checked = KE.cmp().includes(b.dataset.id));
    const tray = $("#tray");
    if (tray) {
      tray.hidden = c < 2 || document.body.dataset.page === "compare";
      const t = $("#trayText", tray);
      if (t) t.textContent = `${c} properties selected to compare`;
    }
  };

  KE.recent = id => {
    let r = KE.store.get("ab-recent", []).filter(x => x !== id);
    r.unshift(id);
    KE.store.set("ab-recent", r.slice(0, 6));
  };

  /* toast */
  let tt;
  KE.toast = msg => {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 2800);
  };

  KE.copy = async (text, okMsg = "Link copied") => {
    try { await navigator.clipboard.writeText(text); KE.toast(okMsg); }
    catch { KE.toast("Copy didn't work here. Select the address bar and copy it."); }
  };

  const heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3.1 5 6.6 5c2 0 3.4 1.1 4.4 2.5h2C14 6.1 15.4 5 17.4 5c3.5 0 5.6 3.4 4.2 6.7C19.5 16.4 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  KE.heart = heart;

  /* property card */
  KE.postedLabel = p => ({ owner: "Owner", broker: "Partner broker" }[p.postedBy] || "Lord advisor");
  KE.ago = d => {
    const days = Math.max(0, Math.round((Date.now() - new Date(d)) / 864e5));
    return days < 1 ? "Posted today" : days === 1 ? "Posted yesterday" : days < 30 ? `Posted ${days} days ago` : "Posted " + KE.date(d);
  };
  const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1 3 1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1L2.7 15.5l1-3-1-3 2.8-1.6.9-3.1 3.2.3z" fill="currentColor"/><path d="M8 12.5l2.6 2.5L16 9.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  KE.card = p => {
    const tags = [p.intent === "rent" ? (p.type === "farmland" ? "For lease" : "For rent") : "For sale", p.status === "construction" ? "Under construction" : "", p.broker ? "Partner broker" : ""].filter(Boolean);
    const specs = p.farm ? `<span><b>${p.farm.acres}</b> acres</span><span>${KE.esc(p.farm.irrigation)}</span><span>${KE.esc(p.farm.crops[0])}</span>`
      : (p.beds ? `<span><b>${p.beds}</b> BHK</span><span><b>${p.baths}</b> bath</span>` : `<span><b>${KE.types[p.type]}</b></span>`)
        + `<span><b>${KE.num(p.area)}</b> sq ft</span><span>${p.status === "ready" ? "Ready to move" : "Possession " + p.possession}</span>`;
    return `<article class="pcard">
      <div class="pic">${KE.pic(p, KE.esc(p.title))}
        <div class="badge">${tags.map((t, i) => `<span class="${i ? "" : p.featured ? "hot" : ""}">${t}</span>`).join("")}</div>
        <button class="fav" type="button" data-id="${p.id}" aria-pressed="${KE.isFav(p.id)}" aria-label="Save ${KE.esc(p.title)}">${heart}</button>
      </div>
      <div class="body">
        <div class="price">${KE.priceLabel(p)}</div>
        <h3><a href="property.html#${p.id}">${KE.esc(p.title)}</a></h3>
        <div class="loc">${KE.esc(p.locality)}, ${KE.cityName(p.city)}</div>
        <label class="cmp"><input type="checkbox" class="cmpbox" data-id="${p.id}" ${KE.cmp().includes(p.id) ? "checked" : ""}> Compare</label>
        <div class="specs">${specs}</div>
        <div class="by">${p.verified ? `<span class="ver" title="Visited and papers checked">${tick}Verified</span>` : ""}<span>${KE.postedLabel(p)}</span><span>${KE.ago(p.listed)}</span></div>
      </div>
    </article>`;
  };

  /* form validation: data-rules="required email phone min:10 pdf" */
  KE.validate = form => {
    let ok = true, first;
    $$("[data-rules]", form).forEach(el => {
      const f = el.closest(".field") || el.parentElement;
      const rules = el.dataset.rules.split(" ");
      let msg = "";
      const v = el.type === "checkbox" ? el.checked : (el.type === "file" ? el.files.length : el.value.trim());
      for (const r of rules) {
        if (r === "required" && !v) { msg = el.dataset.msg || "Please fill this in."; break; }
        if (!v) continue;
        if (r === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg = "Please enter a valid email address."; break; }
        if (r === "phone" && !/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(v)) { msg = "Please enter a 10-digit Indian mobile number."; break; }
        if (r.startsWith("min:") && String(v).length < +r.slice(4)) { msg = `Please write at least ${r.slice(4)} characters.`; break; }
        if (r === "url" && !/^https?:\/\/\S+\.\S+/.test(v)) { msg = "Please enter a full link starting with https://"; break; }
        if (r === "number" && !(Number(v) > 0)) { msg = "Please enter a number above zero."; break; }
        if (r === "future" && v < KE.today()) { msg = "Please pick today or a later date."; break; }
        if (r === "doc" && el.files[0]) {
          const fl = el.files[0];
          if (!/\.(pdf|docx?|rtf)$/i.test(fl.name)) { msg = "Please attach a PDF or Word file."; break; }
          if (fl.size > 5 * 1024 * 1024) { msg = "Please keep the file under 5 MB."; break; }
        }
      }
      const err = $(".err", f);
      f.classList.toggle("bad", !!msg);
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg;
      if (msg && !first) first = el;
      if (msg) ok = false;
    });
    if (first) first.focus();
    return ok;
  };
  /* wire a form: validate, then show a local confirmation (nothing is sent) */
  KE.form = (form, onDone) => {
    if (!form) return;
    form.noValidate = true;
    form.addEventListener("input", e => {
      const f = e.target.closest(".field.bad");
      if (f) { f.classList.remove("bad"); const er = $(".err", f); if (er) er.textContent = ""; }
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!KE.validate(form)) return;
      const data = Object.fromEntries(new FormData(form));
      const box = $(".done", form) || form.appendChild(Object.assign(document.createElement("div"), { className: "done" }));
      box.setAttribute("role", "status");
      box.innerHTML = onDone ? onDone(data) : "Thank you. We'll be in touch within one working day.";
      box.hidden = false;
      box.innerHTML += `<div class="small muted" style="margin-top:6px">This is a sample website, so nothing was sent. Connect the form to an email or CRM service before going live.</div>`;
      form.reset();
    });
  };

  /* header and footer behaviour */
  KE.initShell = () => {
    const nav = $("#nav"), burger = $("#burger");
    let scrim;
    const close = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); scrim?.remove(); scrim = null; };
    burger?.addEventListener("click", () => {
      nav.classList.add("open"); burger.setAttribute("aria-expanded", "true");
      scrim = document.createElement("div"); scrim.className = "scrim"; scrim.onclick = close; document.body.append(scrim);
      $("a,button", nav)?.focus();
    });
    $("#closeNav")?.addEventListener("click", close);
    document.addEventListener("keydown", e => { if (e.key === "Escape") { close(); $$(".dd.open").forEach(d => d.classList.remove("open")); } });
    $$(".dd > button").forEach(b => b.addEventListener("click", () => {
      const d = b.parentElement, open = !d.classList.contains("open");
      $$(".dd.open").forEach(x => x.classList.remove("open"));
      d.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
    }));
    document.addEventListener("click", e => { if (!e.target.closest(".dd")) $$(".dd.open").forEach(x => x.classList.remove("open")); });

    // favourites and compare buttons anywhere on the page
    document.addEventListener("click", e => {
      const f = e.target.closest(".fav[data-id]");
      if (f) { e.preventDefault(); KE.toggleFav(f.dataset.id); }
    });
    document.addEventListener("change", e => {
      const c = e.target.closest("input.cmpbox[data-id]");
      if (c) { c.checked = KE.toggleCmp(c.dataset.id); }
    });
    $("#clearCmp")?.addEventListener("click", () => { KE.store.set("ab-compare", []); KE.syncCounts(); });

    // newsletter
    KE.form($("#newsForm"), () => "Thanks for subscribing. You'll get one short email a month.");

    // back to top
    const top = $("#toTop");
    if (top) {
      addEventListener("scroll", () => top.hidden = scrollY < 900, { passive: true });
      top.onclick = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
    $$("[data-year]").forEach(e => e.textContent = new Date().getFullYear());

    // reveal on scroll
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -40px" });
      $$(".reveal").forEach(el => io.observe(el));
    } else $$(".reveal").forEach(el => el.classList.add("in"));

    // decorative art in page heroes
    $$("[data-art]").forEach(el => {
      const [kind, seed] = el.dataset.art.split(":");
      el.innerHTML = kind === "skyline" ? KE.skyline() : kind === "landscape" ? KE.landscape(+seed || 7) : KE.art(kind, +seed || 7, { sky: 2 });
    });
    KE.syncCounts();
  };

  /* simple native carousel controls */
  KE.rail = (rail, prev, next) => {
    if (!rail) return;
    const step = dir => rail.scrollBy({ left: dir * (rail.firstElementChild?.getBoundingClientRect().width + 22 || 300), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    prev?.addEventListener("click", () => step(-1));
    next?.addEventListener("click", () => step(1));
    rail.tabIndex = 0;
    rail.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } });
  };

  /* EMI maths */
  KE.emi = (P, ratePct, years) => {
    const r = ratePct / 1200, n = Math.round(years * 12);
    if (!P || !n) return 0;
    if (!r) return P / n;
    return P * r * (1 + r) ** n / ((1 + r) ** n - 1);
  };
}
