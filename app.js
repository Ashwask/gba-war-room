/* GBA Disaster War Room. Plain JS, no build step. Data: data/data.js (window.WR), geo/*.geojson, geo/meta.json. */
(function () {
"use strict";
const D = window.WR;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n, d) => n == null ? "NF" : Number(n).toLocaleString("en-IN", { maximumFractionDigits: d == null ? 2 : d });
const C = { s1: "#3987e5", s2: "#d95926", s3: "#199e70", s4: "#c98500", s7: "#9085e9", crit: "#d03b3b", warn: "#fab219", good: "#0ca30c", mute: "#5b6a7e", seq: ["#22344b", "#184f95", "#2a78d6", "#6da7ec", "#b7d3f6"] };
const ST = { good: "At target", warning: "Behind", critical: "Far from target", nf: "Not in public record", neutral: "Count only" };

/* ---------- Source registry: every rendered figure registers here; shown only on the Sources tab ---------- */
const CITES = {};
function cite(section, label, value, s) {
  (CITES[section] = CITES[section] || []).push({ label, value, s: s || [] });
}

/* ---------- Tooltip (plain text; mouse, keyboard focus and tap) ---------- */
const tip = $("#tip");
function placeTip(x, y) {
  const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
  let l = x + pad, t = y + pad;
  if (l + w > innerWidth - 8) l = x - w - pad;
  if (t + h > innerHeight - 8) t = y - h - pad;
  tip.style.left = Math.max(8, l) + "px"; tip.style.top = Math.max(8, t) + "px";
}
function showTip(n, x, y) { tip.textContent = n.getAttribute("data-tip"); tip.hidden = false; placeTip(x, y); }
function hideTip() { tip.hidden = true; }
function tipAt(n) { const r = n.getBoundingClientRect(); showTip(n, r.left + r.width / 2, r.top); }
function bindTips(root) {
  root.querySelectorAll("svg[role=img]").forEach((s) => {
    const marks = [...s.querySelectorAll("[data-tip]")]; if (!marks.length) return;
    let i = -1;
    s.setAttribute("tabindex", "0");
    s.addEventListener("keydown", (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); marks.forEach((m) => m.classList.remove("on"));
      i = (i + d + marks.length) % marks.length; marks[i].classList.add("on"); tipAt(marks[i]);
    });
    s.addEventListener("blur", () => { marks.forEach((m) => m.classList.remove("on")); hideTip(); });
  });
  root.querySelectorAll("[data-tip]").forEach((n) => {
    if (!n.closest("svg")) { n.setAttribute("tabindex", "0"); n.setAttribute("aria-label", n.getAttribute("data-tip")); }
    n.addEventListener("mouseenter", (e) => showTip(n, e.clientX, e.clientY));
    n.addEventListener("mousemove", (e) => placeTip(e.clientX, e.clientY));
    n.addEventListener("mouseleave", hideTip);
    n.addEventListener("focus", () => tipAt(n));
    n.addEventListener("blur", hideTip);
    n.addEventListener("click", (e) => { if (tip.hidden) showTip(n, e.clientX, e.clientY); else hideTip(); });
  });
}

/* ---------- Chart helpers (SVG). Each chart gets a text summary as its accessible name. ---------- */
function svg(w, h, inner, label) { return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || "")}">${inner}</svg>`; }
function measure(el) { return Math.max(320, Math.min(el.clientWidth || 640, 1100)); }
function trunc(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
function barPath(x, y, w, h) { // rounded data end only
  const r = Math.min(4, w / 2, h / 2);
  return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
}
function legend(series) { return `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join("")}</div>`; }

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
    const val = r.v == null ? "NF" : (r.valLabel || fmt(r.v));
    g += `<g data-tip="${esc(r.tip || r.k + ": " + val)}">`;
    g += `<rect x="0" y="${y}" width="${W}" height="${rh}" fill="transparent"/>`;
    g += `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" class="lbl">${esc(trunc(r.k, Math.floor(lw / 7.4)))}</text>`;
    if (r.v == null) g += `<text x="${lw + 4}" y="${y + rh / 2 + 4}" class="mut">NF</text>`;
    else g += `<path d="${barPath(lw, y + 4, len, rh - 8)}" fill="${r.color || C.s1}"/><text x="${lw + len + 6}" y="${y + rh / 2 + 4}">${esc(val)}</text>`;
    g += `</g>`;
  });
  el.innerHTML = svg(W, rows.length * (rh + pad), g, rows.map((r) => r.k + ": " + (r.v == null ? "NF" : (r.valLabel || fmt(r.v)))).join("; "));
  bindTips(el);
}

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
  el.innerHTML = legend(series) + svg(W, rows.length * grp, g, rows.map((r) => r.k + ": " + series.map((s) => s.name + " " + (r[s.key] == null ? "NF" : fmt(r[s.key]))).join(", ")).join("; "));
  bindTips(el);
}

// Horizontal stacked: parts [{key,name,color}]
function hstack(el, rows, parts, o) {
  o = o || {};
  const W = measure(el), lw = o.labelW || 170, rh = 24, pad = 8;
  const max = Math.max(...rows.map((r) => parts.reduce((a, p) => a + (r[p.key] || 0), 0))) || 1;
  const bw = W - lw - (o.totalW || 120);
  let g = "";
  rows.forEach((r, i) => {
    const y = i * (rh + pad); let x = lw;
    g += `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" class="lbl">${esc(r.k)}</text>`;
    parts.forEach((p, j) => {
      const v = r[p.key] || 0, w = (v / max) * bw;
      if (!v) return;
      const last = parts.slice(j + 1).every((q) => !r[q.key]);
      g += `<g data-tip="${esc(r.k + ", " + p.name + ": " + fmt(v))}">`;
      g += last ? `<path d="${barPath(x, y, Math.max(w - 2, 1), rh)}" fill="${p.color}"/>` : `<rect x="${x}" y="${y}" width="${Math.max(w - 2, 1)}" height="${rh}" fill="${p.color}"/>`;
      if (w > 44) g += `<text x="${x + 6}" y="${y + rh / 2 + 4}" class="inbar">${fmt(v, 0)}</text>`;
      g += `</g>`; x += w;
    });
    g += `<text x="${x + 6}" y="${y + rh / 2 + 4}" class="mut">${o.total ? esc(o.total(r)) : ""}</text>`;
  });
  el.innerHTML = legend(parts) + svg(W, rows.length * (rh + pad), g, rows.map((r) => r.k + ": " + parts.map((p) => p.name + " " + fmt(r[p.key] || 0, 0)).join(", ")).join("; "));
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
  el.innerHTML = legend(series) + svg(W, H, g, rows.map((d) => d.y + ": " + series.map((s) => s.name + " " + (d[s.key] == null ? "n/a" : "Rs " + fmt(d[s.key]) + " crore")).join(", ")).join("; "));
  bindTips(el);
}

