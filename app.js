{
const $ = s => document.querySelector(s), view = $("#view");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const today = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };

/* ---------- pictures ---------- */
const S = (b, v = "0 0 100 100") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" fill="none" stroke="#1a2154" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const eyes = '<g fill="#1a2154" stroke="none"><circle cx="35" cy="42" r="5"/><circle cx="65" cy="42" r="5"/></g>';
const face = (c, b, e = eyes) => S(`<circle cx="50" cy="50" r="44" fill="${c}"/>${e}${b}`);
const DRAWN = {
  yes: S('<circle cx="50" cy="50" r="44" fill="#3fa75a" stroke="none"/><path d="M28 52l16 16 30-34" stroke="#fff" stroke-width="11"/>'),
  no: S('<circle cx="50" cy="50" r="44" fill="#d8443c" stroke="none"/><path d="M33 33l34 34M67 33L33 67" stroke="#fff" stroke-width="11"/>'),
  stop: S('<path d="M32 6h36l26 26v36L68 94H32L6 68V32z" fill="#d8443c"/><path d="M35 58V37a4 4 0 018 0v-8a4 4 0 018 0v-1a4 4 0 018 0v5a4 4 0 018 0v28c0 12-7 19-17 19-8 0-12-4-16-10l-9-13c-3-5 4-9 7-5z" fill="#fff" stroke-width="3"/>'),
  me: S('<circle cx="50" cy="26" r="17" fill="#ffd9b3"/><path d="M22 92V68c0-14 10-22 28-22s28 8 28 22v24z" fill="#ffcb3d"/><path d="M50 84V62M42 70l8-8 8 8"/>'),
  notouch: S('<path d="M30 60V34a5 5 0 0110 0V22a5 5 0 0110 0v-2a5 5 0 0110 0v6a5 5 0 0110 0v34c0 15-8 24-20 24-10 0-15-5-20-13L19 56c-3-6 5-11 9-6z" fill="#ffd9b3"/><circle cx="50" cy="50" r="44" stroke="#d8443c" stroke-width="8"/><path d="M19 19l62 62" stroke="#d8443c" stroke-width="8"/>'),
  little: S('<path d="M12 88h76" /><rect x="16" y="66" width="18" height="22" fill="#ffcb3d"/><rect x="41" y="44" width="18" height="44" fill="#fff" stroke-dasharray="5 6"/><rect x="66" y="16" width="18" height="72" fill="#fff" stroke-dasharray="5 6"/>'),
  lot: S('<path d="M12 88h76"/><rect x="16" y="66" width="18" height="22" fill="#ffcb3d"/><rect x="41" y="44" width="18" height="44" fill="#f59a3d"/><rect x="66" y="16" width="18" height="72" fill="#d8443c"/>'),
  star: S('<path d="M50 8l13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 39l30-4z" fill="#ffcb3d"/>'),
  happy: face("#ffdf5e", '<path d="M26 58c6 24 42 24 48 0z" fill="#fff"/>'),
  sad: face("#9cc8f5", '<path d="M32 74c8-14 28-14 36 0M24 32l14-5M76 32l-14-5"/><path d="M70 52c7 9 7 15 0 15s-7-6 0-15z" fill="#3d86d6" stroke-width="2"/>'),
  angry: face("#f0705f", '<path d="M32 74c8-12 28-12 36 0M22 26l20 10M78 26L58 36" stroke-width="6"/>'),
  scared: face("#cdb8f5", '<ellipse cx="50" cy="73" rx="10" ry="13" fill="#1a2154"/><path d="M22 24l12-6M78 24l-12-6"/>', '<g fill="#fff"><circle cx="33" cy="42" r="12"/><circle cx="67" cy="42" r="12"/></g><g fill="#1a2154" stroke="none"><circle cx="33" cy="42" r="4"/><circle cx="67" cy="42" r="4"/></g>'),
  worried: face("#ffd0a3", '<path d="M30 70q7-8 13 0t13 0 14 0M24 32l14-7M76 32l-14-7"/>'),
  excited: face("#ffb84d", '<path d="M24 54c4 34 48 34 52 0z" fill="#d8443c"/>', '<g fill="#fff" stroke-width="3"><path d="M33 24l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1zM67 24l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z"/></g>'),
  calm: face("#b9e3b0", '<path d="M34 64c8 9 24 9 32 0"/>', '<path d="M26 42c4 6 13 6 17 0M57 42c4 6 13 6 17 0"/>'),
  tired: face("#cfd4e8", '<ellipse cx="50" cy="70" rx="13" ry="10" fill="#1a2154"/><path d="M68 22h12L68 34h12" stroke-width="3"/>', '<path d="M26 44h17M57 44h17"/>'),
  sick: face("#b5d979", '<path d="M30 68q5-7 10 0t10 0 10 0 10 0"/>', '<path d="M27 36l12 10M39 36L27 46M61 36l12 10M73 36L61 46"/>'),
  confused: face("#ffe9a8", '<path d="M36 72l28-8M24 30l14-3M62 24l14 6"/><path d="M80 8c8-6 18 4 8 10-3 2-3 4-3 6" stroke="#d8443c"/>')
};
const cache = {}, wordPic = w => S(`<text x="50" y="50" text-anchor="middle" dominant-baseline="central" fill="#1a2154" stroke="none" font-family="Trebuchet MS,Arial,sans-serif" font-weight="700" font-size="${Math.min(46, 150 / Math.max(2, w.length))}">${esc(w)}</text>`);
const src = p => { if (/^data:image\//.test(p || "")) return p;
  p = p || "@me"; return cache[p] ||= "data:image/svg+xml," + encodeURIComponent(p.startsWith("@t:") ? wordPic(p.slice(3)) : p[0] === "@" ? DRAWN[p.slice(1)] || DRAWN.me : SYMBOLS[p] || DRAWN.star); };
const img = (p, c = "") => `<img src="${esc(src(p))}" alt="" class="${c}">`;
const I = b => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const ico = { say: I('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 8.500a5 5 0 010 7M19 6a9 9 0 010 12"/>'), del: I('<path d="M9 5h12v14H9l-6-7zM12 9l5 6M17 9l-5 6"/>'), bin: I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  back: I('<path d="M15 5l-7 7 7 7"/>'), next: I('<path d="M9 5l7 7-7 7"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'), tick: I('<path d="M4 12.500l5.500 5.500L20 7"/>'), lock: I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>') };

/* ---------- saving: this device first, then the signed-in account ---------- */
const LS = "myvoice1";
let D = {}, dirty = {}, col = null, flushing = false, syncNote = "Saved on this device.";
try { const o = JSON.parse(localStorage[LS] || "{}"); D = o.D || {}; dirty = o.dirty || {}; } catch {}
const keep = () => { try { localStorage[LS] = JSON.stringify({ D, dirty }); return true; } catch { return false; } };
function put(k, v) { if (v === null) delete D[k]; else D[k] = v; dirty[k] = uid("t"); const ok = keep(); flush(); return ok; }
async function flush() {
  if (!col || flushing) return; flushing = true;
  try { for (let k; (k = Object.keys(dirty)[0]);) { const mark = dirty[k];
      if (D[k]) await col.doc(k).set(JSON.parse(JSON.stringify(D[k]))); else await col.doc(k).delete();
      if (dirty[k] === mark) delete dirty[k]; keep(); }
    syncNote = "Saved to your account.";
  } catch { syncNote = "Saved on this device. It could not reach your account yet and will try again."; setTimeout(flush, 30000); }
  flushing = false; const n = $("#sync"); if (n) n.textContent = syncNote;
}
(async () => { try {
  const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]); if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  const c = db.collection("data/users/" + id);
  c.onSnapshot(s => { if (s.metadata?.fromCache) return;
    const N = {}; s.docs.forEach(d => N[d.id] = d.data());
    for (const k in dirty) if (D[k]) N[k] = D[k]; else delete N[k];
    const same = JSON.stringify(Object.entries(N).sort()) === JSON.stringify(Object.entries(D).sort());
    D = N; keep(); if (!col) { col = c; flush(); } fixSlots();
    if (!same && (tab === "talk" || tab === "about" || (tab === "day" && !timer) || (tab === "rules" && !story))) draw();
  }, () => {});
} catch {} })();
addEventListener("online", flush);
const prefs = () => D.prefs || {}, about = () => D.about || {}, day = () => D.day?.items || DAY.map(([id, name, pic]) => ({ id, name, pic }));
const own = p => Object.keys(D).filter(k => k.startsWith(p)).sort().map(k => ({ ...D[k], id: k }));
const done = () => D.done?.date === today() ? D.done.ids : [];
const FULLCATS = ["food", "play", "places", "things"];
const words = c => c.words.map(([id, t, pic, k, say]) => { const np = NP[id] || (FULLCATS.includes(c.id) && !say ? t : ""); return { id, t, pic, k, say, np, full: np ? `I want ${np}, please.` : "" }; });
const mine = c => own("w-").filter(w => w.cat === c.id).sort((a, b) => a.slot - b.slot).map(w => ({ ...w, k: { people: "p", places: "l", say: "s" }[w.cat] || "n", np: w.say ? "" : w.t, full: FULLCATS.includes(w.cat) && !w.say ? w.cat === "places" ? `I want to go to ${w.t}.` : `I want ${w.t}, please.` : "" }));
const every = c => [...words(c), ...mine(c)];
/* Every added word keeps one numbered place for good, so buttons never shift. */
const freeSlot = (cat, skip) => { const used = own("w-").filter(w => w.cat === cat && w.id !== skip && w.slot != null).map(w => w.slot); return used.length ? Math.max(...used) + 1 : 0; };
const fixSlots = () => own("w-").forEach(w => { if (w.slot == null) { const v = { ...w, slot: freeSlot(w.cat, w.id) }; delete v.id; put(w.id, v); } });
const allRules = () => [...RULES, ...own("r-").map(r => ({ ...r, g: "mine", steps: r.steps.map(s => [s.pic, s.t]) }))];

