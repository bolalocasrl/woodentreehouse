import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import imgLogo from "@/assets/images/logo-nero.png";
import { decodifica } from "@/lib/secret-santa";
import { Neve, SfondoCasetta, useNoIndex } from "@/components/secret-santa/Atmosfera";

// Il link personale arriva come /secretsanta#k=XXXX
// (dopo il # così non finisce nei log del server né nelle statistiche)
function leggiToken() {
  const hash = window.location.hash.replace(/^#/, "");
  const params = new URLSearchParams(hash || window.location.search);
  return params.get("k") ?? "";
}

function formattaData(d?: string) {
  if (!d) return "";
  const data = new Date(`${d}T12:00:00`);
  if (isNaN(data.getTime())) return d;
  return data.toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
}

type Fase = "chiuso" | "apertura" | "aperto";

export default function SecretSanta() {
  useNoIndex();
  const [token, setToken] = useState(leggiToken);
  const biglietto = useMemo(() => (token ? decodifica(token) : null), [token]);
  const chiaveMemoria = `wth-santa-${token.slice(0, 24)}`;

  const [fase, setFase] = useState<Fase>(() => {
    try {
      return localStorage.getItem(chiaveMemoria) ? "aperto" : "chiuso";
    } catch {
      return "chiuso";
    }
  });

  useEffect(() => {
    const onHash = () => setToken(leggiToken());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const apri = () => {
    setFase("apertura");
    setTimeout(() => {
      setFase("aperto");
      try {
        localStorage.setItem(chiaveMemoria, "1");
      } catch {
        /* niente memoria? pazienza, il link funziona lo stesso */
      }
    }, 1600);
  };

  return (
    <div className="relative min-h-[100svh] text-brand-offwhite font-sans overflow-hidden selection:bg-brand-yellow selection:text-brand-smoke">
      <SfondoCasetta />
      <Neve />

      <header className="relative z-20 flex justify-center pt-8 md:pt-10">
        <img src={imgLogo} alt="Wooden Tree House" className="h-14 md:h-16 w-auto invert brightness-0 drop-shadow-lg" />
      </header>

      <main className="relative z-20 flex flex-col items-center justify-center px-6 text-center min-h-[calc(100svh-8rem)] pb-16">
        {!biglietto ? (
          <LinkNonValido />
        ) : (
          <>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] md:text-xs uppercase tracking-[0.35em] text-brand-yellow mb-4"
            >
              Secret Santa della casetta · {new Date().getFullYear()}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl text-brand-offwhite leading-none mb-3"
            >
              Ciao {biglietto.n}
            </motion.h1>

            <AnimatePresence mode="wait">
              {fase !== "aperto" ? (
                <motion.div
                  key="regalo"
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center"
                >
                  <p className="text-brand-offwhite/80 max-w-xs mb-10">
                    Dentro questo pacco c'è il nome della persona a cui farai il regalo. Solo tu puoi vederlo.
                  </p>
                  <Regalo inApertura={fase === "apertura"} onClick={fase === "chiuso" ? apri : undefined} />
                  <button
                    onClick={apri}
                    disabled={fase !== "chiuso"}
                    className="mt-10 bg-brand-yellow text-brand-smoke uppercase tracking-widest text-sm font-bold px-8 py-4 shadow-[0_10px_40px_-10px_hsl(45_90%_60%/0.8)] hover:bg-brand-offwhite transition-colors disabled:opacity-60"
                  >
                    {fase === "chiuso" ? "Apri il regalo" : "Si apre…"}
                  </button>
                </motion.div>
              ) : (
                <Risultato key="risultato" biglietto={biglietto} />
              )}
            </AnimatePresence>
          </>
        )}
      </main>
    </div>
  );
}

function Risultato({ biglietto }: { biglietto: NonNullable<ReturnType<typeof decodifica>> }) {
  const data = formattaData(biglietto.d);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 14 }}
      className="w-full max-w-sm mt-6"
    >
      <div className="relative bg-brand-offwhite text-brand-smoke px-8 pt-10 pb-8 shadow-2xl">
        {/* nastro */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-yellow text-brand-smoke text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5">
          Top secret
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-wood mb-3">Quest'anno fai il regalo a</p>
        <p className="font-serif text-6xl md:text-7xl leading-none text-brand-forest break-words">{biglietto.t}</p>
        <div className="my-6 h-px bg-brand-smoke/15" />
        <div className="flex justify-around text-left text-sm gap-4">
          {biglietto.b && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-brand-smoke/50">Budget</p>
              <p className="font-semibold">{biglietto.b}</p>
            </div>
          )}
          {data && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-brand-smoke/50">Scambio</p>
              <p className="font-semibold capitalize">{data}</p>
            </div>
          )}
          {!biglietto.b && !data && <p className="text-brand-smoke/60 text-center w-full">Acqua in bocca 🤫</p>}
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 text-brand-offwhite/85 text-sm leading-relaxed"
      >
        📸 Fai lo screenshot e non dirlo a nessuno.
        <br />
        <span className="text-brand-offwhite/55">Se lo perdi, riapri questo stesso link.</span>
      </motion.p>
    </motion.div>
  );
}