/* ---------- Tables: plain strings are escaped; {h} cells are HTML built in this file from escaped parts ---------- */
function table(el, head, rows) {
  el.innerHTML = `<table><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td${typeof c === "object" && c && c.cls ? ` class="${c.cls}"` : ""}>${typeof c === "object" && c ? c.h : (c === "NF" ? '<span class="nf">NF</span>' : esc(c))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
const num = (v, d) => ({ h: esc(fmt(v, d)), cls: "num" });
const badge = (tone, text) => ({ h: `<span class="badge b-${tone}">${esc(text)}</span>` });

/* ---------- Header ---------- */
$("#asof").textContent = D.asOf;
$("#headline").textContent = D.headline;
$("#headlineCalc").textContent = D.headlineCalc.text;
cite("Headline", "Drain encroachments removed, rate removed and rate added (computed)", "about 2,330 removed; about 107 to 122 a year removed; about 630 a year added; 16 to 18 years if no new cases", D.headlineCalc.s);
$("#draft").hidden = !D.headlineDraft;
const dayMs = 864e5, today = new Date(new Date().toDateString());
const dayText = (d) => { const m = /^DAYS_(SINCE|UNTIL):(.+)$/.exec(d); if (!m) return d; const n = Math.round((m[1] === "SINCE" ? today - new Date(m[2]) : new Date(m[2]) - today) / dayMs); return m[1] === "SINCE" ? `for ${n.toLocaleString("en-IN")} days (since ${new Date(m[2]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })})` : n >= 0 ? `in ${n} days (NDMA rule)` : `${-n} days ago (NDMA rule)`; };
$("#status").innerHTML = D.status.map((s) => { cite("Status strip", s.k, s.v, s.s); return `<div class="chip tone-${s.tone}"><span class="k">${esc(s.k)}</span><b>${esc(s.v)}</b><span>${esc(dayText(s.d))}</span></div>`; }).join("");
D.kpis.forEach((k) => { if (k.n === "DEATHS_BY_HAZARD") k.n = "News reports. " + deathsByHazard().filter((r) => r.d).map((r) => r.k + " " + r.d).join(", ") + ". No official count for each event; NCRB gives yearly city totals by cause."; });
$("#kpis").innerHTML = D.kpis.map((k) => { cite("Headline numbers", k.k, k.v, k.s); return `<div class="kpi" data-tip="${esc(k.n)}"><div class="v">${esc(k.v)}</div><div class="k">${esc(k.k)}</div></div>`; }).join("");
bindTips($("#kpis"));

/* ---------- Tabs (ARIA tabs pattern: arrows, Home, End; Back steps between tabs) ---------- */
const rendered = {};
const renderers = { overview: rOverview, hazards: () => { rRecord(); rHazards(); rWater(); }, places: rPlaces, system: rSystem, money: () => { tiles("money"); rMoney(); }, account: () => { tiles("law"); rLaw(); rAccount(); rLawCharts(); }, sources: rSources };
const tabs = [...document.querySelectorAll("#tabs [role=tab]")];
tabs.forEach((b) => { b.id = "tab-" + b.dataset.t; b.setAttribute("aria-controls", "t-" + b.dataset.t); const p = $("#t-" + b.dataset.t); p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", b.id); p.tabIndex = 0; });
function show(t, push) {
  if (!renderers[t]) t = "overview";
  tabs.forEach((b) => { const on = b.dataset.t === t; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
  document.querySelectorAll(".panel").forEach((p) => (p.hidden = p.id !== "t-" + t));
  if (!rendered[t]) { renderers[t](); rendered[t] = true; }
  if (t === "account" && ACMAP) ACMAP.resize();
  if (location.hash !== "#" + t) history[push ? "pushState" : "replaceState"](null, "", "#" + t);
}
tabs.forEach((b, i) => {
  b.addEventListener("click", () => show(b.dataset.t, true));
  b.addEventListener("keydown", (e) => {
    const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (k == null) return;
    e.preventDefault();
    const n = tabs[(k + tabs.length) % tabs.length];
    n.focus(); show(n.dataset.t, true);
  });
});

/* ---------- SMALL HELPERS: stat tiles, folds, gap-to-target bars, count charts ---------- */
const TONE = { good: C.good, warning: "#b98110", critical: C.crit, nf: C.mute, neutral: C.mute };
function tiles(key) {
  const el = $("#tiles-" + key); if (!el) return;
  el.innerHTML = D.tiles[key].map((t) => `<div class="tile"><div class="v">${esc(tileV(t.v))}</div><div class="k">${esc(t.k)}</div></div>`).join("");
}
function tileV(v) { const m = /^DAYS:(.+)$/.exec(v); return m ? Math.round((today - new Date(m[1])) / dayMs).toLocaleString("en-IN") : v; }
Object.entries(D.tiles).forEach(([k, arr]) => arr.forEach((t) => cite("Stat tiles: " + k, t.k, tileV(t.v), t.s)));
function progress(el, rows) {
  const W = measure(el), lw = Math.min(250, W * 0.42), rh = 26, pad = 6, vw = 130, bw = W - lw - vw;
  let g = "";
  rows.forEach((r, i) => {
    const y = i * (rh + pad), share = Math.min(1, r.v / r.t), len = Math.max(r.v > 0 ? 3 : 0, share * bw);
    g += `<g data-tip="${esc(r.k + ": " + r.lbl + " (" + ST[r.st] + ")")}"><rect x="0" y="${y}" width="${W}" height="${rh}" fill="transparent"/>`;
    g += `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" class="lbl">${esc(trunc(r.k, Math.floor(lw / 7.2)))}</text>`;
    g += `<rect x="${lw}" y="${y + 5}" width="${bw}" height="${rh - 10}" rx="3" fill="#2a3545"/>`;
    if (len) g += `<path d="${barPath(lw, y + 5, len, rh - 10)}" fill="${TONE[r.st]}"/>`;
    g += `<line x1="${lw + bw}" x2="${lw + bw}" y1="${y + 2}" y2="${y + rh - 2}" stroke="#e8edf4" stroke-width="2"/>`;
    g += `<text x="${lw + bw + 8}" y="${y + rh / 2 + 4}">${esc(r.lbl)}</text></g>`;
  });
  el.innerHTML = svg(W, rows.length * (rh + pad), g, rows.map((r) => r.k + ": " + r.lbl).join("; "));
  bindTips(el);
}
function counts(el, items, key, order, labels, lw) {
  const m = {}; items.forEach((x) => (m[x[key]] = (m[x[key]] || 0) + 1));
  hbar(el, order.filter((k) => m[k]).map((k) => ({ k: labels[k], v: m[k], color: TONE[{ exists: "good", partial: "warning", missing: "critical", unknown: "nf", behind: "warning", aligned: "good", "no reference": "nf", neutral: "neutral" }[k] || k] || C.s1 })), { labelW: lw || 170 });
}
function subnav() {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".subnav a").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const t = $(a.getAttribute("href")); if (!t) return; t.tabIndex = -1; t.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); t.focus({ preventScroll: true }); }));
}

