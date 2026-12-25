{
const $ = id => document.getElementById(id), CHIAVE = "wth-gioco-v2", CODA = "wth-gioco-coda";
const leggi = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const scrivi = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const salvato = leggi(CHIAVE, null) || (({ chi, nome, nomeAltro, codice, biglietto }) => ({ chi, nome, nomeAltro, codice, biglietto }))(leggi("wth-gioco-v1", {}));
const st = { fatte:new Set((salvato.fatte||[]).filter(i=>TAPPE.some(t=>t.id===i))), stelle:salvato.stelle||{}, pende:+salvato.pende||0, chi:salvato.chi||"", nome:salvato.nome||"", codice:salvato.codice||"", punti:+salvato.punti||0, squadra:salvato.squadra||[], stanchi:salvato.stanchi||[], volte:salvato.volte||{}, muto:!!salvato.muto, p:salvato.p||{}, viste:+salvato.viste||0, biglietto:salvato.biglietto||"" };
const salva = () => scrivi(CHIAVE, { ...st, fatte:[...st.fatte] });
const tela = $("tela"), g = tela.getContext("2d"); g.imageSmoothingEnabled = false;
let schermo = "inizio", tappa = null, prova = null, finita = false, cadute = 0, nomeGioco = "", ultimaInfo = "", t = 0, disegna = null;

/* ---------- pezzi di pagina ---------- */
const nodo = (tag, testo, cls) => { const e = document.createElement(tag); if (testo != null) e.textContent = testo; if (cls) e.className = cls; return e; };
const bott = (testo, fn, cls) => { const b = nodo("button", testo, cls); b.type = "button"; b.onclick = fn; return b; };
const riga = (...b) => { const r = nodo("div", null, "riga"); r.append(...b); return r; };
const stelle = n => { const s = nodo("span", null, "stelle"); s.setAttribute("aria-label", n + " su 3"); s.setAttribute("role","img"); for (let i=0;i<3;i++) s.append(nodo("i", null, i<n?"s":"")); return s; };
function pagina(nome, tit, sub, ...figli) {
  schermo = nome; document.body.className = "s-" + nome; $("titolo").textContent = tit; $("sottotitolo").textContent = sub; $("fine").hidden = true;
  $("foto").hidden = true; tela.hidden = false; $("sotto").replaceChildren(...figli); prova = null; scrollTo(0,0); document.querySelector("main").scrollTop = 0;
}
const prossima = () => TAPPE.find(x => !st.fatte.has(x.id));
const invito = (domanda) => { const d = nodo("div", null, "chiedi"); d.append(nodo("p", domanda), bott("Racconta com'è andata", () => apri(domanda))); return d; };

/* ---------- progressi ----------
   st.p[tappa] = { l:[lavori finiti], m:missione fatta, g:guaio passato, w:attesa vista, t:turno della prova, q:domanda fatta } */
const stato = x => st.p[x.id] ||= { l:[], m:false, g:false, w:false, t:0, q:false };
const passi = x => { if (st.fatte.has(x.id)) return 1; const s = stato(x), turni = TURNI[x.prova][0], tot = LISTA[x.id].length + 1 + (GUAI[x.id] ? 1 : 0) + turni; return (s.l.length + s.m + (GUAI[x.id] ? +s.g : 0) + s.t) / (tot + .5); };
const percento = () => Math.floor(TAPPE.reduce((s,x) => s + passi(x), 0) / TAPPE.length * 100);
const FOTO_OGNI = 4, foto = () => Math.min(ALBUM.length, Math.floor(st.punti / FOTO_OGNI));
const urlFoto = f => G + f + "-800.webp";

function inizio() {
  const avviso = nodo("div", null, "cartello"); avviso.append(nodo("b", "È una beta, dilla tua"), nodo("p", "Matte non sa tutto. Se c'eri o cambieresti qualcosa, tocca «Dilla tua» in alto: il gioco sa già in che punto sei."));
  pagina("inizio", "Il gioco della Casetta", "Versione beta",
    nodo("h1", "Costruisci la Casetta"), avviso,
    nodo("p", "Dodici tappe, dal 2012 a oggi. Procurati il materiale, dai una mano agli amici, monta tutto. Alla fine ti aspetta il biglietto per la prossima festa."),
    nodo("p", "Dura un paio d'ore. Puoi fermarti quando vuoi: riprendi da dove eri, su questo telefono.", "piano"),
    riga(bott(Object.keys(st.p).length || st.fatte.size ? "Continua" : "Inizia", () => { salva(); giardinoP(); }, "ok")));
  disegna = () => giardino(g, st, t);
}
function giardinoP() {
  tappa = null; nomeGioco = ""; const p = prossima(), s = nodo("nav"); s.id = "strada"; s.setAttribute("aria-label", "Tappe");
  TAPPE.forEach(x => { const f = st.fatte.has(x.id), ora = x === p, b = bott(x.anno, () => f ? (tappa = x, ricordo()) : cantiere(x), f ? "fatta" : ora ? "ora" : x.via); b.append(nodo("span", x.titolo)); if (!f && !ora) { b.disabled = true; b.setAttribute("aria-label", `${x.anno}, ${x.titolo}, ancora chiusa`); } s.append(b); });
  const nuove = foto() - st.viste;
  pagina("giardino", "Il giardino di Giova", `Casetta costruita al ${percento()}%`, s,
    nodo("h2", p ? `${p.anno}, ${p.titolo.toLowerCase()}` : "La Casetta è finita"),
    nodo("p", p ? p.missione : "Dal primo asse al ritorno in piazza: hai costruito tutto. Il biglietto è tuo."),
    st.pende && !st.fatte.has("cantiere") ? nodo("p", "La Casetta pende un po': è la base del 2012. Si sistema col grande cantiere.", "piano") : "",
    riga(bott(nuove > 0 ? `Album: ${nuove} ${nuove === 1 ? "nuova" : "nuove"}` : "Album", album), p ? bott("Al cantiere", () => cantiere(p), "ok") : bott("Prendi il biglietto", biglietto, "ok")));
  s.querySelector(".ora")?.scrollIntoView({ inline:"center", block:"nearest" });
  disegna = () => giardino(g, st, t);
}
const cumuli = x => { const s = stato(x); s.l.forEach((_, i) => { assi(g, 118 + i*14, 172 - i*3, 24, 5, 4); assi(g, 120 + i*14, 167 - i*3, 20, 5, 4); }); };
function cantiere(x) {
  tappa = x; nomeGioco = ""; const s = stato(x), l = LISTA[x.id], ul = nodo("div", null, "lista");
  if (s.l.length >= 1 && !s.m) return missione();
  if (s.l.length === l.length && GUAI[x.id] && !s.g) return guaio();
  l.forEach((o, i) => { const f = s.l.includes(i), b = bott("", () => preparaLavoro(i), f ? "fatto" : ""); b.append(nodo("strong", o.t), nodo("span", f ? "Fatto" : NOMI_GIOCHI[o.g])); b.disabled = f; ul.append(b); });
  const pronti = s.l.length === l.length;
  pagina("cantiere", `${x.anno}, ${x.titolo}`, `Cantiere. Casetta al ${percento()}%`, nodo("h2", pronti ? "C'è tutto, si costruisce" : "Cosa serve"), pronti ? nodo("p", x.missione) : nodo("p", s.l.length ? "Scegli il prossimo lavoro." : "Prima di costruire bisogna procurarsi il materiale. Scegli da dove iniziare.", "piano"), ul,
    riga(bott("Giardino", giardinoP), pronti ? bott("Costruisci", () => s.w ? tecnica() : attesa(), "ok") : bott("Avanti", () => preparaLavoro(l.findIndex((_, i) => !s.l.includes(i))), "ok")));
  disegna = () => { giardino(g, st, t); cumuli(x); };
}
const sipario = (chi, k = 5) => () => { giardino(g, st, t); g.fillStyle = "rgba(16,36,27,.72)"; g.fillRect(0,0,W,H); disco(g, C.giallo, 90, 92, 58); persona(g, 90, 146, chi, t, k); };

/* Scheda prima di un gioco secondario: spiega, e fa scegliere chi ti aiuta */
function scheda({ gioco, v, titolo, testo, d = 1, sub, indietro, fatto }) {
  nomeGioco = NOMI_GIOCHI[gioco]; let chi = "", scelto = false; const l = Math.min(4, 1 + Math.floor((st.volte[gioco] || 0))), liberi = st.squadra.filter(n => !st.stanchi.includes(n)), box = nodo("div", null, "tecnica"); box.append(nodo("b", nomeGioco), nodo("p", COME_GIOCHI[gioco]));
  const figli = [nodo("h2", titolo), box];
  if (liberi.length) { const f = nodo("fieldset", null, "aiutanti"), c = nodo("div", null, "chip"); f.append(nodo("legend", "Chi ti aiuta? Ognuno una volta per tappa.")); [["", "Faccio da solo"], ...liberi.sort((p,q) => BRAVI[q].includes(gioco) - BRAVI[p].includes(gioco)).map(n => [n, BRAVI[n].includes(gioco) ? `${n}, è il suo` : n])].forEach(([val, tx], i) => { const e = nodo("label"), r = nodo("input"); r.type = "radio"; r.name = "aiuto"; r.checked = !i; r.onchange = () => chi = val; e.append(r, nodo("span", tx)); c.append(e); }); f.append(c); figli.push(f); }
  figli.push(nodo("p", testo, "piano"));
  pagina("scheda", titolo, sub, ...figli, riga(bott("Indietro", indietro), bott("Via!", () => {
    if (chi && !scelto) { scelto = true; st.stanchi.push(chi); d *= BRAVI[chi].includes(gioco) ? 1.35 : 1.12; salva(); }
    avvia({ crea:a => LAVORI[gioco]({ ...a, l, v }), titolo, sub:nomeGioco + (chi ? `, con ${chi}` : ""), come:COME_GIOCHI[gioco], d, fatto:q => { st.volte[gioco] = (st.volte[gioco] || 0) + 1; st.punti += q; salva(); fatto(q); } }); }, "ok")));
  const vista = LAVORI[gioco]({ vinci(){}, perdi(){}, d:1, l, v }); disegna = () => { g.save(); vista.draw(g, t); g.restore(); g.fillStyle = "rgba(16,36,27,.35)"; g.fillRect(0,0,W,H); };
}
function preparaLavoro(i) {
  const x = tappa, o = LISTA[x.id][i];
  scheda({ gioco:o.g, v:o.v, titolo:o.t, testo:o.s, sub:`${x.anno}, ${x.titolo}`, indietro:() => cantiere(x), fatto:() => { const s = stato(x); if (!s.l.includes(i)) s.l.push(i); salva(); cantiere(x); } });
}
function missione() {
  const x = tappa, m = MISSIONI[x.id], s = stato(x); nomeGioco = m.t;
  const via = o => scheda({ gioco:o[1], v:o[2], titolo:m.t, testo:o[0] + ".", sub:`Missione di ${m.chi}`, indietro:missione, fatto:() => { s.m = true; if (!st.squadra.includes(m.chi)) st.squadra.push(m.chi); salva();
    pagina("missione", m.t, `Missione di ${m.chi}`, nodo("h2", `${m.chi} è dei vostri`), nodo("p", o[3]), nodo("p", `Da adesso può aiutarti, una volta per tappa. Il suo forte: ${BRAVI[m.chi].map(k => NOMI_GIOCHI[k].toLowerCase()).join(" e ")}.`, "piano"), invito(`Questa l'abbiamo inventata. Un aneddoto vero con ${m.chi}?`), riga(bott("Torna al cantiere", () => cantiere(x), "ok"))); disegna = sipario(m.chi); } });
  pagina("missione", m.t, `${x.anno}, ${x.titolo}`, nodo("h2", "Imprevisto!"), nodo("p", m.testo), riga(bott(m.a[0], () => via(m.a)), bott(m.b[0], () => via(m.b)))); disegna = sipario(m.chi);
}
function guaio() {
  const x = tappa, e = GUAI[x.id], s = stato(x), storta = e.storta && st.pende;
  scheda({ gioco:"gocce", titolo:e.t, testo:e.testo + (storta ? " " + e.storta : ""), d:storta ? .85 : 1, sub:`${x.anno}, ${x.titolo}`, indietro:giardinoP, fatto:() => { s.g = true; salva(); cantiere(x); } });
}
/* Cartello delle attese: nella versione finale il tempo sarà vero */
function attesa() {
  const x = tappa, s = stato(x), [ore, tit, perche] = ATTESE[x.id], box = nodo("div", null, "cartello");
  box.append(nodo("b", "Nella beta non si aspetta"), nodo("p", `Nella versione finale qui passeranno ${ore} ore vere. Potrai chiudere il gioco, e una notifica ti avviserà quando è pronto.`));
  pagina("attesa", `${x.anno}, ${x.titolo}`, "Attesa", nodo("h2", tit), nodo("p", perche), box, invito("Aspetteresti davvero? Quanto è troppo?"), riga(bott("Salta l'attesa", () => { s.w = true; salva(); tecnica(); }, "ok")));
  disegna = () => { const n = (t*.25) % 2; g.save(); giardino(g, st, t); cumuli(x); g.restore(); g.fillStyle = `rgba(16,24,48,${.65*(n<1?n:2-n)})`; g.fillRect(0,0,W,H); disco(g, C.nero, 90, 84, 25); disco(g, C.panna, 90, 84, 22); const a = t*1.6; linea(g, C.nero, 90, 84, 90+Math.sin(a)*17, 84-Math.cos(a)*17, 2); linea(g, C.rosso, 90, 84, 90+Math.sin(a/12)*11, 84-Math.cos(a/12)*11, 3); };
}
function tecnica() {
  const x = tappa, s = stato(x), T = TURNI[x.prova], box = nodo("div", null, "tecnica"); nomeGioco = "la costruzione"; cadute = 0; box.append(nodo("b", "Come si fa"), nodo("p", x.tecnica));
  pagina("tecnica", `${x.anno}, ${x.titolo}`, T[0] > 1 ? `Turno ${s.t+1} di ${T[0]}: ${T[s.t+1].toLowerCase()}` : "Prima di iniziare", nodo("h2", T[0] > 1 && s.t ? T[s.t+1] : x.missione), nodo("p", x.come), box, riga(bott("Indietro", () => cantiere(x)), bott("Via!", costruisci, "ok")));
  const vista = PROVE[x.prova]({ vinci(){}, perdi(){}, d:1 }); disegna = () => { g.save(); vista.draw(g, t); g.restore(); g.fillStyle = "rgba(16,36,27,.35)"; g.fillRect(0,0,W,H); };
}
function costruisci() {
  const x = tappa, s = stato(x), T = TURNI[x.prova];
  avvia({ crea:PROVE[x.prova], titolo:`${x.anno}, ${x.titolo}`, sub:T[0] > 1 ? T[s.t+1] : "La costruzione", come:x.come, d:1.08 - s.t*.08, fatto:(q, dati) => { if (dati && "pende" in dati && Math.abs(dati.pende) > Math.abs(s.t ? st.pende : 0)) st.pende = dati.pende; else if (dati && "pende" in dati && !s.t) st.pende = 0; st.punti += q; st.stelle[x.id] = Math.max(st.stelle[x.id] || 0, q); s.t++; salva(); s.t >= T[0] ? domanda() : tecnica(); } });
}
function avvia(o) {
  finita = false; cadute = 0; const via = () => {
    finita = false; let vecchi = ""; const info = nodo("div"); info.id = "info"; const tasti = nodo("div", null, "tasti");
    const piede = nodo("div", null, "piede"); piede.append(nodo("p", o.come, "piano"), bott("Esci", () => { finita = true; cantiere(tappa); }, "lieve"));
    pagina("prova", o.titolo, o.sub, info, tasti, piede);
    const fine = (tit, frase, ...b) => { finita = true; const f = $("fine"); f.replaceChildren(nodo("h2", tit), nodo("p", frase), ...b); f.hidden = false; };
    prova = o.crea({ d:o.d * (1 + cadute * .15),
      vinci(q, frase, dati) { if (finita) return; suona("vinto"); fine("Fatto!", frase, stelle(q), riga(bott("Avanti", () => o.fatto(q, dati), "ok"))); },
      perdi(frase) { if (finita) return; cadute++; suona("perso"); const r = riga(bott("Riprova", via, "ok")); if (cadute >= 2) r.append(bott("Salta", () => o.fatto(0))); fine("Da rifare", frase, r); } });
    prova.sincronizza = () => { const i = prova.info(); if (i !== ultimaInfo) { info.textContent = ultimaInfo = i; if (i.includes("\n")) info.className = "lungo"; const alt = info.offsetHeight; if (alt > (parseFloat(info.style.minHeight) || 0)) info.style.minHeight = alt + "px"; }
      const lt = prova.tasti, k = lt.map(b => b.t).join("|"); if (k !== vecchi) { vecchi = k; tasti.replaceChildren(...lt.map(b => { const e = nodo("button", b.t, b.ok ? "ok" : ""); e.type = "button";
        e.onpointerdown = ev => { ev.preventDefault(); try { e.setPointerCapture(ev.pointerId); } catch {} if (attiva()) b.giu?.(); }; e.onpointerup = e.onpointercancel = () => b.su?.();
        e.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat && attiva()) b.giu?.(); } }; e.onkeyup = ev => { if (ev.key === "Enter" || ev.key === " ") b.su?.(); }; e.oncontextmenu = ev => ev.preventDefault(); return e; })); } };
    ultimaInfo = ""; prova.sincronizza(); disegna = () => { g.save(); prova.draw(g, t); g.restore(); };
  }; via();
}
function domanda() {
  const x = tappa, s = stato(x), [q, r, perche] = QUIZ[x.id], giusta = r[0], ris = nodo("div", null, "risposte"), esito = nodo("p"); esito.setAttribute("role", "status"); nomeGioco = "la domanda";
  const avanti = bott("Avanti", () => { const prima = new Set(st.fatte); st.fatte.add(x.id); st.stanchi = []; s.q = true; salva(); cresce(x, prima); }, "ok"); avanti.hidden = true;
  mischia(r).forEach(v => { const b = bott(v, () => { const ok = v === giusta; ris.querySelectorAll("button").forEach(e => { e.disabled = true; if (e.textContent === giusta) e.classList.add("si"); }); if (!ok) b.classList.add("no"); suona(ok ? "preso" : "errore"); if (ok) { st.punti += 2; salva(); } esito.textContent = (ok ? "Giusto. " : "Non proprio. ") + perche; avanti.hidden = false; }); ris.append(b); });
  pagina("domanda", `${x.anno}, ${x.titolo}`, "Domanda del capocantiere", nodo("h2", q), ris, esito, riga(avanti)); disegna = sipario("Giova", 4);
}
/* La Casetta com'era e com'è adesso, con una riga di luce che sale */
function cresce(x, prima) {
  tappa = x; nomeGioco = ""; const via = t, calmo = matchMedia("(prefers-reduced-motion:reduce)").matches, vecchia = { ...st, fatte:prima }; let suono = false;
  pagina("cresce", `${x.anno}, ${x.titolo}`, `Casetta costruita al ${percento()}%`, nodo("h2", CRESCE[x.id]), riga(bott("Com'è andata davvero", ricordo, "ok")));
  disegna = () => { const s = calmo ? 9 : t - via, k = Math.max(0, Math.min(1, (s - .7) / 1.7)), y = Math.round(H - H*k); giardino(g, vecchia, t); if (!k) return; if (!suono) { suono = true; suona("cresce"); }
    g.save(); g.beginPath(); g.rect(0, y, W, H - y); g.clip(); giardino(g, st, t); g.restore();
    if (k < 1) { R(g, C.giallo, 0, y-1, W, 3); for (let i=0;i<26;i++) R(g, i%2 ? "#fff3c0" : C.giallo, (i*37 + t*30)%W, y + 4 + (i*13 + t*60)%22, 2, 2); }
    else if (s < 5) for (let i=0;i<34;i++) R(g, [C.giallo, C.panna, C.foglia3, C.rosso][i%4], (i*53 + Math.sin(t*2+i)*6)%W, ((s - 2.4)*46 + i*31)%H, 2, 2); };
}
function ricordo() {
  const x = tappa, box = nodo("div", null, "tecnica"); nomeGioco = ""; box.append(nodo("b", "Hai imparato"), nodo("p", x.tecnica));
  pagina("ricordo", `${x.anno}, ${x.titolo}`, "Com'è andata davvero", nodo("h2", x.titolo), nodo("p", x.racconto), box, invito(x.domanda), riga(bott(prossima() ? "Torna in giardino" : "Al biglietto", () => prossima() ? giardinoP() : biglietto(), "ok")));
  const f = $("foto"); f.src = urlFoto(x.foto); f.alt = x.alt; f.hidden = false; tela.hidden = true; disegna = null;
}
function album() {
  tappa = null; nomeGioco = ""; const n = foto(), gr = nodo("div", null, "griglia"), nota = nodo("p", n ? "Tocca una foto per vederla." : "Le foto si aprono giocando.", "piano"), mostra = i => { const f = $("foto"); f.src = urlFoto(ALBUM[i][0]); f.alt = ALBUM[i][1]; f.hidden = false; tela.hidden = true; disegna = null; nota.textContent = ALBUM[i][1]; scrollTo(0,0); };
  st.viste = n; salva(); ALBUM.forEach(([f, alt], i) => { if (i < n) { const b = nodo("button"), im = nodo("img"); b.type = "button"; im.src = urlFoto(f); im.alt = alt; im.loading = "lazy"; b.append(im); b.onclick = () => mostra(i); gr.append(b); } else gr.append(nodo("span", "?")); });
  pagina("album", "Album dei ricordi", `${n} foto su ${ALBUM.length}`, nota, gr, n < ALBUM.length ? nodo("p", `Ogni ${FOTO_OGNI} quadretti gialli si apre una foto. Alla prossima ne mancano ${FOTO_OGNI - st.punti % FOTO_OGNI}.`, "piano") : "", invito("Hai una foto o un ricordo che qui manca?"), riga(bott("Torna in giardino", giardinoP, "ok")));
  disegna = () => giardino(g, st, t); if (n) mostra(n - 1);
}
function biglietto() {
  tappa = null; const c = nodo("canvas"); c.id = "biglietto"; c.width = 360; c.height = 190; c.setAttribute("role", "img");
  const l = nodo("label", "Nome sul biglietto"), i = nodo("input"); l.htmlFor = i.id = "nomeb"; i.type = "text"; i.maxLength = 22; i.value = st.nome || (st.chi !== "altro" ? st.chi : ""); i.autocomplete = "nickname";
  const dis = () => disegnaBiglietto(c, i.value.trim() || "Il tuo nome", st.codice); const nota = nodo("p", st.biglietto ? "Sei in lista con questo codice." : "Vale come precedenza in lista per la prossima festa. Siamo in beta: la data e i posti li conferma il gruppo.", "piano");
  const prendi = bott(st.biglietto ? "Salva l'immagine" : "Mettimi in lista", async () => {
    const nome = i.value.trim(); if (!nome) { nota.textContent = "Scrivi il nome da mettere sul biglietto."; i.focus(); return; }
    if (!st.biglietto || st.biglietto !== nome) { if (!st.codice) st.codice = "WTH-" + Array.from(crypto.getRandomValues(new Uint8Array(5)), b => "ACDEFHJKLMNPRTUVWXY3479"[b % 23]).join(""); st.nome = st.biglietto = nome; salva(); dis();
      const ok = await manda({ tipo:"biglietto", chi:nome, testo:st.codice, stato:`punti ${st.punti}` }); nota.textContent = ok ? "Sei in lista. Salva l'immagine e tienila da parte." : "Il biglietto è salvato qui. L'iscrizione in lista parte da sola appena torna la connessione."; prendi.textContent = "Salva l'immagine"; return; }
    const a = nodo("a"); a.download = `biglietto-${st.codice}.png`; a.href = c.toDataURL("image/png"); document.body.append(a); a.click(); a.remove();
  }, "ok");
  i.oninput = () => { dis(); if (st.biglietto) prendi.textContent = i.value.trim() === st.biglietto ? "Salva l'immagine" : "Aggiorna il nome"; };
  pagina("biglietto", "Il tuo biglietto", "Casetta finita", c, l, i, nota, invito("Finito! Cosa manca alla nostra storia?"), riga(bott("Torna in giardino", giardinoP), prendi));
  document.fonts?.load("400 20px Jersey").then(dis, dis); dis(); disegna = () => giardino(g, st, t);
}
function disegnaBiglietto(c, nome, cod) {
  const b = c.getContext("2d"); b.imageSmoothingEnabled = false; R(b, C.bosco, 0,0,360,190); b.save(); b.beginPath(); b.rect(0,0,150,190); b.clip(); b.scale(.9,1); b.translate(-8,0); giardino(b, { fatte:new Set(TAPPE.map(x=>x.id)), pende:0 }, 1.2); b.restore();
  R(b, C.giallo, 150,0,210,190); for (let y=4;y<190;y+=10) R(b, C.bosco, 148,y,4,5); b.fillStyle = C.nero; b.textBaseline = "top"; const T = (s,x,y,k,p=600) => { b.font = `400 ${Math.round(k*1.25)}px Jersey, monospace`; b.fillText(s,x,y,190); };
  T("Wooden Tree House",162,16,15); T("Prossima festa",162,36,26); R(b,C.nero,162,70,186,2); T("Precedenza in lista per",162,80,13,400); T(nome,162,96,22); T(cod || "codice dopo l'iscrizione",162,136,cod?20:13); T("Beta. Data e posti da confermare",162,166,12,400);
  c.setAttribute("aria-label", `Biglietto di ${nome}, codice ${cod || "non ancora assegnato"}`);
}

