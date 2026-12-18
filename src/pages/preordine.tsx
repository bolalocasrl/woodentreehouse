import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Minus, Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import imgFesta from "@/assets/images/festa.webp";
import { CAPI, COLORI, TAGLIE, mockup, type CapoId, type ColoreId } from "@/content/preordine";

type Riga = { capo: CapoId; colore: ColoreId; taglia: string; qta: number };

const coloreDi = (id: ColoreId) => COLORI.find((c) => c.id === id)!;
const capoDi = (id: CapoId) => CAPI.find((c) => c.id === id)!;
const tessuto = (capo: CapoId, id: ColoreId) => {
  const c = coloreDi(id);
  return capo === "tee" && c.tessutoTee ? c.tessutoTee : c.tessuto;
};

const occhiello = "text-xs font-bold tracking-widest uppercase mb-4 block";
const linkFreccia = "group/g inline-flex items-center text-xs font-bold uppercase tracking-widest transition-colors";

// PROPOSTA per il gruppo: il form non invia ancora nulla
export default function Preordine() {
  const [colore, setColore] = useState<ColoreId>("charcoal");

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const t = document.title;
    document.title = "Preordine — Mayr4y × Wooden Tree House";
    return () => {
      meta.remove();
      document.title = t;
    };
  }, []);

  useEffect(() => {
    COLORI.forEach((col) =>
      CAPI.forEach((cp) => (["front", "back"] as const).forEach((l) => (new Image().src = mockup(cp.id, col.id, l)))),
    );
  }, []);

  return (
    <div className="min-h-screen bg-brand-offwhite text-brand-smoke font-sans selection:bg-brand-yellow selection:text-brand-smoke">
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] bg-brand-smoke text-brand-offwhite text-[10px] md:text-xs font-bold uppercase tracking-widest px-4 py-2 shadow-lg whitespace-nowrap">
        Anteprima · proposta per il gruppo
      </div>
      <SiteHeader />
      <Hero />
      <main className="border-x border-brand-smoke/20 max-w-[2000px] mx-auto bg-brand-offwhite">
        <Proposta />
        <LaStampa colore={colore} setColore={setColore} />
        <IColori colore={colore} setColore={setColore} />
        <FormPreordine coloreIniziale={colore} />
        <ComeFunziona />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[600px] overflow-hidden bg-brand-smoke">
      <img src={imgFesta} alt="Una Wooden Tree Night in Casetta" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-smoke/60 via-brand-smoke/45 to-brand-smoke/85" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <span className={`${occhiello} text-brand-yellow`}>Mayr4y × Wooden Tree House</span>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-normal tracking-tighter mb-6 text-brand-offwhite">
          Party Energy
        </h1>
        <p className="text-lg md:text-2xl font-serif italic mb-3 text-brand-offwhite">From 22 ‘till late.</p>
        <p className="text-sm md:text-base text-brand-offwhite/80 max-w-md mb-10">
          La nuova maglia della Casetta, disegnata da Mayr4y e stampata a mano in serigrafia. Solo su preordine.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <Button
            asChild
            variant="outline"
            className="text-brand-offwhite border-brand-offwhite bg-transparent hover:bg-brand-offwhite hover:text-brand-forest rounded-none"
          >
            <a href="#preordina">
              Preordina <ArrowDown className="ml-2 w-4 h-4" />
            </a>
          </Button>
          <a href="#proposta" className={`${linkFreccia} text-brand-yellow hover:text-brand-offwhite`}>
            Come funziona questa pagina <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/g:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SPIEGAZIONE PER IL GRUPPO ---------------- */