/* ---------- OVERVIEW ---------- */
const holderGroup = (h) => /^High Court/.test(h) ? "Courts" : /^Union/.test(h) ? "Union" : /^State/.test(h) ? "State" : /^Corporations/.test(h) ? "Corporations" : "GBA";
function rOverview() {
  $("#goal").textContent = D.goal;
  $("#dutyTitle").textContent = `${D.watch.length} duties by holder and status`;
  $("#foldTitle").textContent = `The ${D.watch.length} duties, by stage`;
  $("#stages").innerHTML = D.stages.map((g, i) => {
    const ws = D.watch.filter((w) => w.stage === i + 1);
    const seg = ["critical", "warning", "nf", "good"].map((st) => { const n = ws.filter((w) => w.st === st).length; return n ? `<i style="flex:${n};background:${TONE[st]}" title="${n} ${ST[st]}"></i>` : ""; }).join("");
    return `<div class="cyc"><div class="rule"></div><p class="sn">${esc(g.n)}</p><h3>${esc(g.k)}</h3><p class="sd">${esc(g.d)}</p><p class="st">${esc(g.tools)}</p><div class="sv"><span class="v">${esc(g.stat)}</span><span class="k">${esc(g.statk)}</span></div><div class="sbar" role="img" aria-label="${ws.length} duties: ${["critical", "warning", "nf", "good"].map((st) => ws.filter((w) => w.st === st).length + " " + ST[st].toLowerCase()).join(", ")}">${seg}</div><p class="sc">${ws.length} ${ws.length === 1 ? "duty" : "duties"}: ${ws.filter((w) => w.st === "good").length} at target</p></div>`;
  }).join("");
  const sc = D.stages.map((g, i) => D.watch.filter((w) => w.stage === i + 1).length);
  table($("#cycleMap"), ["NDMP 2019 phase or chapter", "On this site", "What the record shows"], D.cycleMap.map((r) => [r[0], r[1], r[2]]));
  $("#stageNote").textContent = `Of the ${D.watch.length} duties this site tracks, ${sc[0]} are about averting and warning, ${sc[1]} about recording losses, ${sc[2]} about relief and ${sc[3]} about recovery. This count shows what we found in the written record. It is not a count of every legal duty. We found fewer public records for the period after a disaster.`;
  $("#healthTiles").innerHTML = D.healthTiles.map((t) => `<div class="tile"><div class="v">${esc(t.v)}</div><div class="k">${esc(t.k)}</div></div>`).join("");
  table($("#health"), ["Hazard", "Health pathway", "Record"], D.health.map((h) => [h.h, h.p, h.v]));
  $("#healthNote").textContent = D.healthNote;
  $("#riskFrame").innerHTML = D.riskFrame.map((f) => `<div class="rf"><p class="eyebrow">${esc(f.k)}</p><p class="cap">${esc(f.d)}</p>${f.items.map((i) => `<div class="rfi"><span class="v">${esc(i.v)}</span><span class="k">${esc(i.k)}</span></div>`).join("")}</div>`).join("");
  hgroup($("#riskDeaths"), deathsByHazard().map((r) => ({ k: r.k, d: r.d, n: r.n })), [{ key: "d", name: "Deaths", color: C.crit }, { key: "n", name: "Events recorded", color: C.s1 }], { labelW: 140 });
  progress($("#progress"), D.progress);
  const n = (st) => D.watch.filter((w) => w.st === st).length;
  $("#watchScore").textContent = `${n("good")} at target. ${n("warning")} behind. ${n("critical")} far from target. ${n("nf")} not in the public record.`;
  const order = ["State", "GBA", "Corporations", "Union", "Courts"];
  const tally = order.map((g) => { const ws = D.watch.filter((w) => holderGroup(w.holder) === g); return { k: g, critical: ws.filter((w) => w.st === "critical").length, warning: ws.filter((w) => w.st === "warning").length, nf: ws.filter((w) => w.st === "nf").length, good: ws.filter((w) => w.st === "good").length }; }).filter((r) => r.critical + r.warning + r.nf + r.good);
  hstack($("#watchBars"), tally, [{ key: "critical", name: ST.critical, color: C.crit }, { key: "warning", name: ST.warning, color: "#b98110" }, { key: "nf", name: ST.nf, color: C.mute }, { key: "good", name: ST.good, color: C.good }], { labelW: 110, totalW: 70, total: (r) => String(r.critical + r.warning + r.nf + r.good) });
  const hz = { good: "Exists", warning: "Partial", critical: "Missing", nf: "Not found" };
  const hzL = (c) => c[0] === "neutral" ? (/researched/i.test(c[1]) ? "Not researched" : "Not applicable") : hz[c[0]];
  $("#hazGrid").innerHTML = `<table class="grid"><thead><tr><th scope="col">Hazard</th>${D.hazCols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${D.hazards.map((r) => `<tr><th scope="row">${esc(r.h)}</th>${r.c.map((c, i) => `<td class="hc hc-${c[0]}" data-tip="${esc(r.h + ", " + D.hazCols[i] + ": " + c[1])}">${hzL(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  bindTips($("#hazGrid"));
  $("#statusRule").textContent = D.statusRule;
  $("#watchFolds").innerHTML = D.stages.map((g, gi) => {
    const c = g.n + " " + g.k;
    const ws = D.watch.filter((w) => w.stage === gi + 1);
    const sum = ["critical", "warning", "nf", "good"].map((st) => ws.filter((w) => w.st === st).length ? `<span class="badge b-${st}">${ws.filter((w) => w.st === st).length} ${ST[st].toLowerCase()}</span>` : "").join(" ");
    return `<details class="fold inner"><summary>${esc(c)} <span class="muted">(${ws.length})</span> ${sum}</summary><div class="watch">${ws.map((w) => `<div class="w"><div class="L"><span>${esc(w.L)} · ${esc(w.holder)}</span><span class="badge b-${w.st}">${ST[w.st]}</span></div><div class="what">${esc(w.w)}</div><div class="pair"><div><small>Record (${esc(w.asof)})</small><span>${esc(w.now)}</span></div><div><small>Target</small><span>${esc(w.tgt)}</span></div></div><div class="basis">Basis: ${esc(w.basis)}. Next: ${esc(w.next)}.</div></div>`).join("")}</div></details>`;
  }).join("");
  $("#inPlace").innerHTML = D.watch.filter((w) => w.st === "good").map((w) => `<li><b>${esc(w.w)}.</b> ${esc(w.now)}</li>`).join("");
}
(function () {
  const col = (i) => { const hs = D.hazards.filter((h) => h.c[i][0] !== "neutral"); return { n: hs.length, good: hs.filter((h) => h.c[i][0] === "good").length, part: hs.filter((h) => h.c[i][0] === "warning").length }; };
  const mk = (k, i) => { const c = col(i); return { k, v: c.good, t: c.n, lbl: `${c.good} of ${c.n} (${c.part} partial)`, st: "neutral", s: [] }; };
  const at = D.watch.filter((w) => w.st === "good").length;
  D.progress = D.progress.map((r) => r.k === "HAZARD_PLAN" ? mk("Hazards with a city plan", 2) : r.k === "HAZARD_WARN" ? mk("Hazards with a warning system", 1) : r.k === "HAZARD_DEATH" ? mk("Hazards with a public death count", 5) : r.k === "Duties at target" ? Object.assign(r, { v: at, t: D.watch.length, lbl: `${at} of ${D.watch.length}` }) : r);
})();
D.health.forEach((h) => cite("Overview: health", h.h + ": " + h.p, h.v, h.s));
D.healthTiles.forEach((t) => cite("Overview: health", t.k, t.v, t.s));
D.stages.forEach((g) => cite("Overview: disaster cycle", g.n + " " + g.k + ": " + g.statk, g.stat, g.s));
D.progress.forEach((r) => cite("Overview: gap to target", r.k, r.lbl, r.s.length ? r.s : ["gba_act"]));
D.floodProgress.forEach((r) => cite("Hazards: flood works", r.k, r.lbl, r.s));
D.riskFrame.forEach((f) => f.items.forEach((i) => i.s.length && cite("Overview: risk frame", f.k + ": " + i.k, i.v, i.s)));
function deathsByHazard() {
  const g = {}; D.events.forEach((e) => { const k = { Flood: "Flood and rain", Rain: "Flood and rain", Storm: "Storm", Collapse: "Building collapse", Crowd: "Crowd crush", Fire: "Fire", Heat: "Heat", Water: "Water scarcity", Quake: "Earthquake" }[e.h] || e.h; g[k] = g[k] || { d: 0, n: 0 }; g[k].d += e.deaths || 0; g[k].n += 1; });
  return Object.entries(g).map(([k, v]) => ({ k, d: v.d, n: v.n })).sort((a, b) => b.d - a.d);
}
D.watch.forEach((w) => cite("Watch list", w.w, w.now + " (" + w.asof + "; target " + w.tgt + ")", w.s));
D.hazards.forEach((r) => r.c.forEach((c, i) => c[2].length && cite("Watch: hazard coverage", r.h + ": " + D.hazCols[i], c[1], c[2])));

/* ---------- MAP DATA: each file loads on its own; a failure shows a note instead of blanking the page ---------- */
let MAP = null, ACMAP = null;
const GEO = {}, geoP = {};
function geo(f) {
  if (!geoP[f]) geoP[f] = fetch("geo/" + f + (f === "meta" ? ".json" : ".geojson")).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => (GEO[f] = j));
  return geoP[f];
}
function geoAll(list) { return Promise.allSettled(list.map(geo)).then((rs) => rs.filter((r) => r.status === "rejected").length); }
function countBy(fc, key) { const m = {}; ((fc && fc.features) || []).forEach((f) => { const k = f.properties[key]; if (k != null) m[k] = (m[k] || 0) + 1; }); return m; }
function mapFail(el, msg) { el.innerHTML = `<div class="mapfail" role="status">${esc(msg)}</div>`; }
const mapOK = () => typeof maplibregl !== "undefined" && (!maplibregl.supported || maplibregl.supported());
const STYLE = "https://tiles.openfreemap.org/styles/dark";
const HERO = ["gba_wards", "gba_corporations", "lakes", "flood_prone_points", "flood_vulnerable_points", "fire_stations", "lakes_bbmp_points", "meta"];

function initHeroMap() {
  if (!mapOK()) { mapFail($("#map"), "The map could not start in this browser (WebGL or the map library is unavailable). Every figure is still in the tabs below."); $("#layerbox").hidden = true; return; }
  geoAll(HERO).then((failed) => {
    if (failed) $("#mapNote").textContent = "Some map layers failed to load; counts may be incomplete. Reload to retry.";
    if (!GEO.gba_wards) { mapFail($("#map"), "Ward boundaries failed to load. Reload to retry."); return; }
    const fp = countBy(GEO.flood_prone_points, "uid"), fv = countBy(GEO.flood_vulnerable_points, "uid"), lk = countBy(GEO.lakes_bbmp_points, "uid"), fs = countBy(GEO.fire_stations, "uid");
    GEO.gba_wards.features.forEach((f) => { const u = f.properties.uid; f.properties.fp = fp[u] || 0; f.properties.fv = fv[u] || 0; f.properties.pts = (fp[u] || 0) + (fv[u] || 0); f.properties.lk = lk[u] || 0; f.properties.fs = fs[u] || 0; });
    const wide = innerWidth > 900;
    try {
      MAP = new maplibregl.Map({ container: "map", style: STYLE, bounds: [[77.40, 12.82], [77.82, 13.15]], fitBoundsOptions: { padding: { top: 20, bottom: wide ? 40 : 20, left: wide ? 300 : 10, right: wide ? 330 : 10 } }, attributionControl: { compact: true }, cooperativeGestures: !wide });
    } catch (e) { mapFail($("#map"), "The map could not start in this browser. Every figure is still in the tabs below."); $("#layerbox").hidden = true; return; }
    MAP.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
    MAP.on("load", () => {
      const empty = { type: "FeatureCollection", features: [] };
      const add = (id, data) => MAP.addSource(id, { type: "geojson", data: data || empty });
      add("wards", GEO.gba_wards); add("corps", GEO.gba_corporations); add("lakes", GEO.lakes); add("drains", empty);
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
      layerBox(); wardPick(); MAP.getCanvas().setAttribute("aria-label", "Ward map. " + MODES.flood.cap + " Use the ward list to read one ward.");
      MAP.on("click", "wards-fill", (e) => wardPanel(e.features[0].properties));
      MAP.on("mousemove", "wards-fill", () => (MAP.getCanvas().style.cursor = "pointer"));
      MAP.on("mouseleave", "wards-fill", () => (MAP.getCanvas().style.cursor = ""));
      MAP.on("click", "fp", (e) => { const p = e.features[0].properties; new maplibregl.Popup().setLngLat(e.lngLat).setText(`Flood-prone spot: ${p.name || "unnamed"}. ${p.corporation} corporation, ward ${p.ward_no} ${p.ward_name}`).addTo(MAP); });
    });
  });
}
const MODES = {
  flood: { cap: "Shade: mapped flood points per ward (BBMP lists, about one third of the 209 official spots). Bins: 0, 1, 2 to 3, 4 to 5, 6 or more. Zero points does not mean no flooding.", show: ["fp", "fv"], hide: ["fire"], paint: ["step", ["get", "pts"], C.seq[0], 1, C.seq[1], 2, C.seq[2], 4, C.seq[3], 6, C.seq[4]] },
  people: { cap: "Shade: people per sq km in each ward, from the 2011 count given to the 2025 wards in the delimitation (computed). Bins: under 10,000, 10,000 to 20,000, 20,000 to 35,000, 35,000 to 60,000, over 60,000; brighter is denser. The newest official count is from 2011. Outer wards grew most after 2011, so their density is probably too low here.", show: [], hide: ["fp", "fv", "fire"], paint: ["step", ["coalesce", ["get", "density_2011"], 0], C.seq[0], 10000, C.seq[1], 20000, C.seq[2], 35000, C.seq[3], 60000, C.seq[4]] },
  fire: { cap: "Shade: distance from the ward centre to the nearest listed fire station (km, computed). Bins: under 1.5, 1.5 to 3, 3 to 4.5, 4.5 to 6, over 6; brighter is farther. The list may be incomplete. This is not a response time.", paint: ["step", ["coalesce", ["get", "fire_km"], 0], C.seq[0], 1.5, C.seq[1], 3, C.seq[2], 4.5, C.seq[3], 6, C.seq[4]], show: ["fire"], hide: ["fp", "fv"] }
};
const LAYER_BOX = { fp: 1, fv: 2, fire: 5 };
function setMode(m) {
  MAP.setPaintProperty("wards-fill", "fill-color", MODES[m].paint);
  $("#mapCap").textContent = MODES[m].cap;
  MAP.getCanvas().setAttribute("aria-label", "Ward map. " + MODES[m].cap + " Use the ward list to read one ward.");
  const vis = (id, on) => { MAP.setLayoutProperty(id, "visibility", on ? "visible" : "none"); const cb = $(`#layerbox input[data-i="${LAYER_BOX[id]}"]`); if (cb) cb.checked = on; };
  MODES[m].show.forEach((id) => vis(id, true)); MODES[m].hide.forEach((id) => vis(id, false));
}
function layerBox() {
  const n = (f) => GEO[f] ? GEO[f].features.length : "?";
  const L = [
    ["Ward shade (see above)", ["wards-fill"], C.seq[3], true],
    [`Flood-prone spots (${n("flood_prone_points")} named, BBMP list)`, ["fp"], C.crit, true],
    [`Flood-vulnerable points (${n("flood_vulnerable_points")}, BBMP 2020)`, ["fv"], "#ec835a", true],
    ["Lakes (OSM)", ["lakes"], "#5fb3e8", true],
    ["Drains and streams (OSM proxy, loads on demand)", ["drains"], "#4fd1a5", false, "drains_osm"],
    [`Fire stations in source list (${n("fire_stations")}; may be incomplete)`, ["fire"], C.warn, false],
    ["Corporation boundaries", ["corps", "corps-lbl"], "#e8edf4", true]
  ];
  const modes = `<fieldset class="modes"><legend>Ward shade</legend>${[["flood", "Flood points"], ["people", "People per sq km (2011)"], ["fire", "Distance to fire station"]].map(([k, t], i) => `<label><input type="radio" name="mode" value="${k}" ${i ? "" : "checked"}>${t}</label>`).join("")}</fieldset>`;
  $("#layerbox").innerHTML = modes + L.map((l, i) => `<label><input type="checkbox" data-i="${i}" ${l[3] ? "checked" : ""}><i style="background:${l[2]}"></i>${esc(l[0])}</label>`).join("");
  $("#layerbox").querySelectorAll("input[name=mode]").forEach((r) => r.addEventListener("change", () => setMode(r.value)));
  $("#layerbox").querySelectorAll("input[data-i]").forEach((inp) => inp.addEventListener("change", () => {
    const l = L[inp.dataset.i];
    const apply = () => l[1].forEach((id) => MAP.setLayoutProperty(id, "visibility", inp.checked ? "visible" : "none"));
    if (inp.checked && l[4]) geo(l[4]).then((j) => { MAP.getSource("drains").setData(j); apply(); }).catch(() => { $("#mapNote").textContent = "Drain layer failed to load."; });
    else apply();
  }));
}
function wardPick() {
  const sel = $("#wardPick"); if (!sel) return;
  const by = {}; GEO.gba_wards.features.forEach((f, i) => { const c = f.properties.corporation || "Other"; (by[c] = by[c] || []).push([i, f.properties]); });
  sel.innerHTML = '<option value="">Choose a ward</option>' + Object.keys(by).sort().map((c) => `<optgroup label="${esc(c)}">${by[c].sort((a, b) => a[1].ward_no - b[1].ward_no).map(([i, p]) => `<option value="${i}">${esc(p.ward_no)} ${esc(p.ward_name)}</option>`).join("")}</optgroup>`).join("");
  sel.disabled = false;
  sel.addEventListener("change", () => {
    const f = GEO.gba_wards.features[sel.value]; if (!f) return;
    wardPanel(f.properties);
    const b = [[180, 90], [-180, -90]];
    const walk = (c) => typeof c[0] === "number" ? (b[0][0] = Math.min(b[0][0], c[0]), b[0][1] = Math.min(b[0][1], c[1]), b[1][0] = Math.max(b[1][0], c[0]), b[1][1] = Math.max(b[1][1], c[1])) : c.forEach(walk);
    walk(f.geometry.coordinates);
    MAP.fitBounds(b, { padding: 60, maxZoom: 14, duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600 });
  });
}
function wardPanel(p) {
  MAP.setFilter("wards-hi", ["==", ["get", "uid"], p.uid]);
  const m = D.mlas[p.ac_no] || [];
  const corp = D.corps.find((c) => c.c === p.corporation) || {};
  $("#wardInfo").innerHTML = `<p class="eyebrow">${esc(p.corporation)} corporation · ${esc(p.zone_name || "")}</p><h4>Ward ${esc(p.ward_no)}: ${esc(p.ward_name)}</h4><p class="muted" lang="kn">${esc(p.ward_name_kn || "")}</p>
  <dl><dt>Flood-prone spots</dt><dd>${p.fp}</dd><dt>Flood-vulnerable points</dt><dd>${p.fv}</dd><dt>Lakes (BBMP points)</dt><dd>${p.lk}</dd><dt>Fire stations in list</dt><dd>${p.fs}</dd><dt>Population (2011, as given to this ward)</dt><dd>${p.population_2011 ? esc(fmt(p.population_2011, 0)) : "NF"}</dd><dt>People per sq km (2011)</dt><dd>${p.density_2011 ? esc(fmt(p.density_2011, 0)) : "NF"}</dd><dt>Nearest listed fire station</dt><dd>${p.fire_km != null ? esc(p.fire_km) + " km (computed)" : "NF"}</dd><dt>Corporation DM plan (s.270), a duty of the ${esc(p.corporation)} corporation</dt><dd>None found</dd><dt>Elected councillor</dt><dd>None since Sep 2020</dd></dl>
  <p class="eyebrow">Office holders, for the record</p><dl><dt>Corporation Commissioner</dt><dd>${esc(corp.comm || "NF")} (since ${esc(corp.since || "NF")})</dd></dl>
  <p class="eyebrow">Elected representative</p><dl><dt>Assembly seat (2025 ward notification)</dt><dd>${esc(p.ac_no)} ${esc(p.ac_name || "")}</dd><dt>MLA</dt><dd>${esc(m[1] || "NF")}</dd></dl>
  <p class="muted">Names show who holds an office now; they are not a finding of fault. Points are pre-GBA BBMP lists; zero does not mean no flooding.</p>`;
}

/* ---------- CORPORATIONS ---------- */
D.corps.forEach((c) => cite("Corporations", c.full, c.wards + " wards, commissioner " + c.comm + " since " + c.since, c.s.concat(["tnm_gba", "dh_369"])));
function rCorps() {
  geoAll(HERO).then(() => {
    const by = (f) => countBy(GEO[f], "corporation");
    const fp = by("flood_prone_points"), fv = by("flood_vulnerable_points"), lk = by("lakes_bbmp_points"), fs = by("fire_stations");
    const area = (GEO.meta && GEO.meta.corp_area_sqkm) || {};
    table($("#corpTable"), ["Corporation", "HQ", "Wards", "Area sq km (from map)", "Population (news)", "Flood-prone", "Vulnerable", "Lakes (pts)", "Fire stations", "Commissioner", "Since"],
      D.corps.map((c) => [c.full, c.hq, num(c.wards, 0), num(area[c.c], 0), c.pop, num(fp[c.c] || 0, 0), num(fv[c.c] || 0, 0), num(lk[c.c] || 0, 0), num(fs[c.c] || 0, 0), c.comm, c.since]));
    $("#corpNote").textContent = D.corpNote + " Point counts and areas are computed from the cleaned map layers (points outside GBA removed).";
    hbar($("#corpDensity"), D.corps.map((c) => { const pts = (fp[c.c] || 0) + (fv[c.c] || 0); return { k: c.c, v: area[c.c] ? Math.round((pts / area[c.c]) * 1000) / 10 : null, tip: `${c.c}: ${pts} mapped points over ${fmt(area[c.c], 0)} sq km` }; }).sort((a, b) => b.v - a.v), { labelW: 90 });
    hgroup($("#corpPoints"), D.corps.map((c) => ({ k: c.c, fp: fp[c.c] || 0, fv: fv[c.c] || 0, fs: fs[c.c] || 0 })), [{ key: "fp", name: "Flood-prone spots", color: C.s1 }, { key: "fv", name: "Flood-vulnerable points", color: C.s2 }, { key: "fs", name: "Fire stations", color: C.s3 }], { labelW: 70 });
  });
}

/* ---------- RECORD ---------- */
const OTHER = ["Crowd", "Fire"];
function deathSummary() {
  const fatal = D.events.filter((e) => e.deaths > 0);
  const sum = (a) => a.reduce((t, e) => t + e.deaths, 0);
  const rain = fatal.filter((e) => !OTHER.includes(e.h)), other = fatal.filter((e) => OTHER.includes(e.h));
  const years = {}; rain.forEach((e) => (years[e.y] = (years[e.y] || 0) + e.deaths));
  const single = rain.filter((e) => e.single);
  return `${sum(fatal)} deaths across ${fatal.length} events in this record (news reports). In rain or storm events: ${sum(rain)} (${Object.keys(years).sort().map((y) => y + ": " + years[y]).join(", ")}), of which ${sum(single)} rests on a single source. Other emergencies: ${sum(other)} (${other.map((e) => e.h.toLowerCase() + " " + e.deaths).join(", ")}). No official count for each event; NCRB gives yearly city totals by cause.`;
}
function rRecord() {
  tiles("flood");
  hbar($("#hazDeaths"), deathsByHazard().map((r) => ({ k: r.k, v: r.d, valLabel: r.d + " (" + r.n + " events)", color: C.crit })).concat([{ k: "Heat", v: null }, { k: "Vector and water-borne disease", v: null }, { k: "Industrial and chemical", v: null }]), { labelW: 160 });
  const cov = (i) => D.hazards.map((h) => h.c[i][0]);
  hstack($("#hazCover"), [["Plan", 2], ["Warning", 1], ["Death count", 5]].map(([k, i]) => { const c = cov(i); return { k, good: c.filter((x) => x === "good").length, warning: c.filter((x) => x === "warning").length, cr: c.filter((x) => x === "critical").length, nf: c.filter((x) => x === "nf").length, na: c.filter((x) => x === "neutral").length }; }), [{ key: "good", name: "Exists", color: C.good }, { key: "warning", name: "Partial", color: "#b98110" }, { key: "cr", name: "Missing (primary record)", color: C.crit }, { key: "nf", name: "Not in public record", color: C.mute }, { key: "na", name: "Not applicable or not researched", color: "#3a4658" }], { labelW: 100, totalW: 40 });
  progress($("#floodProgress"), D.floodProgress);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hz = { Flood: C.s1, Storm: C.s7, Collapse: C.s2, Crowd: C.crit, Fire: C.s4 };
  const fatal = D.events.filter((e) => e.deaths > 0);
  $("#deathNote").textContent = deathSummary();
  $("#timeline").innerHTML = legend(Object.keys(hz).map((k) => ({ name: k, color: hz[k] }))) + '<div id="tl2"></div>';
  hbar($("#tl2"), fatal.map((e) => ({ k: mon[+e.d.slice(5, 7) - 1] + " " + e.y + " · " + e.p, v: e.deaths, color: hz[e.h] || C.s1, tip: `${e.d}, ${e.h}, ${e.p}. Deaths: ${e.deaths}${e.single ? " (single source)" : ""}. ${e.x}` })), { labelW: 330 });
  table($("#events"), ["Date", "Hazard", "Place", "Deaths", "What happened"], D.events.slice().reverse().map((e) => [e.d, e.h, e.p, e.deaths == null ? "NF" : num(e.deaths, 0), e.x]));
  hbar($("#rainRec"), D.rainRecords.map((r) => ({ k: r.m + " day record (" + r.y + ")", v: r.mm, valLabel: r.mm + " mm", tip: `${r.m}: ${r.mm} mm in ${r.y}; ${r.note}`, color: r.y >= 2024 ? C.s1 : C.mute })), { labelW: 160 });
  hbar($("#annual"), D.annualRain.map((r) => ({ k: r.k, v: r.mm, valLabel: fmt(r.mm, 1) + " mm" })), { labelW: 260 });
  hstack($("#spots"), D.floodSpots.map((s) => ({ k: s.y, done: s.done || 0, open: s.done == null ? 0 : s.n - s.done, unk: s.done == null ? s.n : 0 })), [{ key: "done", name: "Mitigated (stated)", color: C.s3 }, { key: "open", name: "Pending", color: C.crit }, { key: "unk", name: "Status not stated", color: C.mute }], { labelW: 80 });
  hstack($("#enc"), D.swd.enc.map((e) => ({ k: e.d, cl: e.cl, op: e.id - e.cl })), [{ key: "cl", name: "Cleared", color: C.s3 }, { key: "op", name: "Not cleared", color: C.crit }], { labelW: 150, total: (r) => fmt(r.cl + r.op, 0) + " identified" });
  $("#swdNote").textContent = D.swd.cag + " Drain length: " + D.swd.length.map((l) => fmt(l.v, 0) + " km (" + l.k + ")").join("; ") + ".";
  hbar($("#lakesChart"), D.lakes.filter((l) => /^Water bodies/.test(l.k)).map((l) => ({ k: (l.k.match(/\d{4}/) || [l.k])[0], v: l.v, color: C.s1 })), { labelW: 60 });
  $("#landcover").textContent = D.landcover + " BBMP counted 183 live lakes in its custody in 2025; that count uses a different definition and is not comparable.";
  const lk = (re) => (D.lakes.find((l) => re.test(l.k)) || {}).v;
  hbar($("#lakeRecl"), [{ k: "Encroached", v: lk(/encroached, BBMP/), color: C.crit }, { k: "Reclaimed", v: lk(/reclaimed/), color: C.s3 }], { labelW: 110 });
  table($("#conflicts"), ["Item", "Version A", "Version B"], D.conflicts);
}
D.events.forEach((e) => cite("Bengaluru record: events", e.d + " " + e.h + ", " + e.p, e.deaths == null ? "deaths NF" : e.deaths + " deaths" + (e.single ? " (single source)" : ""), e.s));
D.rainRecords.forEach((r) => cite("Bengaluru record: rain", r.m + " day record", r.mm + " mm (" + r.y + ")", r.s));
D.annualRain.forEach((r) => cite("Bengaluru record: rain", r.k, r.mm + " mm", r.s));
cite("Bengaluru record: rain", "Wettest year on record, City observatory", "2022: 1,958.6 mm", ["wx_2022"]);
D.floodSpots.forEach((s) => cite("Bengaluru record: flood spots", s.y, s.n + (s.done ? ", " + s.done + " mitigated" : ""), s.s));
D.swd.enc.forEach((e) => cite("Bengaluru record: drains", e.d, e.id + " identified, " + e.cl + " cleared", e.s));
D.swd.length.forEach((e) => cite("Bengaluru record: drains", e.k, e.v + " km", e.s));
cite("Bengaluru record: drains", "CAG 2021 encroachment and buffer findings", "714 of 2,626 no action", ["cag21"]);
D.lakes.forEach((l) => cite("Bengaluru record: lakes", l.k, fmt(l.v), l.s));
cite("Bengaluru record: lakes", "Land cover change 1973 to 2016", "built-up 8% to 77%", ["iisc_lc"]);

/* ---------- HEAT AND STORMS ---------- */
function rWater() {
  tiles("water"); tiles("other");
  hbar($("#gw"), [{ k: "Bengaluru Urban", v: 177.28, valLabel: "177%", color: C.crit }, { k: "Safe limit", v: 70, valLabel: "70%", color: C.mute }], { labelW: 120 });
  hbar($("#dengue"), D.dengue.map((r) => ({ k: r.y, v: r.v, tip: `${r.y}: ${fmt(r.v)} cases, ${r.d} deaths`, color: C.s2 })), { labelW: 60 });
  $("#dengueNote").textContent = D.dengueNote;
  table($("#water"), ["Item", "Record"], D.water.map((f) => [f.k, f.v]));
  const ob = {}; D.outbreaks.forEach((o) => { ob[o[2]] = (ob[o[2]] || 0) + 1; });
  hbar($("#outbreakChart"), Object.entries(ob).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ k, v, color: C.s1 })), { labelW: 130 });
  $("#outbreakNote").textContent = D.outbreakNote;
  table($("#outbreaks"), ["Start", "Area", "Disease", "Cases", "Deaths", "Water test"], D.outbreaks.map((o) => [o[0], o[1], o[2], num(o[3]), num(o[4]), o[5]]));
}
cite("Hazards: water and disease", "Dengue cases and deaths, Karnataka 2021 to 2025", "7,325 to 32,886 cases", ["ncvbdc"]);
cite("Hazards: water and disease", "Dengue, Bengaluru, 1 Jan to 20 Nov 2024", "15,565", ["ls_dengue24"]);
cite("Hazards: water and disease", "Outbreaks reported to IDSP, Bengaluru Urban, 2022 to 2026", D.outbreaks.length + " outbreaks", ["idsp_wk"]);
function rHazards() {
  tiles("heat"); tiles("storms"); subnav();
  hbar($("#rainDays"), D.rainDays.map((r) => ({ k: r.k, v: r.v, valLabel: r.v + " days", color: r.past ? C.mute : C.s1 })), { labelW: 130 });
  $("#rainDaysNote").textContent = D.rainDaysNote;
  table($("#climateFacts"), ["Item", "Record"], D.climateFacts.map((f) => [f.k, f.v]));
  table($("#ncrbCity"), ["Item", "Record"], D.ncrbCity.map((f) => [f.k, f.v]));
  table($("#services"), ["Date", "Service", "What the record shows"], D.services.map((r) => [r[0], r[1], r[2]]));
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
cite("Heat", "Hottest station reading per year, Bengaluru Urban 2017 to 2024", "38.1 to 41.8 C", ["hap2526"]);
cite("Heat", "IMD April normal maximum 1991 to 2020", "34.1 C", ["imd_ext"]);
cite("Heat", "City observatory record", "39.2 C, 25 Apr 2016", ["oi_2016"]);
cite("Heat", "IMD heatwave floor for plains (Zone B)", "40 C plus departure", ["hap26"]);
cite("Heat", "Mean land surface temperature 1989, 2004, 2019", "32.52, 36.47, 38.22 C", ["lst_fr"]);
cite("Heat", "Land surface temperature hotspots 2004 to 2024", "HAL, Singasandra, Nagarabhavi", ["lst_isprs"]);
D.heatFacts.forEach((f) => cite("Heat", f.k, f.v, f.s));
cite("Heat", "Heat action plans compared", "2024-25, 2025-26, 2026", ["hap2425", "hap2526", "hap26"]);
cite("Storms", "Lightning deaths, Karnataka 2018 to 2024", "107, 105, 75, 95, 113, 66, 80", ["tlap"]);
cite("Storms", "Cloud-to-ground strikes, Bengaluru Urban 2020 to 2024", "2,931 to 753", ["tlap"]);
cite("Storms", "Tree falls by financial year", "351, 1,121, 1,430 (2026-27 so far)", ["nk_asm"]);
D.stormFacts.forEach((f) => cite("Storms", f.k, f.v, f.s));

/* ---------- PLACES AND PEOPLE ---------- */
function rPlaces() {
  tiles("people");
  hbar($("#shelters"), D.shelters.map((r) => ({ k: r.k, v: r.v, color: /Needed/.test(r.k) ? C.mute : C.s3 })), { labelW: 120 });
  table($("#atRisk"), ["Group", "Record"], D.atRisk.map((f) => [f.k, f.v]));
  table($("#exposure"), ["Item", "Record"], D.exposure.map((f) => [f.k, f.v]));
  rCorps(); rAC();
}
/* ---------- RESPONSE SYSTEM ---------- */
function rSystem() {
  tiles("system");
  progress($("#hospCheck"), D.hospCheck.map((r) => ({ ...r, lbl: r.v + " of " + r.t, st: r.v / r.t >= 1 ? "good" : r.v / r.t >= 0.5 ? "warning" : "critical" })));
  table($("#hospFacts"), ["Item", "Record"], D.hospFacts.map((f) => [f.k, f.v]));
  table($("#channels"), ["Number or channel", "Record"], D.channels.map((f) => [f.k, f.v]));
  rStructure(); rPrior();
  table($("#capacity"), ["Item", "Record"], D.capacity.map((f) => [f.k, f.v]));
  counts($("#planChart"), D.plans, "st", ["exists", "partial", "missing", "unknown"], { exists: "Exists", partial: "Partial", missing: "Missing", unknown: "Not in public record" });
  counts($("#ndmaChart"), D.ndmaCheck, "st", ["partial", "behind", "unknown"], { partial: "Partial", behind: "Behind", unknown: "Not in public record" });
}
D.exposure.forEach((f) => cite("People: exposure", f.k, f.v, f.s));
D.capacity.forEach((f) => cite("People: capacity", f.k, f.v, f.s));
D.water.forEach((f) => cite("People: water and disease", f.k, f.v, f.s));
D.shelters.forEach((f) => cite("People: most at risk", "Night shelters: " + f.k, String(f.v), f.s));
D.atRisk.forEach((f) => cite("People: most at risk", f.k, f.v, f.s));
cite("Response: hospitals", "CAG test check of 29 health institutions", "23 disaster plans, 20 committees, 1 evacuation plan", ["cag24_health"]);
D.hospFacts.forEach((f) => cite("Response: hospitals", f.k, f.v, f.s));
D.channels.forEach((f) => cite("Response: helplines and coordination", f.k, f.v, f.s));
D.climateFacts.forEach((f) => cite("Hazards: climate", f.k, f.v, f.s));
cite("Hazards: climate", "Projected heavy rain days, Bengaluru Urban, 2021 to 2050", "over 100 mm: 2 to 31 or 47", ["ksapcc"]);
D.ncrbCity.forEach((f) => cite("Hazards: NCRB", f.k, f.v, f.s));
D.services.forEach((r) => cite("Hazards: services lost", r[0] + ", " + r[1], r[2], r[3]));
D.cycleMap.forEach((r) => cite("Overview: national plan phases", r[0], r[2], r[3]));

/* ---------- LIVE: official feeds, fetched at build time into data/live.json ---------- */
const AQI = [[50, "Good", "Minimal impact", C.good], [100, "Satisfactory", "Minor breathing discomfort for sensitive people", "#9ccc65"], [200, "Moderate", "Breathing discomfort for people with lung, asthma or heart disease", C.warn], [300, "Poor", "Breathing discomfort for most people on long exposure", "#ec835a"], [400, "Very poor", "Respiratory illness on long exposure", C.crit], [1e9, "Severe", "Affects healthy people; serious for people with disease", "#9b1c1c"]];
const aqiCat = (v) => AQI.find((c) => v <= c[0]);
const ago = (d) => { const n = Math.round((Date.now() - d) / dayMs); return n <= 0 ? "today" : n === 1 ? "1 day ago" : n + " days ago"; };
const ist = (d) => d.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) + " IST";
const hoursOld = (iso) => iso ? (Date.now() - new Date(iso)) / 36e5 : Infinity;
const FEED = { alerts: "NDMA alert feed", aqi: "direct CPCB feed", oaq: "OAQ feed" };
function rLive() {
  const box = $("#live");
  fetch("data/live.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((L) => {
    const errs = (L.errors || []).map((e) => e.split(":")[0]);
    const failed = (k) => errs.includes(k);
    const blr = (L.alerts || []).filter((a) => a.bengaluru).slice(0, 3);
    const aqi = L.aqi || [];
    box.innerHTML = `<div class="livecol"><p class="eyebrow">Alerts from NDMA SACHET that name Bengaluru (copied at build time)</p><p class="livehead" id="alertHead"></p><ul class="alerts" id="liveAlerts"></ul></div><div class="livecol"><p class="eyebrow">Air quality (latest available)</p><div id="liveAqi"></div></div><p class="cap livefoot"></p>`;
    const ul = $("#liveAlerts"), head = $("#alertHead");
    const alertsOld = failed("alerts") ? `The alert feed was not read at the last build. This is the last good copy${L.alerts_at ? " (" + ist(new Date(L.alerts_at)) + ")" : ""}. ` : "";
    if (!blr.length) head.textContent = alertsOld + (failed("alerts") ? "It names no Bengaluru alert." : "No recent alert names Bengaluru.");
    else { const d = new Date(blr[0].time); const all = (L.alerts || []).filter((x) => x.bengaluru).length; head.textContent = alertsOld + `Latest: ${ago(d)}. Showing ${blr.length} of ${all} alerts in the feed that name Bengaluru.`; }
    blr.forEach((a) => {
      const g = a.gist || {}, d = new Date(a.time);
      const li = document.createElement("li");
      const t = document.createElement("b"); t.textContent = (g.kinds && g.kinds.length ? g.kinds.join(", ").replace(/^./, (c) => c.toUpperCase()) : "Weather alert") + (g.window ? ", " + g.window : "");
      const m = document.createElement("span"); m.className = "meta"; m.textContent = `${(g.areas || []).join(" and ") || "Karnataka"} · ${ist(d)} · ${ago(d)}`;
      const det = document.createElement("details"); const sm = document.createElement("summary"); sm.textContent = "Original text (the feed cuts long alerts)"; const p = document.createElement("p"); p.textContent = a.text; p.lang = /[ಀ-೿]/.test(a.text) ? "kn" : "en"; det.append(sm, p);
      li.append(t, m, det); ul.appendChild(li);
    });
    const wrap = $("#liveAqi");
    const PM = [[30, "Good", C.good], [60, "Satisfactory", "#9ccc65"], [90, "Moderate", C.warn], [120, "Poor", "#ec835a"], [250, "Very poor", C.crit], [1e9, "Severe", "#9b1c1c"]];
    const ink = (c) => (c === C.crit || c === "#9b1c1c" ? "#ffffff" : "#0f141c");
    const oaqRows = (L.oaq || []).filter((r) => typeof r.pm25 === "number" && isFinite(r.pm25));
    const oaqAge = hoursOld(L.oaq_at);
    if (oaqRows.length && oaqAge <= 12) {
      const v = oaqRows.map((r) => r.pm25).sort((x, y) => x - y), h = v.length >> 1, med = Math.round((v.length % 2 ? v[h] : (v[h - 1] + v[h]) / 2) * 10) / 10, band = PM.find((b) => med <= b[0]);
      wrap.innerHTML = `<div class="aqirow"><span class="aqiv">${esc(med)}</span><span class="cap">µg/m³ PM2.5</span><span class="aqic" style="background:${band[2]};border-color:${band[2]};color:${ink(band[2])}">${esc(band[1])} (guide only)</span></div><p class="livehead"></p><p class="cap prov"></p>`;
      wrap.querySelector(".livehead").textContent = `Middle value of ${oaqRows.length} sensor networks in Bengaluru (OAQ), read ${ist(new Date(L.oaq_at))}. Each network gives a rolling average over its own window. The band uses CPCB 24-hour PM2.5 limits as a guide only.`;
      wrap.querySelector(".prov").textContent = oaqRows.map((r) => `${r.provider} ${r.pm25}`).join(" · ") + " µg/m³.";
    } else if (oaqRows.length) {
      const p = document.createElement("p"); p.className = "livehead";
      p.textContent = `No OAQ reading in the last 12 hours${L.oaq_at ? "; last read " + ist(new Date(L.oaq_at)) : ""}. Open the OAQ map for current values.`;
      wrap.appendChild(p);
    }
    const cpcbAge = hoursOld(L.aqi_at || (aqi[0] && aqi[0].time && aqi[0].time.replace(/^(\d\d)-(\d\d)-(\d{4}) /, "$3-$2-$1T") + "+05:30"));
    if (aqi.length && cpcbAge <= 48) {
      const vals = aqi.map((a) => a.aqi).sort((x, y) => x - y), med = vals[vals.length >> 1], top = aqi[0], c = aqiCat(med);
      if (!wrap.querySelector(".aqirow")) wrap.insertAdjacentHTML("afterbegin", `<div class="aqirow"><span class="aqiv">${esc(med)}</span><span class="cap">AQI</span><span class="aqic" style="background:${c[3]};border-color:${c[3]};color:${ink(c[3])}">${esc(c[1])}</span></div>`);
      const p = document.createElement("p"); p.className = "cap";
      p.textContent = (failed("aqi") ? "Last direct CPCB reading" : "CPCB stations") + `: city median AQI ${med} (${c[1]}). Highest ${top.station.replace(/, Bengaluru.*$/, "")}, AQI ${top.aqi}, ${top.time.replace(/:00$/, "")} IST.`;
      wrap.appendChild(p);
    }
    const oq = document.createElement("div"); oq.className = "oaq";
    const lk = document.createElement("a"); lk.href = "https://oaq.notf.in/"; lk.target = "_blank"; lk.rel = "noopener"; lk.textContent = "Street-level map on oaq.notf.in";
    const lic = document.createElement("p"); lic.className = "cap"; lic.textContent = "OAQ: open hyperlocal air quality data (NOTF, Rainmatter Foundation). Networks: CPCB, CSTEP Airnet, Aurassure and others. The middle value above is computed from OAQ data and shared under ";
    const cc = document.createElement("a"); cc.href = "https://creativecommons.org/licenses/by-nc-sa/4.0/"; cc.target = "_blank"; cc.rel = "noopener"; cc.textContent = "CC BY-NC-SA 4.0"; lic.append(cc, ".");
    oq.append(lk, lic); wrap.appendChild(oq);
    const notes = (L.errors || []).map((e) => e.split(":")[0]).filter((k, i, a) => FEED[k] && a.indexOf(k) === i).map((k) => k === "oaq" && /no API key/.test((L.errors || []).join(" ")) ? "" : `The ${FEED[k]} was not read at the last build, so its data is older.`).filter(Boolean);
    const stale = hoursOld(L.fetched_iso) > 12 ? ` This build is over 12 hours old.` : "";
    box.querySelector(".livefoot").textContent = `Fetched ${L.fetched} at build time. The site tries to rebuild every 6 hours.${stale} Alert summaries come from keywords, not a full translation; open "Original text" to read the alert.` + (notes.length ? " " + notes.join(" ") : "");
  }).catch(() => { box.innerHTML = '<p class="cap livefoot" role="status">Live feeds unavailable. The rest of the page still works.</p>'; });
}
cite("Live strip", "AQI categories and health statements", "CPCB National AQI", ["cpcb_cat"]);
cite("Live strip", "PM2.5 bands (24-hour): 0 to 30 good, 31 to 60 satisfactory, 61 to 90 moderate, 91 to 120 poor, 121 to 250 very poor, over 250 severe", "CPCB breakpoints", ["cpcb_pm"]);
cite("Live strip", "PM2.5 band on the OAQ value", "guide only: network averaging windows are not stated", ["oaq", "cpcb_pm"]);
cite("Live strip", "Hyperlocal air quality sensors, Bengaluru", "link, and data at build time with an API key", ["oaq"]);
cite("Live strip", "Public alerts for Karnataka", "fetched at build time", ["sachet_ka"]);
cite("Live strip", "Hourly air quality, Bengaluru stations", "fetched at build time", ["cpcb_aqi"]);

