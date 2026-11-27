import { useEffect, useMemo } from "react";
import imgCasetta from "@/assets/images/cas2.webp";

// Niente Google e niente anteprime sulle pagine del Secret Santa
export function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const titolo = document.title;
    document.title = "Secret Santa — Wooden Tree House";
    return () => {
      meta.remove();
      document.title = titolo;
    };
  }, []);
}

// Neve che cade, leggera
export function Neve({ fiocchi = 60 }: { fiocchi?: number }) {
  const lista = useMemo(
    () =>
      Array.from({ length: fiocchi }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        durata: 8 + Math.random() * 10,
        ritardo: -Math.random() * 18,
        drift: (Math.random() - 0.5) * 60,
        opacita: 0.35 + Math.random() * 0.55,
      })),
    [fiocchi],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden>
      {lista.map((f) => (
        <span
          key={f.id}
          className="santa-fiocco absolute top-[-10px] rounded-full bg-white"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacita,
              animationDuration: `${f.durata}s`,
              animationDelay: `${f.ritardo}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

// Sfondo: la casetta, scurita e calda
export function SfondoCasetta() {
  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <img src={imgCasetta} alt="" className="w-full h-full object-cover scale-105 blur-[2px]" />
      <div className="absolute inset-0 bg-brand-forest/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-smoke/90 via-brand-smoke/30 to-brand-smoke/60" />
      <div className="absolute inset-0 santa-luci" />
    </div>
  );
}
