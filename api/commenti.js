// Commenti della beta del Gioco della Casetta.
// POST: chiunque può scrivere (testo breve, con limiti).
// GET:  legge tutto, solo con il codice giusto (variabile GIOCO_CODICE su Vercel).
// Ogni commento è un piccolo file JSON in uno spazio privato (Vercel Blob).

import { timingSafeEqual, randomUUID } from "node:crypto";
import { put, list, get } from "@vercel/blob";

const testo = (v, max) => String(v ?? "").replace(/\u0000/g, "").trim().slice(0, max);

function codiceGiusto(dato) {
  const vero = process.env.GIOCO_CODICE || "";
  const a = Buffer.from(String(dato ?? ""));
  const b = Buffer.from(vero);
  return vero.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "POST") {
    const b = req.body && typeof req.body === "object" ? req.body : {};
    if (b.sito) return res.status(200).json({ ok: true }); // campo esca: lo compilano solo i bot
    const tipo = b.tipo === "biglietto" ? "biglietto" : "commento";
    const voce = {
      tipo,
      chi: testo(b.chi, 40),
      testo: testo(b.testo, 1500),
      genere: testo(b.genere, 30),
      tappa: testo(b.tappa, 60),
      schermata: testo(b.schermata, 40),
      parte: testo(b.parte, 40),
      stato: testo(b.stato, 200),
      schermo: testo(b.schermo, 20),
      quando: new Date().toISOString(),
    };
    if (!voce.chi || !voce.testo) return res.status(400).json({ ok: false });
    try {
      await put(`${tipo}/${voce.quando.replace(/[:.]/g, "-")}-${randomUUID().slice(0, 8)}.json`, JSON.stringify(voce), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
      });
      return res.status(200).json({ ok: true });
    } catch (e) {
      console.error("Commento non salvato", e?.message);
      return res.status(502).json({ ok: false });
    }
  }

  if (req.method === "GET") {
    if (!codiceGiusto(req.headers["x-codice"])) return res.status(401).json({ ok: false });
    try {
      const blobs = [];
      let cursor;
      do {
        const p = await list({ cursor, limit: 1000 });
        blobs.push(...p.blobs);
        cursor = p.hasMore ? p.cursor : undefined;
      } while (cursor);
      const voci = [];
      for (let i = 0; i < blobs.length; i += 20) {
        const gruppo = await Promise.all(
          blobs.slice(i, i + 20).map(async (b) => {
            const r = await get(b.pathname, { access: "private" });
            return r?.stream ? JSON.parse(await new Response(r.stream).text()) : null;
          }),
        );
        voci.push(...gruppo.filter(Boolean));
      }
      voci.sort((a, b) => (a.quando < b.quando ? 1 : -1));
      return res.status(200).json({ ok: true, voci });
    } catch (e) {
      console.error("Lettura commenti fallita", e?.message);
      return res.status(502).json({ ok: false });
    }
  }

  res.setHeader("Allow", "GET, POST");
  return res.status(405).json({ ok: false });
}