/* ---------- commenti ---------- */
const NOMI = { inizio:"la pagina iniziale", giardino:"il giardino", cantiere:"il cantiere", scheda:"la spiegazione", missione:"la missione", attesa:"l'attesa", domanda:"la domanda", album:"l'album", tecnica:"la spiegazione", prova:"la prova", ricordo:"il ricordo", cresce:"la Casetta che cresce", biglietto:"il biglietto" };
const PARTI = { inizio:["I testi","Il disegno","L'idea del gioco"], giardino:["La Casetta disegnata","Le tappe","Tutto il gioco"], cantiere:["Il materiale","Troppo lungo o corto","Come si costruisce"], scheda:["Le istruzioni","I testi","Come si costruisce"], missione:["Questa missione","Un aneddoto vero"], attesa:["Le attese","Le notifiche","I testi"], cresce:["Il disegno della Casetta","Come cresce"], domanda:["La domanda","Come si costruisce"], album:["Le foto","Un aneddoto"], tecnica:["Come si costruisce","La missione","I testi"], prova:["Come si gioca","Troppo facile o difficile","Il disegno","Non funziona"], ricordo:["Il racconto","Un aneddoto","Come si costruisce","La foto"], biglietto:["Il biglietto","La lista","Tutto il gioco"] };
let pausa = false;
const dove = () => (tappa ? `${tappa.anno}, ${tappa.titolo}: ` : "") + (schermo === "prova" ? nomeGioco || "la prova" : NOMI[schermo] + (["scheda","missione"].includes(schermo) && nomeGioco ? ` (${nomeGioco})` : ""));
function apri(domanda) {
  pausa = true; $("dove").textContent = "Stai commentando " + dove(); $("ltesto").textContent = typeof domanda === "string" ? domanda : "Cosa cambieresti qui?"; $("testo").placeholder = typeof domanda === "string" ? "Io mi ricordo che..." : "Qui metterei...";
  const pre = typeof domanda === "string" ? PARTI[schermo].findIndex(p => /aneddoto/i.test(p)) : 0;
  $("parti").replaceChildren(...PARTI[schermo].map((p,i) => { const l = nodo("label"), r = nodo("input"); r.type = "radio"; r.name = "parte"; r.value = p; r.id = "parte" + i; r.checked = i === Math.max(0,pre); l.append(r, nodo("span", p)); return l; }));
  $("esito").textContent = "Nome e commento arrivano a Matte. Serve solo a migliorare il gioco."; $("invia").disabled = false; $("chiudi").textContent = "Torna al gioco"; $("voce").showModal(); 
}
$("dilla").onclick = () => apri(); $("chiudi").onclick = () => $("voce").close(); $("voce").addEventListener("close", () => { pausa = false; });
$("voce").addEventListener("click", e => { if (e.target === $("voce")) $("voce").close(); });
$("chi").append(new Option("Scegli il tuo nome", ""), ...PERSONE.map(p => new Option(p, p)), new Option("Non sono in elenco", "altro")); $("chi").value = PERSONE.includes(st.chi) || st.chi === "altro" ? st.chi : ""; $("nome").value = st.nomeAltro = salvato.nomeAltro || ""; $("altro").hidden = $("chi").value !== "altro";
$("chi").onchange = () => { $("altro").hidden = $("chi").value !== "altro"; st.chi = $("chi").value; salva(); }; $("nome").onchange = () => { st.nomeAltro = $("nome").value.trim(); salva(); };
$("modulo").onsubmit = async e => {
  e.preventDefault(); const testo = $("testo").value.trim(), chi = $("chi").value === "altro" ? $("nome").value.trim() : $("chi").value;
  if (!testo) { $("esito").textContent = "Scrivi prima il commento."; return $("testo").focus(); }
  if (!chi) { $("esito").textContent = "Dicci chi sei, così sappiamo a chi chiedere."; return ($("chi").value === "altro" ? $("nome") : $("chi")).focus(); }
  $("invia").disabled = true; $("esito").textContent = "Invio...";
  const ok = await manda({ tipo:"commento", chi, testo, parte:document.querySelector("[name=parte]:checked")?.value || "", tappa:tappa ? `${tappa.anno}, ${tappa.titolo}` : "", schermata:(schermo + (nomeGioco ? ": " + nomeGioco : "")).slice(0,40), stato:(schermo === "prova" ? ultimaInfo.split("\n")[0] + ". " : "") + `Casetta al ${percento()}%`, schermo:innerWidth + "x" + innerHeight, sito:$("sito").value });
  $("testo").value = ""; $("invia").disabled = false; $("chiudi").textContent = "Torna al gioco"; $("esito").textContent = ok ? `Arrivato. Grazie, ${chi}! Puoi scriverne un altro.` : "Salvato su questo telefono: parte da solo appena si può. Non serve riscriverlo.";
};
async function spedisci(v) { try { const r = await fetch("/api/commenti", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(v) }); if (r.status === 400) return true; return r.ok && (await r.json()).ok === true; } catch { return false; } }
let inCorso = false;
async function svuota() { if (inCorso) return; inCorso = true; try { for (const v of leggi(CODA, [])) { if (!await spedisci(v)) break; scrivi(CODA, leggi(CODA, []).filter(x => x.id !== v.id)); } } finally { inCorso = false; } }
async function manda(v) { v.id = Date.now() + "-" + Math.random(); if (await spedisci(v)) { svuota(); return true; } scrivi(CODA, [...leggi(CODA, []), v].slice(-50)); return false; }
addEventListener("online", svuota); svuota();

