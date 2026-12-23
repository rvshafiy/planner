//RVSH-ESSENTIALS
// The RVSH Essentials widget (runs inside Scriptable, loaded by widget_loader.js). Read-only: it never changes the planner.
const API_URL = "https://script.google.com/macros/s/AKfycbzfeq55fnMGCEkqHBSiuvJ7reEKTCz3ok-2AhKIJmUKf5PiGn3XNJh6opNbIX4aKUfe/exec", SITE = "https://rvshafiy.github.io/planner/", KEYNAME = "rvsh.planner.key";
const REST = {"v9-full-ul4":{"w":4,"s":[0,1,3,4],"d":[0,0,0,0]},"v9-full-tb4":{"w":4,"s":[0,1,3,4],"d":[0,0,0,0]},"v9-full-tb3":{"w":4,"s":[0,2,4],"d":[0,0,0]},"v9-full-h3":{"w":4,"s":[0,2,4],"d":[0,0,0]},"v9-full-tb2":{"w":4,"s":[0,3],"d":[0,0]},"v9-lite-ul4":{"w":4,"s":[0,1,3,4],"d":[0,0,0,0]},"v9-lite-tb4":{"w":4,"s":[0,1,3,4],"d":[0,0,0,0]},"v9-lite-tb3":{"w":4,"s":[0,2,4],"d":[0,0,0]},"v9-lite-h3":{"w":4,"s":[0,2,4],"d":[0,0,0]},"v9-lite-tb2":{"w":4,"s":[0,3],"d":[0,0]},"v8-full-ul4":{"w":4,"s":[0,1,3,4],"d":[0,0,0,0]},"v8-full-tb4":{"w":4,"s":[0,1,3,4],"d":[0,0,0,0]},"v8-full-tb3":{"w":4,"s":[0,2,4],"d":[0,0,0]},"v8-full-h3":{"w":4,"s":[0,2,4],"d":[0,0,0]},"v8-full-tb2":{"w":4,"s":[0,3],"d":[0,0]},"isp-guerrillazen":{"w":12,"s":[0,1,2,3,4],"d":[0,0,0,0,0],"ph":[[4,[0,0,0,0,0]],[4,[0,0,0,0,0]],[4,[0,0,0,0,0]]]},"kg-hardcore":{"w":8,"s":[0,1,2,3,4,5,6],"d":[0,0,0,0,0,1,1],"ph":[[1,[0,0,0,0,0,1,1]],[1,[0,0,0,0,0,1,1]],[1,[0,0,0,0,0,1,1]],[1,[0,0,0,0,0,1,1]],[1,[0,0,0,0,0,1,1]],[1,[0,0,0,0,0,1,1]],[1,[0,0,0,0,0,1,1]],[1,[0,0,0,0,0,1,1]]]}};   // per program: weeks, day offsets, and which days are rest days

