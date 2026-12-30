/* Lord Real Estate — data layer for the broker portal.
   Two drivers share one API (KE.db):
   - demo: browser storage only (localStorage + IndexedDB for photos). Used when config.js is empty.
   - live: Supabase (auth, Postgres with row-level security, storage for photos). */
window.KE = window.KE || {};
{
  const cfg = window.LORD_CONFIG || {};
  const live = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  KE.live = live;
  const nowIso = () => new Date().toISOString();
  const rid = () => {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    const b = new Uint8Array(16);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(b); else for (let i = 0; i < 16; i++) b[i] = Math.random() * 256 | 0;
    b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
    const h = [...b].map(x => x.toString(16).padStart(2, "0")).join("");
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  };
  const BUCKET = "listing-images", DOCS = "agent-documents";

  /* ---------- photos: shrink in the browser before saving ---------- */
  KE.compressImage = (file, max = 1600, q = 0.82) => new Promise((res, rej) => {
    if (!/^image\//.test(file.type)) return rej(new Error(`${file.name} is not a photo.`));
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(b => b ? res(b) : rej(new Error(`Couldn't read ${file.name}.`)), "image/jpeg", q);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error(`Couldn't read ${file.name}.`)); };
    img.src = url;
  });
  const toDataURL = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
  KE.safeImg = u => typeof u === "string" && (/^https:\/\//.test(u) || /^data:image\/(jpeg|png|webp);base64,/.test(u) || /^blob:/.test(u)) ? u : "";

  /* ---------- turn a stored listing into the shape the public pages use ---------- */
  KE.normalizeListing = l => {
    if (!KE.types[l.type] || !KE.cities[l.city] || !["buy", "rent"].includes(l.intent) || !(+l.price > 0)) return null;
    const f = l.farm || {};
    const farm = l.type === "farmland" ? {
      acres: +l.acres || 0, irrigation: f.irrigation || "Ask for details", soil: f.soil || "Ask for details",
      crops: (f.crops && f.crops.length ? f.crops : ["Ask for details"]).map(String), road: f.road || "Ask for details",
      power: f.power || "Ask for details", records: f.records || "Ask for details"
    } : null;
    const h = [...String(l.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    const st = ["ready", "construction"].includes(l.status) ? l.status : "ready";
    return {
      id: "br-" + l.id, title: String(l.title || "Property"), intent: l.intent, type: l.type, city: l.city, locality: String(l.locality || ""),
      price: +l.price, area: farm ? farm.acres * 43560 : (+l.area || 0), beds: +l.beds || 0, baths: +l.baths || 0,
      status: st, furnishing: ["furnished", "semi", "unfurnished"].includes(l.furnishing) ? l.furnishing : "unfurnished",
      x: 10 + h % 80, y: 10 + (h >>> 8) % 80, featured: false, agent: null,
      broker: { name: String(l.broker_name || "Partner broker"), agency: String(l.broker_agency || "") },
      postedBy: "broker", verified: true,
      farm, seed: h % 100000, parking: 0, floor: "Ask for details", facing: "Ask for details",
      age: st === "construction" ? "New" : "Ask for details", possession: st === "construction" ? "Ask for details" : "Immediate",
      listed: new Date(l.approved_at || l.created_at || Date.now()),
      amenities: (l.amenities && l.amenities.length ? l.amenities : (KE.amen[l.type] || [])).map(String),
      desc: String(l.description || KE.blurb[l.type] || ""), rera: "",
      photos: (l.photoUrls || l.images || []).map(KE.safeImg).filter(Boolean)
    };
  };

  /* =================== DEMO DRIVER =================== */
  const idb = (() => {
    let p; const mem = new Map();
    const open = () => p || (p = new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error("no IndexedDB"));
      const r = indexedDB.open("lord-demo", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("img");
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
    const run = (mode, fn) => open().then(db => new Promise((res, rej) => {
      const t = db.transaction("img", mode), req = fn(t.objectStore("img"));
      t.oncomplete = () => res(req.result); t.onerror = () => rej(t.error);
    }));
    return {
      put: (k, v) => run("readwrite", s => s.put(v, k)).catch(() => mem.set(k, v)),
      get: k => run("readonly", s => s.get(k)).catch(() => mem.get(k)),
      del: k => run("readwrite", s => s.delete(k)).catch(() => mem.delete(k))
    };
  })();
  const K = { l: "lord-demo-listings", b: "lord-demo-brokers", s: "lord-demo-session" };
  const seed = () => {
    if (KE.store.get(K.b, null)) return;
    const t = Date.now(), d = n => new Date(t - n * 864e5).toISOString();
    KE.store.set(K.b, [
      { id: "b-demo", email: "broker@example.com", full_name: "Demo Broker", phone: "+91 00000 00001", agency: "Akot Realty Partners (sample)", rera_no: "A00000000000 (sample)", cities: ["akot", "akola"], areas: "Akot town, Akot taluka, Telhara", experience: "6 to 10 years", photo_path: "", doc_path: "", doc_name: "", role: "broker", status: "active", created_at: d(20) },
      { id: "b-new", email: "applicant@example.com", full_name: "New Applicant", phone: "+91 00000 00002", agency: "Sample Properties, Akola", rera_no: "A00000000001 (sample)", cities: ["akola"], areas: "Akola city", experience: "1 to 2 years", photo_path: "", doc_path: "", doc_name: "", role: "broker", status: "pending", created_at: d(1) }
    ]);
    const base = { broker_id: "b-demo", broker_name: "Demo Broker", broker_agency: "Akot Realty Partners (sample)", images: [], amenities: [], beds: 0, baths: 0, status: "ready", furnishing: "unfurnished" };
    KE.store.set(K.l, [
      { ...base, id: "demo-1", title: "Sample broker listing: 2 BHK near Akot bus stand", intent: "buy", type: "apartment", city: "akot", locality: "Near Bus Stand", price: 2400000, area: 980, beds: 2, baths: 2, furnishing: "semi", description: "A sample listing added by the demo broker and approved by the demo admin, so you can see how approved broker listings appear in the property search.", review_status: "approved", created_at: d(6), approved_at: d(5) },
      { ...base, id: "demo-2", title: "Sample: 4-acre farm off Telhara Road", intent: "buy", type: "farmland", city: "akot", locality: "Telhara Road, Akot taluka", price: 2600000, acres: 4, farm: { irrigation: "Borewell", soil: "Medium black soil", crops: ["Soybean", "Gram"], road: "Village road", power: "Farm power connection", records: "7/12 available" }, description: "A sample listing waiting for the admin's review.", review_status: "pending", created_at: d(1) },
      { ...base, id: "demo-3", title: "Sample: shop on Akola Road", intent: "rent", type: "retail", city: "akot", locality: "Akola Road", price: 9000, area: 260, description: "A sample listing the admin sent back with a note.", review_status: "rejected", admin_note: "Please add clear photos of the shop front and inside, and the exact rent terms.", created_at: d(3) }
    ]);
  };
  const demoPhotos = async l => Promise.all((l.images || []).map(k => String(k).startsWith("idb:") ? idb.get(k.slice(4)) : k)).then(a => a.filter(Boolean));
  const demo = {
    mode: "demo",
    async session() { seed(); const s = KE.store.sget(K.s, null); if (!s) return null; const u = KE.store.get(K.b, []).find(b => b.id === s) || (s === "admin" ? { id: "admin", email: "admin@example.com", full_name: "Demo Admin", role: "admin", status: "active" } : null); return u ? { user: u } : null; },
    async demoSignIn(role) { seed(); KE.store.sset(K.s, role === "admin" ? "admin" : "b-demo"); return this.session(); },
    async signUp(p) {
      seed();
      const bs = KE.store.get(K.b, []);
      if (bs.some(b => b.email.toLowerCase() === p.email.toLowerCase())) throw new Error("A broker with this email already exists in this demo.");
      const b = { id: "b-" + rid().slice(0, 8), email: p.email, full_name: p.full_name, phone: p.phone, agency: p.agency, rera_no: p.rera_no || "", cities: p.cities || [], areas: p.areas || "", experience: p.experience || "", photo_path: "", doc_path: "", doc_name: "", role: "broker", status: "pending", created_at: nowIso() };
      bs.push(b); KE.store.set(K.b, bs); KE.store.sset(K.s, b.id);
      return { signedIn: true };
    },
    async signIn() { throw new Error("Demo mode has no passwords. Use the demo buttons."); },
    async signOut() { try { sessionStorage.removeItem(K.s); } catch { } },
    async myListings() { const s = await this.session(); const all = KE.store.get(K.l, []).filter(l => l.broker_id === s?.user.id).sort((a, b) => b.created_at.localeCompare(a.created_at)); for (const l of all) l.photoUrls = await demoPhotos(l); return all; },
    async saveListing(data, blobs, keep) {
      const s = await this.session(); if (!s) throw new Error("Please sign in again.");
      if (s.user.status !== "active") throw new Error("Your broker account is waiting for approval, so you can't submit listings yet.");
      const list = KE.store.get(K.l, []);
      const old = data.id ? list.find(l => l.id === data.id && l.broker_id === s.user.id) : null;
      const id = old ? old.id : "d-" + rid().slice(0, 8);
      // drop photos the broker removed
      for (const k of (old?.images || [])) if (!keep.includes(k) && String(k).startsWith("idb:")) await idb.del(k.slice(4));
      const added = [];
      for (const b of blobs) { const key = id + "-" + rid().slice(0, 6); await idb.put(key, await toDataURL(b)); added.push("idb:" + key); }
      const row = { ...data, id, broker_id: s.user.id, broker_name: s.user.full_name, broker_agency: s.user.agency, images: [...keep, ...added], review_status: "pending", admin_note: null, approved_at: null, created_at: old ? old.created_at : nowIso(), updated_at: nowIso() };
      KE.store.set(K.l, old ? list.map(l => l.id === id ? row : l) : [row, ...list]);
      return row;
    },
    async deleteListing(id) {
      const s = await this.session(); const list = KE.store.get(K.l, []); const l = list.find(x => x.id === id);
      if (!l || (l.broker_id !== s?.user.id && s?.user.role !== "admin")) throw new Error("You can't delete this listing.");
      for (const k of l.images || []) if (String(k).startsWith("idb:")) await idb.del(k.slice(4));
      KE.store.set(K.l, list.filter(x => x.id !== id));
    },
    async adminListings(status) {
      const s = await this.session(); if (s?.user.role !== "admin") throw new Error("Admins only.");
      const bs = KE.store.get(K.b, []);
      const all = KE.store.get(K.l, []).filter(l => !status || l.review_status === status).sort((a, b) => b.created_at.localeCompare(a.created_at));
      for (const l of all) { l.photoUrls = await demoPhotos(l); l.brokerProfile = bs.find(b => b.id === l.broker_id) || null; }
      return all;
    },
    async review(id, decision, note) {
      const s = await this.session(); if (s?.user.role !== "admin") throw new Error("Admins only.");
      KE.store.set(K.l, KE.store.get(K.l, []).map(l => l.id === id ? { ...l, review_status: decision, admin_note: note || null, approved_at: decision === "approved" ? nowIso() : null } : l));
    },
    async brokers() { const s = await this.session(); if (s?.user.role !== "admin") throw new Error("Admins only."); const ls = KE.store.get(K.l, []); return KE.store.get(K.b, []).map(b => ({ ...b, count: ls.filter(l => l.broker_id === b.id).length })); },
    async setBrokerStatus(id, status) { const s = await this.session(); if (s?.user.role !== "admin") throw new Error("Admins only."); KE.store.set(K.b, KE.store.get(K.b, []).map(b => b.id === id ? { ...b, status } : b)); },
    async uploadAgentDocs(photo, proof) {
      const s = await this.session(); if (!s || s.user.role === "admin") throw new Error("Please sign in again.");
      const id = s.user.id, upd = {};
      if (photo) { await idb.put(id + "-photo", await toDataURL(photo)); upd.photo_path = "idb:" + id + "-photo"; }
      if (proof) { await idb.put(id + "-proof", await toDataURL(proof)); upd.doc_path = "idb:" + id + "-proof"; upd.doc_name = proof.name || "proof"; }
      KE.store.set(K.b, KE.store.get(K.b, []).map(b => b.id === id ? { ...b, ...upd } : b));
    },
    async docUrls(b) {
      const get = k => k && String(k).startsWith("idb:") ? idb.get(k.slice(4)) : null;
      return { photo: await get(b.photo_path), proof: await get(b.doc_path), proofName: b.doc_name || "" };
    },
    async publicListings() { seed(); const all = KE.store.get(K.l, []).filter(l => l.review_status === "approved"); for (const l of all) l.photoUrls = await demoPhotos(l); return all; },
    reset() { [K.l, K.b].forEach(k => { try { localStorage.removeItem(k); } catch { } }); try { sessionStorage.removeItem(K.s); } catch { } }
  };

  /* =================== LIVE DRIVER (Supabase) =================== */
  let sbp;
  const client = () => sbp || (sbp = new Promise((res, rej) => {
    if (window.supabase?.createClient) return res(window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey));
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
    s.onload = () => res(window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey));
    s.onerror = () => rej(new Error("Couldn't load the Supabase library."));
    document.head.append(s);
  }));
  const ok = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
  const pathOf = url => { const i = String(url).indexOf(`/${BUCKET}/`); return i < 0 ? null : decodeURIComponent(String(url).slice(i + BUCKET.length + 2)); };
  const liveDb = {
    mode: "live",
    async session() {
      const c = await client(); const { data: { session } } = await c.auth.getSession();
      if (!session) return null;
      const p = ok(await c.from("profiles").select("*").eq("id", session.user.id).maybeSingle());
      return { user: { ...(p || {}), id: session.user.id, email: session.user.email, role: p?.role || "broker", status: p?.status || "pending" } };
    },
    async signUp(p) {
      const c = await client();
      const data = ok(await c.auth.signUp({ email: p.email, password: p.password, options: { emailRedirectTo: new URL("broker.html", location.href).href, data: { full_name: p.full_name, phone: p.phone, agency: p.agency, rera_no: p.rera_no || "", cities: p.cities || [], areas: p.areas || "", experience: p.experience || "" } } }));
      return { signedIn: !!data.session };
    },
    async signIn(email, password) { const c = await client(); ok(await c.auth.signInWithPassword({ email, password })); return this.session(); },
    async signOut() { const c = await client(); await c.auth.signOut(); },
    async myListings() { const c = await client(); const s = await this.session(); return ok(await c.from("listings").select("*").eq("broker_id", s.user.id).order("created_at", { ascending: false })); },
    async saveListing(data, blobs, keep) {
      const c = await client(); const s = await this.session(); if (!s) throw new Error("Please sign in again.");
      if (s.user.status !== "active") throw new Error("Your broker account is waiting for approval, so you can't submit listings yet.");
      const id = data.id || rid();
      let old = null;
      if (data.id) old = ok(await c.from("listings").select("images").eq("id", id).maybeSingle());
      const removed = (old?.images || []).filter(u => !keep.includes(u)).map(pathOf).filter(Boolean);
      if (removed.length) await c.storage.from(BUCKET).remove(removed);
      const added = [];
      for (const b of blobs) {
        const path = `${s.user.id}/${id}/${rid()}.jpg`;
        ok(await c.storage.from(BUCKET).upload(path, b, { contentType: "image/jpeg", upsert: false }));
        added.push(c.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
      }
      const row = { ...data, id, images: [...keep, ...added] };
      return ok(await (data.id ? c.from("listings").update(row).eq("id", id) : c.from("listings").insert(row)).select().single());
    },
    async deleteListing(id) {
      const c = await client();
      const l = ok(await c.from("listings").select("images").eq("id", id).maybeSingle());
      const paths = (l?.images || []).map(pathOf).filter(Boolean);
      if (paths.length) await c.storage.from(BUCKET).remove(paths);
      ok(await c.from("listings").delete().eq("id", id));
    },
    async adminListings(status) {
      const c = await client();
      let q = c.from("listings").select("*").order("created_at", { ascending: false });
      if (status) q = q.eq("review_status", status);
      const rows = ok(await q);
      const ids = [...new Set(rows.map(r => r.broker_id))];
      const profs = ids.length ? ok(await c.from("profiles").select("*").in("id", ids)) : [];
      return rows.map(r => ({ ...r, brokerProfile: profs.find(p => p.id === r.broker_id) || null }));
    },
    async review(id, decision, note) { const c = await client(); ok(await c.from("listings").update({ review_status: decision, admin_note: note || null }).eq("id", id)); },
    async brokers() {
      const c = await client();
      const ps = ok(await c.from("profiles").select("*").order("created_at", { ascending: false }));
      const ls = ok(await c.from("listings").select("broker_id"));
      return ps.map(p => ({ ...p, count: ls.filter(l => l.broker_id === p.id).length }));
    },
    async setBrokerStatus(id, status) { const c = await client(); ok(await c.from("profiles").update({ status }).eq("id", id)); },
    async uploadAgentDocs(photo, proof) {
      const c = await client(); const s = await this.session(); if (!s) throw new Error("Please sign in again.");
      const upd = {};
      if (photo) { const path = `${s.user.id}/photo.jpg`; ok(await c.storage.from(DOCS).upload(path, photo, { contentType: "image/jpeg", upsert: true })); upd.photo_path = path; }
      if (proof) {
        const ext = /pdf$/i.test(proof.type) ? "pdf" : "jpg", path = `${s.user.id}/proof.${ext}`;
        ok(await c.storage.from(DOCS).upload(path, proof, { contentType: ext === "pdf" ? "application/pdf" : "image/jpeg", upsert: true }));
        upd.doc_path = path; upd.doc_name = proof.name || `proof.${ext}`;
      }
      ok(await c.from("profiles").update(upd).eq("id", s.user.id));
    },
    async docUrls(b) {
      const c = await client();
      const sign = async p => p ? (await c.storage.from(DOCS).createSignedUrl(p, 3600)).data?.signedUrl || null : null;
      return { photo: await sign(b.photo_path), proof: await sign(b.doc_path), proofName: b.doc_name || "" };
    },
    async publicListings() { const c = await client(); return ok(await c.from("listings").select("*").eq("review_status", "approved").order("approved_at", { ascending: false }).limit(500)); }
  };

  KE.db = live ? liveDb : demo;

  /* Approved broker listings join the public property data before pages render. */
  KE.ready = Promise.race([
    KE.db.publicListings().then(list => { KE.properties.push(...list.map(KE.normalizeListing).filter(Boolean)); }).catch(e => console.warn("Broker listings not loaded:", e.message)),
    new Promise(r => setTimeout(r, 5000))
  ]);
}