/* ---------- suoni ---------- */
const mostraAudio = () => { SUONI.acceso = !st.muto; $("audio").setAttribute("aria-pressed", String(!st.muto)); $("audio").setAttribute("aria-label", st.muto ? "Accendi i suoni" : "Spegni i suoni"); $("onde").style.display = st.muto ? "none" : ""; $("croce").style.display = st.muto ? "" : "none"; };
$("audio").onclick = () => { st.muto = !st.muto; salva(); mostraAudio(); svegliaAudio(); setTimeout(() => suona("preso"), 80); }; mostraAudio();
for (const n of ["pointerdown","pointerup","keydown"]) addEventListener(n, svegliaAudio, { capture:true, passive:true });
$("sotto").addEventListener("click", e => { const b = e.target.closest("button"); if (b && !b.closest(".tasti,.risposte")) suona("tasto"); });

/* ---------- comandi e tempo ---------- */
const punto = e => { const r = tela.getBoundingClientRect(), k = Math.min(r.width/W, r.height/H); return [(e.clientX - r.left - (r.width - W*k)/2)/k, (e.clientY - r.top - (r.height - H*k)/2)/k]; };
const sdraiato = matchMedia("(orientation:landscape) and (max-height:480px) and (min-width:560px) and (pointer:coarse)");
const attiva = () => schermo === "prova" && prova && !finita && !pausa && !sdraiato.matches;
tela.addEventListener("pointerdown", e => { if (!attiva()) return; e.preventDefault(); try { tela.setPointerCapture(e.pointerId); } catch {} prova.premuto = true; prova.giu?.(...punto(e)); });
tela.addEventListener("pointermove", e => { if (attiva()) prova.muovi?.(...punto(e)); });
for (const n of ["pointerup","pointercancel"]) tela.addEventListener(n, () => { if (prova) prova.premuto = false; prova?.su?.(); });
const tasto = k => k === "ArrowLeft" ? prova.tasti[0] : k === "ArrowRight" ? prova.tasti[1] : k === " " ? prova.tasti.find(b => b.ok) : null;
addEventListener("keydown", e => { if (!attiva() || e.repeat) return; const b = tasto(e.key); if (b) { e.preventDefault(); b.giu?.(); } });
addEventListener("keyup", e => { if (prova && schermo === "prova") tasto(e.key)?.su?.(); });
$("voce").addEventListener("close", () => prova?.su?.());
let prima = 0;
function giro(ora) { requestAnimationFrame(giro); const dt = Math.min(.05, (ora - prima)/1000 || 0); prima = ora; if (pausa || document.hidden) return; t += dt; if (attiva()) { prova.tick?.(dt); prova.sincronizza(); } disegna?.(); }
window.__gioco = { st, vedi:() => ({ schermo, finita, prova }) };
inizio(); requestAnimationFrame(giro);
}