/* ---------- what's done: the same rules as ESS in planner.html (web/test_widget.js checks the two agree) */
function essentials(D, now) {
  const pad = n => String(n).padStart(2, "0"), ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; }, day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const sw = v => typeof v === "number" ? new Date((v + 978307200) * 1000) : (v ? new Date(v) : null);
  const t = ymd(now), S = D.state || {}, G = D.health || {}, RW = (D.workout && D.workout.data) || null, COACH = (D.coach && D.coach.data) || {};
  const st = Object.assign({waterGoal: 8, pagesGoal: 20, quranGoal: 4}, S.settings || {}), d = (S.daily || {})[t] || {}, g = (G.days || {})[t] || {};
  const on = x => { const [y, m, k] = x.split("-").map(Number); return new Date(y, m - 1, k).toLocaleDateString([], {day: "numeric", month: "short"}); };
  const last = x => x ? (x === t ? "today" : `last ${on(x)}`) : "", out = [];
  const add = (id, name, done, txt) => { if (!(st.essOff || []).includes(id)) out.push({id, t: name, done: !!done, txt: txt || "to do"}); };

  add("check", "Check-in", d.mood && d.energy, d.mood && d.energy ? "logged" : d.mood ? "energy left" : d.energy ? "mood left" : "");
  const pr = ["f", "d", "a", "m", "i"].filter(k => (d.salah || {})[k]).length; add("salah", "Salah", pr === 5, `${pr} of 5`);
  add("quran", "Quran", (d.qp || 0) >= (st.quranGoal || 4), `${d.qp || 0} / ${st.quranGoal || 4} pages`);
  add("water", "Water", (d.water || 0) >= st.waterGoal, `${d.water || 0} / ${st.waterGoal} glasses`);
  const kcal = g.food && g.food.kcal != null ? g.food.kcal : d.kcal; add("food", "Food", kcal > 0, kcal > 0 ? "logged" : "nothing yet");
  const f = S.finance || {}; add("balance", "Bank balance", f.balance != null && f.at === t, f.at === t ? "updated today" : last(f.at));

  const by = {};   // body check-ins: RVSHworkout, then the planner's own, then Apple Health or a scale
  ((RW && RW.bodyLog) || []).forEach(b => { const x = sw(b.date); if (x && !isNaN(x) && b.id) by[String(b.id).toUpperCase()] = {d: ymd(x), v: [b.weightKg, b.bodyFat, b.muscleKg]}; });
  (S.comp || []).forEach(e => { by["OLD-" + e.date] = {d: e.date, v: [e.w, e.bf, e.sm]}; });
  (S.bodyOps || []).forEach(o => { if (o.op === "del") delete by[o.id]; else by[o.id] = {d: o.date, v: [o.w, o.bf, o.sm]}; });
  const body = Object.values(by), have = new Set(body.map(e => e.d));
  for (const [k, v] of Object.entries(G.days || {})) if (v.ah && !have.has(k)) { body.push({d: k, v: [v.ah.weightKg, v.ah.bodyFat]}); have.add(k); }
  for (const [k, v] of Object.entries(G.days || {})) if (v.scale && !have.has(k)) body.push({d: k, v: [v.scale.weightKg, v.scale.bodyFat, v.scale.muscleKg]});
  const bl = body.filter(e => e.v.some(x => x != null)).map(e => e.d).sort().pop(); add("bodyc", "Body composition", bl === t, last(bl));

  add("read", "Reading", (d.pages || 0) >= st.pagesGoal, `${d.pages || 0} / ${st.pagesGoal} pages`);
  const wl = (S.wheelLog || []).filter(x => x.d).slice(-1)[0]; add("wheel", "Life wheel", wl && wl.d === t, last(wl && wl.d));
  const jn = (S.journal || []).filter(e => e.d === t).length; add("journal", "Journal", jn > 0, jn ? `${jn} ${jn > 1 ? "entries" : "entry"}` : "");
  const hb = (S.habits || []).filter(h => h.days[(now.getDay() + 6) % 7]), hn = hb.filter(h => h.log[t]).length;
  if (hb.length) add("habits", "Habits", hn === hb.length, `${hn} of ${hb.length}`);

  const tr = [], ran = (G.activities || []).some(a => a.date === t && /RUN/i.test(String(a.type || "")));   // done or not, one per session
  (Array.isArray(COACH.workouts) ? COACH.workouts : []).filter(w => w.date === t && w.title).forEach(w => { const s = ran && w.status !== "skipped" ? "completed" : w.status || "upcoming"; if (s !== "tbd" && s !== "skipped") tr.push(s === "completed"); });
  if (RW) { const logs = RW.logs || {}, ids = new Set(), run = RW.programRun || 1, dn = id => !!(logs[id] && logs[id].completedAt);
    const rest = (p, w, i) => { if (p.ph) { let s = 1, ph = null; for (const x of p.ph) { if (w < s + x[0]) { ph = x; break; } s += x[0]; } ph = ph || p.ph[p.ph.length - 1]; if (i < ph[1].length) return ph[1][i]; } return p.d[Math.min(i, p.d.length - 1)]; };
    const p = REST[RW.programId];
    if (p) for (let w = 1; w <= p.w; w++) p.s.forEach((o, i) => { if (i >= p.d.length) return; const id = `${RW.programId}${run > 1 ? "-r" + run : ""}-w${w}-d${i + 1}`; ids.add(id);
      const when = ymd(addDays(day0(sw(RW.startDate)), (w - 1) * 7 + o + ((RW.moveOffsets || {})[id] || 0))); if (when === t && !rest(p, w, i)) tr.push(dn(id)); });
    (RW.extras || []).forEach(x => { const q = REST[x.programId]; if (!q) return; ids.add("extra-" + x.id); if (ymd(day0(sw(x.date))) === t && !rest(q, x.week, x.dayIndex)) tr.push(dn("extra-" + x.id)); });
    Object.values(logs).forEach(l => { const q = REST[l.programId]; if (l.completedAt && !ids.has(l.id) && q && ymd(sw(l.completedAt)) === t && !rest(q, l.week, l.dayIndex)) tr.push(true); }); }
  if (tr.length) add("train", "Today's training", tr.every(Boolean), `${tr.filter(Boolean).length} of ${tr.length} done`);
  return {day: t, items: out};
}
if (typeof RVSH_TEST !== "undefined") return {essentials, draw};

