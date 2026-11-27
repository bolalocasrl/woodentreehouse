// Secret Santa della casetta — tutto lato frontend, niente database.
// Gli abbinamenti vengono calcolati nella pagina admin e "chiusi" dentro
// il link personale di ognuno (codificato, non leggibile a occhio).

export type Biglietto = {
  n: string; // chi apre il link
  t: string; // a chi deve fare il regalo
  b?: string; // budget (opzionale)
  d?: string; // data dello scambio (opzionale)
  g: string; // id dell'estrazione
};

// Link unico per tutto il gruppo: contiene l'intera estrazione (codificata)
export type Gruppo = {
  m: [string, string][]; // [chi, a chi regala]
  b?: string;
  d?: string;
  g: string;
};

export type CoppiaFissa = [string, string];

// Nomi e regola di partenza (si possono cambiare dalla pagina admin)
export const NOMI_DEFAULT = [
  "Vince",
  "Pulce",
  "Marte",
  "Gallo",
  "Vale",
  "Nicj",
  "Giova",
  "Bico",
  "Dang",
  "Berga",
  "Zambo",
];
export const COPPIE_DEFAULT: CoppiaFissa[] = [["Dang", "Giova"]];

// PIN della pagina admin (cambialo qui se vuoi)
export const ADMIN_PIN = "2012";

const CHIAVE = "casetta-sull-albero-2012";

function toBase64Url(bytes: Uint8Array) {
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string) {
  const s = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

function xor(bytes: Uint8Array) {
  const k = new TextEncoder().encode(CHIAVE);
  return bytes.map((b, i) => b ^ k[i % k.length] ^ ((i * 31) & 0xff));
}

export function codifica(b: Biglietto | Gruppo): string {
  const json = JSON.stringify(b);
  return toBase64Url(xor(new TextEncoder().encode(json)));
}

export function decodifica(token: string): Biglietto | Gruppo | null {
  try {
    const json = new TextDecoder().decode(xor(fromBase64Url(token)));
    const b = JSON.parse(json);
    if (typeof b?.n === "string" && typeof b?.t === "string") return b as Biglietto;
    if (Array.isArray(b?.m)) return b as Gruppo;
    return null;
  } catch {
    return null;
  }
}

function casuale(max: number) {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] % max;
}

// Restituisce una mappa "chi → a chi regala".
// Le coppie fisse si regalano a vicenda; gli altri formano un unico giro
// (algoritmo di Sattolo): nessuno pesca se stesso e nessuno si scambia il regalo.
export function estrai(nomi: string[], coppie: CoppiaFissa[]): Map<string, string> {
  const pulite = nomi.map((n) => n.trim()).filter(Boolean);
  if (new Set(pulite.map((n) => n.toLowerCase())).size !== pulite.length) {
    throw new Error("Ci sono nomi doppi nella lista.");
  }
  const mappa = new Map<string, string>();
  const usati = new Set<string>();

  for (const [a, b] of coppie) {
    if (!a || !b || a === b) continue;
    if (!pulite.includes(a) || !pulite.includes(b)) {
      throw new Error(`La coppia ${a} ↔ ${b} contiene un nome che non è nella lista.`);
    }
    if (usati.has(a) || usati.has(b)) {
      throw new Error(`${usati.has(a) ? a : b} è in più di una coppia fissa.`);
    }
    mappa.set(a, b);
    mappa.set(b, a);
    usati.add(a);
    usati.add(b);
  }

  const resto = pulite.filter((n) => !usati.has(n));
  if (resto.length === 1) {
    throw new Error(`${resto[0]} resterebbe da solo: aggiungi qualcuno o togli una coppia fissa.`);
  }
  const giro = [...resto];
  for (let i = giro.length - 1; i > 0; i--) {
    const j = casuale(i);
    [giro[i], giro[j]] = [giro[j], giro[i]];
  }
  giro.forEach((n, i) => mappa.set(n, giro[(i + 1) % giro.length]));

  return mappa;
}

export function nuovoIdEstrazione() {
  return Math.random().toString(36).slice(2, 8);
}