function Proposta() {
  const passi = [
    ["Sceglie", "T-shirt o felpa, il colore e la taglia. Può aggiungere più capi nello stesso preordine."],
    ["Lascia i dati", "Nome, telefono e, se vuole, Instagram. Nessun pagamento online."],
    ["Invia", "Il preordine arriva in un nostro database: una riga per ogni capo prenotato."],
    ["Lo contattiamo", "Gli scriviamo noi per pagamento e ritiro, quando la stampa è pronta."],
  ];
  const righe = [
    ["Giulia R.", "Felpa", "Charcoal", "M", "1"],
    ["Marco B.", "T-shirt", "Viola", "L", "2"],
    ["Sara P.", "T-shirt", "Sabbia", "S", "1"],
  ];
  return (
    <section id="proposta" className="grid grid-cols-1 lg:grid-cols-12 border-b border-brand-smoke/20 bg-brand-yellow text-brand-smoke scroll-mt-16">
      <div className="lg:col-span-5 p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-brand-smoke/20">
        <span className={`${occhiello} text-brand-forest`}>00 — Per il gruppo</span>
        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-none text-brand-smoke">
          Questa è
          <br />
          una proposta
        </h2>
        <div className="w-12 h-[1px] bg-brand-smoke mb-8" />
        <p className="text-brand-smoke/80 text-lg leading-relaxed mb-6">
          Quando avremo deciso capi, colori, prezzi e date, questa è la pagina che possiamo mandare in giro per raccogliere
          i preordini.
        </p>
        <p className="text-brand-smoke/80 text-lg leading-relaxed">
          Qui sotto potete provarla come farebbe chi compra. Il form per ora non invia niente: prezzi, scadenza e ritiro
          sono segnaposto.
        </p>
      </div>

      <div className="lg:col-span-7 p-8 md:p-16 flex flex-col gap-12">
        <div>
          <span className={`${occhiello} text-brand-forest`}>Cosa fa chi apre il link</span>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {passi.map(([t, d], i) => (
              <li key={t} className="border-t border-brand-smoke/30 pt-4">
                <span className="text-xs font-mono font-bold">0{i + 1}</span>
                <p className="font-serif text-2xl mt-1 mb-2">{t}</p>
                <p className="text-brand-smoke/75 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <span className={`${occhiello} text-brand-forest`}>Cosa vediamo noi</span>
          <p className="text-brand-smoke/80 leading-relaxed mb-5 max-w-xl">
            Ogni preordine finisce in un database nostro (per esempio un foglio Google condiviso). Così sappiamo subito
            quanti pezzi stampare per capo, colore e taglia.
          </p>
          <div className="overflow-x-auto border border-brand-smoke/25 bg-brand-offwhite">
            <table className="w-full text-sm text-left">
              <thead className="bg-brand-forest text-brand-offwhite">
                <tr>
                  {["Nome", "Capo", "Colore", "Taglia", "Qtà"].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {righe.map((r) => (
                  <tr key={r[0]} className="border-t border-brand-smoke/15">
                    {r.map((v, i) => (
                      <td key={i} className="px-4 py-2.5 whitespace-nowrap">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-brand-smoke/60 mt-3">Righe di esempio.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 01 LA STAMPA ---------------- */

function LaStampa({ colore, setColore }: { colore: ColoreId; setColore: (c: ColoreId) => void }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-brand-smoke/20 bg-brand-forest text-brand-offwhite">
      <div className="lg:col-span-4 p-8 md:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-brand-offwhite/20">
        <div>
          <span className={`${occhiello} text-brand-yellow`}>01 — La stampa</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-none text-brand-offwhite">
            Davanti
            <br />
            la Casetta,
            <br />
            dietro la festa
          </h2>
          <div className="w-12 h-[1px] bg-brand-offwhite mb-8" />
          <p className="text-brand-offwhite/80 text-lg leading-relaxed mb-10">
            Sul petto il nostro logo, piccolo. Sulla schiena l’opera di Mayr4y in grande: la luna, il sole, i fuochi
            d’artificio e la Casetta che fa festa fino a tardi.
          </p>
        </div>
        <Pallini colore={colore} setColore={setColore} chiaro />
      </div>
      <div className="lg:col-span-8 grid grid-cols-2 bg-brand-offwhite">
        {(["front", "back"] as const).map((lato, i) => (
          <figure key={lato} className={`p-4 md:p-12 flex flex-col justify-between ${i === 0 ? "border-r border-brand-smoke/20" : ""}`}>
            <AnimatePresence mode="wait">
              <motion.img
                key={`${colore}-${lato}`}
                src={mockup("tee", colore, lato)}
                alt=""
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="w-full drop-shadow-[0_20px_25px_rgba(0,0,0,0.18)]"
              />
            </AnimatePresence>
            <figcaption className="mt-6 flex flex-col md:flex-row md:justify-between gap-1 text-brand-smoke">
              <span className="text-xs font-bold uppercase tracking-widest">{lato === "front" ? "Fronte" : "Retro"}</span>
              <span className="text-xs font-mono">{lato === "front" ? "Logo Casetta · petto" : "Opera Mayr4y · A3"}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Pallini({ colore, setColore, chiaro }: { colore: ColoreId; setColore: (c: ColoreId) => void; chiaro?: boolean }) {
  return (
    <div>
      <span className={`${occhiello} ${chiaro ? "text-brand-offwhite/70" : ""}`}>Colore · {coloreDi(colore).nome}</span>
      <div className="flex gap-3">
        {COLORI.map((col) => (
          <button
            key={col.id}
            onClick={() => setColore(col.id)}
            aria-label={col.nome}
            title={`${col.nome} · grafica ${col.grafica}`}
            className={`relative w-11 h-11 rounded-full border-2 transition-transform ${
              colore === col.id ? `scale-110 ${chiaro ? "border-brand-offwhite" : "border-brand-smoke"}` : "border-transparent hover:scale-105"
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

/* ---------------- 02 I COLORI ---------------- */

function IColori({ colore, setColore }: { colore: ColoreId; setColore: (c: ColoreId) => void }) {
  return (
    <section className="border-b border-brand-smoke/20 bg-brand-wood text-brand-offwhite">
      <div className="p-8 md:p-16 pb-0 md:pb-0 grid lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7">
          <span className={`${occhiello} text-brand-yellow`}>02 — I colori</span>
          <h2 className="text-4xl md:text-6xl font-serif leading-none text-brand-offwhite">
            Tre colori,
            <br />
            una grafica
          </h2>
        </div>
        <p className="lg:col-span-5 text-brand-offwhite/80 text-lg leading-relaxed">
          Ogni capo ha il suo inchiostro, scelto insieme a Mayr4y. Uguali per t-shirt e felpa, tranne il viola: più acceso
          sulla maglietta.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 mt-12 border-t border-brand-offwhite/20">
        {COLORI.map((col, i) => (
          <button
            key={col.id}
            onClick={() => {
              setColore(col.id);
              document.getElementById("preordina")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`group text-left ${i < COLORI.length - 1 ? "md:border-r border-b md:border-b-0 border-brand-offwhite/20" : ""} ${
              colore === col.id ? "bg-brand-offwhite/5" : ""
            }`}
          >
            <div className="bg-brand-offwhite m-4 md:m-6 mb-0 md:mb-0 aspect-[4/5] p-6 flex items-center justify-center overflow-hidden">
              <img
                src={mockup("felpa", col.id, "back")}
                alt={`Felpa ${col.nome}`}
                className="w-full group-hover:scale-[1.04] transition-transform duration-500 drop-shadow-[0_15px_20px_rgba(0,0,0,0.2)]"
              />
            </div>
            <div className="flex items-center justify-between p-4 md:px-6 md:py-5">
              <div>
                <p className="font-serif text-3xl text-brand-offwhite">{col.nome}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-offwhite/70 mt-1">grafica {col.grafica}</p>
              </div>
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-yellow">
                Scegli <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- 03 FORM PREORDINE ---------------- */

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
    "w-full bg-transparent border-b border-brand-smoke/40 py-3 placeholder:text-brand-smoke/45 focus:outline-none focus:border-brand-forest";
  const scelta = (attivo: boolean) =>
    `border transition-colors ${attivo ? "border-brand-forest bg-brand-forest text-brand-offwhite" : "border-brand-smoke/25 hover:border-brand-smoke"}`;

  return (
    <section id="preordina" className="grid grid-cols-1 lg:grid-cols-12 border-b border-brand-smoke/20 scroll-mt-16">
      <div className="lg:col-span-6 lg:border-r border-b lg:border-b-0 border-brand-smoke/20">
        <div className="lg:sticky lg:top-20 p-8 md:p-16">
          <span className={`${occhiello} text-brand-forest`}>03 — Preordina</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-none">
            Scegli la tua,
            <br />
            la stampiamo noi
          </h2>
          <div className="relative aspect-square bg-[#E8E4D8] flex items-center justify-center p-6 md:p-12">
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
            <div className="absolute top-4 right-4 flex border border-brand-smoke/20 bg-brand-offwhite text-[11px] font-bold uppercase tracking-widest">
              {(["front", "back"] as const).map((l) => (
                <button key={l} onClick={() => setLato(l)} className={`px-3 py-2 ${lato === l ? "bg-brand-forest text-brand-offwhite" : ""}`}>
                  {l === "front" ? "Fronte" : "Retro"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 p-8 md:p-16">
        {inviato ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-10">
            <div className="w-14 h-14 rounded-full bg-brand-forest text-brand-offwhite flex items-center justify-center mb-6">
              <Check size={26} />
            </div>
            <h3 className="text-4xl md:text-5xl font-serif mb-4 leading-none">Ci siamo, {dati.nome.split(" ")[0]}!</h3>
            <p className="text-brand-smoke/75 text-lg leading-relaxed mb-8 max-w-md">
              Abbiamo il tuo preordine ({pezzi} {pezzi === 1 ? "pezzo" : "pezzi"}). Ti scriviamo noi su WhatsApp per pagamento e
              ritiro.
            </p>
            <div className="border-l-2 border-brand-yellow pl-4 text-sm text-brand-smoke/70 mb-10 max-w-md">
              <strong className="text-brand-smoke">Per il gruppo:</strong> nella versione vera, qui il preordine è già finito
              nel nostro database.
            </div>
            <button
              onClick={() => {
                setInviato(false);
                setRighe([]);
              }}
              className={`${linkFreccia} text-brand-forest hover:text-brand-smoke`}
            >
              <RotateCcw className="mr-2 w-4 h-4" /> Rifai la prova
            </button>
          </motion.div>
        ) : (
          <>
            <Blocco titolo="Capo">
              <div className="grid grid-cols-2 gap-3">
                {CAPI.map((cp) => (
                  <button key={cp.id} onClick={() => setCapo(cp.id)} className={`text-left p-4 ${scelta(capo === cp.id)}`}>
                    <p className="font-serif text-2xl leading-none mb-1">{cp.nome}</p>
                    <p className="text-xs opacity-70">{cp.modello}</p>
                    <p className="text-sm font-mono font-bold mt-3">{cp.prezzo}</p>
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
                      colore === col.id ? "border-brand-forest scale-110" : "border-transparent hover:scale-105"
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
                  <button key={t} onClick={() => setTaglia(t)} className={`min-w-[3.25rem] h-12 text-sm font-medium ${scelta(taglia === t)}`}>
                    {t}
                  </button>
                ))}
              </div>
            </Blocco>

            <div className="flex items-stretch gap-3 mb-12">
              <div className="flex items-center border border-brand-smoke/25">
                <button onClick={() => setQta((q) => Math.max(1, q - 1))} className="px-4 h-full" aria-label="Meno">
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-mono font-bold">{qta}</span>
                <button onClick={() => setQta((q) => Math.min(10, q + 1))} className="px-4 h-full" aria-label="Più">
                  <Plus size={14} />
                </button>
              </div>
              <button
                onClick={aggiungi}
                disabled={!taglia}
                className="flex-1 bg-brand-forest text-brand-offwhite text-xs font-bold uppercase tracking-widest py-4 hover:bg-brand-smoke transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {taglia ? "Aggiungi al preordine" : "Scegli la taglia"}
              </button>
            </div>

            <div className="border-t border-brand-smoke/30 pt-6 mb-12">
              <span className={occhiello}>
                Il tuo preordine · {pezzi} {pezzi === 1 ? "pezzo" : "pezzi"}
              </span>
              {righe.length === 0 ? (
                <p className="text-brand-smoke/55">Ancora vuoto. Puoi aggiungere più capi, colori e taglie.</p>
              ) : (
                <ul className="divide-y divide-brand-smoke/15">
                  {righe.map((r, i) => (
                    <li key={i} className="flex items-center gap-4 py-3">
                      <img src={mockup(r.capo, r.colore, "back")} alt="" className="w-12 h-12 object-contain" />
                      <div className="flex-1">
                        <p className="font-serif text-xl leading-tight">
                          {capoDi(r.capo).nome} {coloreDi(r.colore).nome}
                        </p>
                        <p className="text-xs font-mono text-brand-smoke/60">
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
              <span className={occhiello}>I tuoi dati</span>
              <input className={campo} placeholder="Nome e cognome *" value={dati.nome} onChange={(e) => setDati({ ...dati, nome: e.target.value })} />
              <input className={campo} placeholder="Telefono / WhatsApp *" type="tel" value={dati.telefono} onChange={(e) => setDati({ ...dati, telefono: e.target.value })} />
              <input className={campo} placeholder="Instagram (facoltativo)" value={dati.instagram} onChange={(e) => setDati({ ...dati, instagram: e.target.value })} />
              <input className={campo} placeholder="Note (facoltativo)" value={dati.note} onChange={(e) => setDati({ ...dati, note: e.target.value })} />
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
                className="w-full mt-6 bg-brand-yellow text-brand-smoke text-xs font-bold uppercase tracking-widest py-5 hover:bg-brand-forest hover:text-brand-offwhite transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Invia il preordine
              </button>
              <p className="text-xs text-brand-smoke/55 pt-2">Nessun pagamento ora: ti scriviamo noi per confermare.</p>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

function Blocco({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <span className={occhiello}>{titolo}</span>
      {children}
    </div>
  );
}

/* ---------------- 04 COME FUNZIONA ---------------- */

function ComeFunziona() {
  const passi = [
    ["Preordini", "Scegli capo, colore e taglia prima che chiuda il preordine."],
    ["Stampiamo", "Serigrafia artigianale, un colore alla volta, a mano."],
    ["Ritiri", "Ti scriviamo quando è pronta: ritiro in Casetta o a una delle nostre serate."],
  ];
  return (
    <section className="bg-brand-forest text-brand-offwhite p-8 md:p-16">
      <span className={`${occhiello} text-brand-yellow`}>04 — Come funziona</span>
      <div className="grid md:grid-cols-3 gap-10 md:gap-8 mt-6">
        {passi.map(([t, d], i) => (
          <div key={t} className="border-t border-brand-offwhite/25 pt-6">
            <span className="text-xs font-mono font-bold text-brand-yellow">0{i + 1}</span>
            <h3 className="text-4xl font-serif mt-2 mb-3 text-brand-offwhite">{t}</h3>
            <p className="text-brand-offwhite/75 text-lg leading-relaxed max-w-xs">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