/* ---------- the data: only the finished list is kept on the phone, never the planner itself */
const fm2 = FileManager.local(), CACHE = fm2.joinPath(fm2.documentsDirectory(), "rvsh-essentials.json");
async function load() {
  const now = new Date(), today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  if (!Keychain.contains(KEYNAME)) return {need: "Open Scriptable and run this script to link your planner"};
  try {
    const r = new Request(API_URL); r.method = "POST"; r.headers = {"Content-Type": "text/plain;charset=utf-8"}; r.timeoutInterval = 25;
    r.body = JSON.stringify({key: Keychain.get(KEYNAME), fn: "getAll", args: []});
    const j = await r.loadJSON();
    if (!j.ok) { if (/key/i.test(j.error || "")) return {need: "Your planner link changed. Run this script in Scriptable to link again"}; throw new Error(j.error); }
    const E = Object.assign(essentials(JSON.parse(j.result), now), {at: Date.now()});
    fm2.writeString(CACHE, JSON.stringify(E)); return E;
  } catch (e) {
    if (!fm2.fileExists(CACHE)) return {need: "Couldn't reach your planner. It will try again soon"};
    const E = JSON.parse(fm2.readString(CACHE)); E.old = true;
    if (E.day !== today) E.items = E.items.filter(x => x.id !== "train").map(x => ({id: x.id, t: x.t, done: false, txt: "to do"}));   // a new day, not reached yet
    return E;
  }
}

