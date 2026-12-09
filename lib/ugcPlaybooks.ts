// Playbook di settore per gli script UGC: cosa dice e cosa mostra il creator in ogni attività.
// Nessun numero, risultato, recensione o garanzia inventati: solo struttura narrativa e prove da mostrare.

export type UgcPlaybook = {
  id: string;
  label: string;
  match: RegExp;
  // Aperture parlate in prima persona. Token: {product} {niche} {target} {problem} {desire} {benefit}
  hooks: string[];
  // Battuta che presenta il prodotto come scena vissuta.
  intro: string[];
  // Cosa mostrare in camera come prova (usata per il parlato e per le scene).
  proof: { say: string; show: string }[];
  objection: string[];
  b_roll: string[];
  action?: string;
};

export const ugcPlaybooks: UgcPlaybook[] = [
  {
    id: "ristorazione",
    action: "Prenota il tuo tavolo",
    label: "Ristorazione",
    match: /ristorant|trattori|pizzeri|osteri|bar\b|pasticcer|gelater|cucina|menu|menù|pesce|carne|locale|enotec|panificio|forno|street food/i,
    hooks: ["Se {target} cercano un posto dove mangiare, guardate cosa c'è nel piatto.", "«{problem}». Io lo risolvo così: venite in cucina con me.", "Prima di scegliere dove mangiare, guardate questo: {product}."],
    intro: ["Sono qui in cucina e vi faccio vedere {product}.", "Vi porto dietro le quinte: oggi parliamo di {product}."],
    proof: [{ say: "Guardate il piatto appena uscito dal passe, con gli ingredienti in vista.", show: "Piatto in uscita dalla cucina, ripreso da vicino con luce naturale" }, { say: "Questo è quello che troverete: {benefit}.", show: "Menu o lavagna del giorno, poi il tavolo apparecchiato" }],
    objection: ["Se avete dubbi su come prenotare o cosa ordinare, scriveteci: vi rispondiamo noi."],
    b_roll: ["Mani dello chef al lavoro", "Ingredienti freschi sul banco", "Sala prima del servizio"]
  },
  {
    id: "consulenza",
    action: "Richiedi un primo colloquio",
    label: "Consulenza e professionisti",
    match: /commercialist|consulen|avvocat|studio|fiscal|partita iva|contabil|notai|architett|geometra|coach|psicolog|formatore|agenzia|marketing|assicura/i,
    hooks: ["Se sei {target}, questa è la domanda che nessuno ti fa all'inizio.", "«{problem}»: succede più spesso di quanto pensi.", "Tre minuti con me su {product}, senza giri di parole."],
    intro: ["Mi occupo di {product} e ti spiego come lavoro.", "Ti faccio vedere come funziona {product}, passo per passo."],
    proof: [{ say: "Ti mostro cosa riceverai: {benefit}.", show: "Schermata o documento di esempio con dati oscurati, oppure un foglio scritto a mano" }, { say: "Il primo passo è semplice: ci parliamo e capiamo la tua situazione.", show: "Il professionista alla scrivania o in videochiamata, con calendario visibile" }],
    objection: ["Non serve avere già tutto in ordine: si parte da dove sei."],
    b_roll: ["Scrivania in ordine con agenda", "Appunti a mano", "Telefono con messaggio di richiesta"]
  },
  {
    id: "artigianato",
    action: "Scegli il tuo pezzo",
    label: "Prodotti artigianali e negozi",
    match: /artigian|ceramic|gioiell|handmade|fatto a mano|fatte a mano|negozio|boutique|abbigliament|borsa|candel|sapon|arredo|design|bottega|prodotti|tazz/i,
    hooks: ["«{problem}». Per questo faccio {product}.", "Guarda da vicino {product}: nessun pezzo è uguale all'altro.", "Se ami le cose fatte con cura, resta fino alla fine."],
    intro: ["Questo è {product}, direttamente dal laboratorio.", "Ti faccio toccare con gli occhi {product}."],
    proof: [{ say: "Guarda il dettaglio: {benefit}.", show: "Macro del materiale e della lavorazione, mani in primo piano" }, { say: "Così immagini {desire}.", show: "Il prodotto in una casa reale, luce naturale" }],
    objection: ["Se hai dubbi su misure, materiali o spedizione, scrivimi e te li chiarisco."],
    b_roll: ["Laboratorio con strumenti", "Imballaggio del pacco", "Confronto tra più pezzi"]
  },
  {
    id: "beauty",
    action: "Prenota il tuo appuntamento",
    label: "Beauty e benessere",
    match: /estetic|parrucch|barbier|unghie|nail|spa\b|massagg|benessere|capelli|trucco|skincare|salone|centro estetico|trattament|yoga|pilates/i,
    hooks: ["«{problem}». Ti racconto cosa facciamo in cabina.", "Se {target} cercano un momento per sé, guarda questo.", "Prima di prenotare {product}, ecco cosa succede."],
    intro: ["Sono qui in salone: ti mostro com'è {product}.", "Ti porto con me durante {product}."],
    proof: [{ say: "Ecco il momento che preferisco: {benefit}.", show: "Ambiente pulito e luminoso, prodotti e strumenti in ordine" }, { say: "L'obiettivo è {desire}, con calma.", show: "Dettaglio del trattamento senza mostrare volti non consenzienti" }],
    objection: ["Se è la prima volta, ti spieghiamo tutto prima di iniziare."],
    b_roll: ["Accoglienza all'ingresso", "Prodotti allineati", "Mani al lavoro"]
  },
  {
    id: "fitness",
    action: "Prenota una prova",
    label: "Fitness e sport",
    match: /palestr|personal trainer|fitness|allenament|crossfit|corsa|running|dimagr|nutrizion|dietolog|sport|calisthenics/i,
    hooks: ["«{problem}». Ti faccio vedere come ci lavoriamo.", "Se sei {target}, questo allenamento parte da qui.", "Un esercizio, trenta secondi: guarda."],
    intro: ["Sono in palestra e ti spiego {product}.", "Ti mostro come funziona {product}, seduta per seduta."],
    proof: [{ say: "Si lavora così: {benefit}.", show: "Un esercizio eseguito con tecnica corretta, ripreso intero" }, { say: "L'obiettivo è {desire}, a ritmo sostenibile.", show: "Scheda di allenamento o app con i progressi (dati propri, non inventati)" }],
    objection: ["Se parti da zero va bene: adattiamo tutto al tuo livello."],
    b_roll: ["Attrezzi in sala", "Riscaldamento", "Appunti sulla scheda"]
  },
  {
    id: "digitale",
    action: "Scopri cosa include",
    label: "Prodotti digitali, corsi e software",
    match: /software|\bapp\b|saas|corso|ebook|e-book|template|tool|piattaforma|digitale|gestionale|prompt|bundle|download|webinar|creator|freelance/i,
    hooks: ["«{problem}». Ti mostro come lo risolvo con {product}.", "Se sei {target}, guarda lo schermo: questo è il flusso.", "Apro {product} e ti faccio vedere cosa succede."],
    intro: ["Ti faccio vedere {product} in uso, senza montaggio.", "Questo è {product}: lo apro e lo usiamo insieme."],
    proof: [{ say: "Qui vedi {benefit}.", show: "Screen recording dell'uso reale, un solo flusso dall'inizio alla fine" }, { say: "Così arrivi a {desire}.", show: "Il risultato finale sullo schermo, con testo leggibile" }],
    objection: ["Se vuoi capire se fa per te, guarda cosa include prima di decidere."],
    b_roll: ["Schermo del telefono", "Cursore che seleziona le opzioni", "Cartella con i file scaricati"]
  },
  {
    id: "immobiliare",
    action: "Richiedi una visita",
    label: "Immobiliare",
    match: /immobil|casa|appartament|affitt|agenzia immobiliare|ristruttur|edil|interior|arredament/i,
    hooks: ["«{problem}». Entriamo e te lo faccio vedere.", "Se sei {target}, guarda cosa controllo prima di tutto.", "Visita con me: {product}."],
    intro: ["Sono qui con {product}: ti porto dentro.", "Ti mostro {product} stanza per stanza."],
    proof: [{ say: "Guarda con i tuoi occhi: {benefit}.", show: "Ripresa continua entrando in casa, senza tagli, con luce naturale" }, { say: "Così ti immagini {desire}.", show: "Dettagli reali: finestre, spazi, planimetria" }],
    objection: ["Se vuoi visitarlo, scegli tu giorno e orario."],
    b_roll: ["Ingresso", "Planimetria", "Vista dalla finestra"]
  },
  {
    id: "turismo",
    action: "Chiedi disponibilità",
    label: "Turismo e ospitalità",
    match: /hotel|b&b|agriturism|struttura|vacanz|viaggi|escursion|tour\b|campeggio|resort|guida turistica/i,
    hooks: ["«{problem}». Guarda dove staresti davvero.", "Se sei {target}, questa è la vista che ti aspetta.", "Ti faccio fare il giro di {product}."],
    intro: ["Sono qui in struttura e ti racconto {product}.", "Ti porto con me: {product}."],
    proof: [{ say: "Ecco {benefit}.", show: "Camera, spazi comuni e dintorni ripresi come li trova un ospite" }, { say: "Qui puoi {desire}.", show: "Attività o esperienza reale, con persone che accettano di comparire" }],
    objection: ["Per date e disponibilità scrivici direttamente."],
    b_roll: ["Ingresso della struttura", "Colazione", "Panorama"]
  }
];

