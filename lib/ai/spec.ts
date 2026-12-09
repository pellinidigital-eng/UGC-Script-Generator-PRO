import type { PolishSpec } from "./polish.ts";

export const AI_SPEC: PolishSpec = {
  tool: "ugc",
  kind: "ugc_polish",
  system: `Sei uno sceneggiatore italiano di video UGC (user generated content) per TikTok, Reel e annunci. Ricevi il brief e uno script prodotto da un motore di strategia: la struttura e giusta ma il parlato suona scritto.
Riscrivi come lo direbbe una persona reale al telefono, in prima persona:
- frasi corte, contrazioni e ritmo parlato ("ho provato", "te lo dico com'e"), nessun linguaggio da brochure;
- l'apertura (gancio) cattura nei primi 3 secondi con una situazione concreta, non con una presentazione;
- ogni passaggio dello script aggiunge una cosa nuova (situazione, prova, dettaglio, invito) e non ripete il gancio;
- la didascalia sembra scritta da chi ha girato il video, non da un'agenzia;
- l'invito all'azione e naturale e coerente con l'obiettivo (acquisto, contatto, messaggio, click), diverso dal gancio;
- niente "scopri come", "se anche tu", "ti svelo", "metodo segreto", "clicca qui";
- non dichiarare di aver ottenuto risultati: descrivi l'esperienza d'uso senza promettere esiti.`,
  brief: {
    product: "Prodotto",
    niche: "Settore",
    target: "Pubblico",
    problem: "Problema",
    desire: "Desiderio",
    benefit: "Beneficio",
    offer: "Offerta",
    platform: "Piattaforma",
    duration: "Durata",
    style: "Stile",
    creator: "Creator",
    energy: "Energia",
    goal: "Obiettivo",
    tone: "Tono"
  },
  offerKey: "product",
  hints: {
    hook: "gancio parlato dei primi 3 secondi",
    hookAB: "gancio alternativo per il test A/B",
    script: "script completo parlato",
    finalCta: "invito all'azione finale",
    alternateCta: "invito all'azione alternativo",
    caption: "didascalia del post",
    "onScreenTexts": "testo a schermo, brevissimo",
    "timeline": "passaggio dello script con tempo"
  },
  briefMax: { problem: 320, desire: 320, benefit: 320 },
  maxFields: 40,
  maxOutputTokens: 3500
};