/* ---------- the look */
function draw(E, fam) {
  const C = h => new Color(h), INK = C("#ffffff"), DIM = new Color("#ffffff", 0.62), AMB = C("#e0a044"), GREEN = C("#6fcf97");
  const F = (n, w) => w === "b" ? Font.boldSystemFont(n) : w === "s" ? Font.semiboldSystemFont(n) : Font.systemFont(n);
  const ICON = {check: "face.smiling", salah: "moon.stars", quran: "book.closed", water: "drop", food: "fork.knife", balance: "dollarsign.circle", bodyc: "figure.stand", read: "books.vertical", wheel: "chart.pie", journal: "square.and.pencil", habits: "checklist", train: "figure.run"};
  const w = new ListWidget(), acc = /^accessory/.test(fam || ""), L = E.items || [], left = L.filter(x => !x.done), n = left.length, open = SITE + "#ess";
  const text = (s, str, font, col, lines) => { const x = s.addText(str); x.font = font; if (!acc) x.textColor = col || INK; x.lineLimit = lines || 1; x.minimumScaleFactor = 0.7; return x; };
  w.url = open;
  const mid = new Date(); mid.setHours(24, 1, 0, 0);
  w.refreshAfterDate = new Date(Math.min(Date.now() + 20 * 6e4, mid.getTime()));

  if (acc) {
    if (fam === "accessoryInline") { text(w, E.need ? "Planner: link needed" : n ? `${n} left to log` : "All logged today", F(13)); return w; }
    w.addAccessoryWidgetBackground = fam === "accessoryCircular";
    if (fam === "accessoryCircular") { w.setPadding(0, 0, 0, 0); const a = text(w, E.need ? "?" : n ? String(n) : "\u2713", F(24, "b")); a.centerAlignText(); const b = text(w, n ? "to log" : "done", F(10)); b.centerAlignText(); return w; }
    text(w, E.need ? "RVSH Planner" : n ? `${n} left to log` : "All logged today", F(15, "b")); text(w, E.need || left.map(x => x.t).join(", ") || "Well done", F(12), null, 2); return w;
  }

  const bg = new LinearGradient(); bg.colors = [C("#1a2344"), C("#0c1227")]; bg.locations = [0, 1]; w.backgroundGradient = bg;
  const small = fam === "small", large = fam === "large" || fam === "extraLarge";
  w.setPadding(14, small ? 14 : 16, 12, small ? 14 : 16);
  const ring = (px) => { const k = 3, d = new DrawContext(); d.size = new Size(px * k, px * k); d.opaque = false; d.respectScreenScale = false;
    const lw = px * k * 0.12, r = px * k / 2 - lw, c = px * k / 2, arc = (to, col) => { d.setFillColor(col); const m = Math.max(1, Math.round(to * 120)); for (let i = 0; i <= m; i++) { const a = i / 120 * 2 * Math.PI - Math.PI / 2; d.fillEllipse(new Rect(c + r * Math.cos(a) - lw / 2, c + r * Math.sin(a) - lw / 2, lw, lw)); } };
    arc(1, C("#34405f")); const p = L.length ? (L.length - n) / L.length : 0; if (p > 0) arc(p, n ? AMB : GREEN);
    d.setFont(Font.boldSystemFont(px * k * 0.4)); d.setTextColor(INK); d.setTextAlignedCenter(); d.drawTextInRect(n || !L.length ? String(n) : "\u2713", new Rect(0, px * k * 0.255, px * k, px * k * 0.5)); return d.getImage(); };
  const sym = (s, x, size, col) => { const y = SFSymbol.named(ICON[x.id] || "circle") || SFSymbol.named("circle"); y.applyFont(F(size)); const i = s.addImage(y.image); i.imageSize = new Size(size + 4, size + 4); i.tintColor = col || AMB; return i; };
  const stale = s => { if (E.old) text(s, `Offline, from ${new Date(E.at).toLocaleTimeString([], {hour: "numeric", minute: "2-digit"})}`, F(10), DIM); };

  if (E.need) { text(w, "ESSENTIALS", F(12, "b"), AMB); w.addSpacer(8); text(w, E.need, F(small ? 13 : 15, "s"), INK, 5); w.addSpacer(); w.url = "scriptable:///run/" + encodeURIComponent(Script.name()); return w; }

  const head = (s, px) => { const h = s.addStack(); h.centerAlignContent(); const i = h.addImage(ring(px)); i.imageSize = new Size(px, px); h.addSpacer(9); const v = h.addStack(); v.layoutVertically(); text(v, "ESSENTIALS", F(small ? 11 : 12, "b"), AMB); text(v, n ? "left to log" : "all logged", F(small ? 12 : 13), DIM); stale(v); return h; };
  if (!n) { head(w, small ? 44 : 50); w.addSpacer(); text(w, "Everything is logged today.", F(small ? 14 : 17, "s"), INK, 2); if (!small) { w.addSpacer(3); text(w, `${L.length} of ${L.length} done. Well done.`, F(13), DIM); } w.addSpacer(); return w; }

  if (small) {
    head(w, 40); w.addSpacer(8);
    const k = n > 4 ? 3 : 4; left.slice(0, k).forEach((x, i) => { if (i) w.addSpacer(3); const s = w.addStack(); s.centerAlignContent(); sym(s, x, 11); s.addSpacer(5); text(s, x.t, F(13, "s")); });
    if (n > k) { w.addSpacer(3); text(w, `+ ${n - k} more`, F(12), DIM); }
    w.addSpacer(); return w;
  }
  const row = (s, x, wd, h, full) => { const r = s.addStack(); r.size = new Size(wd, h); r.centerAlignContent(); r.url = SITE + "#ess=" + x.id;
    sym(r, x, full ? 14 : 13, x.done ? GREEN : AMB); r.addSpacer(7); const a = text(r, !full && x.id === "bodyc" ? "Body comp" : !full && x.id === "train" ? "Training" : x.t, F(full ? 14 : 13, "s"), x.done ? DIM : INK); r.addSpacer(); if (full) { const b = text(r, x.done ? "\u2713" : x.txt, F(12), x.done ? GREEN : DIM); b.rightAlignText(); } };
  if (large) {
    head(w, 50); w.addSpacer(8);
    const rows = [...left, ...L.filter(x => x.done)], h = Math.min(30, Math.floor(252 / Math.max(rows.length, 1)));
    rows.forEach(x => row(w, x, 0, h, true)); w.addSpacer(); return w;
  }
  const o = w.addStack(); o.centerAlignContent();
  const a = o.addStack(); a.layoutVertically(); a.size = new Size(84, 0); const ri = a.addStack(); ri.addSpacer(); const im = ri.addImage(ring(60)); im.imageSize = new Size(60, 60); ri.addSpacer(); a.addSpacer(6);
  const l1 = a.addStack(); l1.addSpacer(); text(l1, "ESSENTIALS", F(11, "b"), AMB); l1.addSpacer(); const l2 = a.addStack(); l2.addSpacer(); text(l2, E.old ? "offline" : "left to log", F(11), DIM); l2.addSpacer();
  o.addSpacer(12);
  if (n <= 5) { const b = o.addStack(); b.layoutVertically(); left.forEach(x => row(b, x, 0, 25, true)); }
  else { const show = n > 10 ? 9 : n, cols = [left.slice(0, 5), left.slice(5, show)]; cols.forEach((c, i) => { if (i) o.addSpacer(6); const b = o.addStack(); b.layoutVertically(); c.forEach(x => row(b, x, 102, 25, false));
      if (i) { if (n > show) { const r = b.addStack(); r.size = new Size(102, 25); r.centerAlignContent(); text(r, `+ ${n - show} more`, F(12), DIM); r.addSpacer(); } else for (let k = c.length; k < 5; k++) { const r = b.addStack(); r.size = new Size(102, 25); r.addSpacer(); } } }); }
  return w;
}

