/* Lord Real Estate — broker portal and admin approval pages. */
window.KE = window.KE || {};
{
  const { $, $$, esc, inr } = KE;
  const STATUS = { pending: "Waiting for review", approved: "Live on the site", rejected: "Changes needed" };
  const pill = s => `<span class="pill ${esc(s)}">${esc(STATUS[s] || s)}</span>`;
  const ACCT = { pending: "Waiting for approval", active: "Active", suspended: "Suspended" };
  const when = s => s ? new Date(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  const priceOf = l => inr(l.price) + (l.intent === "rent" ? (l.type === "farmland" ? " a year" : " a month") : "");
  const sizeOf = l => l.type === "farmland" ? `${+l.acres || 0} acres` : `${KE.num(l.area)} sq ft`;
  const thumbs = urls => (urls || []).map(KE.safeImg).filter(Boolean).map((u, i) => `<img src="${esc(u)}" alt="Photo ${i + 1}" loading="lazy">`).join("");
  const busy = (btn, on, label) => { if (!btn) return; btn.disabled = on; if (label) btn.textContent = label; };

  function modeBar() {
    $("#modeBar").innerHTML = KE.live
      ? `<p class="small muted" style="margin:0">Connected to the live database.</p>`
      : `<div class="card" style="border-color:var(--red)"><b>Demo mode.</b> Everything you add here is kept only in this browser, so you can try the broker and admin steps safely. Nothing is sent or published for real. <span class="muted">To go live, follow BROKER-PORTAL-SETUP.md.</span></div>`;
  }

  /* ---------- sign-in and registration ---------- */
  function authForms(role, after) {
    const box = $("#authBox");
    box.hidden = false;
    if (!KE.live) {
      box.innerHTML = role === "admin"
        ? `<h2 style="font-size:28px">Admin sign-in</h2><p class="muted">In demo mode you can open the admin view straight away.</p><button class="btn" type="button" id="demoAdmin">Continue as demo admin</button>`
        : `<h2 style="font-size:28px">Broker login</h2>
          <p class="muted">In demo mode there are no passwords. Try the sample broker account, or fill in the agent registration below to see the approval step.</p>
          <p><button class="btn" type="button" id="demoBroker">Continue as demo broker</button></p>
          <details class="acc" open><summary>Agent / Broker registration</summary><div>${regForm(false)}</div></details>`;
      $("#demoAdmin")?.addEventListener("click", async () => { await KE.db.demoSignIn("admin"); after(); });
      $("#demoBroker")?.addEventListener("click", async () => { await KE.db.demoSignIn("broker"); after(); });
    } else {
      box.innerHTML = `<h2 style="font-size:28px">${role === "admin" ? "Admin sign-in" : "Broker login"}</h2>
        <form id="signInForm">
          <div class="field"><label for="siEmail">Email</label><input id="siEmail" name="email" type="email" autocomplete="username" data-rules="required email"><div class="err"></div></div>
          <div class="field"><label for="siPass">Password</label><input id="siPass" name="password" type="password" autocomplete="current-password" data-rules="required"><div class="err"></div></div>
          <button class="btn" type="submit">Sign in</button> <span class="small muted" id="siMsg" role="status"></span>
        </form>
        ${role === "admin" ? "" : `<details class="acc" style="margin-top:16px"><summary>New agent? Agent / Broker registration</summary><div>${regForm(true)}</div></details>`}`;
      const f = $("#signInForm");
      f.noValidate = true;
      f.addEventListener("submit", async e => {
        e.preventDefault(); if (!KE.validate(f)) return;
        const b = f.querySelector("button"); busy(b, true, "Signing in…"); $("#siMsg").textContent = "";
        try { await KE.db.signIn($("#siEmail").value.trim(), $("#siPass").value); after(); }
        catch (err) { $("#siMsg").textContent = err.message; }
        finally { busy(b, false, "Sign in"); }
      });
    }
    const rf = $("#regForm");
    if (rf) {
      rf.noValidate = true;
      rf.addEventListener("submit", async e => {
        e.preventDefault();
        const ok1 = KE.validate(rf), fd = new FormData(rf), cities = fd.getAll("cities");
        $("#rgCitiesErr").textContent = cities.length ? "" : "Please tick at least one city.";
        if (!ok1 || !cities.length) return;
        const b = rf.querySelector("button[type=submit]"); busy(b, true, "Registering…"); $("#regMsg").textContent = "";
        const d = Object.fromEntries(fd);
        try {
          const r = await KE.db.signUp({ email: d.email.trim(), password: d.password, full_name: d.full_name.trim(), phone: d.phone.trim(), agency: d.agency.trim(), rera_no: d.rera_no.trim(), cities, areas: d.areas.trim(), experience: d.experience });
          if (r.signedIn) after();
          else $("#regMsg").textContent = "Almost done. Open the confirmation email we sent you, then come back, sign in and upload your photo and proof. Your account stays Pending until our team approves it.";
          rf.reset();
        } catch (err) { $("#regMsg").textContent = err.message; }
        finally { busy(b, false, "Register"); }
      });
    }
  }
  function regForm(withPass) {
    const cities = Object.entries(KE.cities).map(([k, c]) => `<label class="check"><input type="checkbox" name="cities" value="${k}" id="rgCity-${k}"> ${c.name}</label>`).join("");
    return `<form id="regForm">
      <p class="muted small">Fill in your details. After you register, you'll upload your photo and proof. Your account stays <b>Pending</b> until our team approves it.</p>
      <div class="row2">
        <div class="field"><label for="rgName">Full name</label><input id="rgName" name="full_name" autocomplete="name" maxlength="80" data-rules="required"><div class="err"></div></div>
        <div class="field"><label for="rgAgency">Firm or agency name</label><input id="rgAgency" name="agency" autocomplete="organization" maxlength="100" data-rules="required"><div class="err"></div></div>
        <div class="field"><label for="rgPhone">Mobile number</label><input id="rgPhone" name="phone" type="tel" autocomplete="tel" data-rules="required phone"><div class="err"></div></div>
        <div class="field"><label for="rgEmail">Email</label><input id="rgEmail" name="email" type="email" autocomplete="email" data-rules="required email"><div class="err"></div></div>
        <div class="field"><label for="rgRera">MahaRERA agent registration number</label><input id="rgRera" name="rera_no" maxlength="30" data-rules="required"><div class="hint">As printed on your MahaRERA agent certificate.</div><div class="err"></div></div>
        <div class="field"><label for="rgExp">Years of experience</label><select id="rgExp" name="experience"><option>Less than 1 year</option><option>1 to 2 years</option><option>3 to 5 years</option><option>6 to 10 years</option><option>More than 10 years</option></select></div>
      </div>
      <div class="field"><span class="lbl">Cities you work in</span><div class="chips" id="rgCities" style="gap:16px">${cities}</div><div class="err" id="rgCitiesErr"></div></div>
      <div class="field"><label for="rgAreas">Areas, talukas or villages you cover</label><input id="rgAreas" name="areas" maxlength="200" placeholder="For example, Akot town, Akot taluka, Telhara" data-rules="required"><div class="err"></div></div>
      ${withPass ? `<div class="field"><label for="rgPass">Choose a password</label><input id="rgPass" name="password" type="password" autocomplete="new-password" data-rules="required min:8"><div class="hint">At least 8 characters.</div><div class="err"></div></div>` : `<input type="hidden" name="password" value="">`}
      <div class="field"><label class="check"><input type="checkbox" id="rgTerms" name="terms" data-rules="required" data-msg="Please tick this to register."> I confirm that I'm a real estate agent registered with MahaRERA and that these details are true. I'll list only properties I'm authorised to market, with accurate details and photos I have the right to use, and I agree to Lord Real Estate's partner broker terms.</label><div class="err"></div></div>
      <button class="btn" type="submit">Register as an agent</button> <span class="small muted" id="regMsg" role="status"></span>
    </form>`;
  }

  /* registration step two: photo and proof */
  function docsForm(me, done) {
    const box = $("#docsCard");
    const need = (!me.photo_path || !me.doc_path) && me.status !== "active";
    box.hidden = !need;
    if (!need) return;
    box.innerHTML = `<h3>Complete your registration</h3>
      <p class="muted small">Upload a clear photo of yourself and your MahaRERA agent certificate, or a photo ID. If you use Aadhaar, mask the first eight digits. Only our admin team can see these files.</p>
      <form id="docForm"><div class="row2">
        <div class="field"><label for="dcPhoto">Your photo</label><input id="dcPhoto" type="file" accept="image/jpeg,image/png,image/webp" ${me.photo_path ? "" : 'data-rules="required"'} data-msg="Please add your photo."><div class="hint">${me.photo_path ? "Uploaded. Add a new one to replace it." : "JPG, PNG or WebP."}</div><div class="err"></div></div>
        <div class="field"><label for="dcProof">MahaRERA certificate or photo ID</label><input id="dcProof" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" ${me.doc_path ? "" : 'data-rules="required"'} data-msg="Please add your proof."><div class="hint">${me.doc_path ? "Uploaded. Add a new one to replace it." : "PDF or photo, up to 5 MB."}</div><div class="err"></div></div>
      </div><button class="btn" type="submit">Upload</button> <span class="small" id="dcMsg" role="status" style="color:var(--red-ink)"></span></form>`;
    const f = $("#docForm"); f.noValidate = true;
    f.addEventListener("submit", async e => {
      e.preventDefault(); if (!KE.validate(f)) return;
      const ph = $("#dcPhoto").files[0], pr = $("#dcProof").files[0];
      if (pr && pr.size > 5 * 1024 * 1024 && !/^image\//.test(pr.type)) { $("#dcMsg").textContent = "Please keep the PDF under 5 MB."; return; }
      if (pr && !/^(application\/pdf|image\/(jpeg|png|webp))$/.test(pr.type)) { $("#dcMsg").textContent = "Please use a PDF, JPG, PNG or WebP file."; return; }
      const b = f.querySelector("button"); busy(b, true, "Uploading…"); $("#dcMsg").textContent = "";
      try {
        const photo = ph ? await KE.compressImage(ph, 800, 0.85) : null;
        let proof = null;
        if (pr) proof = /^image\//.test(pr.type) ? Object.assign(await KE.compressImage(pr, 1800, 0.85), { name: pr.name }) : pr;
        await KE.db.uploadAgentDocs(photo, proof);
        KE.toast("Thanks. Your documents are with our team."); done();
      } catch (err) { $("#dcMsg").textContent = err.message; }
      finally { busy(b, false, "Upload"); }
    });
  }

  /* =================== BROKER PORTAL =================== */
  function broker() {
    modeBar();
    const dlg = $("#listingDlg"), form = $("#listingForm");
    let me = null, mine = [], editing = null, keep = [], newFiles = [];

    const show = async () => {
      const s = await KE.db.session().catch(() => null);
      if (!s) { $("#dash").hidden = true; return authForms("broker", show); }
      if (s.user.role === "admin") { $("#authBox").hidden = false; $("#authBox").innerHTML = `<p>You're signed in as an admin. <a class="link" href="admin.html">Open the approvals page</a> or <button class="btn alt sm" type="button" id="soAdmin">Sign out</button></p>`; $("#soAdmin").onclick = async () => { await KE.db.signOut(); show(); }; $("#dash").hidden = true; return; }
      me = s.user; $("#authBox").hidden = true; $("#dash").hidden = false;
      $("#dashHello").textContent = `Welcome, ${me.full_name || me.email}`;
      $("#dashSub").textContent = `${me.agency || ""}${me.agency ? " · " : ""}Account: ${ACCT[me.status] || me.status}`;
      const note = $("#acctNote");
      note.hidden = me.status === "active";
      note.innerHTML = me.status === "pending" ? "<b>Your account is Pending.</b> Our team checks every new agent's details, RERA number and documents, usually within one working day. You can submit listings once you're approved." : "<b>Your account is suspended.</b> Please contact our office to reactivate it.";
      $("#newListing").disabled = me.status !== "active";
      docsForm(me, show);
      await list();
    };
    const list = async () => {
      $("#myList").innerHTML = `<p class="muted">Loading your listings…</p>`;
      try { mine = await KE.db.myListings(); } catch (e) { $("#myList").innerHTML = `<p class="err">${esc(e.message)}</p>`; return; }
      const n = s => mine.filter(l => l.review_status === s).length;
      $("#myStats").innerHTML = [["Live on the site", n("approved")], ["Waiting for review", n("pending")], ["Changes needed", n("rejected")]].map(([k, v]) => `<div class="card"><b style="font:700 32px var(--serif)">${v}</b><div class="muted small">${k}</div></div>`).join("");
      $("#myList").innerHTML = mine.length ? mine.map(l => `<article class="card listrow">
          <div class="thumbs">${thumbs(l.photoUrls || l.images) || `<div class="nophoto">No photos</div>`}</div>
          <div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${pill(l.review_status)}<span class="small muted">Added ${when(l.created_at)}</span></div>
            <h3 style="font-family:var(--sans);font-size:18px;margin:8px 0 4px">${esc(l.title)}</h3>
            <div class="muted small">${esc(KE.types[l.type] || l.type)} · ${esc(l.locality)}, ${esc(KE.cityName(l.city))} · ${sizeOf(l)} · <b>${priceOf(l)}</b></div>
            ${l.review_status === "rejected" && l.admin_note ? `<p class="small" style="margin:10px 0 0;color:var(--red-ink)"><b>Admin's note:</b> ${esc(l.admin_note)}</p>` : ""}
            <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
              <button class="btn alt sm" type="button" data-edit="${esc(l.id)}">Edit</button>
              ${l.review_status === "approved" ? `<a class="btn alt sm" href="property.html#br-${esc(l.id)}">View on site</a>` : ""}
              <button class="btn alt sm" type="button" data-del="${esc(l.id)}">Delete</button>
            </div></div></article>`).join("")
        : `<div class="empty"><h3>No listings yet</h3><p class="muted">Add your first property. It goes live once our team approves it.</p></div>`;
    };

    // listing form
    const typeSync = () => {
      const t = $("#lfType").value, farm = t === "farmland", land = farm || t === "plot", com = KE.commercialTypes.includes(t);
      $$(".farmonly", form).forEach(e => e.hidden = !farm);
      $$(".homeonly", form).forEach(e => e.hidden = land || com);
      $$(".notfarm", form).forEach(e => e.hidden = farm);
      $("#lfAcres").dataset.rules = farm ? "required number" : "";
      $("#lfArea").dataset.rules = farm ? "" : "required number";
      $("label[for=lfPrice]").textContent = $("#lfIntent").value === "rent" ? (farm ? "Yearly lease, ₹" : "Monthly rent, ₹") : "Price, ₹";
    };
    const photoList = () => {
      $("#lfPhotoList").innerHTML = [
        ...keep.map((u, i) => ({ u: KE.safeImg(u.startsWith("idb:") ? (editing?.photoUrls || [])[(editing?.images || []).indexOf(u)] || "" : u), k: "keep", i })),
        ...newFiles.map((f, i) => ({ u: f.url, k: "new", i }))
      ].map(p => `<figure>${p.u ? `<img src="${esc(p.u)}" alt="">` : `<div class="nophoto">Photo</div>`}<button type="button" class="iconbtn" data-rm="${p.k}:${p.i}" aria-label="Remove photo">×</button></figure>`).join("");
      $("#lfPhotoCount").textContent = `${keep.length + newFiles.length} of 10 photos`;
    };
    const open = l => {
      editing = l || null; form.reset(); newFiles.forEach(f => URL.revokeObjectURL(f.url)); newFiles = [];
      keep = l ? [...(l.images || [])] : [];
      $("#lfId").value = l?.id || "";
      $("#lfTitleH").textContent = l ? "Edit listing" : "Add a listing";
      $("#lfEditNote").hidden = !(l && l.review_status === "approved");
      if (l) {
        const set = (id, v) => { if (v != null) $(id).value = v; };
        set("#lfTitle", l.title); set("#lfIntent", l.intent); set("#lfType", l.type); set("#lfCity", l.city); set("#lfLocality", l.locality);
        set("#lfPrice", l.price); set("#lfArea", l.area || ""); set("#lfAcres", l.acres || ""); set("#lfBeds", l.beds || 0); set("#lfBaths", l.baths || 0);
        set("#lfStatus", l.status); set("#lfFurn", l.furnishing); set("#lfDesc", l.description); set("#lfAmen", (l.amenities || []).join(", "));
        const f = l.farm || {}; set("#lfIrr", f.irrigation || ""); set("#lfSoil", f.soil || ""); set("#lfCrops", (f.crops || []).join(", ")); set("#lfRoad", f.road || ""); set("#lfRecords", f.records || "");
      }
      $$(".field.bad", form).forEach(x => x.classList.remove("bad")); $$(".err", form).forEach(x => x.textContent = "");
      $("#lfMsg").textContent = "";
      typeSync(); photoList(); dlg.showModal();
    };
    $("#newListing").addEventListener("click", () => open(null));
    $("#lfClose").addEventListener("click", () => dlg.close());
    ["#lfType", "#lfIntent"].forEach(s => $(s).addEventListener("change", typeSync));
    $("#lfPhotos").addEventListener("change", e => {
      const files = [...e.target.files];
      for (const f of files) {
        if (keep.length + newFiles.length >= 10) { KE.toast("You can add up to 10 photos."); break; }
        if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { KE.toast(`${f.name}: please use JPG, PNG or WebP photos.`); continue; }
        if (f.size > 15 * 1024 * 1024) { KE.toast(`${f.name} is over 15 MB.`); continue; }
        newFiles.push({ file: f, url: URL.createObjectURL(f) });
      }
      e.target.value = ""; photoList();
    });
    $("#lfPhotoList").addEventListener("click", e => {
      const b = e.target.closest("[data-rm]"); if (!b) return;
      const [k, i] = b.dataset.rm.split(":");
      if (k === "keep") keep.splice(+i, 1); else { URL.revokeObjectURL(newFiles[+i].url); newFiles.splice(+i, 1); }
      photoList();
    });
    form.noValidate = true;
    form.addEventListener("input", e => { const f = e.target.closest(".field.bad"); if (f) { f.classList.remove("bad"); const er = $(".err", f); if (er) er.textContent = ""; } });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      typeSync();
      if (!KE.validate(form)) return;
      if (keep.length + newFiles.length < 1) { $("#lfMsg").textContent = "Please add at least one photo."; return; }
      const v = id => $(id).value.trim(), farm = v("#lfType") === "farmland";
      const list = s => s.split(",").map(x => x.trim()).filter(Boolean).slice(0, 20);
      const data = {
        title: v("#lfTitle"), intent: v("#lfIntent"), type: v("#lfType"), city: v("#lfCity"), locality: v("#lfLocality"),
        price: +v("#lfPrice"), area: farm ? null : +v("#lfArea") || null, acres: farm ? +v("#lfAcres") || null : null,
        beds: +v("#lfBeds") || 0, baths: +v("#lfBaths") || 0, status: v("#lfStatus"), furnishing: v("#lfFurn"),
        description: v("#lfDesc"), amenities: list(v("#lfAmen")),
        farm: farm ? { irrigation: v("#lfIrr"), soil: v("#lfSoil"), crops: list(v("#lfCrops")), road: v("#lfRoad"), records: v("#lfRecords") } : null
      };
      if (editing) data.id = editing.id;
      const b = $("#lfSubmit"); busy(b, true, "Saving photos and details…"); $("#lfMsg").textContent = "";
      try {
        const blobs = [];
        for (const f of newFiles) blobs.push(await KE.compressImage(f.file));
        await KE.db.saveListing(data, blobs, keep);
        dlg.close(); KE.toast("Sent for review. You'll see the status change here."); await list();
      } catch (err) { $("#lfMsg").textContent = err.message; }
      finally { busy(b, false, "Submit for approval"); }
    });
    $("#myList").addEventListener("click", async e => {
      const ed = e.target.closest("[data-edit]"), del = e.target.closest("[data-del]");
      if (ed) open(mine.find(l => String(l.id) === ed.dataset.edit));
      if (del) {
        const b = del; if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Press again to delete"; setTimeout(() => { b.dataset.sure = ""; b.textContent = "Delete"; }, 4000); return; }
        try { await KE.db.deleteListing(del.dataset.del); KE.toast("Listing deleted."); await list(); } catch (err) { KE.toast(err.message); }
      }
    });
    $("#signOut").addEventListener("click", async () => { await KE.db.signOut(); show(); });
    show();
  }

  /* =================== ADMIN =================== */
  function admin() {
    modeBar();
    let tab = "queue", rows = [], rejectId = null;
    const rdlg = $("#rejectDlg");
    const show = async () => {
      const s = await KE.db.session().catch(() => null);
      if (!s) { $("#adminDash").hidden = true; return authForms("admin", show); }
      if (s.user.role !== "admin") {
        $("#adminDash").hidden = true; $("#authBox").hidden = false;
        $("#authBox").innerHTML = `<p><b>This account isn't an admin.</b> Brokers manage their listings in the <a class="link" href="broker.html">broker portal</a>.</p><button class="btn alt sm" type="button" id="soNA">Sign out</button>`;
        $("#soNA").onclick = async () => { await KE.db.signOut(); show(); }; return;
      }
      $("#authBox").hidden = true; $("#adminDash").hidden = false;
      $("#resetDemo").hidden = KE.live;
      render();
    };
    const card = l => {
      const p = l.brokerProfile || {}, f = l.farm || {};
      const facts = [["Type", KE.types[l.type] || l.type], ["For", l.intent === "rent" ? "Rent or lease" : "Sale"], ["Location", `${l.locality}, ${KE.cityName(l.city)}`], ["Size", sizeOf(l)], ["Price", priceOf(l)],
        l.beds ? ["Bedrooms", l.beds] : null, l.baths ? ["Bathrooms", l.baths] : null, ["Status", l.status === "construction" ? "Under construction" : "Ready"],
        l.type === "farmland" ? ["Water", f.irrigation] : null, l.type === "farmland" ? ["Soil", f.soil] : null, l.type === "farmland" ? ["Crops", (f.crops || []).join(", ")] : null,
        l.type === "farmland" ? ["Road", f.road] : null, l.type === "farmland" ? ["Land records", f.records] : null].filter(x => x && x[1]);
      return `<article class="card review">
        <div class="thumbs big">${thumbs(l.photoUrls || l.images) || `<div class="nophoto">No photos</div>`}</div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${pill(l.review_status)}<span class="small muted">Submitted ${when(l.updated_at || l.created_at)}</span></div>
        <h3 style="font-family:var(--sans);font-size:20px;margin:10px 0 6px">${esc(l.title)}</h3>
        <div class="facts">${facts.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
        ${l.description ? `<p>${esc(l.description)}</p>` : ""}
        ${(l.amenities || []).length ? `<p class="small muted">Features: ${esc(l.amenities.join(", "))}</p>` : ""}
        <p class="small"><b>Broker:</b> ${esc(p.full_name || l.broker_name || "Unknown")}${p.agency || l.broker_agency ? ", " + esc(p.agency || l.broker_agency) : ""}${p.phone ? " · " + esc(p.phone) : ""}${p.email ? " · " + esc(p.email) : ""}${p.rera_no ? " · RERA " + esc(p.rera_no) : ""}</p>
        ${l.admin_note ? `<p class="small" style="color:var(--red-ink)"><b>Note to broker:</b> ${esc(l.admin_note)}</p>` : ""}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          ${l.review_status !== "approved" ? `<button class="btn sm" type="button" data-approve="${esc(l.id)}">Approve and publish</button>` : `<a class="btn alt sm" href="property.html#br-${esc(l.id)}">View on site</a>`}
          <button class="btn alt sm" type="button" data-reject="${esc(l.id)}">${l.review_status === "approved" ? "Unpublish with a note" : "Send back with a note"}</button>
          <button class="btn alt sm" type="button" data-adel="${esc(l.id)}">Delete</button>
        </div></article>`;
    };
    const render = async () => {
      $$("#admTabs .tab").forEach(b => b.setAttribute("aria-selected", b.dataset.t === tab));
      $("#admFilterWrap").hidden = tab !== "all";
      const out = $("#admOut");
      out.innerHTML = `<p class="muted">Loading…</p>`;
      try {
        const pending = await KE.db.adminListings("pending");
        $("#qCount").textContent = pending.length ? ` (${pending.length})` : "";
        if (tab === "brokers") {
          const bs = (await KE.db.brokers()).filter(b => b.role !== "admin");
          const waiting = bs.filter(b => b.status === "pending").length;
          $("#bCount").textContent = waiting ? ` (${waiting})` : "";
          out.innerHTML = bs.length ? `<table class="stack"><thead><tr><th>Broker</th><th>Contact</th><th>Status</th><th class="num">Listings</th><th>Action</th></tr></thead><tbody>${bs.map(b => `<tr>
            <td><b>${esc(b.full_name || "No name")}</b><div class="small muted">${esc(b.agency || "")}${b.rera_no ? " · MahaRERA " + esc(b.rera_no) : ""}</div>
              <div class="small muted">${esc((b.cities || []).map(KE.cityName).join(", "))}${b.areas ? " · " + esc(b.areas) : ""}${b.experience ? " · " + esc(b.experience) : ""}</div>
              <button class="link" type="button" data-docs="${esc(b.id)}" style="background:none;border:0;padding:6px 0;cursor:pointer;font:inherit">${b.photo_path && b.doc_path ? "View photo and proof" : "Documents not uploaded yet"}</button></td>
            <td class="small">${esc(b.email || "")}<br>${esc(b.phone || "")}</td>
            <td>${esc(ACCT[b.status] || b.status)}</td><td class="num">${b.count || 0}</td>
            <td>${b.status === "pending" ? `<button class="btn sm" type="button" data-bs="${esc(b.id)}:active">Approve broker</button>` : b.status === "active" ? `<button class="btn alt sm" type="button" data-bs="${esc(b.id)}:suspended">Suspend</button>` : `<button class="btn alt sm" type="button" data-bs="${esc(b.id)}:active">Reactivate</button>`}</td></tr>`).join("")}</tbody></table>` : `<div class="empty"><h3>No brokers yet</h3></div>`;
          return;
        }
        const bs = await KE.db.brokers().catch(() => []);
        const waiting = bs.filter(b => b.status === "pending" && b.role !== "admin").length;
        $("#bCount").textContent = waiting ? ` (${waiting})` : "";
        rows = tab === "queue" ? pending : await KE.db.adminListings($("#admFilter").value);
        out.innerHTML = rows.length ? rows.map(card).join("") : `<div class="empty"><h3>${tab === "queue" ? "Nothing waiting for review" : "No listings here"}</h3><p class="muted">${tab === "queue" ? "New broker listings will appear here." : "Try another filter."}</p></div>`;
      } catch (err) { out.innerHTML = `<p class="err">${esc(err.message)}</p>`; }
    };
    $$("#admTabs .tab").forEach(b => b.addEventListener("click", () => { tab = b.dataset.t; render(); }));
    $("#admFilter").addEventListener("change", render);
    $("#admOut").addEventListener("click", async e => {
      const ap = e.target.closest("[data-approve]"), rj = e.target.closest("[data-reject]"), bs = e.target.closest("[data-bs]"), del = e.target.closest("[data-adel]");
      try {
        if (ap) { busy(ap, true, "Publishing…"); await KE.db.review(ap.dataset.approve, "approved", null); KE.toast("Approved. The listing is now in the property search."); render(); }
        if (rj) { rejectId = rj.dataset.reject; $("#rjForm").reset(); $$("#rjForm .field.bad").forEach(x => x.classList.remove("bad")); rdlg.showModal(); }
        const dc = e.target.closest("[data-docs]");
        if (dc) {
          const b = (await KE.db.brokers()).find(x => String(x.id) === dc.dataset.docs); if (!b) return;
          const u = await KE.db.docUrls(b);
          const img = x => KE.safeImg(x) ? `<img src="${esc(x)}" alt="" style="max-width:100%;border-radius:12px">` : "";
          $("#docTitle").textContent = `${b.full_name || "Agent"}: documents`;
          $("#docBody").innerHTML = `<h3>Photo</h3>${img(u.photo) || `<p class="muted">Not uploaded.</p>`}
            <h3 style="margin-top:16px">MahaRERA certificate or ID</h3>${img(u.proof) || (u.proof && /^https:\/\//.test(u.proof) ? `<p><a class="link" href="${esc(u.proof)}" target="_blank" rel="noopener">Open ${esc(u.proofName || "the file")}</a> (link works for one hour)</p>` : u.proof ? `<p class="muted">PDF uploaded: ${esc(u.proofName)}. In demo mode PDFs can't be opened.</p>` : `<p class="muted">Not uploaded.</p>`)}
            <p class="small muted" style="margin-top:12px">Check the MahaRERA number on the MahaRERA website before you approve.</p>`;
          $("#docDlg").showModal();
        }
        if (bs) { const [id, st] = bs.dataset.bs.split(":"); await KE.db.setBrokerStatus(id, st); KE.toast(st === "active" ? "Broker approved." : "Broker suspended."); render(); }
        if (del) {
          if (del.dataset.sure !== "1") { del.dataset.sure = "1"; del.textContent = "Press again to delete"; setTimeout(() => { del.dataset.sure = ""; del.textContent = "Delete"; }, 4000); return; }
          await KE.db.deleteListing(del.dataset.adel); KE.toast("Listing deleted."); render();
        }
      } catch (err) { KE.toast(err.message); render(); }
    });
    const rf = $("#rjForm"); rf.noValidate = true;
    rf.addEventListener("submit", async e => {
      e.preventDefault(); if (!KE.validate(rf)) return;
      try { await KE.db.review(rejectId, "rejected", $("#rjNote").value.trim()); rdlg.close(); KE.toast("Sent back to the broker with your note."); render(); }
      catch (err) { KE.toast(err.message); }
    });
    $("#rjCancel").addEventListener("click", () => rdlg.close());
    $("#docClose").addEventListener("click", () => $("#docDlg").close());
    $("#admSignOut").addEventListener("click", async () => { await KE.db.signOut(); show(); });
    $("#resetDemo").addEventListener("click", () => { KE.db.reset?.(); KE.toast("Demo data reset."); show(); });
    show();
  }

  KE.portal = { broker, admin };
}
