/* GBA Disaster War Room. Plain JS, no build step. Data: data/data.js (window.WR). */
(function () {
"use strict";
const D = window.WR;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n, d) => n == null ? "NF" : Number(n).toLocaleString("en-IN", { maximumFractionDigits: d == null ? 2 : d });
const C = { s1: "#3987e5", s2: "#d95926", s3: "#199e70", s4: "#c98500", s7: "#9085e9", crit: "#d03b3b", warn: "#fab219", good: "#0ca30c", mute: "#5b6a7e", seq: ["#22344b", "#184f95", "#2a78d6", "#6da7ec", "#b7d3f6"] };

/* ---------- Source registry: every rendered figure registers here; shown only on the Sources tab ---------- */
const CITES = {};
function cite(section, label, value, s) {
  (CITES[section] = CITES[section] || []).push({ label, value, s: s || [] });
}

/* ---------- Tooltip ---------- */
const tip = $("#tip");
function showTip(e, html) { tip.innerHTML = html; tip.hidden = false; moveTip(e); }
function moveTip(e) {
  const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
  let x = e.clientX + pad, y = e.clientY + pad;
  if (x + w > innerWidth - 8) x = e.clientX - w - pad;
  if (y + h > innerHeight - 8) y = e.clientY - h - pad;
  tip.style.left = x + "px"; tip.style.top = y + "px";
}
function hideTip() { tip.hidden = true; }
function bindTips(root) {
  root.querySelectorAll("[data-tip]").forEach((n) => {
    n.addEventListener("mouseenter", (e) => showTip(e, n.getAttribute("data-tip")));
    n.addEventListener("mousemove", moveTip);
    n.addEventListener("mouseleave", hideTip);
  });
}

/* ---------- Chart helpers (SVG) ---------- */
function svg(w, h, inner) { return `<svg viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`; }
function measure(el) { return Math.max(320, Math.min(el.clientWidth || 640, 1100)); }

// Horizontal bars. rows: {k, v, color, tip, valLabel}
function hbar(el, rows, o) {
  o = o || {};
  const W = measure(el), lw = Math.min(o.labelW || 220, W * 0.45), rh = 26, pad = 6, vw = 80;
  const max = o.max || Math.max(...rows.map((r) => r.v || 0)) || 1;
  const bw = W - lw - vw - 8;
  let g = "";
  rows.forEach((r, i) => {
    const y = i * (rh + pad);
    const len = r.v == null ? 0 : Math.max(2, (r.v / max) * bw);
    g += `<g data-tip="${esc(r.tip || r.k + ": " + fmt(r.v))}">`;
    g += `<rect x="0" y="${y}" width="${W}" height="${rh}" fill="transparent"/>`;
    g += `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" class="lbl">${esc(trunc(r.k, Math.floor(lw / 7.4)))}</text>`;
    if (r.v == null) g += `<text x="${lw + 4}" y="${y + rh / 2 + 4}" class="mut">NF</text>`;
    else {
      g += `<path d="${barPath(lw, y + 4, len, rh - 8)}" fill="${r.color || C.s1}"/>`;
      g += `<text x="${lw + len + 6}" y="${y + rh / 2 + 4}">${esc(r.valLabel || fmt(r.v))}</text>`;
    }
    g += `</g>`;
  });
  el.innerHTML = svg(W, rows.length * (rh + pad), g);
  bindTips(el);
}
function barPath(x, y, w, h) { // rounded data end only
  const r = Math.min(4, w / 2, h / 2);
  return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
}
function trunc(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

// Horizontal grouped bars. series: [{key, name, color}]
function hgroup(el, rows, series, o) {
  o = o || {};
  const W = measure(el), lw = o.labelW || 150, bh = 12, gap = 2, grp = series.length * (bh + gap) + 12, vw = 50;
  const max = o.max || Math.max(...rows.flatMap((r) => series.map((s) => r[s.key] || 0))) || 1;
  const bw = W - lw - vw;
  let g = "";
  rows.forEach((r, i) => {
    const y0 = i * grp;
    g += `<text x="${lw - 8}" y="${y0 + (series.length * (bh + gap)) / 2 + 4}" text-anchor="end" class="lbl">${esc(r.k)}</text>`;
    series.forEach((s, j) => {
      const v = r[s.key], y = y0 + j * (bh + gap), len = v ? Math.max(2, (v / max) * bw) : 0;
      g += `<g data-tip="${esc(r.k + ", " + s.name + ": " + (v == null ? "NF" : fmt(v)) + (o.unit || ""))}"><rect x="${lw}" y="${y}" width="${bw}" height="${bh}" fill="transparent"/>`;
      if (v) g += `<path d="${barPath(lw, y, len, bh)}" fill="${s.color}"/>`;
      g += `<text x="${lw + len + 5}" y="${y + bh - 2}" class="mut">${v == null ? "NF" : fmt(v)}</text></g>`;
    });
  });
  el.innerHTML = legend(series) + svg(W, rows.length * grp, g);
  bindTips(el);
}
function legend(series) { return `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join("")}</div>`; }

// Horizontal stacked: parts [{key,name,color}]
function hstack(el, rows, parts, o) {
  o = o || {};
  const W = measure(el), lw = o.labelW || 170, rh = 24, pad = 8;
  const max = Math.max(...rows.map((r) => parts.reduce((a, p) => a + (r[p.key] || 0), 0)));
  const bw = W - lw - (o.totalW || 120);
  let g = "";
  rows.forEach((r, i) => {
    const y = i * (rh + pad); let x = lw;
    g += `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" class="lbl">${esc(r.k)}</text>`;
    parts.forEach((p, j) => {
      const v = r[p.key] || 0, w = (v / max) * bw;
      const last = j === parts.length - 1;
      g += `<g data-tip="${esc(r.k + ", " + p.name + ": " + fmt(v))}">`;
      g += last ? `<path d="${barPath(x, y, Math.max(w - 2, 1), rh)}" fill="${p.color}"/>` : `<rect x="${x}" y="${y}" width="${Math.max(w - 2, 1)}" height="${rh}" fill="${p.color}"/>`;
      if (w > 44) g += `<text x="${x + 6}" y="${y + rh / 2 + 4}" style="fill:#fff">${fmt(v, 0)}</text>`;
      g += `</g>`; x += w;
    });
    g += `<text x="${x + 6}" y="${y + rh / 2 + 4}" class="mut">${o.total ? o.total(r) : ""}</text>`;
  });
  el.innerHTML = legend(parts) + svg(W, rows.length * (rh + pad), g);
  bindTips(el);
}

// Vertical grouped columns (SDRF)
function vcols(el, rows, series, o) {
  const W = measure(el), H = 260, l = 46, b = 40, t = 10, r = 10;
  const max = Math.ceil(Math.max(...rows.flatMap((d) => series.map((s) => d[s.key] || 0))) / 200) * 200;
  const cw = (W - l - r) / rows.length, bw = Math.min(22, (cw - 10) / series.length);
  let g = "";
  for (let v = 0; v <= max; v += max / 4) {
    const y = t + (H - t - b) * (1 - v / max);
    g += `<line x1="${l}" x2="${W - r}" y1="${y}" y2="${y}" class="ax"/><text x="${l - 6}" y="${y + 4}" text-anchor="end" class="mut">${fmt(v, 0)}</text>`;
  }
  rows.forEach((d, i) => {
    const cx = l + i * cw + cw / 2;
    series.forEach((s, j) => {
      const v = d[s.key]; if (v == null) return;
      const h = (H - t - b) * (v / max), x = cx - (series.length * bw) / 2 + j * (bw + 2), y = H - b - h;
      g += `<g data-tip="${esc(d.y + ", " + s.name + ": Rs " + fmt(v) + " crore")}"><path d="M${x},${H - b}V${y + 4}Q${x},${y} ${x + 4},${y}H${x + bw - 4}Q${x + bw},${y} ${x + bw},${y + 4}V${H - b}Z" fill="${s.color}"/></g>`;
    });
    g += `<text x="${cx}" y="${H - b + 16}" text-anchor="middle" class="mut">${esc(d.y)}</text>`;
  });
  if (o && o.divider != null) { const x = l + o.divider * cw; g += `<line x1="${x}" x2="${x}" y1="${t}" y2="${H - b + 22}" stroke="#5b6a7e" stroke-dasharray="3 3"/><text x="${x + 6}" y="${t + 12}" class="mut">16th FC allocation</text>`; }
  el.innerHTML = legend(series) + svg(W, H, g);
  bindTips(el);
}

// Event timeline: x = date, circles sized by deaths
function timeline(el, evs) {
  const W = measure(el), H = 220, l = 20, r = 20, base = 170;
  const t0 = new Date("2017-01-01").getTime(), t1 = new Date("2027-01-01").getTime();
  const X = (d) => l + ((new Date(d).getTime() - t0) / (t1 - t0)) * (W - l - r);
  const col = { Flood: C.s1, Storm: C.s7, Collapse: C.s2, Crowd: C.crit, Fire: C.s4, Heat: C.s4, Water: C.s3, Rain: C.s1, Quake: C.mute };
  let g = `<line x1="${l}" x2="${W - r}" y1="${base}" y2="${base}" class="ax"/>`;
  for (let y = 2017; y <= 2026; y++) { const x = X(y + "-01-01"); g += `<line x1="${x}" x2="${x}" y1="${base}" y2="${base + 5}" class="ax"/><text x="${x + 2}" y="${base + 20}" class="mut">${y}</text>`; }
  evs.forEach((e) => {
    const x = X(e.d), d = e.deaths || 0, rad = d ? 5 + Math.sqrt(d) * 5 : 4, y = d ? base - 18 - rad - d * 4 : base;
    const tipH = `<b>${esc(e.d)} · ${esc(e.h)}</b><br>${esc(e.p)}<br>Deaths: ${e.deaths == null ? "NF" : e.deaths}<br>${esc(e.x)}`;
    g += `<g data-tip="${esc(tipH)}">${d ? `<line x1="${x}" x2="${x}" y1="${y}" y2="${base}" stroke="${col[e.h] || C.s1}" stroke-width="2" opacity=".5"/>` : ""}<circle cx="${x}" cy="${y}" r="${rad}" fill="${col[e.h] || C.s1}" stroke="#1c2430" stroke-width="2"/>${d ? `<text x="${x}" y="${y - rad - 4}" text-anchor="middle" class="lbl">${d}</text>` : ""}</g>`;
  });
  const used = [...new Set(evs.map((e) => e.h))];
  el.innerHTML = legend(used.map((h) => ({ name: h, color: col[h] || C.s1 }))) + svg(W, H, g);
  bindTips(el);
}

/* ---------- Tables ---------- */
function table(el, head, rows) {
  el.innerHTML = `<table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td${typeof c === "object" && c && c.cls ? ` class="${c.cls}"` : ""}>${typeof c === "object" && c ? c.h : (c === "NF" ? '<span class="nf">NF</span>' : esc(c))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
const num = (v, d) => ({ h: fmt(v, d), cls: "num" });
const badge = (tone, text) => ({ h: `<span class="badge b-${tone}">${esc(text)}</span>` });

/* ---------- Header ---------- */
$("#asof").textContent = D.asOf;
$("#headline").textContent = D.headline;
$("#draft").hidden = !D.headlineDraft;
$("#status").innerHTML = D.status.map((s) => { cite("Status strip", s.k, s.v + " (" + s.d + ")", s.s); return `<div class="chip tone-${s.tone}"><span class="k">${esc(s.k)}</span><b>${esc(s.v)}</b><span>${esc(s.d)}</span></div>`; }).join("");
$("#kpis").innerHTML = D.kpis.map((k) => { cite("Headline numbers", k.k, k.v, k.s); return `<div class="kpi"><div class="v">${esc(k.v)}</div><div class="k">${esc(k.k)}</div><div class="n">${esc(k.n)}</div></div>`; }).join("");

/* ---------- Tabs ---------- */
const rendered = {};
const renderers = { hazards: rHazards, watch: rWatch, corps: rMap, record: rRecord, structure: rStructure, money: rMoney, law: rLaw, account: rAccount, prior: rPrior, sources: rSources };
function show(t) {
  if (!renderers[t]) t = "watch";
  document.querySelectorAll("#tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.t === t));
  document.querySelectorAll(".panel").forEach((p) => (p.hidden = p.id !== "t-" + t));
  if (!rendered[t]) { renderers[t](); rendered[t] = true; }
  if (t === "account" && ACMAP) ACMAP.resize();
  if (location.hash !== "#" + t) history.replaceState(null, "", "#" + t);
}
document.querySelectorAll("#tabs button").forEach((b) => b.addEventListener("click", () => show(b.dataset.t)));

/* ---------- WATCH ---------- */
function rWatch() {
  $("#goal").textContent = D.goal;
  $("#goalLayers").innerHTML = D.goalLayers.map((l) => `<div class="layer"><b>${esc(l.k)}</b><div class="v">${esc(l.v)}</div><p>${esc(l.d)}</p></div>`).join("");
  const hz = { good: "Exists", warning: "Partial", critical: "Missing", neutral: "" };
  $("#hazMatrix").innerHTML = `<table><thead><tr><th>Hazard</th>${D.hazCols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${D.hazards.map((r) => `<tr><td><b>${esc(r.h)}</b></td>${r.c.map((c) => `<td><span class="badge b-${c[0]}">${hz[c[0]] || "n/a"}</span><div class="cell">${esc(c[1])}</div></td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const at = D.watch.filter((w) => w.st === "good").length;
  $("#watchScore").textContent = `${at} of ${D.watch.length} indicators at target`;
  const groups = [...new Set(D.watch.map((w) => w.L))];
  const tally = groups.map((g) => { const ws = D.watch.filter((w) => w.L === g); return { k: g, critical: ws.filter((w) => w.st === "critical").length, warning: ws.filter((w) => w.st === "warning").length, good: ws.filter((w) => w.st === "good").length }; });
  hstack($("#watchBars"), tally, [{ key: "critical", name: "Far from target", color: C.crit }, { key: "warning", name: "Behind or unclear", color: "#b98110" }, { key: "good", name: "At target", color: C.good }], { labelW: 120, total: (r) => { const n = r.critical + r.warning + r.good; return n + (n === 1 ? " indicator" : " indicators"); } });
  const label = { critical: "Far from target", warning: "Behind or unclear", good: "At target" };
  $("#watchGrid").innerHTML = D.watch.map((w) => `<div class="w"><div class="L"><span>${esc(w.L)}</span><span class="badge b-${w.st}">${label[w.st]}</span></div><div class="what">${esc(w.w)}</div><div class="pair"><div><small>Now</small><span>${esc(w.now)}</span></div><div><small>Target</small><span>${esc(w.tgt)}</span></div></div><div class="basis">Target basis: ${esc(w.basis)}</div><div class="next">Next change visible: ${esc(w.next)}</div></div>`).join("");
}
D.watch.forEach((w) => cite("Watch list", w.w, w.now + " (target " + w.tgt + ")", w.s));

/* ---------- MAP ---------- */
let MAP = null, GEO = {};
const GEOFILES = ["gba_corporations", "gba_wards", "gba_boundary", "lakes", "drains_osm", "flood_prone_points", "flood_vulnerable_points", "fire_stations", "lakes_bbmp_points", "assembly_ac"];
let geoP = null;
function loadGeo() {
  if (!geoP) geoP = Promise.all(GEOFILES.map((f) => fetch("geo/" + f + ".geojson").then((r) => r.json()).then((j) => (GEO[f] = j))));
  return geoP;
}
function countBy(fc, key) { const m = {}; fc.features.forEach((f) => { const k = f.properties[key]; if (k != null) m[k] = (m[k] || 0) + 1; }); return m; }
const STYLE = "https://tiles.openfreemap.org/styles/dark";

D.corps.forEach((c) => cite("GBA now", c.full, c.wards + " wards, " + c.area + " sq km, commissioner " + c.comm, c.s.concat(["tnm_gba", "dchron_area", "dh_369"])));
function rMap() { loadGeo().then(corpPanels); }
function initHeroMap() {
  loadGeo().then(() => {
    const fp = countBy(GEO.flood_prone_points, "uid"), fv = countBy(GEO.flood_vulnerable_points, "uid"), lk = countBy(GEO.lakes_bbmp_points, "uid"), fs = countBy(GEO.fire_stations, "uid");
    GEO.gba_wards.features.forEach((f) => { const u = f.properties.uid; f.properties.fp = fp[u] || 0; f.properties.fv = fv[u] || 0; f.properties.pts = (fp[u] || 0) + (fv[u] || 0); f.properties.lk = lk[u] || 0; f.properties.fs = fs[u] || 0; });
    const wide = innerWidth > 900;
    MAP = new maplibregl.Map({ container: "map", style: STYLE, bounds: [[77.40, 12.82], [77.82, 13.15]], fitBoundsOptions: { padding: { top: 20, bottom: wide ? 40 : 20, left: wide ? 300 : 10, right: wide ? 330 : 10 } }, attributionControl: { compact: true }, cooperativeGestures: !wide });
    MAP.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
    MAP.on("load", () => {
      const add = (id, data) => MAP.addSource(id, { type: "geojson", data });
      add("wards", GEO.gba_wards); add("corps", GEO.gba_corporations); add("lakes", GEO.lakes); add("drains", GEO.drains_osm);
      add("fp", GEO.flood_prone_points); add("fv", GEO.flood_vulnerable_points); add("fire", GEO.fire_stations);
      MAP.addLayer({ id: "wards-fill", type: "fill", source: "wards", paint: { "fill-color": ["step", ["get", "pts"], C.seq[0], 1, C.seq[1], 2, C.seq[2], 4, C.seq[3], 6, C.seq[4]], "fill-opacity": 0.55 } });
      MAP.addLayer({ id: "wards-line", type: "line", source: "wards", paint: { "line-color": "#0f141c", "line-width": 0.6 } });
      MAP.addLayer({ id: "wards-hi", type: "line", source: "wards", paint: { "line-color": "#ffffff", "line-width": 2 }, filter: ["==", ["get", "uid"], ""] });
      MAP.addLayer({ id: "lakes", type: "fill", source: "lakes", paint: { "fill-color": "#5fb3e8", "fill-opacity": 0.75 } });
      MAP.addLayer({ id: "drains", type: "line", source: "drains", paint: { "line-color": "#4fd1a5", "line-width": 1, "line-opacity": 0.7 }, layout: { visibility: "none" } });
      MAP.addLayer({ id: "corps", type: "line", source: "corps", paint: { "line-color": "#e8edf4", "line-width": 2.2 } });
      MAP.addLayer({ id: "corps-lbl", type: "symbol", source: "corps", layout: { "text-field": ["get", "corporation"], "text-size": 13, "text-font": ["Noto Sans Bold"] }, paint: { "text-color": "#ffffff", "text-halo-color": "#1c2430", "text-halo-width": 2 } });
      MAP.addLayer({ id: "fv", type: "circle", source: "fv", paint: { "circle-radius": 4, "circle-color": "#ec835a", "circle-stroke-color": "#1c2430", "circle-stroke-width": 1.5 } });
      MAP.addLayer({ id: "fp", type: "circle", source: "fp", paint: { "circle-radius": 5.5, "circle-color": C.crit, "circle-stroke-color": "#ffffff", "circle-stroke-width": 1.5 } });
      MAP.addLayer({ id: "fire", type: "circle", source: "fire", paint: { "circle-radius": 5, "circle-color": C.warn, "circle-stroke-color": "#1c2430", "circle-stroke-width": 2 }, layout: { visibility: "none" } });
      layerBox();
      MAP.on("click", "wards-fill", (e) => wardPanel(e.features[0].properties));
      MAP.on("mousemove", "wards-fill", () => (MAP.getCanvas().style.cursor = "pointer"));
      MAP.on("mouseleave", "wards-fill", () => (MAP.getCanvas().style.cursor = ""));
      MAP.on("click", "fp", (e) => { const p = e.features[0].properties; new maplibregl.Popup().setLngLat(e.lngLat).setHTML(`<b>Flood-prone spot</b><br>${esc(p.name || "")}<br>${esc(p.corporation)} · ward ${esc(p.ward_no)} ${esc(p.ward_name)}`).addTo(MAP); });
    });
  });
}
function layerBox() {
  const L = [
    ["Ward shade: mapped flood points", ["wards-fill"], C.seq[3], true],
    ["Flood-prone spots (70, named)", ["fp"], C.crit, true],
    ["Flood-vulnerable points (200)", ["fv"], "#ec835a", true],
    ["Lakes (OSM)", ["lakes"], "#5fb3e8", true],
    ["Drains and streams (OSM proxy)", ["drains"], "#4fd1a5", false],
    ["Fire stations (21)", ["fire"], C.warn, false],
    ["Corporation boundaries", ["corps", "corps-lbl"], "#e8edf4", true]
  ];
  $("#layerbox").innerHTML = L.map((l, i) => `<label><input type="checkbox" data-i="${i}" ${l[3] ? "checked" : ""}><i style="background:${l[2]}"></i>${esc(l[0])}</label>`).join("");
  $("#layerbox").querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => L[inp.dataset.i][1].forEach((id) => MAP.setLayoutProperty(id, "visibility", inp.checked ? "visible" : "none"))));
}
function wardPanel(p) {
  MAP.setFilter("wards-hi", ["==", ["get", "uid"], p.uid]);
  const m = D.mlas[p.ac_no] || [];
  const corp = D.corps.find((c) => c.c === p.corporation) || {};
  $("#side").innerHTML = `<p class="eyebrow">${esc(p.corporation)} corporation · ${esc(p.zone_name || "")}</p><h4>Ward ${esc(p.ward_no)}: ${esc(p.ward_name)}</h4><p class="muted">${esc(p.ward_name_kn || "")}</p>
  <dl><dt>Flood-prone spots</dt><dd>${p.fp}</dd><dt>Flood-vulnerable points</dt><dd>${p.fv}</dd><dt>Lakes (BBMP points)</dt><dd>${p.lk}</dd><dt>Fire stations</dt><dd>${p.fs}</dd><dt>Population 2011</dt><dd>${p.population_2011 ? fmt(p.population_2011, 0) : "NF"}</dd></dl>
  <p class="eyebrow">Answerable for this ward</p><dl><dt>Corporation Commissioner</dt><dd>${esc(corp.comm || "NF")}</dd><dt>Elected councillor</dt><dd>None since Sep 2020</dd><dt>Assembly seat</dt><dd>${esc(p.ac_no)} ${esc(p.ac_name || "")}</dd><dt>MLA</dt><dd>${esc(m[1] || "NF")} ${m[2] ? "(" + esc(m[2]) + ")" : ""}</dd><dt>DM plan (s.270)</dt><dd>None found</dd></dl>`;
}
function corpPanels() {
  const by = (fc) => countBy(fc, "corporation");
  const fp = by(GEO.flood_prone_points), fv = by(GEO.flood_vulnerable_points), lk = by(GEO.lakes_bbmp_points), fs = by(GEO.fire_stations);
  table($("#corpTable"), ["Corporation", "HQ", "Wards", "Area sq km", "Population (news)", "Flood-prone", "Vulnerable", "Lakes (pts)", "Fire stations", "Commissioner", "Since"],
    D.corps.map((c) => [c.full, c.hq, num(c.wards, 0), num(c.area, 0), c.pop, num(fp[c.c] || 0, 0), num(fv[c.c] || 0, 0), num(lk[c.c] || 0, 0), num(fs[c.c] || 0, 0), c.comm, c.since]));
  $("#corpNote").textContent = D.corpNote + " Point counts are computed from the mapped layers.";
  hbar($("#corpDensity"), D.corps.map((c) => ({ k: c.c, v: Math.round((((fp[c.c] || 0) + (fv[c.c] || 0)) / c.area) * 1000) / 10, tip: `${c.c}: ${(fp[c.c] || 0) + (fv[c.c] || 0)} points over ${c.area} sq km` })).sort((a, b) => b.v - a.v), { labelW: 90 });
  hgroup($("#corpPoints"), D.corps.map((c) => ({ k: c.c, fp: fp[c.c] || 0, fv: fv[c.c] || 0, fs: fs[c.c] || 0 })), [{ key: "fp", name: "Flood-prone spots", color: C.s1 }, { key: "fv", name: "Flood-vulnerable points", color: C.s2 }, { key: "fs", name: "Fire stations", color: C.s3 }], { labelW: 70 });
}

/* ---------- RECORD ---------- */
function rRecord() {
  const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const hz = { Flood: C.s1, Storm: C.s7, Collapse: C.s2, Crowd: C.crit, Fire: C.s4 };
  const fatal = D.events.filter((e) => e.deaths > 0);
  $("#timeline").innerHTML = legend(Object.keys(hz).map((k) => ({ name: k, color: hz[k] }))) + '<div id="tl2"></div>';
  hbar($("#tl2"), fatal.map((e) => ({ k: mon[+e.d.slice(5, 7) - 1] + " " + e.y + " · " + e.p, v: e.deaths, color: hz[e.h] || C.s1, tip: `<b>${esc(e.d)} · ${esc(e.h)}</b><br>${esc(e.p)}<br>Deaths: ${e.deaths}<br>${esc(e.x)}` })), { labelW: 330 });
  table($("#events"), ["Date", "Hazard", "Place", "Deaths", "What happened"], D.events.slice().reverse().map((e) => [e.d, e.h, e.p, e.deaths == null ? "NF" : num(e.deaths, 0), e.x]));
  hbar($("#rainRec"), D.rainRecords.map((r) => ({ k: r.m + " day record (" + r.y + ")", v: r.mm, valLabel: r.mm + " mm", tip: `${r.m}: ${r.mm} mm in ${r.y}; ${r.note}`, color: r.y >= 2024 ? C.s1 : C.mute })), { labelW: 160 });
  hbar($("#annual"), D.annualRain.map((r) => ({ k: r.k, v: r.mm, valLabel: fmt(r.mm, 1) + " mm" })), { labelW: 260 });
  hstack($("#spots"), D.floodSpots.map((s) => ({ k: s.y, done: s.done || 0, open: s.done == null ? 0 : s.n - s.done, unk: s.done == null ? s.n : 0 })), [{ key: "done", name: "Mitigated (stated)", color: C.s3 }, { key: "open", name: "Pending", color: C.crit }, { key: "unk", name: "Status not stated", color: C.mute }], { labelW: 80 });
  hstack($("#enc"), D.swd.enc.map((e) => ({ k: e.d, cl: e.cl, op: e.id - e.cl })), [{ key: "cl", name: "Cleared", color: C.s3 }, { key: "op", name: "Not cleared", color: C.crit }], { labelW: 150, total: (r) => fmt(r.cl + r.op, 0) + " identified" });
  $("#swdNote").textContent = D.swd.cag + " Drain length: 842 km (CAG 2021), about 860 km (2025).";
  hbar($("#lakesChart"), D.lakes.slice(0, 3).map((l) => ({ k: l.k, v: l.v, color: C.s1 })), { labelW: 250 });
  $("#landcover").textContent = D.landcover;
  hbar($("#lakeRecl"), [{ k: "Encroached", v: 472, color: C.crit }, { k: "Reclaimed", v: 17.38, color: C.s3 }], { labelW: 110 });
  table($("#conflicts"), ["Item", "Version A", "Version B"], D.conflicts);
}
D.events.forEach((e) => cite("Bengaluru record: events", e.d + " " + e.h + ", " + e.p, e.deaths == null ? "deaths NF" : e.deaths + " deaths", e.s));
D.rainRecords.forEach((r) => cite("Bengaluru record: rain", r.m + " day record", r.mm + " mm (" + r.y + ")", r.s));
D.annualRain.forEach((r) => cite("Bengaluru record: rain", r.k, r.mm + " mm", r.s));
D.floodSpots.forEach((s) => cite("Bengaluru record: flood spots", s.y, s.n + (s.done ? ", " + s.done + " mitigated" : ""), s.s));
D.swd.enc.forEach((e) => cite("Bengaluru record: drains", e.d, e.id + " identified, " + e.cl + " cleared", e.s));
D.swd.length.forEach((e) => cite("Bengaluru record: drains", e.k, e.v + " km", e.s));
cite("Bengaluru record: drains", "CAG 2021 encroachment and buffer findings", "714 of 2,626 no action", ["cag21"]);
D.lakes.forEach((l) => cite("Bengaluru record: lakes", l.k, fmt(l.v), l.s));
cite("Bengaluru record: lakes", "Land cover change 1973 to 2016", "built-up 8% to 77%", ["iisc_lc"]);

/* ---------- HEAT AND STORMS ---------- */
function rHazards() {
  hbar($("#heatMax"), D.heatMax.map((r) => ({ k: r.y, v: r.v, valLabel: r.v + " C", color: r.v >= 40 ? C.crit : C.s2 })), { labelW: 60, max: 42 });
  $("#heatMaxNote").textContent = D.heatMaxNote;
  hbar($("#lst"), D.lst.map((r) => ({ k: r.y, v: r.v, valLabel: r.v + " C", color: C.s2 })), { labelW: 60, max: 40 });
  $("#lstNote").textContent = D.lstNote;
  table($("#heatFacts"), ["Fact", "Value"], D.heatFacts.map((f) => [f.k, f.v]));
  table($("#hapCompare"), ["", "2024-25", "2025-26", "2026"], D.hapCompare);
  hbar($("#lightKA"), D.lightningKA.map((r) => ({ k: r.y, v: r.v, color: C.s7 })), { labelW: 60 });
  hbar($("#strikesBU"), D.strikesBU.map((r) => ({ k: r.y, v: r.v, color: C.s7 })), { labelW: 60 });
  hbar($("#treeFalls"), D.treeFalls.map((r) => ({ k: r.y, v: r.v, color: C.s3 })), { labelW: 130 });
  table($("#stormFacts"), ["Fact", "Value"], D.stormFacts.map((f) => [f.k, f.v]));
}
D.hazards.forEach((r) => r.c.forEach((c, i) => c[2].length && cite("Watch: hazard coverage", r.h + ": " + D.hazCols[i], c[1], c[2])));
cite("Heat", "Hottest station reading per year, Bengaluru Urban 2017 to 2024", "38.1 to 41.8 C", ["hap2526"]);
cite("Heat", "IMD April normal maximum 1991 to 2020", "34.1 C", ["imd_ext"]);
cite("Heat", "City observatory record", "39.2 C, 25 Apr 2016", ["oi_2016"]);
cite("Heat", "Mean land surface temperature 1989, 2004, 2019", "32.52, 36.47, 38.22 C", ["lst_fr"]);
cite("Heat", "Land surface temperature hotspots 2004 to 2024", "HAL, Singasandra, Nagarabhavi", ["lst_isprs"]);
D.heatFacts.forEach((f) => cite("Heat", f.k, f.v, f.s));
cite("Heat", "Heat action plans compared", "2024-25, 2025-26, 2026", ["hap2425", "hap2526", "hap26"]);
cite("Storms", "Lightning deaths, Karnataka 2018 to 2024", "107, 105, 75, 95, 113, 66, 80", ["tlap"]);
cite("Storms", "Cloud-to-ground strikes, Bengaluru Urban 2020 to 2024", "2,931 to 753", ["tlap"]);
cite("Storms", "Tree falls by financial year", "351, 1,121, 1,430", ["nk_asm"]);
D.stormFacts.forEach((f) => cite("Storms", f.k, f.v, f.s));

/* ---------- STRUCTURE ---------- */
function rStructure() {
  const miss = /NF|None|unclear|Needs an elected/i;
  $("#tiers").innerHTML = D.tiers.map((t) => `<div class="tier"><div class="tn">${esc(t.t)}</div><div class="ti">${t.items.map((i) => `<div class="node${miss.test(i.r) ? " miss" : ""}"><b>${esc(i.n)}</b><span>${esc(i.r)}</span></div>`).join("")}</div></div>`).join("");
  table($("#duties"), ["Duty", "Who", "Basis"], D.duties.map((d) => [d[0], d[1], d[2]]));
  const tone = { exists: ["good", "Exists"], partial: ["warning", "Partial"], missing: ["critical", "Missing"], unknown: ["neutral", "Not found"] };
  table($("#climate"), ["Item", "What the record shows"], D.climate.map((c) => [c.k, c.v]));
  table($("#bcapTargets"), ["Target", "Year", "Source strength"], D.bcapTargets);
  const lr = { aligned: ["good", "Referenced"], "no reference": ["critical", "No reference"] };
  table($("#links"), ["Plan", "Should connect to", ""], D.links.map((l) => [l.a, l.b, badge(lr[l.r][0], lr[l.r][1])]));
  $("#plans").innerHTML = D.plans.map((p) => `<div class="plan"><span class="badge b-${tone[p.st][0]}">${tone[p.st][1]}</span><b>${esc(p.p)}</b><span>${esc(p.d)}</span></div>`).join("");
}
D.tiers.forEach((t) => t.items.forEach((i) => cite("Structure", t.t + ": " + i.n, i.r, i.s)));
D.duties.forEach((d) => cite("Structure: flood duties", d[0], d[1], [d[3]]));
D.plans.forEach((p) => cite("Structure: plans", p.p, p.st, p.s));
D.climate.forEach((c) => cite("Structure: climate governance", c.k, c.v, c.s));
cite("Structure: climate governance", "Climate plan targets (news, unverified)", "16/26/56% by 2030/2040/2050", ["dh_bcapt", "tbi_wcap"]);
D.links.forEach((l) => l.s.length && cite("Structure: climate governance", l.a + " with " + l.b, l.r, l.s));

/* ---------- MONEY ---------- */
function rMoney() {
  vcols($("#sdrf"), D.sdrf, [{ key: "alloc", name: "Allocation or receipt (Centre + State)", color: C.s1 }, { key: "rel", name: "Centre share released", color: C.s2 }], { divider: 5 });
  $("#sdrfNote").textContent = D.sdrfNote;
  $("#pipes").innerHTML = D.pipes.map((p) => {
    const max = Math.max(...p.st.map((s) => s.v || 0)) || 1;
    return `<div class="pipe"><h4>${esc(p.n)}</h4>${p.st.map((s) => `<div class="stage"><span>${esc(s.k)}</span><div class="bar">${s.v ? `<i style="width:${Math.max(1, (s.v / max) * 100)}%"></i>` : ""}</div><span class="val">${s.v == null ? '<span class="nf">NF</span>' : fmt(s.v)}</span></div>`).join("")}<p class="muted">Unit: ${esc(p.u)}</p></div>`;
  }).join("");
  hbar($("#announce"), D.announce.map((a) => ({ k: a.y + " · " + a.k, v: a.v, tip: `${a.y}: ${a.k}, Rs ${fmt(a.v)} crore (${a.st})`, color: C.s1 })), { labelW: 300 });
  $("#announceNote").textContent = D.announceNote;
  hbar($("#cagMoney"), D.cagMoney.map((c) => ({ k: c.k, v: c.v, color: C.crit })), { labelW: 280 });
  $("#prepShare").textContent = D.prepShare;
  table($("#comp"), ["Item", "Norm 2022 to 2026", "Norm from 2026-27", "Karnataka or Bengaluru"], D.comp);
  $("#paid").textContent = D.paid;
}
D.sdrf.forEach((s) => cite("Money: state disaster fund", s.y, "allocation " + fmt(s.alloc) + (s.rel ? ", released " + fmt(s.rel) : ""), s.s));
D.pipes.forEach((p) => p.st.forEach((s) => cite("Money: pipelines", p.n + ": " + s.k, s.v == null ? "NF" : fmt(s.v) + " " + p.u, s.s)));
D.announce.forEach((a) => cite("Money: announced", a.y + " " + a.k, "Rs " + fmt(a.v) + " crore (" + a.st + ")", a.s));
D.cagMoney.forEach((c) => cite("Money: audit", c.k, "Rs " + fmt(c.v) + " crore", c.s));
cite("Money: audit", "Preparedness share of DM releases 2017 to 2023", "Rs 107.84 of 18,699.88 crore", ["cag25_3"]);
cite("Money: relief", "SDRF norms 2022 to 2026", "Rs 4 lakh per death; Rs 1.2 lakh full house", ["sdrf_norm"]);
cite("Money: relief", "Norms from 2026-27 (news)", "Rs 8 lakh per death", ["print_8l"]);
cite("Money: relief", "BBMP payout 2022", "Rs 26.74 crore to 10,699 households", ["dh_comp22"]);

/* ---------- LAW ---------- */
function rLaw() {
  const types = ["All", ...new Set(D.laws.map((l) => l.ty))];
  const stTone = (s) => (/missing|repealed|set aside/.test(s) ? "critical" : /challenged|pending|NF|amended/.test(s) ? "warning" : "good");
  let cur = "All";
  const draw = () => table($("#laws"), ["Instrument", "Year", "Type", "Key provision", "Who is responsible", "Status"], D.laws.filter((l) => cur === "All" || l.ty === cur).map((l) => [l.n, l.y, l.ty, l.key, l.who, badge(stTone(l.st), l.st)]));
  $("#lawFilters").innerHTML = types.map((t) => `<button aria-pressed="${t === "All"}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  $("#lawFilters").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { cur = b.dataset.t; $("#lawFilters").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); }));
  draw();
  hgroup($("#lakeBuf"), D.lakeBuffer, [{ key: "old", name: "Before (KTCDA 2014)", color: C.mute }, { key: "nw", name: "After (2025 amendment)", color: C.s1 }], { labelW: 120, unit: " m", max: 30 });
  hgroup($("#drainBuf"), D.drainBuffer, [{ key: "ngt", name: "NGT 2016 (set aside 2019)", color: "#3d4a5e" }, { key: "old", name: "Before 2025", color: C.mute }, { key: "nw", name: "After 2025 notification", color: C.s1 }], { labelW: 110, unit: " m" });
  $("#lawGaps").innerHTML = D.lawGaps.map((g) => `<li>${esc(g.g)}</li>`).join("");
}
D.laws.forEach((l) => cite("Law", l.n, l.st, l.s));
cite("Law: buffers", "Lake buffers by size", "0 to 30 m (was 30 m)", ["ktcda_bill"]);
cite("Law: buffers", "Drain buffers", "15/10/5 m (was 30/15/10 m)", ["dh_swdbuf", "mongabay_buf"]);
D.lawGaps.forEach((g) => cite("Law: gaps", g.g, "", g.s));

/* ---------- ACCOUNTABILITY ---------- */
let ACMAP = null;
function rAccount() {
  table($("#offices"), ["Office", "Holder", "Since", "Disaster duty"], D.offices.map((o) => [o.o, o.h, o.since, o.duty]));
  $("#council").innerHTML = D.council.map((c, i) => `<div class="${i === D.council.length - 1 ? "last" : ""}"><b>${esc(c.d)}</b> ${esc(c.e)}</div>`).join("");
  table($("#mps"), ["Constituency", "MP", "Party"], D.mps);
  table($("#findings"), ["Body", "Date", "Finding", "Held responsible or directed"], D.findings.map((f) => [f.b, f.d, f.f, f.w]));
  const lbl = { critical: "Not met", warning: "Unclear or behind", neutral: "Not yet due" };
  table($("#promises"), ["Statement", "By", "Date", "What the record shows", ""], D.promises.map((p) => [p.st, p.by, p.d, p.ev, badge(p.tone, lbl[p.tone])]));
  loadGeo().then(() => {
    const a = countBy(GEO.flood_prone_points, "ac_no"), b = countBy(GEO.flood_vulnerable_points, "ac_no");
    GEO.assembly_ac.features.forEach((f) => { const n = f.properties.ac_no; f.properties.pts = (a[n] || 0) + (b[n] || 0); const m = D.mlas[n] || []; f.properties.mla = m[1] || ""; f.properties.party = m[2] || ""; });
    const rows = GEO.assembly_ac.features.map((f) => f.properties).sort((x, y) => y.pts - x.pts);
    table($("#acList"), ["AC", "Name", "MLA", "Party", "Points"], rows.map((p) => [String(p.ac_no), (D.mlas[p.ac_no] || [p.ac_name])[0], p.mla || "NF", p.party || "NF", num(p.pts, 0)]));
    ACMAP = new maplibregl.Map({ container: "acmap", style: STYLE, bounds: [[77.3, 12.75], [77.85, 13.2]], attributionControl: { compact: true } });
    ACMAP.on("load", () => {
      ACMAP.addSource("ac", { type: "geojson", data: GEO.assembly_ac });
      ACMAP.addSource("gba", { type: "geojson", data: GEO.gba_boundary });
      ACMAP.addLayer({ id: "ac", type: "fill", source: "ac", paint: { "fill-color": ["step", ["get", "pts"], C.seq[0], 1, C.seq[1], 6, C.seq[2], 12, C.seq[3], 18, C.seq[4]], "fill-opacity": 0.7 } });
      ACMAP.addLayer({ id: "acl", type: "line", source: "ac", paint: { "line-color": "#0f141c", "line-width": 1 } });
      ACMAP.addLayer({ id: "gba", type: "line", source: "gba", paint: { "line-color": "#ffffff", "line-width": 2, "line-dasharray": [2, 1] } });
      ACMAP.on("click", "ac", (e) => { const p = e.features[0].properties; new maplibregl.Popup().setLngLat(e.lngLat).setHTML(`<b>${esc(p.ac_no)} ${esc(p.ac_name)}</b><br>MLA: ${esc(p.mla)} (${esc(p.party)})<br>Mapped flood points: ${p.pts}`).addTo(ACMAP); });
    });
  });
}
D.offices.forEach((o) => cite("Accountability: offices", o.o, o.h + (o.since !== "NF" ? ", since " + o.since : ""), o.s));
cite("Accountability: elected", "28 MLAs, Bengaluru district (AC 150 to 177)", "as on 01-09-2026", ["kla"]);
cite("Accountability: elected", "4 Lok Sabha MPs", "2024", ["cm_mps"]);
D.council.forEach((c) => cite("Accountability: council", c.d, c.e, c.s));
D.findings.forEach((f) => cite("Accountability: findings", f.b + ", " + f.d, f.f, f.s));
D.promises.forEach((p) => cite("Accountability: deadlines", p.st, p.ev, p.s));

/* ---------- PRIORITIES ---------- */
function rPrior() {
  const t = { behind: ["critical", "Behind"], partial: ["warning", "Partial"], unknown: ["neutral", "Not found"] };
  table($("#ndma"), ["NDMA 2010 says", "Bengaluru record", ""], D.ndmaCheck.map((n) => [n.g, n.now, badge(t[n.st][0], t[n.st][1])]));
  table($("#priorities"), ["Document", "Date", "Stated priority"], D.priorities.map((p) => [p.doc, p.d, p.p]));
  const at = { aligned: ["good", "Aligned"], "not aligned": ["critical", "Not aligned"], "no reference": ["warning", "No reference"], reported: ["neutral", "Reported only"] };
  table($("#alignment"), ["Plan", "Should align with", "What the document says", ""], D.alignment.map((a) => [a.a, a.b, a.t, badge(at[a.r][0], at[a.r][1])]));
}
D.ndmaCheck.forEach((n) => cite("Priorities: NDMA checklist", n.g, n.now, n.s));
D.priorities.forEach((p) => cite("Priorities: stated", p.doc, p.p, p.s));
D.alignment.forEach((a) => cite("Priorities: alignment", a.a + " with " + a.b, a.r, a.s));

/* ---------- SOURCES ---------- */
function rSources() {
  $("#nf").innerHTML = D.nf.map((n) => `<li>${esc(n)}</li>`).join("");
  const S = D.SRC, link = (id) => { const s = S[id]; return s ? `<span class="tag ${s[2]}">${s[2]}</span> <a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a> <span class="muted">(${esc(s[3])})</span>` : `<span class="nf">missing source ${esc(id)}</span>`; };
  $("#cites").innerHTML = Object.keys(CITES).map((sec) => `<details class="citegrp"><summary>${esc(sec)} <span class="muted">(${CITES[sec].length})</span></summary><div class="tablewrap"><table><thead><tr><th>Figure</th><th>Value</th><th>Source</th></tr></thead><tbody>${CITES[sec].map((c) => `<tr><td>${esc(c.label)}</td><td>${esc(c.value)}</td><td>${c.s.length ? c.s.map(link).join("<br>") : '<span class="nf">NF</span>'}</td></tr>`).join("")}</tbody></table></div></details>`).join("");
  const used = new Set(Object.values(CITES).flatMap((a) => a.flatMap((c) => c.s)));
  Object.values(D.mapLayers).forEach((l) => used.add(l.src));
  table($("#srcList"), ["Type", "Source", "Date"], Object.keys(S).filter((k) => used.has(k)).map((k) => [{ h: `<span class="tag ${S[k][2]}">${S[k][2]}</span>` }, { h: `<a href="${esc(S[k][1])}" target="_blank" rel="noopener">${esc(S[k][0])}</a>` }, S[k][3]]));
  table($("#layerSrc"), ["Layer", "Source", "Licence and note"], Object.entries(D.mapLayers).map(([k, l]) => [k, { h: link(l.src) }, l.lic]));
}

addEventListener("hashchange", () => show(location.hash.slice(1)));
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
initHeroMap();
show((location.hash || "#watch").slice(1));
})();
