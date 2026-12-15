const S = window.SITE, P = document.body.dataset.page, pg = S.pages[P];
const keys = Object.keys(S.pages), idx = keys.indexOf(P), app = document.getElementById("app");
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const ph = (src, label) => `<figure class="ph"><img src="${src}" alt="${label}" onerror="this.remove()"><figcaption>${ic("\u{1F4F7}")} ${label}<small>${src}</small></figcaption></figure>`;

/* NAV */
const nav = document.getElementById("nav");
const prev = idx > 0 ? S.pages[keys[idx - 1]].file : null, next = idx < keys.length - 1 ? S.pages[keys[idx + 1]].file : null;
nav.innerHTML = `<a class="home" href="index.html">\u273F Salome</a><nav aria-label="Main">${keys.map(k => `<a href="${S.pages[k].file}" ${k === P ? 'aria-current="page"' : ""}>${S.pages[k].nav}</a>`).join("")}</nav>
<div class="pager">${prev ? `<a href="${prev}" aria-label="Previous room">\u2190</a>` : ""}<span>${idx + 1}/${keys.length}</span>${next ? `<a href="${next}" aria-label="Next room">\u2192</a>` : ""}</div>`;

/* MODAL */
const modal = document.getElementById("modal"), mbody = document.getElementById("mbody");
const openCard = i => { mbody.innerHTML = `${i.flag || ""}<h2>${i.title}</h2><p>${i.text}</p>`; modal.style.setProperty("--c", i.color); modal.showModal(); };
modal.querySelector(".x").onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
const objects = (items, art) => { const w = el("div", "objs"); items.forEach(i => { const a = art && window.art ? window.art(i.icon) : null; const b = el("button", a ? "obj art" : "obj", a ? `${a}<b>${i.label}</b>` : `<span>${ic(i.icon)}</span><b>${i.label}</b>`); b.style.setProperty("--c", i.color); b.onclick = () => openCard(i); w.append(b); }); return w; };
const head = () => { app.append(el("h1", "", pg.title)); if (pg.sub) app.append(el("p", "sub", pg.sub)); };