/* ---------- voice ---------- */
const synth = window.speechSynthesis; let utter, tts, talkNo = 0, voiceFail = false;
try { claude.use("tts").then(t => tts = t).catch(() => {}); } catch {}
const voices = () => { try { return synth?.getVoices() || []; } catch { return []; } };
function noVoice() { voiceFail = true; const n = $("#vnote"); if (n) n.textContent = "No voice could play. Check the sound is on, or open the page in Chrome or Safari."; }
function claudeSay(t) { if (!tts) return noVoice(); tts.speak(t, { rate: Math.max(.7, prefs().rate || .9) }).catch(e => { if (!/stop|replac|supersed|abort/i.test(e?.code || "")) noVoice(); }); }
function say(t) {
  if (!t) return; const n = ++talkNo; try { tts?.stop(); } catch {}
  if (prefs().voice === "claude" && tts) { try { synth?.cancel(); } catch {} return claudeSay(t); }
  if (!synth) return claudeSay(t);
  try {
    if (synth.speaking || synth.pending) synth.cancel();
    utter = new SpeechSynthesisUtterance(t);
    const v = voices().find(v => v.voiceURI === prefs().voice); if (v) { utter.voice = v; utter.lang = v.lang; } else utter.lang = "en";
    utter.rate = prefs().rate || .9; utter.volume = 1; let ok = false;
    utter.onstart = () => ok = true;
    synth.speak(utter);
    setTimeout(() => { if (!ok && n === talkNo) { try { synth.cancel(); } catch {} claudeSay(t); } }, 1500);
  } catch { claudeSay(t); }
}

