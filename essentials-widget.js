//RVSH-ESSENTIALS
// The RVSH Essentials widget (runs inside Scriptable, loaded by widget_loader.js). Read-only: it never changes the planner.
const API_URL = "https://script.google.com/macros/s/AKfycbzfeq55fnMGCEkqHBSiuvJ7reEKTCz3ok-2AhKIJmUKf5PiGn3XNJh6opNbIX4aKUfe/exec", SITE = "https://rvshafiy.github.io/planner/", KEYNAME = "rvsh.planner.key";
var ESS_PROGRAMS = {"v9-full-ul4":{"w":4,"s":[0,1,3,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-full-tb4":{"w":4,"s":[0,1,3,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-full-tb3":{"w":4,"s":[0,2,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-full-h3":{"w":4,"s":[0,2,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-full-tb2":{"w":4,"s":[0,3],"d":[[0,"Workout"],[0,"Workout"]]},"v9-lite-ul4":{"w":4,"s":[0,1,3,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-lite-tb4":{"w":4,"s":[0,1,3,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-lite-tb3":{"w":4,"s":[0,2,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-lite-h3":{"w":4,"s":[0,2,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v9-lite-tb2":{"w":4,"s":[0,3],"d":[[0,"Workout"],[0,"Workout"]]},"v8-full-ul4":{"w":4,"s":[0,1,3,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v8-full-tb4":{"w":4,"s":[0,1,3,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v8-full-tb3":{"w":4,"s":[0,2,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v8-full-h3":{"w":4,"s":[0,2,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"]]},"v8-full-tb2":{"w":4,"s":[0,3],"d":[[0,"Workout"],[0,"Workout"]]},"isp-guerrillazen":{"w":12,"s":[0,1,2,3,4],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]],"ph":[[4,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]],[4,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]],[4,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"]]]]},"kg-hardcore":{"w":8,"s":[0,1,2,3,4,5,6],"d":[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]],"ph":[[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]],[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]],[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]],[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]],[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]],[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]],[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]],[1,[[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[0,"Workout"],[1,"Workout"],[1,"Workout"]]]]}};
var ESS_AREAS = ["Health","Career","Money","Relationships","Family & friends","Fun","Growth","Home"];
var ESS_SURAHS = [["Al-Fatihah",1,1],["Al-Baqarah",2,49],["Ali 'Imran",50,76],["An-Nisa",77,106],["Al-Ma'idah",106,127],["Al-An'am",128,150],["Al-A'raf",151,176],["Al-Anfal",177,186],["At-Tawbah",187,207],["Yunus",208,221],["Hud",221,235],["Yusuf",235,248],["Ar-Ra'd",249,255],["Ibrahim",255,261],["Al-Hijr",262,267],["An-Nahl",267,281],["Al-Isra",282,293],["Al-Kahf",293,304],["Maryam",305,312],["Taha",312,321],["Al-Anbya",322,331],["Al-Hajj",332,341],["Al-Mu'minun",342,349],["An-Nur",350,359],["Al-Furqan",359,366],["Ash-Shu'ara",367,376],["An-Naml",377,385],["Al-Qasas",385,396],["Al-'Ankabut",396,404],["Ar-Rum",404,410],["Luqman",411,414],["As-Sajdah",415,417],["Al-Ahzab",418,427],["Saba",428,434],["Fatir",434,440],["Ya-Sin",440,445],["As-Saffat",446,452],["Sad",453,458],["Az-Zumar",458,467],["Ghafir",467,476],["Fussilat",477,482],["Ash-Shuraa",483,489],["Az-Zukhruf",489,495],["Ad-Dukhan",496,498],["Al-Jathiyah",499,502],["Al-Ahqaf",502,506],["Muhammad",507,510],["Al-Fath",511,515],["Al-Hujurat",515,517],["Qaf",518,520],["Adh-Dhariyat",520,523],["At-Tur",523,525],["An-Najm",526,528],["Al-Qamar",528,531],["Ar-Rahman",531,534],["Al-Waqi'ah",534,537],["Al-Hadid",537,541],["Al-Mujadila",542,545],["Al-Hashr",545,548],["Al-Mumtahanah",549,551],["As-Saf",551,552],["Al-Jumu'ah",553,554],["Al-Munafiqun",554,555],["At-Taghabun",556,557],["At-Talaq",558,559],["At-Tahrim",560,561],["Al-Mulk",562,564],["Al-Qalam",564,566],["Al-Haqqah",566,568],["Al-Ma'arij",568,570],["Nuh",570,571],["Al-Jinn",572,573],["Al-Muzzammil",574,575],["Al-Muddaththir",575,577],["Al-Qiyamah",577,578],["Al-Insan",578,580],["Al-Mursalat",580,581],["An-Naba",582,583],["An-Nazi'at",583,584],["'Abasa",585,585],["At-Takwir",586,586],["Al-Infitar",587,587],["Al-Mutaffifin",587,589],["Al-Inshiqaq",589,589],["Al-Buruj",590,590],["At-Tariq",591,591],["Al-A'la",591,592],["Al-Ghashiyah",592,592],["Al-Fajr",593,594],["Al-Balad",594,594],["Ash-Shams",595,595],["Al-Layl",595,596],["Ad-Duhaa",596,596],["Ash-Sharh",596,596],["At-Tin",597,597],["Al-'Alaq",597,597],["Al-Qadr",598,598],["Al-Bayyinah",598,599],["Az-Zalzalah",599,599],["Al-'Adiyat",599,600],["Al-Qari'ah",600,600],["At-Takathur",600,600],["Al-'Asr",601,601],["Al-Humazah",601,601],["Al-Fil",601,601],["Quraysh",602,602],["Al-Ma'un",602,602],["Al-Kawthar",602,602],["Al-Kafirun",603,603],["An-Nasr",603,603],["Al-Masad",603,603],["Al-Ikhlas",604,604],["Al-Falaq",604,604],["An-Nas",604,604]];
function essSurah(q, pg) { var h = q.surah, L = ESS_SURAHS; if (h != null && L[h] && L[h][1] <= pg && L[h][2] >= pg) return L[h][0]; for (var i = 0; i < L.length; i++) if (L[i][2] >= pg) return L[i][0]; return L[113][0]; }
/* RVSH Essentials core: one set of rules shared by the planner page, the data service (Code.gs) and the iPhone app.
   essentials(D, now): what's left to log. essApply(S, op): one log from the iPhone app, applied to the planner's state.
   Plain JavaScript with no browser features. test_core.js checks both against the real page. */
var ESS_PAGES = 604;
function essYmd(d) { var p = function (n) { return String(n).padStart(2, "0"); }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
function essSwift(v) { return typeof v === "number" ? new Date((v + 978307200) * 1000) : (v ? new Date(v) : null); }
function essentials(D, now) {
  const ymd = essYmd, sw = essSwift, addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; }, day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const t = ymd(now), S = D.state || {}, G = D.health || {}, RW = (D.workout && D.workout.data) || null, COACH = (D.coach && D.coach.data) || {};
  const st = Object.assign({waterGoal: 8, pagesGoal: 20, quranGoal: 4}, S.settings || {}), d = (S.daily || {})[t] || {}, g = (G.days || {})[t] || {};
  const on = x => { const m = x.split("-").map(Number); return m[2] + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m[1] - 1]; };
  const last = x => x ? (x === t ? "today" : `last ${on(x)}`) : "", out = [];
  const add = (id, name, done, txt, x) => { if (!(st.essOff || []).includes(id)) out.push({id, t: name, done: !!done, txt: txt || "to do", x: x || {}}); };

  add("check", "Check-in", d.mood && d.energy, d.mood && d.energy ? "logged" : d.mood ? "energy left" : d.energy ? "mood left" : "", {mood: d.mood || 0, energy: d.energy || 0});
  const pk = ["f", "d", "a", "m", "i"], pr = pk.filter(k => (d.salah || {})[k]).length; add("salah", "Salah", pr === 5, `${pr} of 5`, {on: pk.map(k => !!(d.salah || {})[k])});
  const q = S.quran || {}, qg = st.quranGoal || 4, qn = Math.min(ESS_PAGES, (q.page || 0) + 1);
  add("quran", "Quran", (d.qp || 0) >= qg, `${d.qp || 0} / ${qg} pages`, {page: q.page || 0, did: d.qp || 0, goal: Math.ceil(qg), max: ESS_PAGES, surah: typeof essSurah === "function" ? essSurah(q, qn) : ""});
  add("water", "Water", (d.water || 0) >= st.waterGoal, `${d.water || 0} / ${st.waterGoal} glasses`, {n: d.water || 0, goal: Math.ceil(st.waterGoal)});
  const kcal = g.food && g.food.kcal != null ? g.food.kcal : d.kcal; add("food", "Food", kcal > 0, kcal > 0 ? "logged" : "nothing yet", {kcal: Math.round(kcal || 0)});
  const f = S.finance || {}; add("balance", "Bank balance", f.balance != null && f.at === t, f.at === t ? "updated today" : last(f.at), {bal: f.balance == null ? null : f.balance});

  const by = {}, body = [];   // body check-ins: RVSHworkout, then the planner's own, then Apple Health or a scale (same as compEntries)
  ((RW && RW.bodyLog) || []).forEach(b => { const x = sw(b.date); if (x && !isNaN(x) && b.id) by[String(b.id).toUpperCase()] = {id: String(b.id).toUpperCase(), d: ymd(x), v: [b.weightKg, b.bodyFat, b.muscleKg]}; });
  (S.comp || []).forEach(e => { by["OLD-" + e.date] = {id: "OLD-" + e.date, d: e.date, v: [e.w, e.bf, e.sm]}; });
  (S.bodyOps || []).forEach(o => { if (o.op === "del") delete by[o.id]; else by[o.id] = {id: o.id, d: o.date, v: [o.w, o.bf, o.sm]}; });
  Object.keys(by).forEach(k => body.push(by[k])); const have = new Set(body.map(e => e.d));
  for (const [k, v] of Object.entries(G.days || {})) if (v.ah && !have.has(k)) { body.push({d: k, v: [v.ah.weightKg, v.ah.bodyFat]}); have.add(k); }
  for (const [k, v] of Object.entries(G.days || {})) if (v.scale && !have.has(k)) body.push({d: k, v: [v.scale.weightKg, v.scale.bodyFat, v.scale.muscleKg]});
  body.sort((a, b) => a.d.localeCompare(b.d));
  const known = body.filter(e => e.v.some(x => x != null)), bl = known.length ? known[known.length - 1].d : "";
  const fill = i => { const same = body.filter(e => e.d === t), all = body.filter(e => e.d <= t); for (const L of [same, all]) for (let j = L.length - 1; j >= 0; j--) if (L[j].v[i] != null) return L[j].v[i]; return null; };
  const old = body.find(e => e.d === t && e.id);
  add("bodyc", "Body composition", bl === t, last(bl), {w: fill(0), bf: fill(1), sm: fill(2), id: old ? old.id : ""});

  const bk = (Array.isArray(S.books) ? S.books : []).filter(b => !b.done), did = {}; (d.pbk || []).forEach((id, i) => { if (id) did[id] = (did[id] || 0) + ((d.plog || [])[i] || 0); });
  const cur = bk.find(b => b.id === S.bookCur) || bk[0];
  add("read", "Reading", (d.pages || 0) >= st.pagesGoal, `${d.pages || 0} / ${st.pagesGoal} pages`, {goal: Math.ceil(st.pagesGoal), did: d.pages || 0, cur: cur ? cur.id : "", books: bk.map(b => ({id: b.id, title: b.title, page: b.page == null ? null : b.page, total: b.total || 0, did: did[b.id] || 0}))});
  const wl = (S.wheelLog || []).filter(x => x.d).slice(-1)[0]; add("wheel", "Life wheel", wl && wl.d === t, last(wl && wl.d), {areas: ESS_AREAS.map(a => ({k: a, n: (S.wheel || {})[a] == null ? 5 : S.wheel[a]}))});
  const jn = (S.journal || []).filter(e => e.d === t).length; add("journal", "Journal", jn > 0, jn ? `${jn} ${jn > 1 ? "entries" : "entry"}` : "", {n: jn});
  const hb = (S.habits || []).filter(h => h.days[(now.getDay() + 6) % 7]), hn = hb.filter(h => h.log[t]).length;
  if (hb.length) add("habits", "Habits", hn === hb.length, `${hn} of ${hb.length}`, {list: hb.map(h => ({id: h.id, name: h.name, on: !!h.log[t]}))});

  const tr = [], ran = (G.activities || []).some(a => a.date === t && /RUN/i.test(String(a.type || "")));   // one per session
  (Array.isArray(COACH.workouts) ? COACH.workouts : []).filter(w => w.date === t && w.title).forEach(w => { const s = ran && w.status !== "skipped" ? "completed" : w.status || "upcoming"; if (s !== "tbd" && s !== "skipped") tr.push({t: w.title, run: true, done: s === "completed"}); });
  if (RW) { const logs = RW.logs || {}, ids = new Set(), run = RW.programRun || 1, dn = id => !!(logs[id] && logs[id].completedAt), put = (P, done) => tr.push({t: P[1], run: false, done});
    const plan = (p, w, i) => { if (p.ph) { let s = 1, ph = null; for (const x of p.ph) { if (w < s + x[0]) { ph = x; break; } s += x[0]; } ph = ph || p.ph[p.ph.length - 1]; if (i < ph[1].length) return ph[1][i]; } return p.d[Math.min(i, p.d.length - 1)]; };
    const p = ESS_PROGRAMS[RW.programId];
    if (p) for (let w = 1; w <= p.w; w++) p.s.forEach((o, i) => { if (i >= p.d.length) return; const id = `${RW.programId}${run > 1 ? "-r" + run : ""}-w${w}-d${i + 1}`; ids.add(id);
      const when = ymd(addDays(day0(sw(RW.startDate)), (w - 1) * 7 + o + ((RW.moveOffsets || {})[id] || 0))), P = plan(p, w, i); if (when === t && !P[0]) put(P, dn(id)); });
    (RW.extras || []).forEach(x => { const z = ESS_PROGRAMS[x.programId]; if (!z) return; ids.add("extra-" + x.id); const P = plan(z, x.week, x.dayIndex); if (ymd(day0(sw(x.date))) === t && !P[0]) put(P, dn("extra-" + x.id)); });
    Object.values(logs).forEach(l => { const z = ESS_PROGRAMS[l.programId]; if (!l.completedAt || ids.has(l.id) || !z || ymd(sw(l.completedAt)) !== t) return; const P = plan(z, l.week, l.dayIndex); if (!P[0]) put(P, true); }); }
  if (tr.length) add("train", "Today's training", tr.every(x => x.done), `${tr.filter(x => x.done).length} of ${tr.length} done`, {list: tr});
  return {day: t, theme: st.theme || "auto", accent: st.accent || "", items: out};
}

/* One log: {id, d: day, t: time, k: kind, ...}. Counts are changes (by: +1), switches say on or off, so a log lands
   correctly even if the planner moved on in the meantime. Returns false when there was nothing to do. */
function essApply(S, op) {
  if (!op || !/^\d{4}-\d\d-\d\d$/.test(op.d || "") || !op.id) return false;
  const D = S.daily || (S.daily = {}), day = () => D[op.d] || (D[op.d] = {}), by = Math.round(+op.by || 0), n = Math.round(+op.n || 0), K = op.k;
  if (K === "mood" || K === "energy") { if (n < 0 || n > 5) return false; if (n) day()[K] = n; else delete day()[K]; return true; }
  if (K === "salah") { if (!/^[fdami]$/.test(op.p || "")) return false; const dd = day(), x = dd.salah || (dd.salah = {}); if (op.on) x[op.p] = 1; else delete x[op.p]; if (!Object.keys(x).length) delete dd.salah; return true; }
  if (K === "water") { if (!by || Math.abs(by) > 30) return false; const dd = day(); dd.water = Math.max(0, (dd.water || 0) + by); return true; }
  if (K === "habit") { const h = (S.habits || []).find(x => x.id === op.h); if (!h) return false; if (op.on) h.log[op.d] = true; else delete h.log[op.d]; return true; }
  if (K === "quran") { if (!by || Math.abs(by) > ESS_PAGES) return false; const q = S.quran || (S.quran = {page: 0, khatams: 0}), dd = day();
    if (by < 0 && -by > (dd.qp || 0)) return false;
    (dd.qlog || (dd.qlog = [])).push(by); dd.qp = Math.max(0, (dd.qp || 0) + by); q.page = (q.page || 0) + by; delete q.surah;
    while (q.page >= ESS_PAGES) { q.page -= ESS_PAGES; q.khatams = (q.khatams || 0) + 1; q.lastKhatam = op.d; }
    if (q.page < 0 && q.khatams && q.lastKhatam === op.d) { q.page += ESS_PAGES; q.khatams--; delete q.lastKhatam; }
    if (q.page < 0) q.page = 0; return true; }
  if (K === "book") { const b = (S.books || []).find(x => x.id === op.b && !x.done); if (!b) return false; S.bookCur = b.id; return true; }
  if (K === "read") { const b = (S.books || []).find(x => x.id === op.b); if (!b || !by || Math.abs(by) > 3000) return false; const dd = day();
    if (op.set) { if (b.page != null) return false; b.page = Math.max(0, by); return true; }   // the first page you give only sets your place
    if (b.page == null) return false;
    let m = by; const L = dd.plog || [], Q = dd.pbk || [], did = Q.reduce((a, id, i) => a + (id === b.id ? L[i] || 0 : 0), 0);
    if (b.total) m = Math.min(m, b.total - b.page); if (!m || (m < 0 && -m > did)) return false;
    dd.plog = L; dd.pbk = Q; if (dd.pages && !L.length) L.push(dd.pages); while (Q.length < L.length) Q.push(""); Q.length = L.length;
    L.push(m); Q.push(b.id); dd.pages = Math.max(0, (dd.pages || 0) + m); b.page = Math.max(0, b.page + m); if (!b.done) S.bookCur = b.id;
    if (b.total && b.page >= b.total) { b.page = b.total; b.done = op.d; if (S.bookCur === b.id) { const o = S.books.find(x => !x.done); if (o) S.bookCur = o.id; else delete S.bookCur; } }
    else if (b.done && m < 0) delete b.done;
    return true; }
  if (K === "balance") { const f = S.finance || (S.finance = {payday: 12}), raw = op.same ? f.balance : op.v; if (raw == null || isNaN(+raw)) return false; const v = Math.round(raw * 100) / 100;
    if (f.at && f.at > op.d) return false;   // a newer balance is already in
    if (!f.log) f.log = (f.history || []).map(x => ({d: x.d, t: "", v: x.v})); else (f.history || []).forEach(x => { if (!f.log.some(y => y.d === x.d)) f.log.push({d: x.d, t: "", v: x.v}); });
    const pts = () => f.log.map((x, i) => ({d: x.d, t: x.t || "", v: x.v, i})).sort((a, b) => a.d.localeCompare(b.d) || a.t.localeCompare(b.t) || a.i - b.i), at = new Date(op.t);
    const l = pts().pop(); if (l && l.t && l.d === op.d && at - new Date(l.t) < 18e4 && at >= new Date(l.t)) f.log = f.log.filter(y => y.t !== l.t);   // a quick correction
    const e = pts().pop(); if (!e || e.d !== op.d || e.v !== v) f.log.push({d: op.d, t: op.t, v}); f.log = f.log.slice(-2000);
    f.balance = v; f.at = op.d; f.history = (f.history || []).filter(x => x.d !== op.d).concat([{d: op.d, v}]).slice(-730); return true; }
  if (K === "wheel") { const W = S.wheel || (S.wheel = {}), vals = () => { const o = {}; ESS_AREAS.forEach(a => { o[a] = W[a] == null ? 5 : W[a]; }); return o; };
    if (!Array.isArray(S.wheelLog)) { S.wheelLog = []; if (ESS_AREAS.some(a => (W[a] == null ? 5 : W[a]) !== 5)) S.wheelLog.push({d: null, v: vals()}); }
    if (op.v) ESS_AREAS.forEach(a => { const x = Math.round(+op.v[a]); if (x >= 1 && x <= 10) W[a] = x; });
    const i = S.wheelLog.findIndex(x => x.d === op.d), snap = {d: op.d, v: vals()}; if (i >= 0) S.wheelLog[i] = snap; else S.wheelLog.push(snap); return true; }
  if (K === "body") { const x = {w: op.w, bf: op.bf, sm: op.sm}, ok = (v, a, b) => v == null || (typeof v === "number" && v >= a && v <= b);
    if (!ok(x.w, 20, 300) || !ok(x.bf, 2, 70) || !ok(x.sm, 5, 120) || (x.w == null && x.bf == null && x.sm == null) || !/^[0-9A-F-]{36}$/.test(op.b || "")) return false;
    if (op.old) S.comp = (S.comp || []).filter(e => e.date !== op.d);
    const ty = S.bodyTyped || (S.bodyTyped = {}); ty[op.b] = {d: op.d, k: ["w", "bf", "sm"].filter(k => (op.typed || []).includes(k))};
    S.bodyOps = (S.bodyOps || []).filter(o => !(o.op === "add" && o.id === op.b)).concat([{o: op.id, op: "add", id: op.b, date: op.d, w: x.w == null ? null : x.w, bf: x.bf == null ? null : x.bf, sm: x.sm == null ? null : x.sm, t: op.t}]); return true; }
  if (K === "journal") { const text = String(op.text || "").trim().slice(0, 20000); if (!text) return false; const J = S.journal || (S.journal = []); if (J.some(e => e.id === op.id)) return false; J.push({id: op.id, d: op.d, at: op.t, text}); return true; }
  return false;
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