/* PAGE KINDS */
const K = {
  home() {
    app.className = "home-grid";
    app.innerHTML = `<div class="hero"><p class="hand">${pg.notes[0]}</p><h1>${S.name}</h1><h2>${pg.role}</h2><p>${pg.intro}</p><a class="btn" href="closet.html">Enter my world \u2192</a></div>
    <div class="sticker">${ph(pg.portrait, "PORTRAIT (cutout PNG)")}<span class="deco b1">${ic("\u{1F380}")}</span><span class="deco b2">${ic("\u2B50")}</span><span class="deco b3">${ic("\u2728")}</span><span class="hand tag">${pg.notes[1]}</span></div>
    <h3 class="welcome">${pg.title}</h3>`;
  },
  grid() {
    head();
    pg.sections.forEach(s => { const sec = el("section", s.mirror ? "mirror" : ""); if (s.heading) sec.append(el("h2", "", s.heading)); sec.append(objects(s.items, !s.mirror)); app.append(sec); });
  },
  curtain() {
    head();
    const stage = el("div", "stage", `<div class="wall"></div><div class="lamps"><i></i><i></i><i></i></div><div class="valance"></div><div class="dancer" aria-hidden="true">${window.DANCER}</div><div class="floor"></div>`);
    stage.append(objects(pg.items));
    const l = el("div", "cur l"), r = el("div", "cur r"), go = el("button", "btn open-btn", "Open the curtains");
    go.onclick = () => { stage.classList.add("open"); go.remove(); };
    stage.append(l, r, go); app.append(stage);
    app.append(el("div", "photos", pg.photos.map((p, i) => ph(p, "DANCE PHOTO " + (i + 1))).join("")));
  },
  suitcase() {
    head(); app.append(el("p", "intro", pg.intro));
    const s = el("button", "suitcase", window.SUITCASE + "<span>Open me</span>"), inner = el("div", "inside");
    const cols = ["#f9d3de", "#e5d4f5", "#f2b3c4", "#fde4ec", "#d9c3f0", "#f4b6c9", "#e8a5b8", "#f7cbd7", "#d98ba5"];
    app.append(el("div", "", window.SCRAP));
    pg.countries.forEach((c, n) => { const fl = window.FLAG[c] || ""; const t = el("button", "case", `<i class="h"></i><span class="bd">${fl}<b>${c}</b><small>#${n + 1}</small></span>`); t.style.setProperty("--c", cols[n % 9]); t.onclick = () => openCard({ title: c, text: "I have visited " + c + ".", color: cols[n % 9], flag: fl }); inner.append(t); });
    s.onclick = () => { s.classList.toggle("open"); inner.classList.toggle("show"); };
    app.append(s, inner);
  },
  camera() {
    head();
    const cam = el("button", "camera", window.CAMERA), flash = el("div", "flash"), box = el("div", "reveal");
    box.append(objects(pg.items), el("div", "photos", pg.photos.map((p, i) => ph(p, "PHOTO " + (i + 1))).join("")));
    cam.onclick = () => { flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go"); setTimeout(() => box.classList.add("show"), 250); };
    app.append(cam, box); document.body.append(flash);
  },
  journey() {
    head();
    pg.blocks.forEach(b => app.append(el("section", "block", `<h2>${b.h}</h2>${b.sub ? `<p class="hand">${b.sub}</p>` : ""}${b.lines ? "<ul>" + b.lines.map(l => `<li>${l}</li>`).join("") + "</ul>" : ""}${b.chips ? b.chips.map(c => `<span class="chip">${c}</span>`).join("") : ""}${b.photos ? `<div class="photos">${b.photos.map((p, i) => ph(p, "SCREENSHOT " + (i + 1))).join("")}</div>` : ""}`)));
  },
  contact() {
    head();
    app.append(el("div", "card links", `<h2>${S.name}</h2><p>${pg.sub}</p><a href="mailto:${S.contact.email}"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="3" fill="#fff"/><path d="M3 7l9 7 9-7" fill="none" stroke="#c95f86" stroke-width="2"/></svg>${S.contact.email}</a><a href="${S.contact.linkedin}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#fff"/><path fill="#c95f86" d="M6 9h3v9H6zM7.5 5a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM11 9h2.9v1.3c.5-.9 1.6-1.5 3-1.5 2.7 0 3.1 1.8 3.1 4V18h-3v-4.4c0-1 0-2.2-1.4-2.2s-1.6 1-1.6 2.1V18h-3z"/></svg>LinkedIn</a>${S.contact.linkedin.includes("YOUR-PROFILE") ? "<small>\u26A0 placeholder link: replace it in content.js</small>" : ""}`));
  }
};
K[pg.kind]();

/* Background scrapbook details: [icon, left%, top%, size px, rotation] */
const BG={home:[["\u{1F380}",3,6,70,-12],["\u2B50",94,8,36,10],["\u2728",90,62,44,0],["\u{1F338}",4,70,60,12]],closet:[["\u{1F380}",5,10,60,-10],["\u{1F576}",92,18,70,8],["\u{1F4FF}",5,72,56,-6],["\u2B50",93,80,34,8]],
boutique:[["\u{1F338}",4,12,56,10],["\u2B50",94,30,34,-8],["\u{1F380}",92,78,64,12]],dance:[["\u2B50",6,14,34,0],["\u2728",93,10,44,0],["\u2B50",94,80,30,10]],
travel:[["\u2B50",5,20,36,-10],["\u{1F338}",93,40,56,8],["\u{1F380}",6,85,60,-8]],lens:[["\u2728",12,10,44,0],["\u{1F380}",90,16,60,10],["\u2B50",14,88,32,0]],
journey:[["\u{1F338}",92,8,54,10],["\u2B50",5,50,30,0],["\u{1F380}",93,85,56,-10]],contact:[["\u{1F380}",6,12,70,-12],["\u{1F338}",92,18,60,12],["\u2728",8,80,48,0],["\u2B50",90,78,36,0]]};
document.body.insertAdjacentHTML("afterbegin",'<div class="bgdeco" aria-hidden="true">'+(BG[P]||[]).map(d=>`<i style="left:${d[1]}%;top:${d[2]}%;width:${d[3]}px;transform:rotate(${d[4]}deg)">${ic(d[0])}</i>`).join("")+"</div>");
