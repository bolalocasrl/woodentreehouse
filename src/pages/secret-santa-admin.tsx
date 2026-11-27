import { useState } from "react";
import { Check, Copy, Plus, Trash2, Send } from "lucide-react";
import imgLogo from "@/assets/images/logo-nero.png";
import {
  ADMIN_PIN,
  COPPIE_DEFAULT,
  NOMI_DEFAULT,
  codifica,
  estrai,
  nuovoIdEstrazione,
  type CoppiaFissa,
} from "@/lib/secret-santa";
import { Neve, SfondoCasetta, useNoIndex } from "@/components/secret-santa/Atmosfera";

type Link = { nome: string; url: string };

const campo =
  "w-full bg-brand-offwhite/10 border border-brand-offwhite/30 px-3 py-2.5 text-brand-offwhite placeholder:text-brand-offwhite/40 focus:outline-none focus:border-brand-yellow";
const etichetta = "block text-[11px] uppercase tracking-[0.25em] text-brand-yellow mb-2";

export default function SecretSantaAdmin() {
  useNoIndex();
  const [sbloccato, setSbloccato] = useState(() => sessionStorage.getItem("wth-santa-admin") === "1");
  const [pin, setPin] = useState("");
  const [erratoPin, setErratoPin] = useState(false);

  const [testoNomi, setTestoNomi] = useState(NOMI_DEFAULT.join("\n"));
  const [coppie, setCoppie] = useState<CoppiaFissa[]>(COPPIE_DEFAULT);
  const [budget, setBudget] = useState("");
  const [data, setData] = useState("");
  const [errore, setErrore] = useState("");
  const [links, setLinks] = useState<Link[]>([]);
  const [linkGruppo, setLinkGruppo] = useState("");
  const [mostraPersonali, setMostraPersonali] = useState(false);
  const [copiato, setCopiato] = useState<string | null>(null);

  const nomi = testoNomi
    .split(/\n|,/)
    .map((n) => n.trim())
    .filter(Boolean);

  const entra = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      sessionStorage.setItem("wth-santa-admin", "1");
      setSbloccato(true);
    } else {
      setErratoPin(true);
    }
  };

  const genera = () => {
    setErrore("");
    try {
      if (nomi.length < 3) throw new Error("Servono almeno 3 partecipanti.");
      const mappa = estrai(nomi, coppie);
      const g = nuovoIdEstrazione();
      const base = `${window.location.origin}/secretsanta#k=`;
      const extra = { ...(budget.trim() ? { b: budget.trim() } : {}), ...(data ? { d: data } : {}) };
      setLinkGruppo(base + codifica({ m: nomi.map((n) => [n, mappa.get(n)!] as [string, string]), g, ...extra }));
      setLinks(
        nomi.map((n) => ({
          nome: n,
          url:
            base +
            codifica({
              n,
              t: mappa.get(n)!,
              g,
              ...extra,
            }),
        })),
      );
    } catch (e) {
      setLinks([]);
      setLinkGruppo("");
      setErrore(e instanceof Error ? e.message : "Qualcosa è andato storto.");
    }
  };

  const copia = async (testo: string, id: string) => {
    try {
      await navigator.clipboard.writeText(testo);
    } catch {
      window.prompt("Copia il link:", testo);
    }
    setCopiato(id);
    setTimeout(() => setCopiato((c) => (c === id ? null : c)), 1500);
  };

  const messaggio = (l: Link) =>
    `🎄 Ciao ${l.nome}! Ecco il tuo Secret Santa della casetta. Apri il link, scarta il regalo e fai lo screenshot (non girarlo a nessuno!):\n${l.url}`;

  const messaggioGruppo = () =>
    `🎄 SECRET SANTA DELLA CASETTA 🎁\nAprite il link, scegliete il VOSTRO nome (solo il vostro, una volta sola!), scartate il regalo e fate lo screenshot. Acqua in bocca 🤫\n${linkGruppo}`;

  return (
    <div className="relative min-h-[100svh] bg-brand-forest text-brand-offwhite font-sans">
      <SfondoCasetta />
      <Neve fiocchi={30} />

      <div className="relative z-20 max-w-2xl mx-auto px-5 py-10 md:py-14">
        <div className="flex items-center justify-between mb-10">
          <img src={imgLogo} alt="Wooden Tree House" className="h-12 w-auto invert brightness-0" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-brand-yellow">Secret Santa · Admin</span>
        </div>

        {!sbloccato ? (
          <form onSubmit={entra} className="max-w-xs mx-auto text-center mt-16">
            <h1 className="font-serif text-4xl text-brand-offwhite mb-6">Solo per l'organizzatore</h1>
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setErratoPin(false);
              }}
              placeholder="PIN"
              className={`${campo} text-center text-2xl tracking-[0.5em]`}
            />
            {erratoPin && <p className="text-brand-yellow text-sm mt-3">PIN sbagliato</p>}
            <button className="mt-6 w-full bg-brand-yellow text-brand-smoke uppercase tracking-widest text-sm font-bold py-3.5">
              Entra
            </button>
          </form>
        ) : (
          <>
            <h1 className="font-serif text-4xl md:text-5xl text-brand-offwhite mb-2">Prepara l'estrazione</h1>
            <p className="text-brand-offwhite/70 mb-10">
              Inserisci i partecipanti e premi “Fai l’estrazione”. Gli abbinamenti non vengono mostrati qui, così puoi giocare anche tu.
            </p>

            <div className="space-y-8">
              <div>
                <label className={etichetta}>Partecipanti · {nomi.length}</label>
                <textarea
                  rows={8}
                  value={testoNomi}
                  onChange={(e) => {
                    setTestoNomi(e.target.value);
                    setLinks([]);
                  }}
                  className={`${campo} font-medium leading-relaxed`}
                  placeholder={"Un nome per riga"}
                />
                <p className="text-xs text-brand-offwhite/50 mt-1.5">Un nome per riga.</p>
              </div>

              <div>
                <label className={etichetta}>Coppie fisse (si fanno il regalo a vicenda)</label>
                <div className="space-y-2">
                  {coppie.map(([a, b], i) => (
                    <div key={i} className="flex items-center gap-2">
                      {[a, b].map((v, lato) => (
                        <select
                          key={lato}
                          value={v}
                          onChange={(e) => {
                            const nuove = coppie.map((c) => [...c] as CoppiaFissa);
                            nuove[i][lato] = e.target.value;
                            setCoppie(nuove);
                            setLinks([]);
                          }}
                          className={`${campo} [&>option]:text-brand-smoke`}
                        >
                          <option value="">—</option>
                          {nomi.map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setCoppie(coppie.filter((_, j) => j !== i));
                          setLinks([]);
                        }}
                        className="p-2.5 text-brand-offwhite/60 hover:text-brand-yellow"
                        aria-label="Togli coppia"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setCoppie([...coppie, ["", ""]])}
                    className="flex items-center gap-2 text-sm text-brand-offwhite/80 hover:text-brand-yellow"
                  >
                    <Plus size={16} /> Aggiungi coppia
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={etichetta}>Budget (opzionale)</label>
                  <input value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="es. 20 €" className={campo} />
                </div>
                <div>
                  <label className={etichetta}>Data scambio (opzionale)</label>
                  <input type="date" value={data} onChange={(e) => setData(e.target.value)} className={`${campo} [color-scheme:dark]`} />
                </div>
              </div>

              {errore && <p className="bg-brand-yellow text-brand-smoke px-4 py-3 text-sm font-medium">{errore}</p>}

              <button
                onClick={genera}
                className="w-full bg-brand-yellow text-brand-smoke uppercase tracking-widest text-sm font-bold py-4 hover:bg-brand-offwhite transition-colors"
              >
                {links.length ? "Rigenera (nuovo sorteggio)" : "Fai l’estrazione"}
              </button>
            </div>

            {linkGruppo && links.length > 0 && (
              <section className="mt-12">
                <h2 className="font-serif text-3xl text-brand-offwhite mb-2">Il link per il gruppo</h2>
                <p className="text-brand-offwhite/70 text-sm mb-5">
                  Mandalo nel gruppo WhatsApp. Ognuno sceglie il suo nome, scarta il regalo e da quel telefono vede solo il suo.
                  Se rigeneri, rimandalo: quello vecchio mostrerebbe il sorteggio precedente.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => copia(linkGruppo, "gruppo")}
                    className="flex-1 flex items-center justify-center gap-2 uppercase tracking-widest text-sm font-bold border border-brand-offwhite/50 py-4 hover:border-brand-yellow hover:text-brand-yellow"
                  >
                    {copiato === "gruppo" ? <Check size={16} /> : <Copy size={16} />}
                    {copiato === "gruppo" ? "Copiato" : "Copia link"}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(messaggioGruppo())}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 uppercase tracking-widest text-sm font-bold bg-brand-offwhite text-brand-smoke py-4 hover:bg-brand-yellow"
                  >
                    <Send size={16} /> Manda su WhatsApp
                  </a>
                </div>

                <button
                  onClick={() => setMostraPersonali((v) => !v)}
                  className="mt-10 text-xs uppercase tracking-[0.25em] text-brand-offwhite/60 hover:text-brand-yellow"
                >
                  {mostraPersonali ? "− Nascondi" : "+ Oppure"} link personali (uno a testa, più sicuri)
                </button>

                {mostraPersonali && (
                  <ul className="mt-4 divide-y divide-brand-offwhite/15 border-y border-brand-offwhite/15">
                    {links.map((l) => (
                      <li key={l.nome} className="flex items-center gap-3 py-3">
                        <span className="flex-1 font-medium text-lg">{l.nome}</span>
                        <button
                          onClick={() => copia(l.url, l.nome)}
                          className="flex items-center gap-1.5 text-xs uppercase tracking-widest border border-brand-offwhite/40 px-3 py-2 hover:border-brand-yellow hover:text-brand-yellow"
                        >
                          {copiato === l.nome ? <Check size={14} /> : <Copy size={14} />}
                          {copiato === l.nome ? "Copiato" : "Copia"}
                        </button>
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(messaggio(l))}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-xs uppercase tracking-widest bg-brand-offwhite text-brand-smoke px-3 py-2 hover:bg-brand-yellow"
                        >
                          <Send size={14} /> WhatsApp
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
