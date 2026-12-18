import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Check, Minus, Plus, RotateCcw, Trash2 } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import {
  CAPI,
  COLORI,
  TAGLIE,
  SCADENZA_PREORDINE,
  mockup,
  type CapoId,
  type ColoreId,
} from "@/content/preordine";

type Riga = { capo: CapoId; colore: ColoreId; taglia: string; qta: number };

const coloreDi = (id: ColoreId) => COLORI.find((c) => c.id === id)!;
const capoDi = (id: CapoId) => CAPI.find((c) => c.id === id)!;
const tessuto = (capo: CapoId, id: ColoreId) => {
  const c = coloreDi(id);
  return capo === "tee" && c.tessutoTee ? c.tessutoTee : c.tessuto;
};

// Pagina PROPOSTA: il form non invia ancora nulla
export default function Preordine() {
  const [colore, setColore] = useState<ColoreId>("charcoal");

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const t = document.title;
    document.title = "Preordine — MAYR4Y × Wooden Tree House";
    return () => {
      meta.remove();
      document.title = t;
    };
  }, []);

  // le immagini dei mockup si caricano subito, così il cambio colore è istantaneo
  useEffect(() => {
    COLORI.forEach((col) =>
      CAPI.forEach((cp) => (["front", "back"] as const).forEach((l) => (new Image().src = mockup(cp.id, col.id, l)))),
    );
  }, []);

  return (
    <div className="min-h-screen bg-brand-offwhite text-brand-smoke font-sans selection:bg-brand-yellow">
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] bg-brand-smoke text-brand-offwhite text-[10px] md:text-xs uppercase tracking-[0.25em] px-4 py-2 shadow-lg whitespace-nowrap">
        Anteprima · proposta non attiva
      </div>
      <SiteHeader scuro={!coloreDi(colore).scuro} />

      <Hero colore={colore} setColore={setColore} />
      <Dettagli colore={colore} />
      <Collezione colore={colore} setColore={setColore} />
      <FormPreordine coloreIniziale={colore} />
      <ComeFunziona />
      <SiteFooter />
    </div>
  );
}

const scadenzaTesto = () =>
  SCADENZA_PREORDINE === "da definire" ? "Preordini aperti · scadenza da definire" : `Preordini aperti fino al ${SCADENZA_PREORDINE}`;

/* ---------------- HERO ---------------- */

