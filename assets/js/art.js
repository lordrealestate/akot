/* Lord Real Estate — drawn property illustrations (inline SVG, no image files).
   Replace with real photos later: see README. */
window.KE = window.KE || {};
{
  let uid = 0;
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = (r, a) => a[Math.floor(r() * a.length)];

  const skies = [
    ["#9fc6e6", "#e6f0f8", "#fff4d6"],   // day
    ["#f3b08a", "#fbe0c4", "#ffe9b8"],   // golden hour
    ["#1b2f5a", "#3d5a8a", "#f5c27a"],   // dusk
    ["#b8d6ec", "#eef5fb", "#ffffff"]    // bright
  ];
  const facades = ["#f2efe9", "#e7e1d6", "#dfe5ee", "#ffffff", "#d9d2c5"];
  const NAVY = "#0A2A5E", RED = "#D3121D", GLASS = "#5d7fae";

  function sky(id, s, w, h) {
    return `<defs><linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s[0]}"/><stop offset=".7" stop-color="${s[1]}"/><stop offset="1" stop-color="${s[2]}"/></linearGradient>
      <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fb0d8"/><stop offset="1" stop-color="#2c4f86"/></linearGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#s${id})"/>`;
  }
  const sun = (r, s, w) => `<circle cx="${w * (0.15 + r() * 0.7)}" cy="${40 + r() * 30}" r="${14 + r() * 10}" fill="${s === skies[2] ? "#ffd89a" : "#fff7e0"}" opacity=".9"/>`;
  function clouds(r, w) {
    let o = "";
    for (let i = 0; i < 3; i++) { const x = r() * w, y = 20 + r() * 50; o += `<g fill="#fff" opacity=".7"><ellipse cx="${x}" cy="${y}" rx="${26 + r() * 20}" ry="8"/><ellipse cx="${x + 14}" cy="${y - 6}" rx="16" ry="9"/></g>`; }
    return o;
  }
  function hills(r, w, base, c) {
    let d = `M0 ${base}`;
    for (let x = 0; x <= w; x += 40) d += ` Q${x + 20} ${base - 20 - r() * 30} ${x + 40} ${base - r() * 10}`;
    return `<path d="${d} L${w} ${base + 60} L0 ${base + 60}Z" fill="${c}"/>`;
  }
  function tree(x, y, s, r) {
    const kind = r() > .5;
    return kind
      ? `<rect x="${x - 1.5 * s}" y="${y - 14 * s}" width="${3 * s}" height="${14 * s}" fill="#6b4f3a"/><circle cx="${x}" cy="${y - 20 * s}" r="${10 * s}" fill="#3f7a4f"/><circle cx="${x - 6 * s}" cy="${y - 15 * s}" r="${7 * s}" fill="#4d8c5c"/>`
      : `<path d="M${x} ${y} q${2 * s} ${-16 * s} ${-1 * s} ${-30 * s}" stroke="#7a5a3e" stroke-width="${2.4 * s}" fill="none"/><g fill="#3f7a4f"><path d="M${x - s} ${y - 30 * s} q${-14 * s} ${-2 * s} ${-18 * s} ${8 * s} q${10 * s} ${-8 * s} ${18 * s} ${-8 * s}Z"/><path d="M${x - s} ${y - 30 * s} q${14 * s} ${-4 * s} ${18 * s} ${6 * s} q${-10 * s} ${-6 * s} ${-18 * s} ${-6 * s}Z"/><path d="M${x - s} ${y - 30 * s} q${-4 * s} ${-12 * s} ${4 * s} ${-16 * s} q${-6 * s} ${8 * s} ${-4 * s} ${16 * s}Z"/></g>`;
  }
  function windows(x, y, w, h, cols, rows, lit, r) {
    let o = "";
    const gw = w / cols, gh = h / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const on = r() < lit;
      o += `<rect x="${x + i * gw + gw * .18}" y="${y + j * gh + gh * .2}" width="${gw * .64}" height="${gh * .55}" fill="${on ? "#ffe3a3" : "#8fa9c9"}" opacity="${on ? 1 : .85}"/>`;
    }
    return o;
  }
  function ground(w, h, gy) {
    return `<rect y="${gy}" width="${w}" height="${h - gy}" fill="#c9cfb8"/><rect y="${gy + 18}" width="${w}" height="${h - gy}" fill="#7d8796"/><rect y="${gy + 30}" width="${w}" height="3" fill="#e9edf2" opacity=".8"/>`;
  }

  function tower(r, id, W, H, gy, opts = {}) {
    let o = "";
    const n = 1 + Math.floor(r() * 3);
    const lit = opts.night ? .55 : .12;
    for (let i = 0; i < n; i++) {
      const bw = 70 + r() * 40, bh = 120 + r() * 90;
      const bx = W * .18 + i * (W * .62 / n) + r() * 20, by = gy - bh;
      const f = pick(r, facades);
      o += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${f}" stroke="#c8c1b3" stroke-width=".6"/>`;
      o += `<rect x="${bx - 3}" y="${by - 6}" width="${bw + 6}" height="6" fill="${NAVY}"/>`;
      o += windows(bx + 6, by + 8, bw - 12, bh - 20, 4, Math.floor(bh / 18), lit, r);
      for (let k = by + 26; k < gy - 10; k += 36) o += `<rect x="${bx - 4}" y="${k}" width="${bw + 8}" height="2.4" fill="#b9b2a4"/>`;
      if (opts.crown) o += `<rect x="${bx + 8}" y="${by - 26}" width="${bw - 16}" height="20" fill="url(#g${id})"/><rect x="${bx + 4}" y="${by - 28}" width="${bw - 8}" height="3" fill="${NAVY}"/>${tree(bx + 10, by - 6, .5, r)}${tree(bx + bw - 12, by - 6, .5, r)}`;
    }
    return o;
  }
  function villa(r, W, gy) {
    const x = W * .22, w = W * .56, h1 = 52, h2 = 44, f = pick(r, facades);
    let o = `<rect x="${x}" y="${gy - h1}" width="${w}" height="${h1}" fill="${f}"/>`;
    o += `<rect x="${x + w * .1}" y="${gy - h1 - h2}" width="${w * .62}" height="${h2}" fill="${f}"/>`;
    o += `<path d="M${x + w * .05} ${gy - h1 - h2} L${x + w * .41} ${gy - h1 - h2 - 30} L${x + w * .77} ${gy - h1 - h2}Z" fill="${NAVY}"/>`;
    o += `<rect x="${x - 6}" y="${gy - h1 - 4}" width="${w + 12}" height="5" fill="${NAVY}"/>`;
    o += `<rect x="${x + w * .08}" y="${gy - h1 + 10}" width="${w * .5}" height="${h1 - 10}" fill="#9fb9d8"/>` + [1, 2, 3].map(k => `<rect x="${x + w * .08 + k * w * .125}" y="${gy - h1 + 10}" width="1.6" height="${h1 - 10}" fill="#fff"/>`).join("");
    o += `<rect x="${x + w * .66}" y="${gy - h1 + 14}" width="${w * .14}" height="${h1 - 14}" fill="${NAVY}"/>`;
    o += windows(x + w * .16, gy - h1 - h2 + 10, w * .48, h2 - 14, 3, 1, .2, r);
    o += `<rect x="${x - 30}" y="${gy + 4}" width="${w * .5}" height="10" rx="3" fill="#5fb4d9"/>`;
    o += tree(x - 18, gy, 1.1, r) + tree(x + w + 22, gy, 1.2, r) + tree(x + w + 46, gy, .8, r);
    return o;
  }
  function rowhouse(r, W, gy) {
    let o = "";
    const n = 4, uw = W * .16, x0 = W * .16;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * uw, h = 78, f = i % 2 ? facades[1] : facades[0];
      o += `<rect x="${x}" y="${gy - h}" width="${uw}" height="${h}" fill="${f}" stroke="#c8c1b3" stroke-width=".6"/>`;
      o += `<path d="M${x - 3} ${gy - h} L${x + uw / 2} ${gy - h - 28} L${x + uw + 3} ${gy - h}Z" fill="${i % 2 ? RED : NAVY}"/>`;
      o += `<rect x="${x + uw * .15}" y="${gy - h + 12}" width="${uw * .3}" height="18" fill="#9fb9d8"/><rect x="${x + uw * .55}" y="${gy - h + 12}" width="${uw * .3}" height="18" fill="#9fb9d8"/>`;
      o += `<rect x="${x + uw * .35}" y="${gy - 30}" width="${uw * .3}" height="30" fill="${NAVY}"/>`;
    }
    return o + tree(x0 - 16, gy, 1, r) + tree(x0 + n * uw + 18, gy, 1.1, r);
  }
  function office(r, id, W, gy, night) {
    let o = "";
    const bw = 110, bh = 210, bx = W / 2 - bw / 2;
    o += `<rect x="${bx}" y="${gy - bh}" width="${bw}" height="${bh}" fill="url(#g${id})"/>`;
    for (let k = 0; k < 9; k++) o += `<rect x="${bx + k * bw / 8}" y="${gy - bh}" width="1.6" height="${bh}" fill="#dfe8f5" opacity=".7"/>`;
    for (let k = gy - bh + 14; k < gy; k += 14) o += `<rect x="${bx}" y="${k}" width="${bw}" height="1" fill="#dfe8f5" opacity=".5"/>`;
    if (night) o += windows(bx + 4, gy - bh + 6, bw - 8, bh - 12, 8, 14, .4, r);
    o += `<rect x="${bx - 50}" y="${gy - 90}" width="50" height="90" fill="${facades[2]}"/>` + windows(bx - 46, gy - 84, 42, 80, 3, 6, night ? .5 : .1, r);
    o += `<rect x="${bx + bw}" y="${gy - 120}" width="60" height="120" fill="${facades[1]}"/>` + windows(bx + bw + 4, gy - 114, 52, 110, 4, 8, night ? .5 : .1, r);
    o += `<rect x="${bx - 6}" y="${gy - bh - 8}" width="${bw + 12}" height="8" fill="${NAVY}"/><rect x="${bx + bw / 2 - 14}" y="${gy - 26}" width="28" height="26" fill="${NAVY}"/>`;
    return o + tree(bx - 70, gy, 1, r) + tree(bx + bw + 80, gy, 1, r);
  }
  function retail(r, W, gy) {
    let o = "";
    const x = W * .12, w = W * .76, h = 92;
    o += `<rect x="${x}" y="${gy - h}" width="${w}" height="${h}" fill="${facades[0]}"/>`;
    o += `<rect x="${x}" y="${gy - h}" width="${w}" height="14" fill="${NAVY}"/>`;
    for (let i = 0; i < 4; i++) {
      const sx = x + 8 + i * (w - 16) / 4, sw = (w - 16) / 4 - 8;
      o += `<rect x="${sx}" y="${gy - 56}" width="${sw}" height="56" fill="#9fb9d8"/>`;
      o += `<path d="M${sx - 4} ${gy - 62} h${sw + 8} l-6 14 h${-(sw - 4)}z" fill="${i % 2 ? RED : "#f2efe9"}" stroke="${RED}" stroke-width="1"/>`;
    }
    return o + tree(x - 14, gy, .9, r) + tree(x + w + 16, gy, .9, r);
  }
  function plot(r, W, gy) {
    let o = `<path d="M${W * .12} ${gy + 26} L${W * .3} ${gy - 20} L${W * .82} ${gy - 20} L${W * .9} ${gy + 26}Z" fill="#a9c48a" stroke="#fff" stroke-dasharray="5 4" stroke-width="2"/>`;
    for (let i = 0; i < 4; i++) o += `<rect x="${W * (.2 + i * .2)}" y="${gy - 24 + (i % 2) * 46}" width="5" height="10" fill="#f2efe9"/>`;
    o += `<rect x="${W * .62}" y="${gy - 58}" width="4" height="40" fill="#6b4f3a"/><rect x="${W * .55}" y="${gy - 70}" width="60" height="26" rx="2" fill="${NAVY}"/><rect x="${W * .55 + 6}" y="${gy - 63}" width="30" height="4" fill="#fff"/><rect x="${W * .55 + 6}" y="${gy - 55}" width="44" height="3" fill="${RED}"/>`;
    return o + tree(W * .08, gy, 1.2, r) + tree(W * .93, gy, 1, r) + tree(W * .4, gy - 22, .6, r);
  }
  function warehouse(r, W, gy) {
    const x = W * .12, w = W * .76, h = 70;
    let o = `<rect x="${x}" y="${gy - h}" width="${w}" height="${h}" fill="#dfe5ee"/>`;
    o += `<path d="M${x - 4} ${gy - h} Q${x + w / 2} ${gy - h - 34} ${x + w + 4} ${gy - h}Z" fill="${NAVY}"/>`;
    for (let i = 0; i < 5; i++) o += `<rect x="${x + 14 + i * (w - 28) / 5}" y="${gy - 40}" width="${(w - 28) / 5 - 12}" height="40" fill="#9aa6b6"/>` + `<rect x="${x + 14 + i * (w - 28) / 5}" y="${gy - 40}" width="${(w - 28) / 5 - 12}" height="4" fill="${RED}"/>`;
    o += `<rect x="${x - 70}" y="${gy - 26}" width="56" height="22" fill="#f2efe9"/><rect x="${x - 26}" y="${gy - 20}" width="16" height="16" fill="${NAVY}"/><circle cx="${x - 58}" cy="${gy - 3}" r="5" fill="#333"/><circle cx="${x - 22}" cy="${gy - 3}" r="5" fill="#333"/>`;
    return o;
  }

  function farmland(r, W, H, gy, crop) {
    let o = `<rect y="${gy - 40}" width="${W}" height="${H - gy + 40}" fill="#9cb86e"/>`;
    // fields in perspective: bands of crop rows
    const bands = [["#7fa65a", "#6b9248"], ["#b6c77a", "#a3b866"], ["#5f8f45", "#4f7c3a"], ["#c9b27a", "#b89e66"]];
    let y = gy - 40;
    for (let i = 0; i < 4; i++) {
      const h = 14 + i * 12, [a, b] = bands[(i + Math.floor(r() * 4)) % 4];
      o += `<rect y="${y}" width="${W}" height="${h}" fill="${a}"/>`;
      for (let x = -40; x < W + 40; x += 10 + i * 4) o += `<path d="M${x} ${y + h} L${W / 2 + (x - W / 2) * 0.6} ${y}" stroke="${b}" stroke-width="${1 + i * 0.6}"/>`;
      y += h;
    }
    if (crop === "cotton") for (let i = 0; i < 70; i++) o += `<circle cx="${r() * W}" cy="${gy + 4 + r() * (H - gy - 8)}" r="${1.2 + r() * 1.4}" fill="#fff" opacity=".9"/>`;
    if (crop === "orange") for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) {
      const cx = 20 + i * 46 + (row % 2) * 20, cy = gy - 20 + row * 24, rr = 9 + row * 3;
      o += `<rect x="${cx - 1.5}" y="${cy}" width="3" height="${rr * .9}" fill="#6b4f3a"/><circle cx="${cx}" cy="${cy}" r="${rr}" fill="#3f7a4f"/>`;
      for (let k = 0; k < 4; k++) o += `<circle cx="${cx - rr / 2 + r() * rr}" cy="${cy - rr / 2 + r() * rr}" r="1.8" fill="#f39a1e"/>`;
    }
    // farm hut, well and tree
    const hx = W * (0.62 + r() * 0.2), hy = gy - 46;
    o += `<rect x="${hx}" y="${hy}" width="38" height="22" fill="#efe6d4"/><path d="M${hx - 5} ${hy} L${hx + 19} ${hy - 14} L${hx + 43} ${hy}Z" fill="${RED}"/><rect x="${hx + 15}" y="${hy + 8}" width="8" height="14" fill="${NAVY}"/>`;
    o += `<ellipse cx="${W * .2}" cy="${gy - 20}" rx="14" ry="5" fill="#5d6f89"/><ellipse cx="${W * .2}" cy="${gy - 22}" rx="14" ry="5" fill="none" stroke="#e9edf2" stroke-width="2"/>`;
    o += tree(W * .08, gy - 34, 1.3, r) + tree(hx + 56, hy + 22, 1, r);
    o += `<path d="M${W * .45} ${H} L${W * .52} ${gy - 40}" stroke="#d9c9a8" stroke-width="10" opacity=".8"/>`;
    return o;
  }

  /* Wide, painterly farmland landscape at golden hour, in the same style as the home page skyline:
     Satpuda foothills on the horizon, fields of cotton and soybean in perspective, a farm hut, trees and birds. */
  KE.landscape = function (seed = 7, opts = {}) {
    const r = rng(seed), W = opts.w || 1200, H = opts.h || 620, hz = H * 0.52, k = W / 1200;
    const id = "ls" + (++uid);
    let o = `<defs>
      <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3566"/><stop offset=".34" stop-color="#4b6aa0"/><stop offset=".62" stop-color="#d9906a"/><stop offset=".84" stop-color="#f4b77f"/><stop offset="1" stop-color="#fbe2b2"/></linearGradient>
      <radialGradient id="${id}g" cx=".7" cy=".5" r=".55"><stop offset="0" stop-color="#fff0c8" stop-opacity=".9"/><stop offset=".3" stop-color="#ffcf8f" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf8f" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7cf9f" stop-opacity=".75"/><stop offset="1" stop-color="#f7cf9f" stop-opacity="0"/></linearGradient>
      <linearGradient id="${id}f1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7a56a"/><stop offset="1" stop-color="#8f8a4c"/></linearGradient>
      <linearGradient id="${id}f2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9550"/><stop offset="1" stop-color="#53722f"/></linearGradient>
      <linearGradient id="${id}f3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e7f36"/><stop offset="1" stop-color="#33501f"/></linearGradient>
      <linearGradient id="${id}soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a2c"/><stop offset="1" stop-color="#231a13"/></linearGradient>
      <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    </defs>`;
    o += `<rect width="${W}" height="${H}" fill="url(#${id}s)"/>`;
    for (let i = 0; i < 30; i++) o += `<circle cx="${r() * W}" cy="${r() * H * .22}" r="${(r() * 1.1 + .3) * Math.max(k, .6)}" fill="#fff" opacity="${.2 + r() * .4}"/>`;
    for (let i = 0; i < 6; i++) { const cx = r() * W, cy = H * (.2 + r() * .22); o += `<ellipse cx="${cx}" cy="${cy}" rx="${(90 + r() * 160) * k}" ry="${(4 + r() * 7) * k}" fill="${r() > .5 ? "#f7c79c" : "#e9a98a"}" opacity="${.35 + r() * .3}"/>`; }
    o += `<rect width="${W}" height="${H}" fill="url(#${id}g)"/>`;
    o += `<circle cx="${W * .7}" cy="${hz - 22 * k}" r="${H * .065}" fill="#fff3d2"/>`;
    const ridge = (base, amp, step, col, op) => {
      let d = `M0 ${base}`;
      for (let x = 0; x <= W + step; x += step) d += ` Q${x + step / 2} ${base - amp * (.5 + r() * .8)} ${x + step} ${base - amp * r() * .45}`;
      return `<path d="${d} L${W} ${H} L0 ${H}Z" fill="${col}" opacity="${op}"/>`;
    };
    o += ridge(hz - 2 * k, 78 * k, 160 * k, "#8a7d93", .55) + ridge(hz + 3 * k, 42 * k, 110 * k, "#6b7068", .7);
    for (let x = -10; x < W; x += (5 + r() * 12) * k) { const h = (6 + r() * 15) * k; o += `<ellipse cx="${x}" cy="${hz + 6 * k - h / 2}" rx="${(4 + r() * 8) * k}" ry="${h / 2 + 2 * k}" fill="#46523a" opacity=".9"/>`; }
    const vx = W * (.45 + r() * .1);
    const bands = [[hz + 8 * k, hz + 28 * k, `url(#${id}f1)`, "#6f6a38"], [hz + 28 * k, hz + 58 * k, `url(#${id}f2)`, "#3f5a25"], [hz + 58 * k, hz + 104 * k, `url(#${id}f3)`, "#26401a"], [hz + 104 * k, H, `url(#${id}soil)`, "#5d4a35"]];
    bands.forEach(([y0, y1, f, line], i) => {
      o += `<rect y="${y0}" width="${W}" height="${y1 - y0 + 1}" fill="${f}"/>`;
      const step = Math.max((12 + i * 9) * k, 7);
      for (let x = -W * .6; x < W * 1.6; x += step) {
        const x0 = vx + (x - vx) * (y0 - hz) / (H - hz), x1 = vx + (x - vx) * (y1 - hz) / (H - hz);
        o += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${line}" stroke-width="${(.6 + i * .9) * k}" opacity="${i === 3 ? .6 : .4}"/>`;
      }
    });
    o += `<rect y="${hz - 30 * k}" width="${W}" height="${110 * k}" fill="url(#${id}hz)"/>`;
    // foreground plants: small leaf clusters, lit on one side
    const crop = opts.crop || "cotton", greens = ["#3c6527", "#4b7a2f", "#5b8a37", "#355a22"];
    const rows = W < 700 ? 4 : 6;
    for (let row = 0; row < rows; row++) {
      const t = row / (rows - 1), y = hz + 118 * k + t * (H - hz - 130 * k), sc = (.55 + t * 1.5) * k;
      for (let x = -20 * k; x < W + 20 * k; x += Math.max(26 * sc, W < 700 ? 13 : 0) + r() * 8 * k) {
        const px = x + r() * 6 * k, py = y + r() * 6 * k;
        const small = W < 700;
        if (!small) o += `<ellipse cx="${px + 2 * sc}" cy="${py + 6 * sc}" rx="${11 * sc}" ry="${3 * sc}" fill="#1a130d" opacity=".45"/>`;
        for (let l = 0; l < (small ? 2 : 4); l++) {
          const a = -150 + r() * 120, lx = px + Math.cos(a * Math.PI / 180) * 6 * sc, ly = py + Math.sin(a * Math.PI / 180) * 5 * sc;
          o += `<ellipse cx="${lx}" cy="${ly}" rx="${5.5 * sc}" ry="${2.6 * sc}" transform="rotate(${a} ${lx} ${ly})" fill="${greens[(l + row) % 4]}"/>`;
        }
        if (!small) o += `<ellipse cx="${px + 3 * sc}" cy="${py - 3 * sc}" rx="${3 * sc}" ry="${1.6 * sc}" fill="#9cc26a" opacity=".7"/>`;
        if (crop === "cotton") for (let b = 0; b < 2; b++) o += `<circle cx="${px - 5 * sc + r() * 10 * sc}" cy="${py - 6 * sc + r() * 6 * sc}" r="${1.6 * sc}" fill="#fffaf0"/>`;
      }
    }
    // neem tree and farm hut
    const tx = W * (.14 + r() * .08), ty = hz + 56 * k;
    o += `<path d="M${tx} ${ty} q${4 * k} ${-38 * k} ${-2 * k} ${-76 * k}" stroke="#2a2018" stroke-width="${6 * k}" fill="none"/>`;
    for (let j = 0; j < 18; j++) o += `<ellipse cx="${tx + (-55 + r() * 110) * k}" cy="${ty + (-78 - r() * 48) * k}" rx="${(16 + r() * 18) * k}" ry="${(10 + r() * 10) * k}" fill="${["#24331d", "#2d4024", "#35492a"][j % 3]}"/>`;
    const hx = W * (.6 + r() * .06), hy = hz + 14 * k;
    o += `<rect x="${hx}" y="${hy}" width="${42 * k}" height="${18 * k}" fill="#4a3a2e"/><path d="M${hx - 5 * k} ${hy} L${hx + 21 * k} ${hy - 14 * k} L${hx + 47 * k} ${hy}Z" fill="#6a3427"/><rect x="${hx + 17 * k}" y="${hy + 7 * k}" width="${7 * k}" height="${11 * k}" fill="#22180f"/>`;
    for (let i = 0; i < 5; i++) { const px = W * .88 - i * 70 * k, ph = (64 - i * 11) * k, py = hz + (40 - i * 7) * k; o += `<rect x="${px}" y="${py - ph}" width="${(2.6 - i * .35) * k}" height="${ph}" fill="#2a2a2a" opacity=".75"/>`; }
    for (let i = 0; i < 6; i++) { const bx = W * (.5 + r() * .35), by = H * (.18 + r() * .16), bs = (4 + r() * 4) * Math.max(k, .5); o += `<path d="M${bx - bs} ${by} q${bs / 2} ${-bs / 2} ${bs} 0 q${bs / 2} ${-bs / 2} ${bs} 0" stroke="#1b2333" stroke-width="${1.4 * Math.max(k, .6)}" fill="none"/>`; }
    o += `<rect width="${W}" height="${H}" fill="url(#${id}v)"/>`;
    o = o.replace(/(\d+\.\d)\d+/g, "$1");
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" ${opts.label ? `role="img" aria-label="${opts.label}"` : 'aria-hidden="true"'}>${o}</svg>`;
  };

  /* Exterior view of a property kind. */
  KE.art = function (kind, seed, opts = {}) {
    const r = rng(seed), id = "a" + (++uid), W = 400, H = 260, gy = 210;
    const s = opts.sky != null ? skies[opts.sky] : pick(r, skies);
    const night = s === skies[2];
    let o = sky(id, s, W, H) + sun(r, s, W) + clouds(r, W) + hills(r, W, 190, night ? "#2b4470" : "#b7c9a6") ;
    const k = kind === "apartment" ? "tower" : kind;
    if (k === "tower") o += ground(W, H, gy) + tower(r, id, W, H, gy, { night });
    else if (k === "penthouse") o += ground(W, H, gy) + tower(r, id, W, H, gy, { night, crown: 1 });
    else if (k === "villa") o += ground(W, H, gy) + villa(r, W, gy);
    else if (k === "rowhouse") o += ground(W, H, gy) + rowhouse(r, W, gy);
    else if (k === "office") o += ground(W, H, gy) + office(r, id, W, gy, night);
    else if (k === "retail") o += ground(W, H, gy) + retail(r, W, gy);
    else if (k === "warehouse") o += ground(W, H, gy) + warehouse(r, W, gy);
    else if (k === "plot") o += `<rect y="${gy}" width="${W}" height="${H - gy}" fill="#c9cfb8"/>` + plot(r, W, gy);
    else if (k === "farmland") return KE.landscape(seed, { w: 400, h: 260, crop: opts.crop || pick(r, ["cotton", "soy"]), label: opts.label || "View of the land" });
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${opts.label || "Illustration of the property"}">${o.replace(/(\d+\.\d)\d+/g, "$1")}</svg>`;
  };

  /* Interior views: living, kitchen, bedroom. */
  KE.room = function (which, seed, label) {
    const r = rng(seed + which.length * 31), W = 400, H = 260;
    const wall = pick(r, ["#f4f0e8", "#eef1f5", "#f1ebe3"]), floor = pick(r, ["#c9a982", "#b99672", "#d8c3a5"]);
    let o = `<rect width="${W}" height="${H}" fill="${wall}"/><rect y="190" width="${W}" height="70" fill="${floor}"/>`;
    for (let x = 0; x < W; x += 40) o += `<rect x="${x}" y="190" width="1" height="70" fill="#000" opacity=".06"/>`;
    o += `<rect x="250" y="40" width="120" height="120" fill="#bcd6ee"/><rect x="309" y="40" width="2" height="120" fill="#fff"/><rect x="250" y="99" width="120" height="2" fill="#fff"/><rect x="244" y="34" width="132" height="6" fill="#fff"/>`;
    o += `<path d="M262 160 q20 -30 40 -18 q30 -40 60 -10 v28z" fill="#8fb87a" opacity=".6"/>`;
    if (which === "living") {
      o += `<rect x="40" y="70" width="70" height="50" fill="${NAVY}"/><rect x="46" y="76" width="58" height="38" fill="#d9c9a8"/>`;
      o += `<rect x="30" y="150" width="170" height="40" rx="8" fill="#6d7f99"/><rect x="30" y="132" width="170" height="26" rx="8" fill="#7f91aa"/><rect x="24" y="140" width="14" height="50" rx="5" fill="#5d6f89"/><rect x="192" y="140" width="14" height="50" rx="5" fill="#5d6f89"/>`;
      o += `<rect x="70" y="200" width="90" height="10" rx="3" fill="#7a5a3e"/><rect x="80" y="210" width="4" height="18" fill="#7a5a3e"/><rect x="146" y="210" width="4" height="18" fill="#7a5a3e"/><circle cx="100" cy="196" r="5" fill="${RED}"/>`;
      o += `<rect x="220" y="150" width="3" height="40" fill="#333"/><path d="M210 150 h24 l-6 -18 h-12z" fill="#e9dcc0"/>`;
    } else if (which === "kitchen") {
      o += `<rect x="20" y="130" width="220" height="60" fill="#fff"/><rect x="20" y="124" width="220" height="8" fill="#3b3f46"/>`;
      for (let i = 0; i < 4; i++) o += `<rect x="${26 + i * 54}" y="138" width="48" height="46" fill="${NAVY}" opacity=".9"/><rect x="${44 + i * 54}" y="146" width="12" height="2" fill="#d9c9a8"/>`;
      o += `<rect x="20" y="50" width="220" height="44" fill="#fff"/>` + [0, 1, 2, 3].map(i => `<rect x="${26 + i * 54}" y="56" width="48" height="32" fill="#e6e1d7"/>`).join("");
      o += `<rect x="90" y="200" width="160" height="14" fill="#3b3f46"/><rect x="96" y="214" width="148" height="30" fill="#fff"/>`;
      o += `<rect x="120" y="226" width="6" height="34" fill="${RED}"/><rect x="210" y="226" width="6" height="34" fill="${RED}"/>`;
    } else {
      o += `<rect x="30" y="120" width="190" height="20" rx="4" fill="#7a5a3e"/><rect x="30" y="80" width="12" height="70" fill="#7a5a3e"/>`;
      o += `<rect x="40" y="140" width="190" height="40" rx="6" fill="#fff"/><rect x="40" y="150" width="190" height="34" rx="6" fill="${NAVY}" opacity=".85"/>`;
      o += `<rect x="52" y="128" width="50" height="18" rx="6" fill="#f3efe6"/><rect x="110" y="128" width="50" height="18" rx="6" fill="#f3efe6"/>`;
      o += `<rect x="232" y="160" width="30" height="30" fill="#7a5a3e"/><path d="M240 160 l7 -20 l7 20z" fill="#e9dcc0"/>`;
      o += `<rect x="60" y="40" width="80" height="50" fill="#d9c9a8"/><path d="M66 84 l20 -24 l16 14 l12 -10 l20 20z" fill="${NAVY}" opacity=".6"/>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${o}</svg>`;
  };

  /* Sketch of a farm: boundary, survey number, road, well and field use. */
  KE.farmPlan = function (p, label) {
    const W = 400, H = 260, L = "#0A2A5E", f = p.farm;
    const crops = f.crops.join(", ");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"><rect width="${W}" height="${H}" fill="#f4f6fa"/>
      <rect x="0" y="226" width="${W}" height="20" fill="#cfd5de"/><text x="12" y="240" font-size="11" font-family="Inter, sans-serif" fill="${L}">${f.road}</text>
      <path d="M40 30 L340 22 L370 214 L30 220 Z" fill="#e3edd6" stroke="${L}" stroke-width="3" stroke-dasharray="8 5"/>
      <line x1="190" y1="26" x2="200" y2="218" stroke="#9fb08a" stroke-width="1.5"/>
      <circle cx="90" cy="70" r="12" fill="#bcd6ee" stroke="${L}" stroke-width="2"/><text x="108" y="74" font-size="11" font-family="Inter, sans-serif" fill="${L}">Water: ${f.irrigation}</text>
      <text x="200" y="110" text-anchor="middle" font-size="15" font-weight="600" font-family="Inter, sans-serif" fill="${L}">${f.acres} acres (${f.acres * 40} guntha)</text>
      <text x="200" y="132" text-anchor="middle" font-size="12" font-family="Inter, sans-serif" fill="${L}">${crops}</text>
      <text x="200" y="152" text-anchor="middle" font-size="11" font-family="Inter, sans-serif" fill="#55627a">Survey number: to be added</text>
      <text x="356" y="44" font-size="14" font-family="Inter, sans-serif" fill="${L}">N</text><path d="M360 50 l0 16" stroke="${L}" stroke-width="2"/>
    </svg>`;
  };

  /* Simple floor plan by bedroom count. */
  KE.plan = function (beds, label) {
    const W = 400, H = 260, L = "#0A2A5E";
    const rooms = [];
    if (!beds) {
      rooms.push([20, 20, 360, 220, "Open floor plate"]);
    } else {
      rooms.push([20, 20, 180, 130, "Living and dining"]);
      rooms.push([20, 150, 100, 90, "Kitchen"]);
      rooms.push([120, 150, 80, 90, beds > 1 ? "Bath" : "Utility"]);
      const bw = 180 / Math.min(beds, 2);
      for (let i = 0; i < Math.min(beds, 2); i++) rooms.push([200 + i * bw, 20, bw, 120, i ? "Bedroom " + (i + 1) : "Main bedroom"]);
      if (beds >= 3) { rooms.push([200, 140, 100, 100, "Bedroom 3"]); rooms.push([300, 140, 80, 100, beds >= 4 ? "Bedroom 4" : "Bath"]); }
      else rooms.push([200, 140, 180, 100, "Balcony"]);
    }
    const o = rooms.map(([x, y, w, h, t]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${L}" stroke-width="3"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" font-size="12" font-family="Inter, sans-serif" fill="${L}">${t}</text>`).join("");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"><rect width="${W}" height="${H}" fill="#f4f6fa"/>${o}<rect x="60" y="148" width="30" height="5" fill="#f4f6fa"/><rect x="240" y="138" width="30" height="5" fill="#f4f6fa"/></svg>`;
  };

  /* Wide hero skyline for the home page. */
  KE.skyline = function () {
    const r = rng(2027), W = 1200, H = 620, gy = 520, id = "hero";
    let o = `<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A2A5E"/><stop offset=".55" stop-color="#2f4f86"/><stop offset=".85" stop-color="#e9a27a"/><stop offset="1" stop-color="#f6d3a6"/></linearGradient><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fb0d8"/><stop offset="1" stop-color="#2c4f86"/></linearGradient></defs>`;
    o += `<rect width="${W}" height="${H}" fill="url(#hs)"/><circle cx="880" cy="430" r="70" fill="#ffd89a" opacity=".85"/>`;
    for (let i = 0; i < 60; i++) o += `<circle cx="${r() * W}" cy="${r() * 220}" r="${r() * 1.3 + .3}" fill="#fff" opacity="${.4 + r() * .5}"/>`;
    let x = -20;
    while (x < W) { const bw = 40 + r() * 60, bh = 80 + r() * 200; o += `<rect x="${x}" y="${gy - bh}" width="${bw}" height="${bh}" fill="#1e3a6b" opacity=".85"/>`; x += bw + 4; }
    x = -10;
    while (x < W) {
      const bw = 60 + r() * 70, bh = 120 + r() * 260;
      o += `<rect x="${x}" y="${gy - bh}" width="${bw}" height="${bh}" fill="#132d58"/>` + windows(x + 6, gy - bh + 10, bw - 12, bh - 20, Math.max(3, Math.floor(bw / 16)), Math.floor(bh / 20), .45, r);
      if (r() > .7) o += `<rect x="${x + bw / 2 - 1}" y="${gy - bh - 30}" width="2" height="30" fill="#132d58"/><circle cx="${x + bw / 2}" cy="${gy - bh - 30}" r="2.5" fill="${RED}"/>`;
      x += bw + 10 + r() * 30;
    }
    o += `<rect y="${gy}" width="${W}" height="${H - gy}" fill="#0b1f42"/><rect y="${gy + 30}" width="${W}" height="2" fill="#f6d3a6" opacity=".35"/>`;
    for (let i = 0; i < 20; i++) o += tree(i * 64 + r() * 20, gy + 4, 1.2 + r() * .4, r).replace(/#3f7a4f|#4d8c5c/g, "#0e2a4f").replace(/#6b4f3a|#7a5a3e/g, "#0e2a4f");
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o.replace(/(\d+\.\d)\d+/g, "$1")}</svg>`;
  };

  /* Illustrative city map with pins. */
  KE.cityMap = function (cityKey, items, activeId) {
    const r = rng(cityKey.length * 977 + cityKey.charCodeAt(0)), W = 600, H = 400;
    let o = `<rect width="${W}" height="${H}" fill="#e9eef4"/>`;
    for (let i = 0; i < 9; i++) o += `<rect x="${r() * W}" y="${r() * H}" width="${60 + r() * 90}" height="${40 + r() * 60}" rx="8" fill="#dfe8d4"/>`;
    o += `<path d="M0 ${H * .7} C${W * .3} ${H * .55} ${W * .5} ${H * .95} ${W} ${H * .8}" stroke="#a8c6e6" stroke-width="18" fill="none"/>`;
    for (let i = 1; i < 6; i++) o += `<line x1="${i * W / 6 + r() * 20}" y1="0" x2="${i * W / 6 - r() * 30}" y2="${H}" stroke="#fff" stroke-width="${i % 3 ? 4 : 9}"/>`;
    for (let i = 1; i < 4; i++) o += `<line x1="0" y1="${i * H / 4 + r() * 20}" x2="${W}" y2="${i * H / 4 - r() * 20}" stroke="#fff" stroke-width="${i % 2 ? 9 : 4}"/>`;
    const seen = new Set();
    items.forEach(p => {
      const x = p.x / 100 * W, y = p.y / 100 * H, on = p.id === activeId;
      if (!seen.has(p.locality)) { seen.add(p.locality); o += `<text x="${x}" y="${y + 26}" text-anchor="middle" font-size="12" font-family="Inter, sans-serif" fill="#4a5b78">${p.locality}</text>`; }
      o += `<a href="property.html#${p.id}" aria-label="${p.title}"><g class="pin"><path d="M${x} ${y} c-10 -14 -14 -20 -14 -26 a14 14 0 0 1 28 0 c0 6 -4 12 -14 26z" fill="${on ? RED : NAVY}" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y - 26}" r="5" fill="#fff"/></g></a>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Illustrative map of ${cityKey}">${o}</svg>`;
  };
}