/* ---------- run */
async function link() {
  const re = /(?:#k=)?([A-Za-z0-9]{32,})\s*$/, a = new Alert(); a.title = "Link your planner";
  a.message = "In the planner: Me \u203a This device \u203a Copy setup link. Then paste it here. It's kept in this iPhone's Keychain.";
  a.addSecureTextField("Setup link"); a.addAction("Link"); a.addCancelAction("Cancel");
  if (await a.presentAlert() < 0) return false;
  const m = a.textFieldValue(0).trim().match(re); if (m) { Keychain.set(KEYNAME, m[1]); return true; }
  const b = new Alert(); b.title = "That isn't a setup link"; b.message = "Copy it again from Me \u203a This device, then run this script once more."; b.addAction("OK"); await b.presentAlert(); return false;
}
if (config.runsInWidget || config.runsInAccessoryWidget) { Script.setWidget(draw(await load(), config.widgetFamily)); return; }
if (!Keychain.contains(KEYNAME) && !(await link())) return;
let E = await load();
if (E.need && /link/.test(E.need)) { Keychain.remove(KEYNAME); if (!(await link())) return; E = await load(); }
const m = new Alert(); m.title = "RVSH Essentials"; m.message = E.need || `Linked. ${E.items.filter(x => !x.done).length} of ${E.items.length} left to log today.`;
["Preview small", "Preview medium", "Preview large", "Open the planner"].forEach(x => m.addAction(x)); m.addDestructiveAction("Unlink this iPhone"); m.addCancelAction("Close");
const c = await m.presentSheet();
if (c === 0) await draw(E, "small").presentSmall(); else if (c === 1) await draw(E, "medium").presentMedium(); else if (c === 2) await draw(E, "large").presentLarge();
else if (c === 3) Safari.open(SITE + "#ess"); else if (c === 4) { Keychain.remove(KEYNAME); if (fm2.fileExists(CACHE)) fm2.remove(CACHE); }
//END
