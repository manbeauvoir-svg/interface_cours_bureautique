/*
  L'ÉDITEUR VISUEL du back office : cours, quiz, jeux et accueil en champs simples, sans code.
  1. Il lit les données écrites dans les pages (listes et fiches JavaScript) et les textes HTML.
  2. Il affiche un champ par texte.
  3. Il réécrit seulement ce qui a changé : tout le reste est recopié à l'identique.
  Utilisé par modifier.js, qui s'occupe de la connexion et de l'enregistrement.
*/
const Editeur = (() => {
  /* ---------- 1. Lire les données d'une page ---------- */
  function blanc(s, i) {
    for (;;) {
      while (/\s/.test(s[i] || "")) i++;
      if (s.startsWith("//", i)) { const f = s.indexOf("\n", i); i = f < 0 ? s.length : f; }
      else if (s.startsWith("/*", i)) { const f = s.indexOf("*/", i + 2); if (f < 0) throw new Error("commentaire"); i = f + 2; }
      else return i;
    }
  }
  function finTexte(s, i) {
    const q = s[i++];
    for (; i < s.length; i++) {
      if (s[i] === "\\") i++;
      else if (s[i] === q) return i + 1;
      else if (q === "`" && s[i] === "$" && s[i + 1] === "{") i = finExpr(s, i + 2);
    }
    throw new Error("texte non fermé");
  }
  // Avance jusqu'à la virgule ou la fermeture qui termine une expression.
  function finExpr(s, i) {
    let prof = 0, avant = "(";
    for (; i < s.length; i++) {
      const c = s[i];
      if (c === '"' || c === "'" || c === "`") { i = finTexte(s, i) - 1; avant = c; continue; }
      if (c === "/" && (s[i + 1] === "/" || s[i + 1] === "*")) { i = blanc(s, i) - 1; continue; }
      if (c === "/" && /[(,=:[!&|?{;>]/.test(avant)) {
        for (let classe = false, j = i + 1; j < s.length; j++) {
          if (s[j] === "\\") j++;
          else if (s[j] === "[") classe = true;
          else if (s[j] === "]") classe = false;
          else if (s[j] === "/" && !classe) { i = j; break; }
        }
        avant = "/"; continue;
      }
      if ("([{".includes(c)) prof++;
      else if (")]}".includes(c)) { if (!prof) return i; prof--; }
      else if (prof === 0 && (c === "," || c === ";")) return i;
      if (!/\s/.test(c)) avant = c;
    }
    throw new Error("expression non fermée");
  }
  const valeurTexte = brut => new Function("return " + brut)();

  function lireValeur(s, i) {
    const a = blanc(s, i), c = s[a];
    const fini = b => { const k = blanc(s, b); return k >= s.length || ",]});".includes(s[k]); };
    if (c === "[" || c === "{") {
      const n = { t: c === "[" ? "arr" : "obj", src: s, a, items: [], pied: "", virgule: false };
      const ferme = c === "[" ? "]" : "}";
      let p = a + 1;
      for (;;) {
        const d = blanc(s, p);
        if (s[d] === ferme) { n.pied = s.slice(p, d); n.virgule = n.items.length > 0; n.b = d + 1; break; }
        const it = { lead: s.slice(p, d) };
        let v = d;
        if (n.t === "obj") {
          if (s.startsWith("...", d)) it.cle = null;
          else {
            const m = /^(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[\p{L}_$][\p{L}\p{N}_$]*|\d+)/u.exec(s.slice(d, d + 200));
            if (!m) throw new Error("nom de champ");
            const k = blanc(s, d + m[0].length);
            if (s[k] !== ":") it.cle = null;   // raccourci ou fonction : conservé tel quel
            else { it.cle = /^["']/.test(m[0]) ? valeurTexte(m[0]) : m[0]; it.tete = s.slice(d, k + 1); v = k + 1; }
          }
        }
        const debutV = blanc(s, v);
        it.avant = n.t === "obj" && it.cle !== null ? s.slice(v, debutV) : "";
        it.n = n.t === "obj" && it.cle === null ? { t: "code", src: s, a: d, b: finExpr(s, d) } : lireValeur(s, debutV);
        n.items.push(it);
        const e = blanc(s, it.n.b);
        if (s[e] === ",") { it.tail = s.slice(it.n.b, e); p = e + 1; }
        else if (s[e] === ferme) { n.pied = s.slice(it.n.b, e); n.b = e + 1; break; }
        else throw new Error("liste");
      }
      if (!fini(n.b)) return { t: "code", src: s, a, b: finExpr(s, a) };
      n.items.forEach(it => { it.n.parent = n; });
      n.origine = n.items.slice();
      return n;
    }
    if (c === '"' || c === "'" || c === "`") {
      const b = finTexte(s, a), brut = s.slice(a, b);
      if (fini(b) && !(c === "`" && /(^|[^\\])\$\{/.test(brut))) { const v = valeurTexte(brut); return { t: "str", src: s, a, b, q: c, v, v0: v }; }
    } else {
      const m = /^(?:-?\d+(?:\.\d+)?|true\b|false\b|null\b)/.exec(s.slice(a, a + 30));
      if (m && fini(a + m[0].length)) { const v = JSON.parse(m[0]); return { t: "val", src: s, a, b: a + m[0].length, v, v0: v }; }
    }
    return { t: "code", src: s, a, b: finExpr(s, a) };
  }
  const creer = v => lireValeur(JSON.stringify(v), 0);

  /* ---------- 2. Réécrire ---------- */
  function citer(v, q) {
    let t = JSON.stringify(v).slice(1, -1).replace(/<\/script/gi, m => "<\\" + m.slice(1));
    if (q === "'") t = t.replace(/\\"/g, '"').replace(/'/g, "\\'");
    else if (q === "`") t = t.replace(/\\"/g, '"').replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
    return q + t + q;
  }
  const inchange = n => n.origine.length === n.items.length && n.origine.every((x, i) => x === n.items[i]);
  function ecrire(n) {
    if (n.t === "code") return n.src.slice(n.a, n.b);
    if (n.t === "str") return n.v === n.v0 ? n.src.slice(n.a, n.b) : citer(n.v, n.q);
    if (n.t === "val") return n.v === n.v0 ? n.src.slice(n.a, n.b) : JSON.stringify(n.v);
    const o = n.origine;
    if (inchange(n)) {
      let r = "", p = n.a;
      for (const it of o) { r += n.src.slice(p, it.n.a) + ecrire(it.n); p = it.n.b; }
      return r + n.src.slice(p, n.b);
    }
    // La liste a changé d'ordre ou de longueur : chaque élément garde son retrait et ses commentaires.
    const modele = (o[1] || o[0] || { lead: "" }).lead.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, "").replace(/(\r?\n)\s*\r?\n/g, "$1");
    const corps = n.items.map((it, i) =>
      (it.lead === undefined ? modele : it === o[0] && i ? modele || it.lead : it.lead)
      + (it.tete ? it.tete + it.avant : it.cle != null && n.t === "obj" ? JSON.stringify(it.cle) + ": " : "")
      + ecrire(it.n) + (it.tail || "")).join(",");
    return n.src[n.a] + corps + (n.virgule && n.items.length ? "," : "") + n.pied + n.src[n.b - 1];
  }
  function valeur(n) {
    if (n.t === "arr") return n.items.map(it => valeur(it.n));
    if (n.t === "obj") return Object.fromEntries(n.items.map((it, i) => [it.cle == null ? "\u0000" + i : it.cle, valeur(it.n)]));
    return n.t === "code" ? { code: n.src.slice(n.a, n.b).trim() } : n.v;
  }
  const champ = (n, cle) => { const it = n && n.t === "obj" && n.items.find(x => x.cle === cle); return it ? it.n : null; };
  function parcourir(n, f) { f(n); if (n.items) n.items.forEach(it => parcourir(it.n, f)); }
  function copier(n, vider, cle) {
    const c = { ...n };
    delete c.open; delete c.vue;
    if (c.items) {
      c.items = n.items.map(it => { const x = { ...it, n: copier(it.n, vider, it.cle || cle) }; x.n.parent = c; return x; });
      // La copie sait quels éléments elle avait au départ : elle se réécrit bien même après un ajout.
      c.origine = n.origine.map(x => { const i = n.items.indexOf(x); return i < 0 ? { ...x } : c.items[i]; });
    } else if (vider && c.t === "str" && !TECH.has(cle)) c.v = "";
    return c;
  }

  /* ---------- Trouver les données et les textes d'un fichier ---------- */
  const humain = t => /\p{L}{2}/u.test(t.replace(/<[^>]*>/g, "")) && !/^\s*<svg|^[#.][\w-]+$|^data:|^https?:\/\/\S+$/.test(t);
  const phrase = t => humain(t) && /[\s'’]|[À-ÿ]/.test(t.trim());
  function donnees(code, decalage, chemin) {
    // diagrammes.js range ses données dans un « return { … } ».
    const diagrammes = /diagrammes\.js$/.test(chemin);
    const r = [], re = diagrammes ? /\breturn\s*(?=\{\s*\n)/g : /(?:\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=|\b(Livret\.demarrer)\(|[,;]\s*([A-Za-z_$][\w$]*)\s*=)\s*(?=[[{])/g;
    let m;
    while ((m = re.exec(code))) {
      let n;
      try { n = lireValeur(code, m.index + m[0].length); } catch { continue; }
      if (!n.items) continue;
      const nom = diagrammes ? "DIAGRAMMES" : m[1] || (m[2] ? "PAGE_LIVRET" : m[3]);
      let oui = nom in LISTES;
      parcourir(n, x => { if (x.t === "str" && phrase(x.v)) oui = true; });
      if (!oui) continue;
      r.push({ nom, n, a: n.a + decalage, b: n.b + decalage });
      re.lastIndex = n.b;
    }
    return r;
  }
  const EN_LIGNE = /^(strong|em|b|i|code|a|br|span|small|kbd|sup|sub|u|mark)$/i;
  function textesHtml(html) {
    const r = [], re = /<!--[\s\S]*?-->|<(script|style|svg|head|textarea)\b[\s\S]*?<\/\1\s*>|<(\/?)([a-zA-Z][\w-]*)(?:"[^"]*"|'[^']*'|[^>"'])*>|<![^>]*>/gi;
    let debut = 0, balise = "", m, inl = [];
    const ajoute = (a, b) => {
      let t = html.slice(a, b);
      a += t.length - t.trimStart().length; t = t.trim();
      if (t && humain(t)) r.push({ a, b: a + t.length, v: t, v0: t, balise });
    };
    const ferme = fin => {
      let solde = 0, ok = true;
      for (const x of inl) if (!/^br$/i.test(x.nom)) { solde += x.f ? -1 : 1; if (solde < 0) ok = false; }
      if (ok && !solde) ajoute(debut, fin);
      else { let p = debut; for (const x of inl) { ajoute(p, x.a); p = x.b; } ajoute(p, fin); }
      inl = [];
    };
    while ((m = re.exec(html))) {
      if (m[3] && EN_LIGNE.test(m[3])) { inl.push({ a: m.index, b: re.lastIndex, nom: m[3], f: !!m[2] }); continue; }
      ferme(m.index); debut = re.lastIndex;
      if (m[3] && !m[2]) balise = m[3].toLowerCase();
    }
    ferme(html.length);
    return r;
  }
  function lire(texte, chemin) {
    const doc = { texte, chemin, data: [], html: [] };
    if (/\.js$/.test(chemin)) doc.data = donnees(texte, 0, chemin);
    else {
      const re = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi; let m;
      while ((m = re.exec(texte))) if (!/\bsrc\s*=/.test(m[1])) doc.data.push(...donnees(m[2], m.index + m[0].indexOf(">") + 1, chemin));
      doc.html = textesHtml(texte);
    }
    return doc;
  }
  function composer(doc) {
    const morceaux = [...doc.data.map(d => ({ a: d.a, b: d.b, t: ecrire(d.n) })), ...doc.html.filter(h => h.v !== h.v0).map(h => ({ a: h.a, b: h.b, t: h.v }))].sort((x, y) => y.a - x.a);
    let t = doc.texte;
    for (const x of morceaux) t = t.slice(0, x.a) + x.t + t.slice(x.b);
    return t;
  }
  // Après réécriture, on relit : les données doivent être exactement celles des champs.
  function controler(doc, texte) {
    const relu = lire(texte, doc.chemin);
    return relu.data.length === doc.data.length && relu.data.every((d, i) => JSON.stringify(valeur(d.n)) === JSON.stringify(valeur(doc.data[i].n)));
  }
  // Une balise de mise en forme effacée à moitié (<strong> sans </strong>) : on la signale avant d'enregistrer.
  function balisesCassees(doc) {
    const r = [], bon = v => ["strong", "em", "b", "i", "u", "span", "a", "code"].every(b => (v.match(new RegExp("<" + b + "(?=[\\s>])", "gi")) || []).length === (v.match(new RegExp("</" + b + "\\s*>", "gi")) || []).length);
    const voir = (v, v0) => { if (v !== v0 && !bon(v) && bon(v0)) r.push(sansBalises(v).slice(0, 80)); };
    doc.data.forEach(d => parcourir(d.n, n => n.t === "str" && voir(n.v, n.v0)));
    doc.html.forEach(h => voir(h.v, h.v0));
    return r;
  }

  /* ---------- 3. Les noms affichés ---------- */
  const TECH = new Set(["id", "fichier", "couleur", "pale", "img", "i", "v", "va", "cours", "icone", "rubrique", "groupe", "theme", "progressif", "depart", "jeu", "etiquette", "suite", "etape", "sim", "interactif", "num", "niveau", "sections", "pack", "horsParcours", "cls", "cle", "html"]);
  const NOMS = {
    titre: "Titre", t: "Titre", resume: "Résumé sous le titre", accroche: "Phrase d'accroche", icone: "Icône (emoji)", etapes: "Les étapes", ecrans: "Les écrans", b: "Le contenu de l'écran", parties: "Les grandes parties", intro: "Introduction",
    q: "Question", r: "Réponses", e: "Explication", v: "Notion à revoir", va: "Écran du cours à revoir", questions: "Les questions", quiz: "Les questions", description: "Description", rubrique: "Rubrique", groupe: "Sous-titre dans la rubrique", theme: "Thème", fichier: "Page ou fichier", sections: "Réservé à ces sections (vide = tout le monde)",
    p: "Texte", h: "Sous-titre", liste: "Liste à puces", astuce: "Astuce", attention: "Attention", retenir: "À retenir", note: "Note", img: "Image", alt: "Description de l'image (pour les lecteurs d'écran)", leg: "Légende", cartes: "Cartes à retourner", onglets: "Onglets", pas: "Étapes pas à pas", table: "Tableau", tete: "En-têtes de colonnes", lignes: "Lignes",
    qqc: "Quoi / Pourquoi / Comment", quoi: "Quoi ?", pourquoi: "Pourquoi ?", comment: "Comment ?", trier: "Jeu de tri", bacs: "Les cases", items: "Les cartes", consigne: "Consigne", associer: "Jeu de paires", ordre: "Remettre dans l'ordre (écrire dans le bon ordre)", activite: "Lien vers une page du site", video: "Lien vers une vidéo", url: "Adresse (lien)", texte: "Texte", revele: "Bouton qui révèle", bouton: "Texte du bouton", contenu: "Contenu",
    exo: "Exercice", fiche: "Fiche à télécharger", sim: "Simulateur", interactif: "Animation", defi: "Défi", taches: "Étapes à cocher", solution: "Solution", notions: "Les notions (conseils après un quiz)", jeu: "Jeu conseillé", suite: "Page suivante", cours: "Cours lié", etiquette: "Étiquette", couleur: "Couleur", pale: "Couleur claire", depart: "Quiz de départ", revoir: "Écran du cours à revoir", m: "Mot", i: "Indice ou icône", ou: "Où le trouver", mots: "Les mots", niveau: "Niveau", lettre: "Lettre", bravo: "Message de réussite", gros: "Version en gros caractères", groupes: "Les sous-titres", zones: "Les zones numérotées", html: "Le dessin (code, à ne pas toucher)", nom: "Nom", mot: "Mot", indice: "Indice", indices: "Les indices", reponse: "Réponse", aide: "Aide"
  };
  const LISTES = { PAGE_LIVRET: "📖 Le contenu de la page", ACTIVITES: "🧩 Les pages du site (tuiles de l'accueil)", RUBRIQUES: "🗂️ Les rubriques de l'accueil", SECTIONS: "🎯 Les sections", BANQUE: "📝 Les questions (évaluations et quiz express)", INTRUS: "🕵️ Trouve l'intrus", VRAI_FAUX: "✅ Vrai ou faux", MOTS_MELES: "🔠 Mots mêlés (en majuscules, sans accent, 12 lettres maximum)", QUESTIONS: "❓ Les questions", DICTEES: "✍️ Les dictées", GRILLES: "🔤 Les grilles", MOTS: "🔤 Les mots", DEVINETTES: "💡 Les devinettes", DIAGRAMMES: "🏷️ Les diagrammes", LEXIQUE: "📖 Le lexique", RACCOURCIS: "⌨️ Les raccourcis", DATA: "🎀 Les onglets du ruban", PAIRES: "🔗 Les paires (extension et nom de l'icône)", QUIZ: "❓ Les questions" };
  const COLONNES = { items: ["La carte", "La bonne case", "Explication"], cartes: ["Recto", "Verso", "Réglages"], onglets: ["Nom de l'onglet", "Contenu"], associer: ["À gauche", "À droite"], INTRUS: ["Les 4 propositions", "L'intrus", "Explication"], VRAI_FAUX: ["Affirmation", "C'est vrai ?", "Explication"], zones: ["N°", "Position depuis la gauche (%)", "Position depuis le haut (%)", "La bonne étiquette", "Aide après la correction"] };
  const AUTRE = { etapes: "une étape", ecrans: "un écran", quiz: "une question", questions: "une question", r: "une réponse", items: "une carte", cartes: "une carte", liste: "une ligne", pas: "une étape", ordre: "une étape", associer: "une paire", onglets: "un onglet", ACTIVITES: "une tuile", bacs: "une case", taches: "une étape", parties: "une partie", sections: "une section" };
  const QUESTION = { q: "", r: ["", "", ""], e: "" };
  const MODELES = { quiz: QUESTION, questions: { ...QUESTION, revoir: "" }, ecrans: { t: "", b: [{ p: "" }] }, etapes: { titre: "", icone: "📘", resume: "", ecrans: [{ t: "", b: [{ p: "" }] }] } };
  const BLOCS = [
    ["📝 Texte", { p: "" }], ["🔹 Sous-titre", { h: "" }], ["• Liste à puces", { liste: ["", ""] }], ["🔢 Étapes pas à pas", { pas: ["", ""] }],
    ["💡 Astuce", { astuce: "" }], ["⚠️ Attention", { attention: "" }], ["📌 À retenir", { retenir: "" }], ["🗒️ Note", { note: "" }],
    ["🖼️ Image", { img: "", alt: "", leg: "" }], ["▦ Tableau", { table: { tete: ["", ""], lignes: [["", ""]] } }], ["🃏 Cartes à retourner", { cartes: [["", ""], ["", ""]] }], ["🗂️ Onglets", { onglets: [["", ""], ["", ""]] }],
    ["❓ Quiz", { titre: "", quiz: [QUESTION] }], ["🧺 Jeu de tri", { trier: { titre: "", consigne: "Lisez la carte, puis cliquez sur la bonne case.", bacs: ["", ""], items: [["", 0, ""]] } }], ["🔗 Jeu de paires", { titre: "", associer: [["", ""], ["", ""]] }], ["↕️ Remettre dans l'ordre", { titre: "", consigne: "", ordre: ["", "", ""] }],
    ["🛠️ Exercice à faire dans un logiciel", { exo: "" }], ["🎯 Lien vers une page du site", { activite: { fichier: "", titre: "", texte: "", icone: "🎯" } }], ["🎬 Lien vers une vidéo", { video: { url: "https://", titre: "" } }]
  ];
  const ACCESSOIRES = ["titre", "consigne", "alt", "leg"];
  function nomBloc(n) {
    for (const it of n.items) {
      const b = !ACCESSOIRES.includes(it.cle) && BLOCS.find(([, m]) => it.cle in m);
      if (b) return b[0];
    }
    const c = n.items.find(it => NOMS[it.cle] && !ACCESSOIRES.includes(it.cle));
    return c ? NOMS[c.cle] : "";
  }
  const sansBalises = t => String(t).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  function apercuTexte(n) {
    const titre = ["titre", "t", "q", "nom", "m", "mot"].map(k => champ(n, k)).find(x => x && x.t === "str" && x.v);
    let r = titre ? titre.v : "";
    if (!r) parcourir(n, x => { if (!r && x.t === "str" && humain(x.v)) r = x.v; });
    r = sansBalises(r);
    return r.length > 90 ? r.slice(0, 88) + "…" : r;
  }

  /* ---------- 4. L'affichage ---------- */
  // O : ce que modifier.js prête (el, change, etat, exos, activites, rubriques, adresseImage, envoyerImage)
  function afficher(doc, zone, O, filtre) {
    const { el } = O;
    let dernier = null;   // le champ en cours, pour les boutons Gras, Italique…
    const racine = el("div", { class: "ed" });

    function champTexte(get, set) {
      const v = get(), long = v.length > 60 || /\n|</.test(v);
      const c = long ? el("textarea", { rows: Math.min(10, Math.max(2, Math.ceil(v.length / 85) + (v.match(/\n/g) || []).length)) }) : el("input", { type: "text" });
      c.value = v; c.spellcheck = true; c.lang = "fr";
      c.addEventListener("input", () => { set(c.value); O.change(); });
      c.addEventListener("focus", () => { dernier = c; });
      return c;
    }
    function entourer(a, b) {
      const c = dernier;
      if (!c || !c.isConnected) return O.etat("Cliquez d'abord dans un texte, sélectionnez des mots, puis utilisez ce bouton.", "ko");
      const i = c.selectionStart, j = c.selectionEnd;
      c.setRangeText(a + c.value.slice(i, j) + b, i, j, "select");
      c.dispatchEvent(new Event("input"));
      c.focus();
    }
    const bouton = (texte, a, b, aide) => el("button", { class: "btn petit", type: "button", title: aide || "", onmousedown: e => e.preventDefault(), onclick: () => entourer(a, b) }, texte);
    const barre = el("div", { class: "ed-barre" },
      el("strong", {}, "Mise en forme :"),
      bouton("Gras", "<strong>", "</strong>"), bouton("Italique", "<em>", "</em>"), bouton("Retour à la ligne", "<br>", ""),
      doc.data.some(d => d.nom === "PAGE_LIVRET") ? bouton("Touche du clavier", "{", "}", "{Ctrl+S} s'affiche comme des touches de clavier") : null,
      el("span", { class: "aide" }, "Sélectionnez des mots dans un texte, puis cliquez."));

    function choix(options, n) {
      const s = el("select", { onchange: () => { n.v = s.value; O.change(); } });
      if (!options.some(([v]) => v === n.v)) s.append(el("option", { value: n.v }, n.v || "(à choisir)"));
      s.append(...options.map(([v, t]) => el("option", { value: v }, t)));
      s.value = n.v;
      return s;
    }
    // Un numéro qui désigne un élément d'une liste voisine (la bonne case, l'intrus) : on montre son nom.
    function choixNumero(n, voisins) {
      const s = el("select", { onchange: () => { n.v = Number(s.value); O.change(); } });
      const remplir = () => { s.replaceChildren(...voisins.items.map((it, i) => el("option", { value: i }, (i + 1) + ". " + sansBalises(it.n.v || "")))); s.value = n.v; };
      remplir();
      s.addEventListener("focus", remplir);
      return s;
    }
    function feuille(n, cle, ctx) {
      if (n.t === "code") return el("p", { class: "aide" }, "⚙️ Élément programmé, conservé tel quel.");
      if (n.t === "val") {
        if (typeof n.v === "boolean") { const c = el("input", { type: "checkbox", onchange: () => { n.v = c.checked; O.change(); } }); c.checked = n.v; return el("label", { class: "case" }, c, " Oui"); }
        if (ctx.numero && cle === "#1") return choixNumero(n, ctx.numero);
        const c = el("input", { type: "number", step: "any", oninput: () => { if (c.value !== "") { n.v = Number(c.value); O.change(); } } });
        c.value = n.v === null ? "" : n.v;
        return c;
      }
      if (cle === "exo") return choix(O.exos, n);
      if (cle === "fichier" && ctx.nom !== "ACTIVITES" && (!n.v || O.activites.some(([v]) => v === n.v))) return choix(O.activites, n);
      if (cle === "rubrique") return choix(O.rubriques, n);
      if ((cle === "couleur" || cle === "pale") && /^#[0-9a-f]{6}$/i.test(n.v)) { const c = el("input", { type: "color", oninput: () => { n.v = c.value; O.change(); } }); c.value = n.v; return c; }
      if (cle === "img") {
        const vue = el("img", { class: "ed-img", alt: "" }), nom = el("small", {}, n.v);
        const montre = () => { vue.hidden = !n.v; nom.textContent = n.v; if (n.v) vue.src = O.adresseImage(n.v); };
        montre();
        return el("div", { class: "ligne" }, vue, el("button", { class: "btn petit", type: "button", onclick: async () => { const x = await O.envoyerImage(); if (x) { n.v = x; montre(); O.change(); } } }, n.v ? "🔁 Changer l'image" : "⬆ Choisir l'image"), nom);
      }
      return champTexte(() => n.v, v => { n.v = v; });
    }

    function ajouterMenu(n, cle, refaire) {
      const pousse = x => { x.parent = n; x.open = true; n.items.push({ n: x }); O.change(); refaire(x); };
      if (cle === "b") {
        const s = el("select", { class: "ed-ajout", "aria-label": "Ajouter un bloc" }, el("option", { value: "" }, "➕ Ajouter un bloc…"), BLOCS.map(([t], i) => el("option", { value: i }, t)));
        s.addEventListener("change", () => { if (s.value !== "") pousse(creer(BLOCS[s.value][1])); });
        return s;
      }
      return el("button", { class: "btn petit", type: "button", onclick: () => {
        const der = n.items.length ? n.items[n.items.length - 1].n : null;
        pousse(MODELES[cle] && (!der || der.t === "obj") ? creer(MODELES[cle]) : der && der.t !== "code" ? copier(der, true, cle) : creer(""));
      } }, "➕ Ajouter " + (AUTRE[cle] || "un élément"));
    }
    function outilsItem(n, i, refaire) {
      const bouge = d => () => { const j = i + d; [n.items[i], n.items[j]] = [n.items[j], n.items[i]]; O.change(); refaire(); };
      const b = (t, titre, f, off) => { const x = el("button", { type: "button", title: titre, "aria-label": titre, onclick: e => { e.preventDefault(); e.stopPropagation(); f(); } }, t); x.disabled = !!off; return x; };
      return el("span", { class: "ed-outils" },
        b("↑", "Monter", bouge(-1), i === 0), b("↓", "Descendre", bouge(1), i === n.items.length - 1),
        b("⧉", "Dupliquer", () => { const c = copier(n.items[i].n); c.parent = n; n.items.splice(i + 1, 0, { n: c }); O.change(); refaire(c); }),
        b("✕", "Supprimer", () => { if (n.items[i].n.items && !confirm("Supprimer « " + (apercuTexte(n.items[i].n) || "cet élément") + " » ?")) return; n.items.splice(i, 1); O.change(); refaire(); }));
    }

    function liste(n, cle, ctx) {
      const boite = el("div", { class: "ed-liste" });
      const refaire = neuf => {
        dessine();
        if (neuf && neuf.vue) { neuf.vue.scrollIntoView({ block: "center" }); const c = neuf.vue.querySelector("input,textarea"); if (c) c.focus({ preventScroll: true }); }
      };
      const cols = (cle === "items" && !ctx.numero) || (cle === "zones" && ctx.nom !== "DIAGRAMMES") ? null : COLONNES[cle];
      const enLigne = x => x.t === "arr" && x.items.length && x.items.length < 6 && x.items.every(y => !y.n.items || cols) && !x.items.some(y => y.n.t === "obj" && y.n.items.length > 4);
      function dessine() {
        boite.replaceChildren(...n.items.map((it, i) => {
          const x = it.n;
          let vue;
          if (!x.items) {
            const bonne = cle === "r" && ctx.quiz;
            vue = el("div", { class: "ed-rang" + (bonne && i === 0 ? " bonne" : "") }, bonne ? el("small", {}, i === 0 ? "✅ Bonne réponse" : "❌ Mauvaise réponse") : null, feuille(x, cle, ctx), outilsItem(n, i, refaire));
          } else if (enLigne(x)) {
            // Une ligne à colonnes : recto / verso, gauche / droite…
            const c2 = { ...ctx, fixe: true, numero: cle === "INTRUS" ? x.items[0].n : ctx.numero };
            vue = el("div", { class: "ed-rang" }, el("div", { class: "ed-cols" }, x.items.map((y, k) => el("div", {}, el("small", {}, cols && cols[k] || "Colonne " + (k + 1)), noeud(y.n, "#" + k, c2)))), outilsItem(n, i, refaire));
          } else {
            const corps = el("div", { class: "ed-corps" }), tete = el("span", { class: "ed-nom" });
            const nomme = () => { const type = cle === "b" && x.t === "obj" ? nomBloc(x) : ""; tete.textContent = [type, apercuTexte(x) || (type ? "" : "(vide)")].filter(Boolean).join(" — "); };
            const remplir = () => { if (!corps.firstChild) corps.append(noeud(x, cle + "[]", ctx)); };
            nomme();
            vue = el("details", { class: "ed-item" }, el("summary", {}, el("b", {}, i + 1 + "."), tete, outilsItem(n, i, refaire)), corps);
            if (x.open === undefined && n.items.length === 1) x.open = true;
            if (x.open) { vue.open = true; remplir(); }
            vue.addEventListener("toggle", e => { x.open = e.target.open; if (x.open) remplir(); else nomme(); });
          }
          x.vue = vue;
          return vue;
        }), ...(ctx.fixe ? [] : [ajouterMenu(n, cle, refaire)]));
      }
      dessine();
      return boite;
    }
    function fiche(n, ctx) {
      const simples = [], reglages = [], c2 = { ...ctx, fixe: false };
      if (champ(n, "bacs")) c2.numero = champ(n, "bacs");
      c2.quiz = !!(champ(n, "q") && champ(n, "r") && ["PAGE_LIVRET", "BANQUE"].includes(ctx.nom)) || ctx.quiz;
      for (const it of n.items) {
        const cle = it.cle || "";
        const bloc = el("div", { class: "ed-champ" }, el("div", { class: "ed-label" }, NOMS[cle] || cle || "Élément programmé"), noeud(it.n, cle, c2));
        const accueil = ctx.nom === "ACTIVITES" && ["icone", "rubrique", "groupe", "sections"].includes(cle);
        const visible = cle !== "notions" && (!TECH.has(cle) || cle === "img" || accueil || (cle === "fichier" && ctx.nom !== "ACTIVITES" && ctx.nom !== "BANQUE"));
        (visible ? simples : reglages).push(bloc);
      }
      return el("div", {}, simples, reglages.length ? el("details", { class: "ed-reglages" }, el("summary", {}, "Réglages"), reglages) : null);
    }
    function tableau(n, ctx) {   // { tete: [...], lignes: [[...]] } : on ajoute une colonne partout à la fois
      const tete = champ(n, "tete"), lignes = champ(n, "lignes"), boite = el("div", { class: "ed-table" });
      const pousse = (l, v) => { const x = creer(v); x.parent = l; l.items.push({ n: x }); };
      const rangs = () => lignes.items.filter(l => l.n.t === "arr").map(l => l.n);
      const dessine = () => {
        const nb = tete.items.length;
        const cellule = (l, k, b) => el(b, {}, l.items[k] ? noeud(l.items[k].n, "", ctx) : "");
        const agir = f => () => { f(); O.change(); dessine(); };
        const b = (t, f, cls = "") => el("button", { class: "btn petit" + cls, type: "button", onclick: f }, t);
        boite.replaceChildren(el("table", {},
          el("tr", {}, tete.items.map((_, k) => cellule(tete, k, "th")), el("td")),
          lignes.items.map((l, i) => el("tr", {}, l.n.t === "arr" ? tete.items.map((_, k) => cellule(l.n, k, "td")) : el("td", {}, "⚙️"), el("td", {}, outilsItem(lignes, i, dessine))))),
        el("div", { class: "ligne" },
          b("➕ Ajouter une ligne", agir(() => pousse(lignes, Array(nb).fill("")))),
          b("➕ Ajouter une colonne", agir(() => { pousse(tete, ""); rangs().forEach(l => pousse(l, "")); })),
          nb > 1 ? b("✕ Supprimer la dernière colonne", () => { if (confirm("Supprimer la dernière colonne ?")) agir(() => { tete.items.pop(); rangs().forEach(l => l.items.length >= nb && l.items.pop()); })(); }, " danger") : null));
      };
      dessine();
      return boite;
    }
    function noeud(n, cle, ctx) {
      if (!n.items) { const f = feuille(n, cle, ctx); n.vue = f; return f; }
      if (n.t === "arr") return liste(n, cle, ctx);
      const te = champ(n, "tete"), li = champ(n, "lignes");
      if (te && li && te.t === "arr" && li.t === "arr" && n.items.length === 2) return tableau(n, ctx);
      // Un dictionnaire (thème → liste) : une section par nom.
      if (n.items.length && n.items.every(it => it.cle && it.n.items && !NOMS[it.cle])) return el("div", { class: "ed-liste" }, n.items.map(it => {
        const corps = el("div", { class: "ed-corps" });
        const remplir = () => { if (!corps.firstChild) corps.append(noeud(it.n, COLONNES[ctx.nom] ? ctx.nom : cle, ctx)); };
        const d = el("details", { class: "ed-item" }, el("summary", {}, el("span", { class: "ed-nom" }, it.cle + (it.n.t === "arr" ? ` (${it.n.items.length})` : " — " + apercuTexte(it.n)))), corps);
        if (it.n.open) { d.open = true; remplir(); }
        d.addEventListener("toggle", () => { it.n.open = d.open; if (d.open) remplir(); });
        return d;
      }));
      return fiche(n, ctx);
    }

    const BALISES = { h1: "Titre", h2: "Titre", h3: "Sous-titre", h4: "Sous-titre", li: "Élément de liste", button: "Bouton", td: "Case", th: "En-tête", summary: "Titre à déplier", label: "Étiquette", option: "Choix" };
    function dessiner() {
      racine.replaceChildren(barre);
      for (const d of doc.data) {
        let n = d.n;
        if (filtre && filtre.nom !== d.nom) continue;
        if (filtre && filtre.theme) {
          const t = n.t === "obj" ? champ(n, filtre.theme) : (n.items.find(it => champ(it.n, "id") && champ(it.n, "id").v === filtre.theme) || {}).n;
          if (t) n = t;
        }
        const ouvert = !!filtre || doc.data.length === 1 || d.nom === "PAGE_LIVRET" || d.nom === "ACTIVITES" || d.n.open;
        const corps = el("div", { class: "ed-corps" });
        const remplir = () => { if (!corps.firstChild) corps.append(noeud(n, d.nom, { nom: d.nom })); };
        const s = el("details", { class: "ed-section" }, el("summary", {}, LISTES[d.nom] || "📋 Données : " + d.nom), corps);
        if (ouvert) { s.open = true; remplir(); }
        s.addEventListener("toggle", () => { if (s.open) remplir(); });
        racine.append(s);
      }
      if (doc.html.length && !filtre) {
        const s = el("details", { class: "ed-section" }, el("summary", {}, `🔤 Les textes fixes de la page (${doc.html.length})`),
          el("div", { class: "ed-corps" }, doc.html.map(h => h.vue = el("div", { class: "ed-champ" }, el("div", { class: "ed-label" }, BALISES[h.balise] || "Texte"), champTexte(() => h.v, v => { h.v = v; })))));
        s.open = !doc.data.length || !!doc.htmlOuvert;
        racine.append(s);
      }
      if (racine.children.length === 1) racine.append(el("p", {}, "Cette page ne contient pas de texte modifiable ici."));
    }
    dessiner();
    zone.replaceChildren(racine);

    // Retrouver un texte, puis ouvrir les sections qui le contiennent.
    function chercher(q) {
      const bas = q.toLowerCase(), r = [];
      for (const d of doc.data) if (!filtre || filtre.nom === d.nom) parcourir(d.n, n => { if (n.t === "str" && sansBalises(n.v).toLowerCase().includes(bas)) r.push({ texte: sansBalises(n.v), n }); });
      if (!filtre) for (const h of doc.html) if (sansBalises(h.v).toLowerCase().includes(bas)) r.push({ texte: sansBalises(h.v), h });
      return r;
    }
    function montrer(x) {
      if (x.n) for (let p = x.n; p; p = p.parent) p.open = true; else doc.htmlOuvert = true;
      dessiner();
      const v = x.n ? x.n.vue : x.h.vue;
      if (!v || !v.isConnected) return false;
      for (let p = v.parentElement; p; p = p.parentElement) if (p.tagName === "DETAILS") p.open = true;
      v.scrollIntoView({ block: "center" });
      const c = v.matches("input,textarea,select") ? v : v.querySelector("input,textarea,select");
      if (c) { c.focus({ preventScroll: true }); c.classList.add("ed-trouve"); setTimeout(() => c.classList.remove("ed-trouve"), 2500); }
      return true;
    }
    return { chercher, montrer };
  }

  /* ---------- 5. Les évaluations suivent les quiz ---------- */
  // Les évaluations lisent une copie des questions (banque-questions.js) : on y reporte les changements d'un quiz.
  function questionsDe(doc) {
    const r = [];
    doc.data.forEach(d => parcourir(d.n, n => { const q = champ(n, "q"), rep = champ(n, "r"); if (q && q.t === "str" && rep && rep.t === "arr" && rep.items.length && rep.items.every(i => i.n.t === "str")) r.push(n); }));
    return r;
  }
  const texteDe = (n, c) => { const x = champ(n, c); return x && x.t === "str" ? x.v : ""; };
  const simple = n => ({ q: texteDe(n, "q"), r: valeur(champ(n, "r")), e: texteDe(n, "e"), v: texteDe(n, "v") });
  const cleQ = x => x.q + "\u0000" + x.r[0];
  function reporter(texteAvant, texteApres, chemin, texteBanque, cheminBanque) {
    const avant = questionsDe(lire(texteAvant, chemin)).map(simple);
    const docA = lire(texteApres, chemin), apres = questionsDe(docA).map(simple);
    const banque = lire(texteBanque, cheminBanque), B = banque.data.find(d => d.nom === "BANQUE");
    const cours = docA.data.map(d => texteDe(d.n, "cours")).find(Boolean);
    const theme = B && cours && B.n.items.map(it => it.n).find(t => texteDe(t, "cours") === cours);
    if (!theme) return null;
    const liste = champ(theme, "questions");
    const trouver = x => liste.items.findIndex(it => cleQ(simple(it.n)) === cleQ(x));
    const notions = docA.data.map(d => champ(d.n, "notions")).find(Boolean);
    const dansAvant = new Set(avant.map(cleQ)), dansApres = new Set(apres.map(cleQ));
    const partis = avant.filter(x => !dansApres.has(cleQ(x))), nouveaux = [];
    let nb = 0;
    const poser = (n, x) => {
      champ(n, "q").v = x.q;
      if (champ(n, "e")) champ(n, "e").v = x.e;
      if (JSON.stringify(valeur(champ(n, "r"))) !== JSON.stringify(x.r)) { n.items.find(i => i.cle === "r").n = creer(x.r); n.origine = []; }
      nb++;
    };
    for (const y of apres) {
      const cle = cleQ(y);
      if (dansAvant.has(cle)) {   // même question : l'explication ou les mauvaises réponses ont pu changer
        const i = trouver(y);
        if (i >= 0 && !avant.some(a => JSON.stringify(a) === JSON.stringify(y))) poser(liste.items[i].n, y);
        continue;
      }
      // Même question ou mêmes réponses : c'est une correction. Sinon, c'est une nouvelle question.
      const k = partis.findIndex(x => x.q === y.q || (y.r.length > 1 && x.r.slice(1).join("|") === y.r.slice(1).join("|")) || x.r[0] === y.r[0]);
      const i = k < 0 ? -1 : trouver(partis.splice(k, 1)[0]);
      if (i >= 0) poser(liste.items[i].n, y); else if (k < 0) nouveaux.push(y);
    }
    for (const x of partis) { const i = trouver(x); if (i >= 0) { liste.items.splice(i, 1); nb++; } }
    for (const x of nouveaux) if (x.q && x.r.length > 1 && trouver(x) < 0) { liste.items.push({ n: creer({ q: x.q, r: x.r, e: x.e, revoir: texteDe(champ(notions, x.v), "va") }) }); nb++; }
    if (!nb) return null;
    const t = composer(banque);
    if (!controler(banque, t)) throw new Error("Les évaluations n'ont pas pu être mises à jour.");
    return { texte: t, nb };
  }

  // Les textes d'un fichier qui contiennent une phrase.
  function trouver(doc, q) {
    const bas = q.toLowerCase(), r = [], voir = v => { const t = sansBalises(v); if (t.toLowerCase().includes(bas)) r.push(t); };
    doc.data.forEach(d => parcourir(d.n, n => n.t === "str" && voir(n.v)));
    doc.html.forEach(h => voir(h.v));
    return r;
  }

  return { trouver, lire, composer, controler, balisesCassees, afficher, reporter, valeur, champ, creer, parcourir };
})();
if (typeof module !== "undefined") module.exports = Editeur;