/* ---------- screens ---------- */
const TABS = [["talk", "Talk", "talk_2"], ["rules", "Rules", "zebra_crossing"], ["day", "My day", "calendar"], ["about", "About me", "@me"]];
const PAGE1 = () => prefs().first || "say";
let typed = "", tab = "talk", cat = PAGE1(), said = [], story = null, timer = null, tick = 0, open = "", unlocked = false, sum = null, draft = {};
try { said = JSON.parse(sessionStorage.said || "[]"); draft = JSON.parse(localStorage.mvdraft || "{}"); } catch {}
const saveDraft = () => { try { localStorage.mvdraft = JSON.stringify(draft); } catch {} };
const tile = (w, x = "") => `<button class="tile ${esc(w.k)} ${x}" data-w="${esc(w.id)}">${img(w.pic)}<span>${esc(w.t)}</span></button>`;
const quick = QUICK.map(([id, t, pic, k, say]) => ({ id, t, pic, k, say }));

const phone = Math.min(screen.width, screen.height) < 600, colKey = phone ? "colsS" : "colsL";
const cols = () => prefs()[colKey] || (phone ? 4 : 6) - (prefs().big ? 1 : 0);
function drawNav() { $("#nav").innerHTML = TABS.map(([id, t, p]) => `<button data-tab="${id}" ${tab === id ? 'aria-current="page"' : ""}>${img(p)}${t}</button>`).join("") + `<button data-tab="adult" aria-label="Grown-ups" ${tab === "adult" ? 'aria-current="page"' : ""}>${ico.lock}</button>`; }
function draw() {
  const sc = view.querySelector(".board,.scrolly")?.scrollTop || 0, was = view.dataset.at; view.dataset.at = tab + cat;
  document.documentElement.style.setProperty("--c", cols());
  drawNav(); ({ talk, rules, day: myDay, about: card, adult })[tab]();
  const el = view.querySelector(".board,.scrolly"); if (el && was === tab + cat) el.scrollTop = sc;
}
function go(t) { tab = t; story = null; if (t !== "adult") unlocked = false; sum = null; draw(); }

function strip() { const el = $(".said"); el.innerHTML = said.length || typed ? said.map(w => `<div>${img(w.pic)}${esc(w.t)}</div>`).join("") + (typed ? `<b class="typed">${esc(typed)}</b>` : "") : "<p>Tap the pictures</p>"; el.scrollLeft = 1e5; try { sessionStorage.said = JSON.stringify(said); } catch {} }
const cell = (w, hid) => w && !hid.includes(w.id) ? tile(w) : "<i></i>";
function board(c, hid) {
  if (c.id === "abc") return keys();
  const m = mine(c), n = m.length ? m.at(-1).slot + 1 : 0, w = words(c), get = id => w.find(x => x.id === id);
  return (c.groups ? c.groups.map(([t, l]) => `<h2>${t}</h2><div class="grid lines">${l.map(x => cell(get(x[0]), hid)).join("")}</div>`).join("") : `<div class="grid">${w.map(x => cell(x, hid)).join("")}</div>`)
    + (n ? `<h2>${c.groups ? "Our sentences" : "Our words"}</h2><div class="grid ${c.groups ? "lines" : ""}">${Array.from({ length: n }, (_, i) => cell(m.find(x => x.slot === i), hid)).join("")}</div>` : "");
}
const KEYS = { qwerty: ["qwertyuiop", "asdfghjkl'", "zxcvbnm"], abc: ["abcdefghi", "jklmnopqr", "stuvwxyz'"] };
const keys = () => `<div class="kb"><div class="sugg" aria-live="polite"></div>${(KEYS[prefs().keys] || KEYS.qwerty).map((l, i) => `<div class="keys">${[...l].map(k => `<button data-key="${esc(k)}">${esc(k)}</button>`).join("")}${i === 2 ? `<button data-key="del" class="wide" aria-label="Delete letter">${ico.del}</button>` : ""}</div>`).join("")}<div class="keys"><button data-cat="${PAGE1() === "abc" ? "say" : PAGE1()}" class="wide pics" aria-label="Back to pictures">${img("talk_2")}</button><button data-key="space" class="space">Add word</button><button data-do="speak" class="wide speakk" aria-label="Say it all">${ico.say}</button></div></div>`;
const bank = () => CATS.filter(c => c.id !== "say").flatMap(every);
function guess() { const el = $(".sugg"); if (!el) return; const q = typed.toLowerCase(), seen = {}; 
  el.innerHTML = q ? bank().filter(w => { const l = w.t.toLowerCase(); return l.startsWith(q) && !seen[l] && (seen[l] = 1); }).sort((a, b) => a.t.length - b.t.length).slice(0, 4).map(w => `<button data-guess="${esc(w.id)}">${img(w.pic)}<span>${esc(w.t)}</span></button>`).join("") : "<p>Type a letter to see pictures</p>"; }