// Pacco regalo disegnato: il coperchio salta via quando si apre
function Regalo({ inApertura, onClick }: { inApertura: boolean; onClick?: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Apri il regalo"
      className="relative w-44 h-44 md:w-52 md:h-52 cursor-pointer"
      animate={
        inApertura
          ? { rotate: [0, -6, 6, -6, 6, 0], scale: [1, 1.05, 1.05, 1.08, 1.1, 1] }
          : { y: [0, -8, 0] }
      }
      transition={inApertura ? { duration: 0.9 } : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* bagliore */}
      <motion.div
        className="absolute inset-0 rounded-full bg-brand-yellow blur-3xl"
        animate={{ opacity: inApertura ? [0.3, 0.9] : [0.15, 0.3, 0.15] }}
        transition={inApertura ? { duration: 1.4 } : { duration: 3, repeat: Infinity }}
      />
      {/* scatola */}
      <div className="absolute bottom-0 left-[8%] right-[8%] h-[62%] bg-[hsl(30_35%_38%)] shadow-[inset_0_-12px_0_hsl(30_35%_30%)]">
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[16%] bg-brand-yellow" />
        {/* venature del legno */}
        <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(90deg,transparent_0_14px,hsl(30_40%_20%)_14px_15px)]" />
      </div>
      {/* coperchio */}
      <motion.div
        className="absolute left-[2%] right-[2%] top-[22%] h-[20%] bg-[hsl(30_35%_44%)] shadow-lg origin-bottom-left"
        animate={inApertura ? { y: -120, x: 30, rotate: 25, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
        transition={inApertura ? { delay: 0.85, duration: 0.6, ease: "easeOut" } : { duration: 0.2 }}
      >
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[16%] bg-brand-yellow" />
        {/* fiocco */}
        <div className="absolute -top-[70%] left-1/2 -translate-x-1/2 flex">
          <div className="w-10 h-8 md:w-12 md:h-10 border-[6px] border-brand-yellow rounded-[50%_50%_50%_50%/60%_60%_40%_40%] -rotate-[25deg] translate-x-1" />
          <div className="w-10 h-8 md:w-12 md:h-10 border-[6px] border-brand-yellow rounded-[50%_50%_50%_50%/60%_60%_40%_40%] rotate-[25deg] -translate-x-1" />
        </div>
      </motion.div>
    </motion.button>
  );
}

function LinkNonValido() {
  return (
    <div className="max-w-sm">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brand-yellow mb-4">Secret Santa della casetta</p>
      <h1 className="font-serif text-4xl md:text-5xl text-brand-offwhite mb-4">Ehi, chi sei?</h1>
      <p className="text-brand-offwhite/80">
        Per scoprire a chi fai il regalo ti serve il tuo link personale. Chiedilo a chi organizza.
      </p>
    </div>
  );
}