/* ---------- STRUCTURE ---------- */
function rStructure() {
  $("#tiers").innerHTML = D.tiers.map((t) => `<div class="tier"><div class="tn">${esc(t.t)}</div><div class="ti">${t.items.map((i) => `<div class="node${i.st === "miss" ? " miss" : i.st === "nf" ? " nfnode" : ""}"><b>${esc(i.n)}</b><span>${esc(i.r)}</span></div>`).join("")}</div></div>`).join("");
  table($("#duties"), ["Duty", "Who", "Basis"], D.duties.map((d) => [d[0], d[1], d[2]]));
  const tone = { exists: ["good", "Exists"], partial: ["warning", "Partial"], missing: ["critical", "Missing"], unknown: ["nf", "Not in public record"] };
  table($("#climate"), ["Item", "What the record shows"], D.climate.map((c) => [c.k, c.v]));
  table($("#bcapTargets"), ["Target", "Year", "Source strength"], D.bcapTargets);
  const lr = { aligned: ["good", "Referenced"], "no reference": ["nf", "No reference found"] };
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
    return `<div class="pipe"><h4>${esc(p.n)}</h4>${p.st.map((s) => `<div class="stage"><span>${esc(s.k)}</span><div class="bar">${s.v ? `<i style="width:${Math.max(1, (s.v / max) * 100)}%"></i>` : ""}</div><span class="val">${s.v == null ? '<span class="nf">NF</span>' : esc(fmt(s.v))}</span></div>`).join("")}<p class="muted">Unit: ${esc(p.u)}</p></div>`;
  }).join("");
  hbar($("#announce"), D.announce.map((a) => ({ k: a.y + " · " + a.k, v: a.v, tip: `${a.y}: ${a.k}, Rs ${fmt(a.v)} crore (${a.st})`, color: C.s1 })), { labelW: 300 });
  $("#announceNote").textContent = D.announceNote;
  hbar($("#cagMoney"), D.cagMoney.map((c) => ({ k: c.k, v: c.v, color: C.crit })), { labelW: 280 });
  $("#prepShare").textContent = D.prepShare;
  table($("#comp"), ["Item", "Norm 2022 to 2026", "Norm from 2026-27", "Karnataka or Bengaluru"], D.comp);
  $("#paid").textContent = D.paid;
  table($("#works"), ["Work or solution", "Type", "Money stream", "Amount (Rs cr unless stated)", "Where", "Stage", "Outcome evidence"], D.works.map((w) => [w.w, w.ty, w.st, w.amt, w.where, w.stage, w.out]));
  hstack($("#worksSplit"), D.worksSplit.map((r) => { const t = r.g + r.n + r.i; return { k: r.k, g: Math.round((r.g / t) * 100), n: Math.round((r.n / t) * 100), i: Math.round((r.i / t) * 100) }; }), [{ key: "g", name: "Concrete works (%)", color: C.mute }, { key: "n", name: "Nature-based (%)", color: C.s3 }, { key: "i", name: "Institutions, warning, finance (%)", color: C.s1 }], { labelW: 240, totalW: 40 });
  $("#worksSplitNote").textContent = D.worksSplit.map((r) => r.k + ": " + r.note + ".").join(" ") + " Shares use only documented amounts. World Bank amounts are payments linked to results, not budgets per work.";
  $("#worksAudit").innerHTML = D.worksAudit.map((a) => `<li>${esc(a.k)}</li>`).join("");
}
D.sdrf.forEach((s) => cite("Money: state disaster fund", s.y, "allocation " + fmt(s.alloc) + (s.rel ? ", released " + fmt(s.rel) : ""), s.s));
D.pipes.forEach((p) => p.st.forEach((s) => cite("Money: pipelines", p.n + ": " + s.k, s.v == null ? "NF" : fmt(s.v) + " " + p.u, s.s)));
D.announce.forEach((a) => cite("Money: announced", a.y + " " + a.k, "Rs " + fmt(a.v) + " crore (" + a.st + ")", a.s));
D.cagMoney.forEach((c) => cite("Money: audit", c.k, "Rs " + fmt(c.v) + " crore", c.s));
cite("Money: audit", "Preparedness share of DM releases 2017 to 2023", "Rs 107.84 of 18,699.88 crore", ["cag25_3"]);
cite("Money: relief", "SDRF norms 2022 to 2026", "Rs 4 lakh per death; Rs 1.2 lakh full house", ["sdrf_norm"]);
cite("Money: relief", "Norms from 2026-27 (news)", "Rs 8 lakh per death", ["print_8l"]);
D.works.forEach((w) => cite("Money: works", w.w, w.stage + "; " + w.amt, w.s));
D.worksSplit.forEach((r) => cite("Money: works", r.k, r.note, r.s));
D.worksAudit.forEach((a) => cite("Money: works", a.k, "", a.s));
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
function rAccount() {
  table($("#offices"), ["Office", "Holder", "In post since", "Disaster duty"], D.offices.map((o) => [o.o, o.h, o.since, o.duty]));
  $("#council").innerHTML = D.council.map((c, i) => `<div class="${i === D.council.length - 1 ? "last" : ""}"><b>${esc(c.d)}</b> ${esc(c.e)}</div>`).join("");
  table($("#mps"), ["Constituency", "MP", "Party"], D.mps);
  table($("#mlaList"), ["AC", "Constituency", "MLA", "Party (Assembly list)"], Object.keys(D.mlas).sort((a, b) => a - b).map((k) => [k, D.mlas[k][0], D.mlas[k][1], D.mlas[k][2]]));
  table($("#findings"), ["Body", "Date", "Finding", "Named in the finding or directed"], D.findings.map((f) => [f.b, f.d, f.f, f.w]));
  const lbl = { critical: "Not met", warning: "Unclear or behind", neutral: "Not yet due" };
  table($("#promises"), ["Statement", "By", "Date", "What the record shows", ""], D.promises.map((p) => [p.st, p.by, p.d, p.ev, badge(p.tone, lbl[p.tone])]));
}
D.offices.forEach((o) => cite("Accountability: offices", o.o, o.h + (o.since !== "NF" ? ", since " + o.since : ""), o.s));
cite("Accountability: elected", "28 MLAs, Bengaluru district (AC 150 to 177)", "as on 01-09-2026", ["kla"]);
cite("Accountability: elected", "4 Lok Sabha MPs", "2024", ["cm_mps"]);
D.council.forEach((c) => cite("Accountability: council", c.d, c.e, c.s));
D.findings.forEach((f) => cite("Accountability: findings", f.b + ", " + f.d, f.f, f.s));
D.promises.forEach((p) => cite("Accountability: deadlines", p.st, p.ev, p.s));