function commit() { const q = typed.trim(); typed = ""; if (!q) return ""; const w = bank().find(w => w.t.toLowerCase() === q.toLowerCase()); addWord(w || { t: q === "i" ? "I" : q, pic: "@t:" + q, k: "n" }); return said.at(-1).t; }
function talk() {
  const c = CATS.find(c => c.id === cat), hid = prefs().hidden || [];
  view.innerHTML = `<div class="strip"><div class="said" aria-live="polite"></div><button class="speak" data-do="speak" aria-label="Say it all">${ico.say}</button><button data-do="undo" aria-label="Remove last">${ico.del}</button><button data-do="clear" aria-label="Clear all">${ico.bin}</button></div>
  <div class="quick">${quick.map(w => tile(w)).join("")}</div>
  <div class="cats ${cat === "abc" ? "typing" : ""}">${CATS.map(c => `<button data-cat="${c.id}" aria-pressed="${c.id === cat}">${img(c.pic)}<span>${c.name}</span></button>`).join("")}</div>
  <div class="board">${board(c, hid)}</div>`;
  strip(); guess();
}
const NOTO = ["want", "dontwant", "like", "dislike", "give", "come", "show"], starter = p => /^I (don't )?(want|like)$/.test(p?.t || "");
const link = p => p && (p.k === "v" || p.k === "g" || starter(p));
/* How word i sounds inside the sentence s. */
function part(s, i) {
  const w = s[i], p = s[i - 1];
  if (!i) return s.length === 1 && w.full && !prefs().single ? w.full : w.say || w.t;
  if (starter(p)) { if (w.np && !(/like/.test(p.t) && !w.np.startsWith("to "))) return w.np; if (w.k === "v" && !NOTO.includes(w.id)) return "to " + w.t; return w.t; }
  if (p.id === "go" && w.np?.startsWith("to go ")) return w.np.slice(6);
  if (link(p)) return w.t;
  return w.say ? ", " + w.say : w.t;
}
const sentence = () => said.map((_, i) => part(said, i)).join(" ").replace(/[?.!]* , /g, ", ");
const addWord = w => { said.push({ id: w.id, t: w.t, pic: w.pic, say: w.say || "", k: w.k, np: w.np, full: w.full }); };

function rules() {
  if (story) return story.quiz ? quiz() : step();
  const st = D.stars?.ids || [], all = allRules();
  view.innerHTML = `<div class="scrolly"><h1>My rules</h1>${RULE_GROUPS.map(([g, t]) => { const l = all.filter(r => r.g === g); return l.length ? `<h2>${t}</h2><div class="rules">${l.map(r => `<button class="rule" data-rule="${esc(r.id)}">${img(r.pic)}${esc(r.title)}${st.includes(r.id) ? img("@star", "star") : ""}</button>`).join("")}</div>` : ""; }).join("")}</div>`;
}
const head = t => `<div class="top"><button class="round" data-do="leave" aria-label="Back to all rules">${ico.x}</button><b>${esc(t)}</b><button class="round" data-do="again" aria-label="Hear it again">${ico.say}</button></div>`;
function step() {
  const r = story.r, [p, t] = r.steps[story.i];
  view.innerHTML = `<div class="story">${head(r.title)}<div class="pic">${img(p)}</div><p>${esc(t)}</p><div class="dots">${r.steps.map((_, i) => `<i class="${i <= story.i ? "on" : ""}"></i>`).join("")}</div><div class="move"><button data-do="prev" aria-label="Go back" ${story.i ? "" : "disabled"}>${ico.back}</button><button class="go" data-do="next" aria-label="Next">${ico.next}</button></div></div>`;
}
function quiz() {
  const r = story.r, o = story.order;
  view.innerHTML = story.won ? `<div class="story">${head(r.title)}<div class="pic">${img("@star")}</div><p>Well done!</p><div class="move"><button class="go" data-do="leave" aria-label="Finished">${ico.tick}</button></div></div>`
    : `<div class="story">${head(r.title)}<p>${esc(r.q)}</p><div class="two">${o.map(k => `<button data-ans="${k}">${img(r[k][0])}<span>${esc(r[k][1])}</span></button>`).join("")}</div></div>`;
}
const line = () => { const r = story.r; return story.won ? "Well done!" : story.quiz ? `${r.q} ${r[story.order[0]][1]}? Or, ${r[story.order[1]][1]}?` : r.steps[story.i][1]; };
function win() { story.won = story.quiz = true; const ids = D.stars?.ids || []; if (!ids.includes(story.r.id)) put("stars", { ids: [...ids, story.r.id] }); draw(); say("Well done!"); }

const pie = f => { const a = Math.min(.9999, Math.max(0, f)) * 2 * Math.PI, x = 50 + 42 * Math.sin(a), y = 50 - 42 * Math.cos(a); return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#1a2154" stroke-width="4"/>${f > 0 ? `<path d="M50 50V8A42 42 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y}z" fill="#d8443c"/>` : ""}<circle cx="50" cy="50" r="5" fill="#1a2154"/></svg>`; };
function myDay() {
  const l = day(), d = done(), left = l.filter(x => !d.includes(x.id)), [a, b] = left;
  view.innerHTML = `<div class="scrolly"><h1>My day</h1>${a ? `<div class="fst"><button class="now" data-say="${esc("Now, " + a.name)}"><small>Now</small>${img(a.pic)}<span>${esc(a.name)}</span></button>${b ? `<button class="now then" data-say="${esc("Then, " + b.name)}"><small>Then</small>${img(b.pic)}<span>${esc(b.name)}</span></button>` : `<div class="now then"><small>Then</small>${img("@star")}<span>All done</span></div>`}</div><button class="big" data-done="${esc(a.id)}">${ico.tick} Finished</button>` : `<div class="now"><small>Today</small>${img("@star")}<span>All done!</span></div>`}
  <ul class="plan">${l.map(x => `<li><button class="${d.includes(x.id) ? "done" : ""}" data-done="${esc(x.id)}" aria-pressed="${d.includes(x.id)}">${img(x.pic)}<span>${esc(x.name)}</span>${d.includes(x.id) ? ico.tick : ""}</button></li>`).join("")}</ul>
  <h2>Waiting timer</h2><div class="wait"><div id="pie"></div><div class="mins">${[1, 2, 5, 10, 15].map(m => `<button class="btn" data-min="${m}">${m} min</button>`).join("")}<button class="btn sun" data-min="0">Stop timer</button></div></div></div>`;
  pieNow();
}
function pieNow() { const el = $("#pie"); if (el) el.innerHTML = pie(timer ? (timer.end - Date.now()) / 9e5 : 0); }
function setTimer(m) { clearInterval(tick); timer = m ? { end: Date.now() + m * 6e4 } : null; pieNow(); if (!m) return; say(`Wait ${m} minute${m > 1 ? "s" : ""}`);
  tick = setInterval(() => { if (Date.now() >= timer.end) { clearInterval(tick); timer = null; say("Waiting is finished"); } pieNow(); }, 1000); }

const FIELDS = [["who", "Who to call"], ["phone", "Phone number"], ["helps", "What helps me"], ["upsets", "What upsets me"], ["health", "Allergies and health"], ["likes", "Things I love"]];
function intro() { const a = about(); return `Hello. ${a.name ? `My name is ${a.name}. ` : ""}I am autistic and I do not speak. I understand more than I can say. I use this app to talk. Please be patient and give me time.${a.helps ? ` This helps me: ${a.helps}.` : ""}${a.who ? ` To help me, please call ${a.who}.` : ""}`; }
function card() {
  const a = about(), tel = (a.phone || "").replace(/[^+\d]/g, "");
  view.innerHTML = `<div class="scrolly"><article class="me"><header>${img(a.photo || "@me", a.photo ? "" : "draw")}<div><h1>${a.name ? esc(a.name) : "About me"}</h1><p>I am autistic and I do not speak. I understand more than I can say. I use this app to talk. Please be patient and give me time.</p></div></header>
  <button class="big" data-do="intro">${ico.say} Tell people about me</button>
  <dl>${FIELDS.map(([k, t]) => `<div><dt>${t}</dt><dd class="${a[k] ? "" : "blank"}">${a[k] ? k === "phone" ? `<a href="tel:${esc(tel)}">${esc(a[k])}</a>` : esc(a[k]) : "A grown-up can add this"}</dd></div>`).join("")}</dl></article></div>`;
}

/* ---------- grown-ups ---------- */
function adult() {
  if (!unlocked) { sum ||= [3 + Math.floor(Math.random() * 6), 6 + Math.floor(Math.random() * 4)];
    view.innerHTML = `<form class="gate" id="gate"><h1>Grown-ups</h1><label>What is ${sum[0]} × ${sum[1]}?<input id="ans" inputmode="numeric" autocomplete="off"></label><button class="btn sun">Open</button></form>`; return; }
  const a = about(), p = prefs(), hid = p.hidden || [], dw = draft.word ||= { t: "", say: "", cat: "say", pic: "@star" }, dr = draft.rule ||= { title: "", pic: "@star", steps: [{ pic: "@star", t: "" }, { pic: "@star", t: "" }] };
  const D_ = (id, t, b) => `<details data-id="${id}" ${open === id ? "open" : ""}><summary>${t}</summary>${b}</details>`, pb = (k, pic) => `<button type="button" class="pbtn" data-pick="${k}" aria-label="Choose picture">${img(pic)}</button>`;
  const photo = k => `<label class="btn alt" style="margin:0;display:inline-grid;place-items:center;cursor:pointer">Use a photo<input type="file" accept="image/*" data-photo="${k}" style="position:absolute;opacity:0;width:1px;height:1px"></label>`;
  view.innerHTML = `<div class="scrolly"><div class="adult"><div class="row"><h1 style="flex:1;margin:0">Grown-ups</h1><claude-share></claude-share></div><p class="note" id="sync">${syncNote}</p>
  ${D_("about", "About me card", `<p>People see this card when your child needs help from someone new. Fill in what is useful.</p><div class="row"><span class="pbtn" style="flex:none">${img(a.photo || "@me")}</span>${photo("about")}${a.photo ? '<button class="btn alt" data-do="nophoto">Remove photo</button>' : ""}</div><div class="cols"><label>Child's name<input id="ab-name" data-ab="name" value="${esc(a.name)}"></label>${FIELDS.map(([k, t]) => `<label>${t}${/who|phone/.test(k) ? `<input id="ab-${k}" data-ab="${k}" ${k === "phone" ? 'type="tel"' : ""} value="${esc(a[k])}">` : `<textarea id="ab-${k}" data-ab="${k}" rows="2">${esc(a[k])}</textarea>`}</label>`).join("")}</div>`)}
  ${D_("word", "Add a word, sentence or photo", `<p>Real photos work well for family, favourite food and toys. For a one-tap sentence, choose the page <b>Sentences</b> and type the whole sentence.</p><div class="row">${pb("word", dw.pic)}${photo("word")}</div><div class="cols"><label>Word or sentence on the button<input id="w-t" data-dw="t" value="${esc(dw.t)}"></label><label>What the app says (if different)<input id="w-say" data-dw="say" value="${esc(dw.say)}"></label><label>Page<select id="w-cat" data-dw="cat">${CATS.filter(c => c.id !== "abc").map(c => `<option value="${c.id}" ${c.id === dw.cat ? "selected" : ""}>${c.name}</option>`).join("")}</select></label></div><button class="btn sun" data-do="addword">Add it</button><div id="mywords">${own("w-").map(w => `<div class="row" style="margin-top:10px"><span class="pbtn" style="flex:none">${img(w.pic)}</span><span>${esc(w.t)}</span><button class="btn alt" data-del="${esc(w.id)}">Delete</button></div>`).join("")}</div>`)}
  ${D_("hide", "Show and hide words", `<p>Start with fewer pictures if the board is too busy. Tap a picture to hide it or bring it back. A hidden button leaves an empty space, so the others never move.</p>${CATS.filter(c => c.id !== "abc").map(c => `<h2>${c.name}</h2><div class="grid">${every(c).map(w => tile(w, hid.includes(w.id) ? "off" : "").replace("data-w", "data-hide")).join("")}</div>`).join("")}`)}
  ${D_("day", "Plan the day", `${day().map((x, i) => `<div class="row">${pb("day:" + x.id, x.pic)}<input id="dy-${esc(x.id)}" data-day="${esc(x.id)}" value="${esc(x.name)}" aria-label="Activity"><button class="btn alt" data-up="${i}" ${i ? "" : "disabled"} aria-label="Move ${esc(x.name)} up">Up</button><button class="btn alt" data-dayx="${esc(x.id)}">Delete</button></div>`).join("")}<button class="btn sun" data-do="addday">Add activity</button> <button class="btn alt" data-do="untick">Clear today's ticks</button>`)}
  ${D_("rule", "Write your own rule", `<p>Use short sentences that start with “I”. Say what to do, not only what to avoid. One idea for each picture.</p><div class="row">${pb("rule", dr.pic)}<input id="r-title" data-dr="title" placeholder="Name of the rule" aria-label="Name of the rule" value="${esc(dr.title)}"></div>${dr.steps.map((s, i) => `<div class="row">${pb("step:" + i, s.pic)}<input id="r-s${i}" data-step="${i}" placeholder="Step ${i + 1}" aria-label="Step ${i + 1}" value="${esc(s.t)}"></div>`).join("")}<button class="btn alt" data-do="addstep">Add a step</button> <button class="btn sun" data-do="saverule">Save rule</button><p class="note" id="rnote"></p>${own("r-").map(r => `<div class="row"><span class="pbtn" style="flex:none">${img(r.pic)}</span><span>${esc(r.title)}</span><button class="btn alt" data-del="${esc(r.id)}">Delete</button></div>`).join("")}`)}
  ${D_("voice", "Voice and screen", `<label>Voice<select id="voice" data-pref="voice"><option value="">Device voice</option>${tts ? `<option value="claude" ${p.voice === "claude" ? "selected" : ""}>Claude voice (needs internet)</option>` : ""}${voices().map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === p.voice ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}</select></label><label>Speed<input id="rate" type="range" min="0.6" max="1.3" step="0.1" data-pref="rate" value="${p.rate || .9}"></label><label class="tick"><input id="mute" type="checkbox" data-pref="quiet" ${p.quiet ? "checked" : ""}>Stay silent until Speak is tapped</label><label class="tick"><input id="single" type="checkbox" data-pref="single" ${p.single ? "checked" : ""}>Say one word per tap (“apple”), not a whole sentence (“I want an apple, please”)</label><div class="cols"><label>Buttons in each row on this device<select id="colsel" data-pref="${colKey}">${(phone ? [2, 3, 4, 5] : [3, 4, 5, 6, 7, 8]).map(n => `<option ${n === cols() ? "selected" : ""}>${n}</option>`).join("")}</select></label><label>First page when the app opens<select id="first" data-pref="first">${CATS.map(c => `<option value="${c.id}" ${c.id === PAGE1() ? "selected" : ""}>${c.name}</option>`).join("")}</select></label><label>Keyboard letters<select id="kbd" data-pref="keys"><option value="qwerty">QWERTY</option><option value="abc" ${p.keys === "abc" ? "selected" : ""}>ABC order</option></select></label></div><p class="note">Choose the number of buttons once and keep it. Changing it moves every button.</p><button class="btn sun" data-do="test">Test the voice</button><p class="note" id="vnote"></p>`)}
  ${window.claude ? "" : D_("backup", "Backup and second device", `<p>Everything you add stays only on this device. Save a backup file, then open it on the other device to copy his words, photos and rules across.</p><button class="btn sun" data-do="backup">Save a backup</button> <label class="btn alt" style="margin:8px 0;display:inline-grid;place-items:center;cursor:pointer">Open a backup<input id="restore" type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label><p class="note" id="bnote">Opening a backup replaces everything on this device.</p>`)}
  ${D_("tips", "How to start", `<p>Use it yourself first. Tap “I want” and “water” while you talk, so he sees that pictures make words.</p><p>Answer every message, even a mistake. When he taps “Stop” or “No”, respect it when it is safe to. That teaches him that his voice works.</p><p>Keep the device near him all day, with the sound up. Don't take it away as a punishment. It is his voice.</p><p>Read one rule at a calm time, before he needs it. Practise it in the real place, holding his hand. Knowing a road rule in the app does not mean he is safe near traffic alone.</p><p>A speech and language therapist can help you choose the first words and check that this kind of board suits him.</p>`)}
  <p class="note">Pictures: Mulberry Symbols © Steve Lee, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color:inherit">CC BY-SA 4.0</a>. Feelings and signs drawn for this app.</p></div></div>`;
  view.querySelectorAll("details").forEach(d => d.addEventListener("toggle", () => { if (d.open) { open = d.dataset.id; view.querySelectorAll("details[open]").forEach(o => o !== d && (o.open = false)); } else if (open === d.dataset.id) open = ""; }));
}
function shrink(f, cb) { const u = URL.createObjectURL(f), m = new Image(); m.onload = () => { const c = document.createElement("canvas"), n = 300, k = Math.min(m.width, m.height); c.width = c.height = n; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, n, n); x.drawImage(m, (m.width - k) / 2, (m.height - k) / 2, k, k, 0, 0, n, n); URL.revokeObjectURL(u); cb(c.toDataURL("image/jpeg", .75)); };
  m.onerror = () => { URL.revokeObjectURL(u); $("#sync").textContent = "That photo could not be opened. Try a JPEG or PNG."; $("#sync").scrollIntoView(); }; m.src = u; }
function setPic(k, pic) {
  const [a, b] = k.split(":");
  if (a === "word") draft.word.pic = pic; else if (a === "rule") draft.rule.pic = pic; else if (a === "step") draft.rule.steps[b].pic = pic;
  else if (a === "about") put("about", { ...about(), photo: pic }); else if (a === "day") put("day", { items: day().map(x => x.id === b ? { ...x, pic } : x) });
  saveDraft(); draw();
}
let picking = "";
const NAMES = {}; for (const c of CATS) for (const w of c.words) NAMES[w[2]] = (NAMES[w[2]] || "") + " " + w[1];
function pics() { const q = $("#pfind").value.trim().toLowerCase(); $("#plist").innerHTML = [...Object.keys(DRAWN).map(k => "@" + k), ...Object.keys(SYMBOLS)].map(k => [k, k.replace(/^@/, "").replace(/_,_to/, "").replace(/_\d[ab]?$/, "").replace(/_/g, " ")]).filter(([k, n]) => (n + (NAMES[k] || "")).toLowerCase().includes(q)).map(([k, n]) => `<button data-p="${esc(k)}">${img(k)}${esc(n)}</button>`).join("") || "<p>No picture found. Try another word, or use a photo.</p>"; }
$("#pfind").addEventListener("input", pics); $("#pclose").addEventListener("click", () => $("#picker").close());
$("#plist").addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (b) { $("#picker").close(); setPic(picking, b.dataset.p); } });

