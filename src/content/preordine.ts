// Collezione MAYR4Y × Wooden Tree House — dati del preordine (PROPOSTA)
// Le immagini dei mockup stanno in /public/preordine/<capo>-<colore>-<lato>.webp

export type CapoId = "tee" | "felpa";
export type ColoreId = "verde" | "cioccolato" | "panna" | "viola" | "charcoal";

export const CAPI: { id: CapoId; nome: string; modello: string; prezzo: string }[] = [
  { id: "tee", nome: "T-shirt", modello: "Gildan Heavy Cotton", prezzo: "— €" },
  { id: "felpa", nome: "Felpa girocollo", modello: "Gildan Heavy Blend", prezzo: "— €" },
];

export const COLORI: {
  id: ColoreId;
  nome: string;
  grafica: string;
  tessuto: string; // colore del capo (felpa)
  tessutoTee?: string; // se la t-shirt ha un colore diverso
  inchiostro: string;
  scuro: boolean; // testo chiaro sopra
}[] = [
  { id: "verde", nome: "Verde bosco", grafica: "gialla", tessuto: "#2E4A3A", inchiostro: "#F5C542", scuro: true },
  { id: "cioccolato", nome: "Cioccolato", grafica: "gialla", tessuto: "#4A3528", inchiostro: "#F5C542", scuro: true },
  { id: "panna", nome: "Panna", grafica: "verde bosco", tessuto: "#F1ECDF", inchiostro: "#1B3B2B", scuro: false },
  { id: "viola", nome: "Viola", grafica: "giallo fluo", tessuto: "#C7A6DC", tessutoTee: "#5B3A8E", inchiostro: "#E6FF00", scuro: false },
  { id: "charcoal", nome: "Charcoal", grafica: "avorio", tessuto: "#4A4A4D", inchiostro: "#FFF3CC", scuro: true },
];

export const TAGLIE = ["XS", "S", "M", "L", "XL", "XXL"];

export const SCADENZA_PREORDINE = "da definire";

export const mockup = (capo: CapoId, colore: ColoreId, lato: "front" | "back") =>
  `/preordine/${capo}-${colore}-${lato}.webp`;