function rLawCharts() {
  const tone = (s) => (/missing|repealed|set aside/.test(s) ? "critical" : /challenged|pending|NF|amended/.test(s) ? "warning" : "good");
  counts($("#lawChart"), D.laws.map((l) => ({ t: tone(l.st) })), "t", ["good", "warning", "critical"], { good: "In force or final", warning: "Pending, challenged or amended", critical: "Missing, repealed or set aside" }, 220);
  counts($("#promChart"), D.promises, "tone", ["critical", "warning", "neutral"], { critical: "Not met", warning: "Unclear or behind", neutral: "Not yet due" }, 150);
}

function rAC() {
  geoAll(["assembly_ac", "gba_boundary", "meta"]).then(() => {
    if (!GEO.assembly_ac) { mapFail($("#acmap"), "Constituency boundaries failed to load."); return; }
    const sp = (GEO.meta && GEO.meta.ac_spatial) || {};
    GEO.assembly_ac.features.forEach((f) => { const n = f.properties.ac_no; f.properties.pts = sp[n] || 0; });
    const rows = GEO.assembly_ac.features.map((f) => f.properties).sort((x, y) => y.pts - x.pts);
    hbar($("#acChart"), rows.map((p) => ({ k: p.ac_no + " " + (D.mlas[p.ac_no] || [p.ac_name])[0], v: p.pts, color: C.s1 })), { labelW: 200 });
    if (!mapOK()) { mapFail($("#acmap"), "The map could not start in this browser. The table lists every constituency."); return; }
    try { ACMAP = new maplibregl.Map({ container: "acmap", style: STYLE, bounds: [[77.3, 12.75], [77.85, 13.2]], attributionControl: { compact: true } }); }
    catch (e) { mapFail($("#acmap"), "The map could not start in this browser."); return; }
    ACMAP.on("load", () => {
      ACMAP.addSource("ac", { type: "geojson", data: GEO.assembly_ac });
      if (GEO.gba_boundary) ACMAP.addSource("gba", { type: "geojson", data: GEO.gba_boundary });
      ACMAP.addLayer({ id: "ac", type: "fill", source: "ac", paint: { "fill-color": ["step", ["get", "pts"], C.seq[0], 1, C.seq[1], 6, C.seq[2], 12, C.seq[3], 18, C.seq[4]], "fill-opacity": 0.7 } });
      ACMAP.addLayer({ id: "acl", type: "line", source: "ac", paint: { "line-color": "#0f141c", "line-width": 1 } });
      if (GEO.gba_boundary) ACMAP.addLayer({ id: "gba", type: "line", source: "gba", paint: { "line-color": "#ffffff", "line-width": 2, "line-dasharray": [2, 1] } });
      ACMAP.on("click", "ac", (e) => { const p = e.features[0].properties; new maplibregl.Popup().setLngLat(e.lngLat).setText(`${p.ac_no} ${p.ac_name}: ${p.pts} mapped flood points inside`).addTo(ACMAP); });
    });
  });
}