/* ---------- taps ---------- */
$("#nav").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (!b) return; go(b.dataset.tab); const t = TABS.find(t => t[0] === b.dataset.tab); if (t && !prefs().quiet) say(t[1]); });
const flash = b => { b.classList.add("on"); setTimeout(() => b.classList.remove("on"), 500); };
const DO = {
  speak() { commit(); strip(); guess(); say(sentence()); }, undo() { if (typed) typed = typed.slice(0, -1); else said.pop(); strip(); guess(); }, clear() { said = []; typed = ""; strip(); guess(); },
  leave() { story = null; draw(); }, again() { say(line()); },
  prev() { if (story.i) { story.i--; draw(); say(line()); } },
  next() { if (story.i < story.r.steps.length - 1) story.i++; else if (story.r.q) { story.quiz = true; story.order = Math.random() < .5 ? ["yes", "no"] : ["no", "yes"]; } else return win(); draw(); say(line()); },
  async backup() { const f = new File([JSON.stringify({ app: "my-voice", D })], "my-voice-backup.json", { type: "application/json" });
    if (/iPad|iPhone|Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch {} return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); },
  intro() { say(intro()); }, test() { say("Hello. This is my voice."); },
  nophoto() { put("about", { ...about(), photo: "" }); draw(); },
  addword() { const w = draft.word; if (!w.t.trim()) return $("#w-t").focus(); put(uid("w-"), { t: w.t.trim(), say: w.say.trim(), cat: w.cat, pic: w.pic, slot: freeSlot(w.cat) }); draft.word = null; saveDraft(); draw(); },
  addday() { put("day", { items: [...day(), { id: uid("d"), name: "New activity", pic: "@star" }] }); draw(); },
  untick() { put("done", { date: today(), ids: [] }); draw(); },
  addstep() { draft.rule.steps.push({ pic: "@star", t: "" }); saveDraft(); draw(); },
  saverule() { const r = draft.rule, steps = r.steps.filter(s => s.t.trim()); if (!r.title.trim() || !steps.length) { $("#rnote").textContent = "Give the rule a name and at least one step."; return; } put(uid("r-"), { title: r.title.trim(), pic: r.pic, steps }); draft.rule = null; saveDraft(); draw(); $("#rnote").textContent = "Saved. Find it in Rules, under Our own rules."; }
};
view.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.w) { flash(b); const q = quick.find(w => w.id === d.w); if (q) return say(q.say);
    const w = every(CATS.find(c => c.id === cat)).find(w => w.id === d.w); if (!w) return;
    if (cat === "say") return say(w.say || w.t);
    addWord(w); strip(); if (!prefs().quiet) say(part(said, said.length - 1).replace(/^, /, "")); }
  else if (d.key) { flash(b); if (d.key === "del") { if (typed) typed = typed.slice(0, -1); else said.pop(); } else if (d.key === "space") { const w = commit(); if (w && !prefs().quiet) say(w); } else typed += d.key; strip(); guess(); }
  else if (d.guess) { const w = bank().find(w => w.id === d.guess); typed = ""; addWord(w); strip(); guess(); if (!prefs().quiet) say(w.t); }
  else if (d.cat) { cat = d.cat; draw(); if (!prefs().quiet) say(CATS.find(c => c.id === cat).name); }
  else if (d.rule) { story = { r: allRules().find(r => r.id === d.rule), i: 0 }; draw(); say(story.r.title + ". " + line()); }
  else if (d.ans) { const r = story.r; if (d.ans === "yes") { if (b.classList.contains("right")) return; b.classList.add("right"); say(r.yes[1] + "."); const s = story; setTimeout(() => { if (story === s) win(); }, 1700); } else { b.classList.add("dim"); say("Let's try the other one. " + r.yes[1] + "."); } }
  else if (d.say) say(d.say);
  else if (d.done) { const x = day().find(x => x.id === d.done), on = done().includes(x.id); put("done", { date: today(), ids: on ? done().filter(i => i !== x.id) : [...done(), x.id] }); draw(); const n = day().find(x => !done().includes(x.id)); say(on ? x.name : x.name + " is finished. " + (n ? "Now, " + n.name : "All done!")); }
  else if (d.min) setTimer(+d.min);
  else if (d.hide) { const h = prefs().hidden || []; put("prefs", { ...prefs(), hidden: h.includes(d.hide) ? h.filter(x => x !== d.hide) : [...h, d.hide] }); b.classList.toggle("off"); }
  else if (d.pick) { picking = d.pick; $("#pfind").value = ""; pics(); $("#picker").showModal(); }
  else if (d.del) { if (d.sure) { put(d.del, null); draw(); } else { d.sure = 1; b.textContent = "Tap again to delete"; } }
  else if (d.dayx) { put("day", { items: day().filter(x => x.id !== d.dayx) }); draw(); }
  else if (d.up) { const l = [...day()], i = +d.up; [l[i - 1], l[i]] = [l[i], l[i - 1]]; put("day", { items: l }); draw(); }
  else if (d.do) DO[d.do]();
});
view.addEventListener("submit", e => { e.preventDefault(); if (+$("#ans").value === sum[0] * sum[1]) { unlocked = true; draw(); } else { $("#ans").value = ""; $("#ans").placeholder = "Try again"; } });
view.addEventListener("input", e => { const t = e.target, d = t.dataset;
  if (d.dw) { draft.word[d.dw] = t.value; saveDraft(); } else if (d.dr) { draft.rule[d.dr] = t.value; saveDraft(); } else if (d.step) { draft.rule.steps[d.step].t = t.value; saveDraft(); }
  else if (d.ab) put("about", { ...about(), [d.ab]: t.value }); else if (d.day) put("day", { items: day().map(x => x.id === d.day ? { ...x, name: t.value } : x) });
  else if (d.pref) { put("prefs", { ...prefs(), [d.pref]: t.type === "checkbox" ? t.checked : t.type === "range" ? +t.value : t.value }); if (d.pref === colKey) { put("prefs", { ...prefs(), [colKey]: +t.value }); draw(); } } });
view.addEventListener("change", async e => {
  if (e.target.id === "restore" && e.target.files[0]) { let o; try { o = JSON.parse(await e.target.files[0].text()); } catch {}
    if (o?.app !== "my-voice" || !o.D || typeof o.D !== "object") { $("#bnote").textContent = "That file is not a My voice backup."; return; }
    const old = D; D = o.D; if (keep()) fixSlots(); else { D = old; keep(); $("#bnote").textContent = "There was not enough space to open this backup."; return; } draw(); $("#bnote").textContent = "Done. The backup is on this device now."; return; }
   const k = e.target.dataset.photo, f = e.target.files?.[0]; if (k && f) shrink(f, u => setPic(k, u)); });
let shown = today(); setInterval(() => { if (today() !== shown) { shown = today(); if (tab === "day") draw(); } }, 60000);
try { synth?.addEventListener?.("voiceschanged", () => { if (tab === "adult" && open === "voice") draw(); }); } catch {}
fixSlots(); draw();
}
