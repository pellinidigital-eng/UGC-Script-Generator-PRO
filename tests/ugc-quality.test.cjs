const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const root = path.join(__dirname, "..");
require.extensions[".ts"] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, f);
const orig = Module._resolveFilename;
Module._resolveFilename = function (r, ...a) { if (r.startsWith("@/")) r = path.join(root, r.slice(2)); return orig.call(this, r, ...a); };
const { generateScript } = require(path.join(root, "lib", "generator.ts"));

const base = { platform: "TikTok", duration: "30 sec", style: "UGC naturale", creator: "Donna", energy: "Media", goal: "Vendita", tone: "Diretto" };
const briefs = {
  ristorazione: { product: "Menu degustazione di mare", niche: "Ristorante di pesce a Rimini", target: "coppie in vacanza", problem: "non sanno dove mangiare pesce fresco", desire: "una cena rilassata", benefit: "pesce del giorno e prenotazione rapida", offer: "" },
  consulenza: { product: "Consulenza fiscale per partite IVA", niche: "Commercialista", target: "freelance alla prima partita IVA", problem: "non capiscono tasse e scadenze", desire: "conti in ordine", benefit: "calendario scadenze chiaro", offer: "" },
  artigianato: { product: "Tazze fatte a mano", niche: "Ceramiche artigianali", target: "chi ama pezzi unici", problem: "trova solo oggetti industriali", desire: "una casa con oggetti con una storia", benefit: "ogni pezzo è tornito a mano", offer: "" },
  fitness: { product: "Percorso di 12 settimane", niche: "Personal trainer", target: "donne over 40", problem: "non riescono a essere costanti", desire: "sentirsi più energiche", benefit: "schede adattate al livello", offer: "" },
  digitale: { product: "Planner Notion per creator", niche: "Template digitali", target: "freelance e creator", problem: "perdono ore a organizzare i contenuti", desire: "pianificare un mese di contenuti", benefit: "base già pronta da adattare", offer: "" }
};

for (const [sector, b] of Object.entries(briefs)) {
  test(`UGC ${sector}: pertinente, senza claim inventati`, () => {
    const o = generateScript({ ...base, ...b });
    const text = JSON.stringify([o.hook, o.hookAB, o.script, o.scenes, o.finalCta]).toLowerCase();
    assert.ok(text.includes(b.product.toLowerCase()), "prodotto assente");
    assert.ok(text.includes(b.problem.toLowerCase()) || text.includes(b.benefit.toLowerCase()), "problema/beneficio assente");
    assert.doesNotMatch(text, /\{\w+\}|undefined|\bnull\b/);
    assert.doesNotMatch(text, /garantit|100%|il migliore|numero uno/);
    const digits = new Set(JSON.stringify(b).match(/\d+/g) || []);
    for (const n of text.match(/\d+/g) || []) assert.ok(digits.has(n) || ["0", "3", "30", "15", "60"].includes(n), `numero inventato ${n}`);
  });
}

test("UGC: settori diversi → script e CTA diversi, nessuna contaminazione", () => {
  const out = Object.values(briefs).map((b) => generateScript({ ...base, ...b }));
  assert.equal(new Set(out.map((o) => o.script)).size, out.length);
  assert.match(out[0].finalCta, /tavolo/i);
  assert.match(out[1].finalCta, /colloquio/i);
  assert.doesNotMatch(out[2].script, /tavolo|commercialista|schermo/i);
});

test("UGC: la durata cambia la lunghezza dello script", () => {
  const b = { ...base, ...briefs.ristorazione };
  const short = generateScript({ ...b, duration: "15 sec" }).script.length;
  const long = generateScript({ ...b, duration: "60 sec" }).script.length;
  assert.ok(long > short);
});