/* ---------- PRIORITIES ---------- */
function rPrior() {
  const t = { behind: ["warning", "Behind"], partial: ["warning", "Partial"], unknown: ["nf", "Not in public record"] };
  table($("#ndma"), ["NDMA 2010 says", "Bengaluru record", ""], D.ndmaCheck.map((n) => [n.g, n.now, badge(t[n.st][0], t[n.st][1])]));
  table($("#priorities"), ["Document", "Date", "Stated priority"], D.priorities.map((p) => [p.doc, p.d, p.p]));
  const at = { aligned: ["good", "Aligned"], "not aligned": ["critical", "Not aligned"], "no reference": ["nf", "No reference found"], reported: ["neutral", "Reported only"] };
  table($("#alignment"), ["Plan", "Should align with", "What the document says", ""], D.alignment.map((a) => [a.a, a.b, a.t, badge(at[a.r][0], at[a.r][1])]));
}
D.ndmaCheck.forEach((n) => cite("Priorities: NDMA checklist", n.g, n.now, n.s));
D.priorities.forEach((p) => cite("Priorities: stated", p.doc, p.p, p.s));
D.alignment.forEach((a) => cite("Priorities: alignment", a.a + " with " + a.b, a.r, a.s));

/* ---------- SOURCES, METHOD, CORRECTIONS ---------- */
function rSources() {
  $("#method").innerHTML = D.method.map((m) => `<li><b>${esc(m.k)}.</b> ${esc(m.v)}</li>`).join("");
  table($("#corrections"), ["Date", "What changed", "Why"], D.corrections.map((c) => [c.d, c.w, c.y]));
  $("#nf").innerHTML = D.nf.map((n) => `<li>${esc(n)}</li>`).join("");
  const S = D.SRC, tag = (t) => `<span class="tag ${esc(t)}">${esc(t)}</span>`;
  const link = (id) => { const s = S[id]; return s ? `${tag(s[2])} <a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a> <span class="muted">(${esc(s[3])})</span>` : `<span class="nf">missing source ${esc(id)}</span>`; };
  $("#cites").innerHTML = Object.keys(CITES).map((sec) => `<details class="citegrp"><summary>${esc(sec)} <span class="muted">(${CITES[sec].length})</span></summary><div class="tablewrap"><table><thead><tr><th scope="col">Figure</th><th scope="col">Value</th><th scope="col">Source</th></tr></thead><tbody>${CITES[sec].map((c) => `<tr><td>${esc(c.label)}</td><td>${esc(c.value)}</td><td>${c.s.length ? c.s.map(link).join("<br>") : '<span class="nf">NF</span>'}</td></tr>`).join("")}</tbody></table></div></details>`).join("");
  const used = new Set(Object.values(CITES).flatMap((a) => a.flatMap((c) => c.s)));
  Object.values(D.mapLayers).forEach((l) => used.add(l.src));
  table($("#srcList"), ["Type", "Source", "Date"], Object.keys(S).filter((k) => used.has(k)).map((k) => [{ h: tag(S[k][2]) }, { h: `<a href="${esc(S[k][1])}" target="_blank" rel="noopener">${esc(S[k][0])}</a>` }, S[k][3]]));
  table($("#layerSrc"), ["Layer", "Source", "Licence and note"], Object.entries(D.mapLayers).map(([k, l]) => [k, { h: link(l.src) }, l.lic]));
}

addEventListener("popstate", () => { const h = location.hash.slice(1); if (renderers[h]) show(h); });
addEventListener("hashchange", () => { const h = location.hash.slice(1); if (renderers[h]) show(h); });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
$(".skip").addEventListener("click", (e) => { e.preventDefault(); (tabs.find((b) => b.getAttribute("aria-selected") === "true") || tabs[0]).focus(); });
addEventListener("beforeprint", () => { Object.keys(renderers).forEach((t) => { if (!rendered[t]) { renderers[t](); rendered[t] = true; } }); document.querySelectorAll("details").forEach((d) => (d.open = true)); });
initHeroMap();
rLive();
show((location.hash || "#overview").slice(1));
})();