function Hero({ colore, setColore }: { colore: ColoreId; setColore: (c: ColoreId) => void }) {
  const c = coloreDi(colore);
  const testo = c.scuro ? "text-brand-offwhite" : "text-brand-smoke";

  return (
    <section
      className={`relative min-h-[100svh] overflow-hidden transition-colors duration-700 ${testo}`}
      style={{ backgroundColor: c.tessuto }}
    >
      {/* grafica gigante sullo sfondo, nel colore dell'inchiostro */}
      <div
        className="hidden md:block absolute right-[-6%] top-[16%] h-[92%] aspect-[2314/3405] transition-colors duration-700 pointer-events-none"
        style={{
          backgroundColor: c.scuro ? "rgba(255,243,204,0.10)" : "rgba(0,0,0,0.06)",
          WebkitMaskImage: "url(/preordine/grafica.png)",
          maskImage: "url(/preordine/grafica.png)",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-32 md:pt-40 pb-16 grid md:grid-cols-[1.1fr_1fr] gap-8 md:gap-12 items-center min-h-[100svh]">
        <div>
          <p className="text-[11px] md:text-xs uppercase tracking-[0.35em] mb-5 opacity-80">
            Mayr4y × Wooden Tree House
          </p>
          <h1 className="text-inherit font-serif text-[18vw] md:text-[8.5rem] leading-[0.85] tracking-tight mb-6">
            Party
            <br />
            <span className="italic transition-colors duration-700" style={{ color: c.scuro ? c.inchiostro : undefined }}>
              Energy
            </span>
          </h1>
          <p className="text-lg md:text-xl max-w-md opacity-90 mb-2">From 22 ‘till late.</p>
          <p className="max-w-md opacity-75 mb-10">
            La nuova collezione della casetta: logo sul cuore, l’opera di Mayr4y in grande sulla schiena. Stampata a mano
            in serigrafia, solo su preordine.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#preordina"
              className={`inline-flex items-center gap-3 uppercase tracking-widest text-sm font-bold px-8 py-4 transition-colors ${
                c.scuro ? "bg-brand-offwhite text-brand-smoke hover:bg-brand-yellow" : "bg-brand-smoke text-brand-offwhite hover:bg-brand-forest"
              }`}
            >
              Preordina <ArrowDown size={16} />
            </a>
            <span className="text-xs uppercase tracking-[0.25em] opacity-70">{scadenzaTesto()}</span>
          </div>

          <Pallini colore={colore} setColore={setColore} />
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={colore}
              src={mockup("felpa", colore, "back")}
              alt={`Felpa ${c.nome}, retro`}
              initial={{ opacity: 0, y: 20, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-[560px] mx-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]"
            />
          </AnimatePresence>
          <motion.img
            key={`tee-${colore}`}
            src={mockup("tee", colore, "front")}
            alt={`T-shirt ${c.nome}, fronte`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="absolute -bottom-6 -left-2 md:-left-10 w-[42%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)] -rotate-6"
          />
        </div>
      </div>
    </section>
  );
}

function Pallini({ colore, setColore }: { colore: ColoreId; setColore: (c: ColoreId) => void }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.3em] opacity-60 mb-3">Scegli il colore</p>
      <div className="flex gap-3">
        {COLORI.map((col) => (
          <button
            key={col.id}
            onClick={() => setColore(col.id)}
            aria-label={col.nome}
            title={`${col.nome} · grafica ${col.grafica}`}
            className={`relative w-11 h-11 rounded-full border-2 transition-transform ${
              colore === col.id ? "scale-110 border-current" : "border-black/10 hover:scale-105"
            }`}
            style={{ backgroundColor: col.tessuto }}
          >
            <span className="absolute inset-[30%] rounded-full" style={{ backgroundColor: col.inchiostro }} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- DETTAGLI FRONTE / RETRO ---------------- */

function Dettagli({ colore }: { colore: ColoreId }) {
  return (
    <section className="bg-brand-offwhite py-20 md:py-32 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-6 mb-14 border-t border-brand-smoke pt-6">
          <p className="md:col-span-3 text-xs uppercase tracking-[0.3em]">01 — La stampa</p>
          <h2 className="text-inherit md:col-span-9 font-serif text-4xl md:text-6xl leading-[1.02]">
            Davanti la casetta, piccola sul cuore. Dietro, la festa intera.
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {(["front", "back"] as const).map((lato) => (
            <figure key={lato} className="bg-[#ECE9E0] p-4 md:p-10">
              <img src={mockup("tee", colore, lato)} alt="" className="w-full" />
              <figcaption className="mt-4 flex justify-between text-[10px] md:text-xs uppercase tracking-[0.25em]">
                <span>{lato === "front" ? "Fronte" : "Retro"}</span>
                <span className="opacity-60">{lato === "front" ? "Logo casetta · cuore" : "Opera Mayr4y · A3"}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- COLLEZIONE ---------------- */

function Collezione({ colore, setColore }: { colore: ColoreId; setColore: (c: ColoreId) => void }) {
  return (
    <section className="bg-brand-smoke text-brand-offwhite py-20 md:py-32 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-6 mb-14 border-t border-brand-offwhite/40 pt-6">
          <p className="md:col-span-3 text-xs uppercase tracking-[0.3em]">02 — I colori</p>
          <h2 className="text-inherit md:col-span-9 font-serif text-4xl md:text-6xl leading-[1.02]">
            Quattro combinazioni, una grafica sola.
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {COLORI.map((col) => (
            <button
              key={col.id}
              onClick={() => {
                setColore(col.id);
                document.getElementById("preordina")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`group text-left transition-opacity ${colore === col.id ? "" : "opacity-85 hover:opacity-100"}`}
            >
              <div
                className="aspect-[4/5] p-4 md:p-6 flex items-end justify-center overflow-hidden"
                style={{ backgroundColor: `color-mix(in srgb, ${col.tessuto} 40%, #F2F0E9)` }}
              >
                <img
                  src={mockup("felpa", col.id, "back")}
                  alt=""
                  className="w-full group-hover:scale-[1.04] transition-transform duration-500 drop-shadow-[0_15px_20px_rgba(0,0,0,0.2)]"
                />
              </div>
              <div className="flex items-center justify-between mt-3">
                <div>
                  <p className="font-serif text-2xl">{col.nome}</p>
                  <p className="text-xs uppercase tracking-[0.2em] opacity-60">grafica {col.grafica}</p>
                </div>
                <span className="w-5 h-5 rounded-full border border-brand-offwhite/30" style={{ backgroundColor: col.inchiostro }} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FORM PREORDINE ---------------- */

function FormPreordine({ coloreIniziale }: { coloreIniziale: ColoreId }) {
  const [capo, setCapo] = useState<CapoId>("felpa");
  const [colore, setColore] = useState<ColoreId>(coloreIniziale);
  const [lato, setLato] = useState<"front" | "back">("back");
  const [taglia, setTaglia] = useState<string | null>(null);
  const [qta, setQta] = useState(1);
  const [righe, setRighe] = useState<Riga[]>([]);
  const [inviato, setInviato] = useState(false);
  const [dati, setDati] = useState({ nome: "", telefono: "", instagram: "", note: "", privacy: false });

  useEffect(() => setColore(coloreIniziale), [coloreIniziale]);

  const c = coloreDi(colore);
  const pezzi = useMemo(() => righe.reduce((s, r) => s + r.qta, 0), [righe]);

  const aggiungi = () => {
    if (!taglia) return;
    setRighe((rr) => {
      const i = rr.findIndex((r) => r.capo === capo && r.colore === colore && r.taglia === taglia);
      if (i >= 0) return rr.map((r, j) => (j === i ? { ...r, qta: r.qta + qta } : r));
      return [...rr, { capo, colore, taglia, qta }];
    });
    setQta(1);
  };

  const puoInviare = righe.length > 0 && dati.nome.trim() && dati.telefono.trim() && dati.privacy;

  const campo =
    "w-full bg-transparent border-b border-brand-smoke/40 py-3 placeholder:text-brand-smoke/40 focus:outline-none focus:border-brand-smoke";

  return (
    <section id="preordina" className="bg-brand-offwhite py-20 md:py-32 px-5 md:px-10 scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-6 mb-14 border-t border-brand-smoke pt-6">
          <p className="md:col-span-3 text-xs uppercase tracking-[0.3em]">03 — Preordina</p>
          <h2 className="text-inherit md:col-span-9 font-serif text-4xl md:text-6xl leading-[1.02]">
            Scegli, prenota, la stampiamo per te.
          </h2>
        </div>

        {inviato ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl mx-auto text-center py-16">
            <div className="w-16 h-16 rounded-full bg-brand-forest text-brand-offwhite flex items-center justify-center mx-auto mb-6">
              <Check size={28} />
            </div>
            <h3 className="text-inherit font-serif text-4xl mb-4">Preordine ricevuto, {dati.nome.split(" ")[0]}!</h3>
            <p className="text-brand-smoke/70 mb-8">
              Ti scriviamo su WhatsApp per il pagamento e il ritiro. ({pezzi} {pezzi === 1 ? "pezzo" : "pezzi"})
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-brand-smoke/50 mb-8">
              Anteprima: nella versione finale l’ordine finisce nel vostro foglio Google
            </p>
            <button
              onClick={() => {
                setInviato(false);
                setRighe([]);
              }}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-widest border-b border-brand-smoke pb-1"
            >
              <RotateCcw size={14} /> Rifai la prova
            </button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16">
            {/* anteprima capo */}
            <div className="lg:sticky lg:top-28 self-start">
              <div className="relative aspect-square flex items-center justify-center transition-colors duration-500 p-6 md:p-12" style={{ backgroundColor: c.tessuto + "55" }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${capo}-${colore}-${lato}`}
                    src={mockup(capo, colore, lato)}
                    alt={`${capoDi(capo).nome} ${c.nome}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="max-h-full w-auto drop-shadow-[0_25px_30px_rgba(0,0,0,0.22)]"
                  />
                </AnimatePresence>
                <div className="absolute top-4 right-4 flex bg-brand-offwhite text-[11px] uppercase tracking-widest">
                  {(["front", "back"] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLato(l)}
                      className={`px-3 py-2 ${lato === l ? "bg-brand-smoke text-brand-offwhite" : ""}`}
                    >
                      {l === "front" ? "Fronte" : "Retro"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* scelte + dati */}
            <div>
              <Blocco titolo="Capo">
                <div className="grid grid-cols-2 gap-3">
                  {CAPI.map((cp) => (
                    <button
                      key={cp.id}
                      onClick={() => setCapo(cp.id)}
                      className={`text-left border p-4 transition-colors ${
                        capo === cp.id ? "border-brand-smoke bg-brand-smoke text-brand-offwhite" : "border-brand-smoke/25 hover:border-brand-smoke"
                      }`}
                    >
                      <p className="font-medium">{cp.nome}</p>
                      <p className="text-xs opacity-60">{cp.modello}</p>
                      <p className="font-mono text-sm mt-2">{cp.prezzo}</p>
                    </button>
                  ))}
                </div>
              </Blocco>

              <Blocco titolo={`Colore · ${c.nome}, grafica ${c.grafica}`}>
                <div className="flex gap-3">
                  {COLORI.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => setColore(col.id)}
                      aria-label={col.nome}
                      className={`relative w-12 h-12 rounded-full border-2 transition-transform ${
                        colore === col.id ? "border-brand-smoke scale-110" : "border-transparent hover:scale-105"
                      }`}
                      style={{ backgroundColor: tessuto(capo, col.id) }}
                    >
                      <span className="absolute inset-[32%] rounded-full" style={{ backgroundColor: col.inchiostro }} />
                    </button>
                  ))}
                </div>
              </Blocco>

              <Blocco titolo="Taglia">
                <div className="flex flex-wrap gap-2">
                  {TAGLIE.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTaglia(t)}
                      className={`min-w-[3.25rem] h-12 border text-sm font-medium transition-colors ${
                        taglia === t ? "border-brand-smoke bg-brand-smoke text-brand-offwhite" : "border-brand-smoke/25 hover:border-brand-smoke"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </Blocco>

              <div className="flex items-stretch gap-3 mb-10">
                <div className="flex items-center border border-brand-smoke/25">
                  <button onClick={() => setQta((q) => Math.max(1, q - 1))} className="px-4 h-full" aria-label="Meno">
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center font-medium">{qta}</span>
                  <button onClick={() => setQta((q) => Math.min(10, q + 1))} className="px-4 h-full" aria-label="Più">
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  onClick={aggiungi}
                  disabled={!taglia}
                  className="flex-1 bg-brand-smoke text-brand-offwhite uppercase tracking-widest text-sm font-bold py-4 hover:bg-brand-forest transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {taglia ? "Aggiungi al preordine" : "Scegli la taglia"}
                </button>
              </div>

              {/* riepilogo */}
              <div className="border-t border-brand-smoke pt-6 mb-10">
                <p className="text-xs uppercase tracking-[0.3em] mb-4">Il tuo preordine · {pezzi} {pezzi === 1 ? "pezzo" : "pezzi"}</p>
                {righe.length === 0 ? (
                  <p className="text-brand-smoke/50 text-sm">Ancora vuoto. Puoi aggiungere più capi, colori e taglie.</p>
                ) : (
                  <ul className="divide-y divide-brand-smoke/15">
                    {righe.map((r, i) => (
                      <li key={i} className="flex items-center gap-4 py-3">
                        <img src={mockup(r.capo, r.colore, "back")} alt="" className="w-12 h-12 object-contain" />
                        <div className="flex-1 text-sm">
                          <p className="font-medium">
                            {capoDi(r.capo).nome} {coloreDi(r.colore).nome}
                          </p>
                          <p className="text-brand-smoke/60">
                            Taglia {r.taglia} · × {r.qta}
                          </p>
                        </div>
                        <button onClick={() => setRighe((rr) => rr.filter((_, j) => j !== i))} aria-label="Rimuovi" className="p-2 opacity-60 hover:opacity-100">
                          <Trash2 size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (puoInviare) setInviato(true);
                }}
                className="space-y-2"
              >
                <p className="text-xs uppercase tracking-[0.3em] mb-2">I tuoi dati</p>
                <input className={campo} placeholder="Nome e cognome *" value={dati.nome} onChange={(e) => setDati({ ...dati, nome: e.target.value })} />
                <input className={campo} placeholder="Telefono / WhatsApp *" type="tel" value={dati.telefono} onChange={(e) => setDati({ ...dati, telefono: e.target.value })} />
                <input className={campo} placeholder="Instagram (opzionale)" value={dati.instagram} onChange={(e) => setDati({ ...dati, instagram: e.target.value })} />
                <input className={campo} placeholder="Note (opzionale)" value={dati.note} onChange={(e) => setDati({ ...dati, note: e.target.value })} />
                <label className="flex items-start gap-3 pt-5 text-sm text-brand-smoke/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dati.privacy}
                    onChange={(e) => setDati({ ...dati, privacy: e.target.checked })}
                    className="mt-1 accent-brand-forest"
                  />
                  <span>
                    Ho letto la{" "}
                    <a href="/privacy-policy" className="underline" target="_blank" rel="noreferrer">
                      privacy policy
                    </a>{" "}
                    e acconsento a essere contattato per questo preordine.
                  </span>
                </label>
                <button
                  disabled={!puoInviare}
                  className="w-full mt-6 bg-brand-yellow text-brand-smoke uppercase tracking-widest text-sm font-bold py-5 hover:bg-brand-forest hover:text-brand-offwhite transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Invia il preordine
                </button>
                <p className="text-xs text-brand-smoke/50 pt-2">
                  Nessun pagamento ora: ti contattiamo noi per confermare.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Blocco({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <p className="text-xs uppercase tracking-[0.3em] mb-3">{titolo}</p>
      {children}
    </div>
  );
}

/* ---------------- COME FUNZIONA ---------------- */

function ComeFunziona() {
  const passi = [
    ["Preordini", "Scegli capo, colore e taglia prima che chiuda il preordine."],
    ["Stampiamo", "Serigrafia artigianale, un colore alla volta, a mano."],
    ["Ritiri", "Ti scriviamo quando è pronta: ritiro alla casetta o a una delle nostre serate."],
  ];
  return (
    <section className="bg-brand-forest text-brand-offwhite py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 md:gap-6">
        {passi.map(([t, d], i) => (
          <div key={t} className="border-t border-brand-offwhite/30 pt-6">
            <p className="font-mono text-sm text-brand-yellow mb-4">0{i + 1}</p>
            <h3 className="text-inherit font-serif text-4xl mb-3">{t}</h3>
            <p className="text-brand-offwhite/75 max-w-xs">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
