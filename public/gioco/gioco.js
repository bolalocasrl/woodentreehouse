{
const $ = id => document.getElementById(id), CHIAVE = "wth-gioco-v1", CODA = "wth-gioco-coda";
const leggi = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const scrivi = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const salvato = leggi(CHIAVE, {});
const st = { fatte:new Set((salvato.fatte||[]).filter(i=>TAPPE.some(t=>t.id===i))), stelle:salvato.stelle||{}, pende:+salvato.pende||0, chi:salvato.chi||"", nome:salvato.nome||"", codice:salvato.codice||"", visto:!!salvato.visto, biglietto:salvato.biglietto||"" };
const salva = () => scrivi(CHIAVE, { ...st, fatte:[...st.fatte] });
const tela = $("tela"), g = tela.getContext("2d"); g.imageSmoothingEnabled = false;
let schermo = "inizio", tappa = null, prova = null, finita = false, aiuto = 1, cadute = 0, ultimaInfo = "", t = 0, disegna = null;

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

function inizio() {
  pagina("inizio", "Il gioco della Casetta", "Versione beta",
    nodo("h1", "Costruisci la Casetta"),
    nodo("p", "Dodici prove, dal 2012 a oggi. Ogni pezzo che monti resta, errori compresi. Alla fine ti aspetta il biglietto per la prossima festa."),
    nodo("p", "È una beta: Matte non sa tutto, e qualcosa sarà sbagliato. Se c'eri, o hai un aneddoto, tocca «Dilla tua» in alto. Il gioco sa già in che punto sei, quindi scrivi pure «qui metterei...».", "piano"),
    riga(bott(st.fatte.size ? "Continua" : "Inizia", () => { st.visto = true; salva(); giardinoP(); }, "ok")));
  disegna = () => giardino(g, st, t);
}
function giardinoP() {
  tappa = null; const p = prossima(), s = nodo("nav"); s.id = "strada"; s.setAttribute("aria-label", "Tappe");
  TAPPE.forEach(x => { const f = st.fatte.has(x.id), b = bott(x.anno, () => imprevisto(x), f ? "fatta" : x === p ? "ora" : x.via); b.append(nodo("span", x.titolo)); s.append(b); });
  pagina("giardino", "Il giardino di Giova", `${st.fatte.size} tappe su ${TAPPE.length}`, s,
    nodo("h2", p ? `${p.anno}, ${p.titolo.toLowerCase()}` : "La Casetta è finita"),
    nodo("p", p ? p.missione : "Dal primo asse al ritorno in piazza: hai costruito tutto. Il biglietto è tuo."),
    st.pende && !st.fatte.has("cantiere") && st.fatte.has("base") ? nodo("p", "La Casetta pende un po': è la base del 2012. Si sistema col grande cantiere.", "piano") : nodo("p", "Nella beta puoi aprire qualsiasi tappa, anche fuori ordine.", "piano"),
    riga(p ? bott("Costruisci", () => imprevisto(p), "ok") : bott("Prendi il biglietto", biglietto, "ok")));
  s.querySelector(".ora")?.scrollIntoView({ inline:"center", block:"nearest" });
  disegna = () => giardino(g, st, t);
}
function imprevisto(x) {
  tappa = x; aiuto = 1; cadute = 0; const e = IMPREVISTI[x.id];
  if (!e || st.fatte.has(x.id)) return tecnica();
  const scelta = o => { aiuto = o[1]; pagina("imprevisto", "Imprevisto", `${x.anno}, ${x.titolo}`, nodo("h2", o[1] > 1 ? "Ben fatto" : "Pazienza"), nodo("p", o[2]), nodo("p", o[1] > 1 ? "La prossima prova sarà un po' più facile." : "La prossima prova sarà un po' più difficile.", "piano"), invito(`Questo l'abbiamo inventato. Un imprevisto vero con ${e.chi}?`), riga(bott("Avanti", tecnica, "ok"))); disegna = d; };
  const d = () => { giardino(g, st, t); g.fillStyle = "rgba(16,36,27,.72)"; g.fillRect(0,0,W,H); disco(g, C.giallo, 90, 92, 58); persona(g, 90, 146, e.chi, t, 5); };
  pagina("imprevisto", "Imprevisto", `${x.anno}, ${x.titolo}`, nodo("h2", "Imprevisto!"), nodo("p", e.testo), riga(bott(e.a[0], () => scelta(e.a)), bott(e.b[0], () => scelta(e.b)))); disegna = d;
}
function tecnica() {
  const x = tappa, box = nodo("div", null, "tecnica"); box.append(nodo("b", "Come si fa"), nodo("p", x.tecnica));
  pagina("tecnica", `${x.anno}, ${x.titolo}`, "Prima di iniziare", nodo("h2", x.missione), box, nodo("p", x.come), riga(bott("Indietro", giardinoP), bott("Via!", gioca, "ok")));
  const vista = PROVE[x.prova]({ vinci(){}, perdi(){}, d:1 }); disegna = () => { g.save(); vista.draw(g, t); g.restore(); g.fillStyle = "rgba(16,36,27,.35)"; g.fillRect(0,0,W,H); };
}
function gioca() {
  const x = tappa; finita = false; let vecchi = "";
  const info = nodo("div"); info.id = "info"; const tasti = nodo("div", null, "tasti");
  pagina("prova", `${x.anno}, ${x.titolo}`, "La prova", info, tasti, nodo("p", x.come, "piano")); tasti.style.marginBottom = "12px";
  const fine = (tit, frase, ...b) => { finita = true; const f = $("fine"); f.replaceChildren(nodo("h2", tit), nodo("p", frase), ...b); f.hidden = false; };
  prova = PROVE[x.prova]({ d: aiuto * (1 + cadute * .12),
    vinci(q, frase, dati) { if (finita) return; st.fatte.add(x.id); st.stelle[x.id] = Math.max(q, st.stelle[x.id] || 0); if (dati && "pende" in dati) st.pende = dati.pende; salva(); fine("Fatto!", frase, stelle(q), riga(bott("Avanti", ricordo, "ok"))); },
    perdi(frase) { if (finita) return; cadute++; const r = riga(bott("Riprova", gioca, "ok")); if (cadute >= 2) r.append(bott("Salta la prova", () => { st.fatte.add(x.id); salva(); ricordo(); })); fine("Da rifare", frase, r); } });
  prova.sincronizza = () => { const i = prova.info(); if (i !== ultimaInfo) info.textContent = ultimaInfo = i;
    const k = prova.tasti.map(b => b.t).join("|"); if (k !== vecchi) { vecchi = k; tasti.replaceChildren(...prova.tasti.map(b => { const e = nodo("button", b.t, b.ok ? "ok" : ""); e.type = "button";
      e.onpointerdown = ev => { ev.preventDefault(); try { e.setPointerCapture(ev.pointerId); } catch {} if (!finita) b.giu?.(); }; e.onpointerup = e.onpointercancel = () => b.su?.();
      e.onkeydown = ev => { if ((ev.key === "Enter" || ev.key === " ") ) { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat && !finita) b.giu?.(); } }; e.onkeyup = ev => { if (ev.key === "Enter" || ev.key === " ") b.su?.(); }; e.oncontextmenu = ev => ev.preventDefault(); return e; })); } };
  ultimaInfo = ""; prova.sincronizza();
  disegna = () => { g.save(); prova.draw(g, t); g.restore(); };
}
function ricordo() {
  const x = tappa, box = nodo("div", null, "tecnica"); box.append(nodo("b", "Hai imparato"), nodo("p", x.tecnica));
  pagina("ricordo", `${x.anno}, ${x.titolo}`, "Com'è andata davvero", nodo("h2", x.titolo), nodo("p", x.racconto), box, invito(x.domanda), riga(bott(prossima() ? "Torna in giardino" : "Al biglietto", () => prossima() ? giardinoP() : biglietto(), "ok")));
  const f = $("foto"); f.src = G + x.foto + "-800.webp"; f.alt = x.alt; f.hidden = false; tela.hidden = true; disegna = null;
}
function biglietto() {
  tappa = null; const c = nodo("canvas"); c.id = "biglietto"; c.width = 360; c.height = 190; c.setAttribute("role", "img");
  const l = nodo("label", "Nome sul biglietto"), i = nodo("input"); l.htmlFor = i.id = "nomeb"; i.type = "text"; i.maxLength = 22; i.value = st.nome || (st.chi !== "altro" ? st.chi : ""); i.autocomplete = "nickname";
  const dis = () => disegnaBiglietto(c, i.value.trim() || "Il tuo nome", st.codice); const nota = nodo("p", st.biglietto ? "Sei in lista con questo codice." : "Vale come precedenza in lista per la prossima festa. Siamo in beta: la data e i posti li conferma il gruppo.", "piano");
  const prendi = bott(st.biglietto ? "Salva l'immagine" : "Mettimi in lista", async () => {
    const nome = i.value.trim(); if (!nome) { nota.textContent = "Scrivi il nome da mettere sul biglietto."; i.focus(); return; }
    if (!st.biglietto || st.biglietto !== nome) { if (!st.codice) st.codice = "WTH-" + Array.from(crypto.getRandomValues(new Uint8Array(5)), b => "ACDEFHJKLMNPRTUVWXY3479"[b % 23]).join(""); st.nome = st.biglietto = nome; salva(); dis();
      const ok = await manda({ tipo:"biglietto", chi:nome, testo:st.codice, stato:`stelle ${Object.values(st.stelle).reduce((a,b)=>a+b,0)}` }); nota.textContent = ok ? "Sei in lista. Salva l'immagine e tienila da parte." : "Il biglietto è salvato qui. L'iscrizione in lista parte da sola appena torna la connessione."; prendi.textContent = "Salva l'immagine"; return; }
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
const NOMI = { inizio:"la pagina iniziale", giardino:"il giardino", imprevisto:"l'imprevisto", tecnica:"la spiegazione", prova:"la prova", ricordo:"il ricordo", biglietto:"il biglietto" };
const PARTI = { inizio:["I testi","Il disegno","L'idea del gioco"], giardino:["La Casetta disegnata","Le tappe","Tutto il gioco"], imprevisto:["Questo imprevisto","Un aneddoto vero"], tecnica:["Come si costruisce","La missione","I testi"], prova:["Come si gioca","Troppo facile o difficile","Il disegno","Non funziona"], ricordo:["Il racconto","Un aneddoto","Come si costruisce","La foto"], biglietto:["Il biglietto","La lista","Tutto il gioco"] };
let pausa = false;
const dove = () => (tappa ? `${tappa.anno}, ${tappa.titolo}: ` : "") + NOMI[schermo];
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
  const ok = await manda({ tipo:"commento", chi, testo, parte:document.querySelector("[name=parte]:checked")?.value || "", tappa:tappa ? `${tappa.anno}, ${tappa.titolo}` : "", schermata:schermo, stato:(schermo === "prova" ? ultimaInfo + ". " : "") + `Tappe fatte ${st.fatte.size}`, schermo:innerWidth + "x" + innerHeight, sito:$("sito").value });
  $("testo").value = ""; $("invia").disabled = false; $("chiudi").textContent = "Torna al gioco"; $("esito").textContent = ok ? `Arrivato. Grazie, ${chi}! Puoi scriverne un altro.` : "Salvato su questo telefono: parte da solo appena si può. Non serve riscriverlo.";
};
async function spedisci(v) { try { const r = await fetch("/api/commenti", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(v) }); if (r.status === 400) return true; return r.ok && (await r.json()).ok === true; } catch { return false; } }
let inCorso = false;
async function svuota() { if (inCorso) return; inCorso = true; try { for (const v of leggi(CODA, [])) { if (!await spedisci(v)) break; scrivi(CODA, leggi(CODA, []).filter(x => x.id !== v.id)); } } finally { inCorso = false; } }
async function manda(v) { v.id = Date.now() + "-" + Math.random(); if (await spedisci(v)) { svuota(); return true; } scrivi(CODA, [...leggi(CODA, []), v].slice(-50)); return false; }
addEventListener("online", svuota); svuota();

/* ---------- comandi e tempo ---------- */
const punto = e => { const r = tela.getBoundingClientRect(), k = Math.min(r.width/W, r.height/H); return [(e.clientX - r.left - (r.width - W*k)/2)/k, (e.clientY - r.top - (r.height - H*k)/2)/k]; };
const attiva = () => schermo === "prova" && prova && !finita && !pausa;
tela.addEventListener("pointerdown", e => { if (!attiva()) return; e.preventDefault(); try { tela.setPointerCapture(e.pointerId); } catch {} prova.giu?.(...punto(e)); });
tela.addEventListener("pointermove", e => { if (attiva()) prova.muovi?.(...punto(e)); });
for (const n of ["pointerup","pointercancel"]) tela.addEventListener(n, () => prova?.su?.());
const tasto = k => k === "ArrowLeft" ? prova.tasti[0] : k === "ArrowRight" ? prova.tasti[1] : k === " " ? prova.tasti.find(b => b.ok) : null;
addEventListener("keydown", e => { if (!attiva() || e.repeat) return; const b = tasto(e.key); if (b) { e.preventDefault(); b.giu?.(); } });
addEventListener("keyup", e => { if (prova && schermo === "prova") tasto(e.key)?.su?.(); });
let prima = 0;
function giro(ora) { requestAnimationFrame(giro); const dt = Math.min(.05, (ora - prima)/1000 || 0); prima = ora; if (pausa || document.hidden) return; t += dt; if (attiva()) { prova.tick?.(dt); prova.sincronizza(); } disegna?.(); }
window.__gioco = { st, vai:id => { tappa = TAPPE.find(x => x.id === id); aiuto = 1; cadute = 0; gioca(); return prova; }, ricordo, biglietto, giardino:giardinoP };
inizio(); requestAnimationFrame(giro);
}