export const genericUgcPlaybook: UgcPlaybook = {
  id: "generico",
  label: "Generico",
  match: /$^/,
  hooks: ["«{problem}». Te lo racconto in pochi secondi.", "Se sei {target}, ascolta questa cosa su {product}.", "Ti mostro {product}: vedi tu se fa per te."],
  intro: ["Ti presento {product}.", "Ti faccio vedere come funziona {product}."],
  proof: [{ say: "Ti mostro un esempio concreto: {benefit}.", show: "Il prodotto o servizio in uso reale, ripreso da vicino" }, { say: "Il risultato che cerchi è {desire}.", show: "Il risultato mostrato con materiale proprio" }],
  objection: ["Se hai dubbi, scrivici: rispondiamo noi."],
  b_roll: ["Dettaglio del prodotto", "Persona che lo usa", "Schermata o ambiente di lavoro"]
};

export function detectUgcPlaybook(...fields: string[]): UgcPlaybook {
  const weights = [3, 3, 1, 1, 1, 1];
  let best = genericUgcPlaybook;
  let bestScore = 0;
  for (const playbook of ugcPlaybooks) {
    const re = new RegExp(playbook.match.source, "gi");
    const score = fields.reduce((sum, field, i) => sum + (weights[i] ?? 1) * (field.match(re)?.length ?? 0), 0);
    if (score > bestScore) {
      best = playbook;
      bestScore = score;
    }
  }
  return best;
}

export function fillUgc(template: string, d: Record<string, string>) {
  const out = template.replace(/\{(\w+)\}/g, (_, k: string) => d[k] ?? "");
  return out.charAt(0).toLocaleUpperCase("it-IT") + out.slice(1);
}
