/*
  MODIFIER LE SITE EN LIGNE (back office).
  Tout passe par l'API de GitHub avec la clé personnelle de la formatrice : aucun serveur.
  Chaque enregistrement crée une version dans l'historique du dépôt.
  Sur le PC, METTRE_EN_LIGNE.bat récupère ces modifications avant chaque publication (SYNCHRONISER_EN_LIGNE.ps1).
*/
(() => {
  const DEPOT = "manbeauvoir-svg/interface_cours_bureautique";
  const SITE = "https://manbeauvoir-svg.github.io/interface_cours_bureautique/";
  const BRANCHE = "main";
  const API = "https://api.github.com/repos/" + DEPOT;
  const FICHIER_EXOS = "activites/livret/exercices.js";
  const DOSSIER_FICHIERS = "activites/fichiers/";
  const CLE_STOCKAGE = "cours-bureautique-cle-github";

  const $ = id => document.getElementById(id);
  function el(tag, attrs = {}, ...enfants) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k in e && k !== "list") e[k] = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const c of enfants.flat()) if (c !== null && c !== undefined && c !== false) e.append(c);
    return e;
  }
  const etat = (texte, genre = "") => { const m = $("etat"); m.textContent = texte; m.className = "msg " + genre; };
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const echapRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const taille = n => n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " Mo" : Math.max(1, Math.round(n / 1024)) + " Ko";

  /* ---------- GitHub ---------- */
  let cle = localStorage.getItem(CLE_STOCKAGE) || sessionStorage.getItem(CLE_STOCKAGE) || "";
  let arbre = new Map();          // chemin -> { sha, size }
  const textes = new Map();       // chemin -> texte lu (cache)

  async function gh(chemin, options = {}, brut = false) {
    const r = await fetch(chemin.startsWith("http") ? chemin : API + chemin, {
      ...options, cache: "no-store",
      headers: { Authorization: "Bearer " + cle, Accept: brut ? "application/vnd.github.raw" : "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(options.headers || {}) }
    });
    if (!r.ok) {
      let detail = ""; try { detail = (await r.json()).message || ""; } catch {}
      const err = new Error(
        r.status === 401 ? "La clé GitHub n'est pas valable (ou a expiré)." :
        r.status === 403 || r.status === 404 ? "Accès refusé : la clé doit avoir le droit « Contents : Read and write » sur le dépôt du site." :
        r.status === 409 ? "Ce fichier a été modifié entre-temps. Rechargez-le, puis recommencez." :
        r.status === 422 ? "GitHub a refusé l'enregistrement : " + detail :
        "Erreur GitHub " + r.status + " : " + detail);
      err.status = r.status;
      throw err;
    }
    if (r.status === 204) return null;
    return brut ? new Uint8Array(await r.arrayBuffer()) : r.json();
  }
  async function chargerArbre() {
    const t = await gh(`/git/trees/${BRANCHE}?recursive=1`);
    arbre = new Map(t.tree.filter(x => x.type === "blob").map(x => [x.path, { sha: x.sha, size: x.size }]));
  }
  const versB64 = octets => { let s = ""; for (let i = 0; i < octets.length; i += 0x8000) s += String.fromCharCode.apply(null, octets.subarray(i, i + 0x8000)); return btoa(s); };
  const depuisB64 = b64 => Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0));
  const cheminApi = p => p.split("/").map(encodeURIComponent).join("/");

  async function lireOctets(chemin) {
    const info = arbre.get(chemin);
    if (!info) throw new Error("Fichier introuvable : " + chemin);
    const b = await gh(`/git/blobs/${info.sha}`);
    return depuisB64(b.content);
  }
  async function lireTexte(chemin, frais = false) {
    if (!frais && textes.has(chemin)) return textes.get(chemin);
    const t = new TextDecoder().decode(await lireOctets(chemin));
    textes.set(chemin, t);
    return t;
  }
  async function ecrire(chemin, contenu, message) {
    const octets = typeof contenu === "string" ? new TextEncoder().encode(contenu) : contenu;
    const corps = { message, content: versB64(octets), branch: BRANCHE };
    if (arbre.has(chemin)) corps.sha = arbre.get(chemin).sha;
    const r = await gh(`/contents/${cheminApi(chemin)}`, { method: "PUT", body: JSON.stringify(corps) });
    arbre.set(chemin, { sha: r.content.sha, size: octets.length });
    if (typeof contenu === "string") textes.set(chemin, contenu); else textes.delete(chemin);
    return r;
  }
  async function supprimer(chemin, message) {
    await gh(`/contents/${cheminApi(chemin)}`, { method: "DELETE", body: JSON.stringify({ message, sha: arbre.get(chemin).sha, branch: BRANCHE }) });
    arbre.delete(chemin); textes.delete(chemin);
  }
  // Garde les fins de ligne d'origine (Windows ou non) : le champ de saisie les transforme toujours en \n.
  const memesFinsDeLigne = (nouveau, ancien) => /\r\n/.test(ancien) ? nouveau.replace(/\r?\n/g, "\r\n") : nouveau;

  /* ---------- Rien de personnel dans les fichiers envoyés ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = o => { let c = 0xffffffff; for (let i = 0; i < o.length; i++) c = CRC[(c ^ o[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

  // Word, Excel, PowerPoint : on vide l'auteur, « modifié par », la société et le responsable.
  async function nettoyerOffice(octets) {
    const v = new DataView(octets.buffer, octets.byteOffset, octets.byteLength);
    let fin = -1;
    for (let i = octets.length - 22; i >= Math.max(0, octets.length - 66000); i--) if (v.getUint32(i, true) === 0x06054b50) { fin = i; break; }
    if (fin < 0) return octets;
    const nb = v.getUint16(fin + 10, true);
    let p = v.getUint32(fin + 16, true);
    const morceaux = [], central = [];
    let pos = 0;
    const dec = new TextDecoder(), enc = new TextEncoder();
    for (let k = 0; k < nb; k++) {
      const flags = v.getUint16(p + 8, true) & ~8, methode = v.getUint16(p + 10, true), heure = v.getUint16(p + 12, true), jour = v.getUint16(p + 14, true);
      let crc = v.getUint32(p + 16, true), comp = v.getUint32(p + 20, true), brute = v.getUint32(p + 24, true);
      const ln = v.getUint16(p + 28, true), lx = v.getUint16(p + 30, true), lc = v.getUint16(p + 32, true), local = v.getUint32(p + 42, true);
      const nomOct = octets.slice(p + 46, p + 46 + ln), nom = dec.decode(nomOct);
      const debut = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true);
      let donnees = octets.slice(debut, debut + comp), meth = methode;
      if (/^docProps\/(core|app)\.xml$/.test(nom)) {
        let xml = dec.decode(methode === 0 ? donnees : new Uint8Array(await new Response(new Blob([donnees]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()));
        xml = xml.replace(/(<(dc:creator|cp:lastModifiedBy|Company|Manager)(\s[^>]*)?>)[\s\S]*?(<\/\2>)/g, "$1$4");
        donnees = enc.encode(xml); meth = 0; crc = crc32(donnees); comp = brute = donnees.length;
      }
      const tete = new DataView(new ArrayBuffer(30));
      tete.setUint32(0, 0x04034b50, true); tete.setUint16(4, 20, true); tete.setUint16(6, flags, true); tete.setUint16(8, meth, true);
      tete.setUint16(10, heure, true); tete.setUint16(12, jour, true); tete.setUint32(14, crc, true); tete.setUint32(18, comp, true); tete.setUint32(22, brute, true);
      tete.setUint16(26, ln, true);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, flags, true); c.setUint16(10, meth, true);
      c.setUint16(12, heure, true); c.setUint16(14, jour, true); c.setUint32(16, crc, true); c.setUint32(20, comp, true); c.setUint32(24, brute, true);
      c.setUint16(28, ln, true); c.setUint32(42, pos, true);
      morceaux.push(new Uint8Array(tete.buffer), nomOct, donnees);
      central.push(new Uint8Array(c.buffer), nomOct);
      pos += 30 + ln + donnees.length;
      p += 46 + ln + lx + lc;
    }
    const tailleCentral = central.reduce((s, x) => s + x.length, 0);
    const f = new DataView(new ArrayBuffer(22));
    f.setUint32(0, 0x06054b50, true); f.setUint16(8, nb, true); f.setUint16(10, nb, true); f.setUint32(12, tailleCentral, true); f.setUint32(16, pos, true);
    return new Uint8Array(await new Blob([...morceaux, ...central, new Uint8Array(f.buffer)]).arrayBuffer());
  }
  // PDF : on remplace l'auteur par des espaces, à longueur égale (le fichier reste valide).
  function nettoyerPdf(octets) {
    let s = ""; for (let i = 0; i < octets.length; i += 0x8000) s += String.fromCharCode.apply(null, octets.subarray(i, i + 0x8000));
    const blanc = t => t.replace(/[^\s]/g, " ");
    s = s.replace(/(\/Author\s*\()((?:\\.|[^\\)])*)(\))/g, (m, a, b, c) => a + blanc(b) + c);
    s = s.replace(/(\/Author\s*<)([0-9A-Fa-f\s]*)(>)/g, (m, a, b, c) => { const h = b.replace(/\s/g, ""); return a + (/^FEFF/i.test(h) && h.length % 4 === 0 ? "FEFF" + "0020".repeat(h.length / 4 - 1) : "20".repeat(h.length / 2)) + " ".repeat(b.length - h.length) + c; });
    s = s.replace(/(<dc:creator>)([\s\S]*?)(<\/dc:creator>)/g, (m, a, b, c) => a + b.replace(/(>)([^<]*)(<)/g, (x, d, e, f) => d + blanc(e) + f) + c);
    s = s.replace(/(<pdf:Author>)([^<]*)(<\/pdf:Author>)/g, (m, a, b, c) => a + blanc(b) + c);
    return Uint8Array.from(s, ch => ch.charCodeAt(0));
  }
  // Photos JPEG : on retire les informations EXIF (appareil, lieu, auteur).
  function nettoyerJpeg(o) {
    if (o[0] !== 0xff || o[1] !== 0xd8) return o;
    const garde = [o.subarray(0, 2)];
    let i = 2;
    while (i + 4 <= o.length && o[i] === 0xff) {
      const m = o[i + 1];
      if (m === 0xda) break;
      const l = (o[i + 2] << 8) | o[i + 3];
      if (m !== 0xe1) garde.push(o.subarray(i, i + 2 + l));
      i += 2 + l;
    }
    garde.push(o.subarray(i));
    const r = new Uint8Array(garde.reduce((s, x) => s + x.length, 0));
    let p = 0; for (const g of garde) { r.set(g, p); p += g.length; }
    return r;
  }
  async function nettoyer(nom, octets) {
    try {
      if (/\.(docx|xlsx|pptx|docm|xlsm|pptm|dotx|potx|xltx)$/i.test(nom)) return await nettoyerOffice(octets);
      if (/\.pdf$/i.test(nom)) return nettoyerPdf(octets);
      if (/\.jpe?g$/i.test(nom)) return nettoyerJpeg(octets);
    } catch (e) { console.warn("Nettoyage impossible", e); }
    return octets;
  }
  const nomPropre = nom => {
    const point = nom.lastIndexOf(".");
    const base = (point > 0 ? nom.slice(0, point) : nom).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "fichier";
    return base + (point > 0 ? nom.slice(point).toLowerCase() : "");
  };
  const choisirFichier = accept => new Promise(res => {
    const i = el("input", { type: "file", accept: accept || "" });
    i.addEventListener("change", () => res(i.files[0] || null));
    i.click();
  });
  // Envoie un fichier de l'ordinateur à l'emplacement voulu, après nettoyage.
  async function envoyerFichier(fichier, chemin) {
    if (fichier.size > 40 * 1048576) throw new Error("Ce fichier est trop gros (plus de 40 Mo).");
    const existe = arbre.has(chemin);
    if (existe && !confirm(`Le fichier « ${chemin.split("/").pop()} » existe déjà. Le remplacer par votre fichier ?`)) return false;
    etat("Envoi de « " + fichier.name + " »…");
    const octets = await nettoyer(fichier.name, new Uint8Array(await fichier.arrayBuffer()));
    await ecrire(chemin, octets, `En ligne : ${existe ? "remplacement" : "ajout"} du fichier ${chemin.replace(DOSSIER_FICHIERS, "")}`);
    etat(`✅ « ${chemin.split("/").pop()} » est en ligne (les informations d'auteur ont été retirées).`, "ok");
    return true;
  }

  /* ---------- Vérifier une page avant de l'enregistrer ---------- */
  const dossierDe = chemin => chemin.includes("/") ? chemin.slice(0, chemin.lastIndexOf("/") + 1) : "";
  function avecBase(html, chemin, espion) {
    const tete = `<base href="${SITE + dossierDe(chemin)}">` + (espion ? `<script>window.onerror=function(m,s,l){parent.postMessage({espion:"${espion}",m:String(m),s:String(s||""),l:l},"*")}<\/script>` : "");
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + tete) : tete + html;
  }
  function verifier(texte, chemin) {
    return new Promise(res => {
      const espion = "v" + Math.random().toString(36).slice(2);
      const erreurs = [];
      const ecoute = e => { if (e.data && e.data.espion === espion) erreurs.push(e.data); };
      window.addEventListener("message", ecoute);
      let doc;
      if (/\.html?$/i.test(chemin)) doc = avecBase(texte, chemin, espion);
      else if (/\.js$/i.test(chemin)) doc = avecBase(`<!doctype html><html><head></head><body><script>\n${texte.replace(/<\/script/gi, "<\\/script")}\n<\/script></body></html>`, chemin, espion);
      else { window.removeEventListener("message", ecoute); return res([]); }
      const f = el("iframe", { style: "position:absolute;left:-9999px;width:1200px;height:800px", "aria-hidden": "true" });
      f.srcdoc = doc;
      document.body.append(f);
      setTimeout(() => {
        window.removeEventListener("message", ecoute);
        f.remove();
        // Pour un .js, la ligne 1 du fichier est la ligne 2 du document de test.
        // Les erreurs venant d'un autre fichier du site n'ont pas de numéro de ligne utile dans le texte modifié.
        res(erreurs.filter(e => e.m !== "Script error.").map(e => {
          const ici = !e.s || e.s === "about:srcdoc";
          return { message: e.m + (ici ? "" : " (dans " + e.s.split("/").pop().split("?")[0] + ")"), ligne: ici ? (/\.js$/i.test(chemin) ? e.l - 1 : e.l) : 0 };
        }));
      }, 2500);
    });
  }
  const texteErreurs = er => er.map(e => `• ${e.message}${e.ligne ? " (ligne " + e.ligne + ")" : ""}`).join("\n");

  /* ---------- Navigation ---------- */
  let nonEnregistre = false;
  window.addEventListener("beforeunload", e => { if (nonEnregistre) { e.preventDefault(); e.returnValue = ""; } });
  const quitterOk = () => !nonEnregistre || confirm("Vos modifications ne sont pas enregistrées. Les abandonner ?");
  const VUES = { exercices: vueExercices, pages: vuePages, fichiers: vueFichiers, historique: vueHistorique };
  async function ouvrirVue(nom) {
    if (!quitterOk()) return;
    nonEnregistre = false;
    document.querySelectorAll(".onglet").forEach(o => o.setAttribute("aria-selected", String(o.dataset.vue === nom)));
    $("vue").replaceChildren(el("p", {}, "Chargement…"));
    etat("");
    try { await VUES[nom]($("vue")); } catch (e) { etat("⚠️ " + e.message, "ko"); $("vue").replaceChildren(); }
  }

  /* ---------- EXERCICES ---------- */
  const APPS = { word: "📄 Word", excel: "📊 Excel", powerpoint: "🎞️ PowerPoint", windows: "🖥️ Windows et fichiers", internet: "🌐 Internet et mails", visio: "🎥 Visioconférence", google: "🟦 Outils Google", ia: "🤖 Intelligence artificielle" };
  const DOSSIER_APP = { word: "word", excel: "excel", powerpoint: "powerpoint", windows: "windows", internet: "internet", visio: "visio", google: "google", ia: "ia" };
  const CHAMPS_FICHIERS = [
    ["fichier", "Le fichier à ouvrir", "Le document de départ de l'exercice."],
    ["pack", "Le dossier compressé (.zip)", "Pour un exercice avec plusieurs fichiers."],
    ["modele", "Le modèle à reproduire (PDF)", "Disponible dès le début."],
    ["consigne", "La consigne (PDF)", ""],
    ["consigneGros", "La consigne en gros caractères (PDF)", ""],
    ["corrige", "Le corrigé (PDF)", "Débloqué quand toutes les étapes sont cochées."]
  ];
  const lireExos = src => new Function(src + "\n;return EXERCICES;")();
  const canon = o => JSON.stringify(o, (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v);

  function trouverEntree(src, id) {
    const m = new RegExp("(^|\\n)[ \\t]*" + echapRe(JSON.stringify(id)) + "\\s*:\\s*\\{").exec(src);
    if (!m) return null;
    const debut = m.index + m[1].length;
    let i = m.index + m[0].length - 1, prof = 0, q = null;
    for (; i < src.length; i++) {
      const c = src[i];
      if (q) { if (c === "\\") i++; else if (c === q) q = null; continue; }
      if (c === '"' || c === "'" || c === "`") q = c;
      else if (c === "{") prof++;
      else if (c === "}" && --prof === 0) break;
    }
    return { debut, fin: i + 1 };
  }
  function ecrireExo(id, x) {
    const ordre = ["app", "niveau", "duree", "titre", "objectif", ...CHAMPS_FICHIERS.map(c => c[0]), "suite", "taches", "indices"];
    const cles = [...ordre.filter(k => k in x), ...Object.keys(x).filter(k => !ordre.includes(k))];
    const lignes = cles.map(k => `    ${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${JSON.stringify(x[k])}`);
    return `  ${JSON.stringify(id)}: {\n${lignes.join(",\n")}\n  }`;
  }
  function remplacerExo(src, id, x) {
    const e = trouverEntree(src, id);
    if (!e) throw new Error("Exercice introuvable dans le fichier : " + id);
    return src.slice(0, e.debut) + ecrireExo(id, x) + src.slice(e.fin);
  }
  function ajouterExo(src, id, x, exos) {
    const memes = Object.keys(exos).filter(k => exos[k].app === x.app);
    const voisin = memes.length ? memes[memes.length - 1] : Object.keys(exos).pop();
    const e = trouverEntree(src, voisin);
    if (src[e.fin] === ",") return src.slice(0, e.fin + 1) + "\n" + ecrireExo(id, x) + "," + src.slice(e.fin + 1);
    return src.slice(0, e.fin) + ",\n" + ecrireExo(id, x) + src.slice(e.fin);
  }
  function enleverExo(src, id) {
    const e = trouverEntree(src, id);
    let a = e.debut, b = e.fin;
    if (src[b] === ",") b++;
    else { const avant = src.slice(0, a).replace(/\s*$/, ""); if (avant.endsWith(",")) a = avant.length - 1; }
    if (src[a - 1] === "\n" && src[b] !== ",") a--;
    return src.slice(0, a) + src.slice(b);
  }
  const reExo = id => new RegExp('\\{ *exo: *"' + echapRe(id) + '" *\\}(,?)');
  function placerDansPage(html, apres, id) {
    const m = reExo(apres).exec(html);
    if (!m) throw new Error("Exercice de référence introuvable dans la page.");
    const ligne = html.slice(html.lastIndexOf("\n", m.index) + 1, m.index);
    const retrait = ligne.match(/^\s*/)[0];
    const nl = /\r\n/.test(html) ? "\r\n" : "\n";
    return html.slice(0, m.index) + m[0].replace(/,?$/, "") + "," + nl + retrait + `{ exo: "${id}" }` + m[1] + html.slice(m.index + m[0].length);
  }
  function retirerDePage(html, id) {
    const m = new RegExp('\\r?\\n[ \\t]*\\{ *exo: *"' + echapRe(id) + '" *\\}(,?)').exec(html);
    if (!m) return html;
    let avant = html.slice(0, m.index);
    if (!m[1] && avant.endsWith(",")) avant = avant.slice(0, -1);
    return avant + html.slice(m.index + m[0].length);
  }

  async function vueExercices(zone) {
    await chargerArbre();
    const src = await lireTexte(FICHIER_EXOS, true);
    const exos = lireExos(src);
    const pagesExo = [...arbre.keys()].filter(p => /^activites\/exercices-[^/]+\.html$/.test(p));
    const pages = {};
    for (const p of pagesExo) pages[p] = await lireTexte(p, true);
    const pagesDe = id => pagesExo.filter(p => reExo(id).test(pages[p]));
    const titrePage = p => { const a = (typeof ACTIVITES !== "undefined" ? ACTIVITES : []).find(x => "activites/" + x.fichier === p); return a ? a.titre : p.replace("activites/", ""); };
    const fichiersDispo = [...arbre.keys()].filter(p => p.startsWith(DOSSIER_FICHIERS)).map(p => p.slice(DOSSIER_FICHIERS.length)).sort();

    const datalist = el("datalist", { id: "liste-fichiers" }, fichiersDispo.map(f => el("option", { value: f })));
    const recherche = el("input", { type: "search", placeholder: "🔎 Chercher un exercice" });
    const liste = el("div", { class: "liste" }, recherche, el("button", { class: "btn fort petit", type: "button", style: "width:100%;margin-bottom:6px", onclick: () => formulaire(null) }, "➕ Nouvel exercice"));
    const items = el("div");
    liste.append(items);
    const droite = el("div", {}, el("div", { class: "carte" }, el("h2", {}, "📝 Les exercices"), el("p", {}, "Choisissez un exercice dans la liste pour modifier son titre, ses étapes, ses fichiers ou ses indices. Pour en créer un, cliquez sur « Nouvel exercice »."),
      el("p", { class: "aide" }, `${Object.keys(exos).length} exercices.`)));
    zone.replaceChildren(datalist, el("div", { class: "deux" }, liste, droite));

    let actif = null;
    function dessinerListe() {
      const f = recherche.value.trim().toLowerCase();
      items.replaceChildren();
      for (const [app, nomApp] of Object.entries(APPS)) {
        const ids = Object.keys(exos).filter(id => (exos[id].app || "word") === app && (!f || (id + " " + exos[id].titre).toLowerCase().includes(f)));
        if (!ids.length) continue;
        items.append(el("h4", {}, nomApp), ...ids.map(id => el("button", { class: "item" + (id === actif ? " actif" : ""), type: "button", onclick: () => { if (quitterOk()) formulaire(id); } },
          el("span", { html: exos[id].titre || id }), el("small", {}, id + (pagesDe(id).length ? "" : " · pas encore dans une page")))));
      }
    }
    recherche.addEventListener("input", dessinerListe);
    dessinerListe();

    function formulaire(id) {
      nonEnregistre = false;
      actif = id; dessinerListe();
      const nouveau = !id;
      const x = nouveau ? { app: "word", niveau: 1, duree: "15 min", titre: "", objectif: "", taches: [""] } : JSON.parse(JSON.stringify(exos[id]));
      const change = () => { nonEnregistre = true; };
      const champ = (label, controle, aide) => el("div", {}, el("label", { class: "champ" }, label), aide ? el("p", { class: "aide", html: aide }) : null, controle);
      const texte = (valeur, attrs = {}) => el("input", { type: "text", value: valeur || "", oninput: change, ...attrs });
      const zoneTexte = (valeur, lignes = 2) => el("textarea", { rows: lignes, oninput: change }, valeur || "");

      const fTitre = texte(x.titre, { style: "width:100%" });
      const fId = texte(id || "", { readOnly: !nouveau, placeholder: "rempli automatiquement d'après le titre" });
      if (nouveau) fTitre.addEventListener("input", () => { if (!fId.dataset.touche) fId.value = nomPropre(fTitre.value).replace(/\.$/, "").slice(0, 40); });
      fId.addEventListener("input", () => { fId.dataset.touche = "1"; });
      const fApp = el("select", { onchange: change }, Object.entries(APPS).map(([k, v]) => el("option", { value: k, selected: x.app === k }, v)));
      const fNiveau = el("select", { onchange: change }, [[1, "Débutant"], [2, "Intermédiaire"], [3, "Avancé"]].map(([k, v]) => el("option", { value: k, selected: x.niveau === k }, v)));
      const fDuree = texte(x.duree, { placeholder: "15 min" });
      const fObjectif = zoneTexte(x.objectif, 2);

      // Les étapes à cocher
      const taches = el("div", { class: "taches" });
      const listeTaches = [...(x.taches || [])];
      function dessinerTaches() {
        taches.replaceChildren(...listeTaches.map((t, i) => {
          const z = el("textarea", { rows: 2, oninput: () => { listeTaches[i] = z.value; change(); } }, t);
          const bouge = d => () => { const j = i + d; if (j < 0 || j >= listeTaches.length) return; [listeTaches[i], listeTaches[j]] = [listeTaches[j], listeTaches[i]]; change(); dessinerTaches(); };
          return el("div", { class: "tache" }, el("span", { class: "num" }, (i + 1) + "."), z,
            el("div", { class: "outils" },
              el("button", { type: "button", title: "Monter", onclick: bouge(-1) }, "↑"),
              el("button", { type: "button", title: "Descendre", onclick: bouge(1) }, "↓"),
              el("button", { type: "button", title: "Supprimer cette étape", onclick: () => { listeTaches.splice(i, 1); change(); dessinerTaches(); } }, "✕")));
        }), el("button", { class: "btn petit", type: "button", onclick: () => { listeTaches.push(""); change(); dessinerTaches(); taches.querySelectorAll("textarea")[listeTaches.length - 1].focus(); } }, "➕ Ajouter une étape"));
      }
      dessinerTaches();

      // Les fichiers
      const fFichiers = {};
      const blocFichiers = el("div", { class: "grille" }, CHAMPS_FICHIERS.map(([k, label, aide]) => {
        const entree = el("input", { type: "text", list: "liste-fichiers", value: x[k] || "", placeholder: "(aucun)", oninput: change, style: "flex:1;min-width:0" });
        fFichiers[k] = entree;
        const envoyer = el("button", { class: "btn petit", type: "button", title: "Envoyer un fichier depuis l'ordinateur", onclick: async () => {
          const f = await choisirFichier(k === "pack" ? ".zip" : (k === "fichier" ? "" : ".pdf"));
          if (!f) return;
          const dossier = entree.value.includes("/") ? entree.value.slice(0, entree.value.lastIndexOf("/") + 1) : DOSSIER_APP[fApp.value] + "/";
          const rel = dossier + nomPropre(f.name);
          try { if (await envoyerFichier(f, DOSSIER_FICHIERS + rel)) { entree.value = rel; change(); if (![...datalist.options].some(o => o.value === rel)) datalist.append(el("option", { value: rel })); } }
          catch (e) { etat("⚠️ " + e.message, "ko"); }
        } }, "⬆ Envoyer");
        return champ(label, el("div", { class: "fichier-choix" }, entree, envoyer), aide);
      }));

      const fSuite = el("select", { onchange: change }, el("option", { value: "" }, "(aucun)"),
        Object.keys(exos).filter(k => k !== id).map(k => el("option", { value: k, selected: x.suite === k }, `${exos[k].titre} (${k})`)));

      // Les indices
      const indices = el("div");
      const listeIndices = (x.indices || []).map(([a, b]) => [a, b]);
      function dessinerIndices() {
        indices.replaceChildren(...listeIndices.map((p, i) => el("div", { class: "indice" },
          el("input", { type: "text", value: p[0], placeholder: "Titre de l'indice", oninput: e => { p[0] = e.target.value; change(); } }),
          el("textarea", { rows: 2, placeholder: "Le texte de l'indice", oninput: e => { p[1] = e.target.value; change(); } }, p[1]),
          el("button", { class: "btn petit danger", type: "button", onclick: () => { listeIndices.splice(i, 1); change(); dessinerIndices(); } }, "✕"))),
          el("button", { class: "btn petit", type: "button", onclick: () => { listeIndices.push(["Indice " + (listeIndices.length + 1), ""]); change(); dessinerIndices(); } }, "➕ Ajouter un indice"));
      }
      dessinerIndices();

      // Les pages où il apparaît
      const lesPages = nouveau ? [] : pagesDe(id);
      const fPage = el("select", {}, pagesExo.map(p => el("option", { value: p, selected: /word/.test(p) }, titrePage(p))));
      const fApres = el("select");
      const majApres = () => { const ids = [...pages[fPage.value].matchAll(/\{ *exo: *"([^"]+)" *\}/g)].map(m => m[1]); fApres.replaceChildren(...ids.map(k => el("option", { value: k, selected: k === ids[ids.length - 1] }, exos[k] ? exos[k].titre : k))); };
      fPage.addEventListener("change", majApres);
      const choixPage = { page: fPage, apres: fApres };
      const blocPages = nouveau
        ? el("div", { class: "ligne" }, el("span", {}, "Dans la page"), fPage, el("span", {}, "après l'exercice"), fApres)
        : el("div", {}, lesPages.length ? lesPages.map(p => el("div", { class: "ligne", style: "margin:4px 0" }, el("span", { class: "pastille" }, titrePage(p)),
            el("a", { class: "btn petit", href: SITE + p, target: "_blank" }, "Voir la page"),
            el("button", { class: "btn petit danger", type: "button", onclick: () => retirer(p) }, "Retirer de cette page")))
          : el("p", { class: "aide" }, "Cet exercice n'apparaît dans aucune page."),
          el("details", {}, el("summary", {}, "Ajouter aussi cet exercice dans une page"), el("div", { class: "ligne", style: "margin-top:6px" }, el("span", {}, "Dans la page"), fPage, el("span", {}, "après l'exercice"), fApres,
            el("button", { class: "btn petit", type: "button", onclick: () => placer() }, "Ajouter"))));
      if (pagesExo.length) majApres();

      const msgAutres = Object.keys(x).filter(k => !["app", "niveau", "duree", "titre", "objectif", "suite", "taches", "indices", ...CHAMPS_FICHIERS.map(c => c[0])].includes(k));

      function lireFormulaire() {
        const y = {};
        for (const k of msgAutres) y[k] = x[k];
        y.app = fApp.value; y.niveau = Number(fNiveau.value);
        if (fDuree.value.trim()) y.duree = fDuree.value.trim();
        y.titre = fTitre.value.trim();
        if (fObjectif.value.trim()) y.objectif = fObjectif.value.trim();
        for (const [k] of CHAMPS_FICHIERS) if (fFichiers[k].value.trim()) y[k] = fFichiers[k].value.trim();
        if (fSuite.value) y.suite = fSuite.value;
        y.taches = listeTaches.map(t => t.trim()).filter(Boolean);
        const ind = listeIndices.filter(([a, b]) => a.trim() && b.trim()).map(([a, b]) => [a.trim(), b.trim()]);
        if (ind.length) y.indices = ind;
        return y;
      }
      function controler(y, nouvelId) {
        if (!y.titre) return "Donnez un titre à l'exercice.";
        if (!y.taches.length) return "Ajoutez au moins une étape à cocher.";
        if (nouveau && !/^[a-z0-9][a-z0-9-]*$/.test(nouvelId)) return "L'identifiant ne doit contenir que des lettres minuscules sans accent, des chiffres et des tirets.";
        if (nouveau && exos[nouvelId]) return "Cet identifiant est déjà pris : choisissez-en un autre.";
        for (const [k, label] of CHAMPS_FICHIERS) if (y[k] && !arbre.has(DOSSIER_FICHIERS + y[k])) return `« ${label} » : le fichier ${y[k]} n'existe pas en ligne.`;
        return "";
      }
      async function enregistrer() {
        const nouvelId = nouveau ? fId.value.trim() : id;
        const y = lireFormulaire();
        const pb = controler(y, nouvelId);
        if (pb) return etat("⚠️ " + pb, "ko");
        try {
          bEnr.disabled = true;
          etat("Enregistrement…");
          const actuel = await lireTexte(FICHIER_EXOS, true);
          const exosActuels = lireExos(actuel);
          const suivant = nouveau ? ajouterExo(actuel, nouvelId, y, exosActuels) : remplacerExo(actuel, id, y);
          const relu = lireExos(suivant);
          if (canon(relu[nouvelId]) !== canon(y) || Object.keys(relu).length !== Object.keys(exosActuels).length + (nouveau ? 1 : 0)) throw new Error("Vérification échouée : rien n'a été enregistré.");
          await ecrire(FICHIER_EXOS, suivant, `En ligne : exercice « ${y.titre} »`);
          if (nouveau) {
            const p = choixPage.page.value;
            const html = placerDansPage(await lireTexte(p, true), choixPage.apres.value, nouvelId);
            await ecrire(p, html, `En ligne : ajout de l'exercice « ${y.titre} » dans ${titrePage(p)}`);
            pages[p] = html;
          }
          Object.keys(exos).forEach(k => delete exos[k]); Object.assign(exos, relu);
          nonEnregistre = false;
          etat(`✅ Enregistré en ligne. Les stagiaires verront le changement d'ici quelques minutes (Ctrl + F5 pour forcer).`, "ok");
          formulaire(nouvelId);
        } catch (e) { etat("⚠️ " + e.message, "ko"); bEnr.disabled = false; }
      }
      async function placer() {
        try {
          const p = choixPage.page.value;
          if (reExo(id).test(pages[p])) return etat("Cet exercice est déjà dans cette page.", "ko");
          const html = placerDansPage(await lireTexte(p, true), choixPage.apres.value, id);
          await ecrire(p, html, `En ligne : ajout de l'exercice « ${exos[id].titre} » dans ${titrePage(p)}`);
          pages[p] = html; etat("✅ Exercice ajouté à la page.", "ok"); formulaire(id);
        } catch (e) { etat("⚠️ " + e.message, "ko"); }
      }
      async function retirer(p) {
        if (!confirm(`Retirer « ${exos[id].titre} » de la page « ${titrePage(p)} » ? L'exercice lui-même est conservé.`)) return;
        try {
          const html = retirerDePage(await lireTexte(p, true), id);
          await ecrire(p, html, `En ligne : exercice « ${exos[id].titre} » retiré de ${titrePage(p)}`);
          pages[p] = html; etat("✅ Exercice retiré de la page.", "ok"); formulaire(id);
        } catch (e) { etat("⚠️ " + e.message, "ko"); }
      }
      async function effacer() {
        if (pagesDe(id).length) return etat("Retirez d'abord cet exercice des pages où il apparaît.", "ko");
        const vers = Object.keys(exos).filter(k => exos[k].suite === id);
        if (vers.length) return etat("Ces exercices renvoient vers celui-ci (« exercice suivant ») : " + vers.join(", ") + ". Changez-les d'abord.", "ko");
        if (!confirm(`Supprimer définitivement l'exercice « ${exos[id].titre} » ? (on pourra le récupérer dans l'historique)`)) return;
        try {
          const actuel = await lireTexte(FICHIER_EXOS, true);
          const suivant = enleverExo(actuel, id);
          const relu = lireExos(suivant);
          if (relu[id] || Object.keys(relu).length !== Object.keys(lireExos(actuel)).length - 1) throw new Error("Vérification échouée : rien n'a été supprimé.");
          await ecrire(FICHIER_EXOS, suivant, `En ligne : suppression de l'exercice « ${exos[id].titre} »`);
          delete exos[id]; nonEnregistre = false; actif = null; dessinerListe();
          droite.replaceChildren(el("div", { class: "carte" }, el("p", {}, "✅ Exercice supprimé.")));
          etat("✅ Exercice supprimé.", "ok");
        } catch (e) { etat("⚠️ " + e.message, "ko"); }
      }
      function apercu() {
        const nouvelId = nouveau ? (fId.value.trim() || "apercu") : id;
        const tous = { ...exos, [nouvelId]: lireFormulaire() };
        const doc = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><base href="${SITE}activites/"><link rel="stylesheet" href="livret/livret.css"></head><body><div id="livret"></div>
<script src="livret/simulations.js"><\/script><script>const EXERCICES = ${JSON.stringify(tous).replace(/</g, "\\u003c")};<\/script><script src="livret/export-resultat.js"><\/script><script src="livret/livret.js"><\/script>
<script>Livret.demarrer({ id: "apercu-modifier", etiquette: "APERÇU", titre: "Aperçu de l'exercice", icone: "👀", couleur: "#1d4ed8", pale: "#e9f0fb", accroche: "Ce que verront les stagiaires.", etapes: [{ titre: "Aperçu", icone: "👀", resume: "", ecrans: [{ t: "Aperçu", b: [{ exo: ${JSON.stringify(nouvelId)} }] }] }] });<\/script></body></html>`;
        cadre.hidden = false; cadre.srcdoc = doc; cadre.scrollIntoView({ behavior: "smooth" });
      }

      const bEnr = el("button", { class: "btn fort", type: "button", onclick: enregistrer }, nouveau ? "💾 Créer l'exercice en ligne" : "💾 Enregistrer en ligne");
      const cadre = el("iframe", { class: "apercu", hidden: true, title: "Aperçu" });
      droite.replaceChildren(el("div", { class: "carte form" },
        el("h2", {}, nouveau ? "➕ Nouvel exercice" : "📝 " + (x.titre || id).replace(/<[^>]+>/g, "")),
        el("p", { class: "aide", html: "Mise en forme possible dans les textes : <code>&lt;strong&gt;gras&lt;/strong&gt;</code>, et une touche du clavier entre accolades : <code>{Ctrl+C}</code>." }),
        champ("Titre", fTitre),
        el("div", { class: "grille" }, champ("Logiciel", fApp), champ("Niveau", fNiveau), champ("Durée", fDuree), champ("Identifiant", fId, nouveau ? "Sans accent ni espace." : "")),
        champ("Objectif", fObjectif, "Une phrase qui dit ce que le stagiaire va apprendre."),
        el("h3", {}, "✅ Les étapes à cocher"), taches,
        el("h3", {}, "📎 Les fichiers"), el("p", { class: "aide" }, "Tapez quelques lettres pour retrouver un fichier déjà en ligne, ou envoyez-en un depuis l'ordinateur."), blocFichiers,
        el("h3", {}, "💡 Les indices"), el("p", { class: "aide" }, "Facultatif : des aides que le stagiaire ouvre s'il est bloqué."), indices,
        el("h3", {}, "➡️ L'exercice suivant"), fSuite,
        el("h3", {}, "📍 Où il apparaît"), blocPages,
        msgAutres.length ? el("p", { class: "aide" }, "Réglages particuliers conservés tels quels : " + msgAutres.join(", ") + ". Pour les changer, passez par l'onglet « Pages et quiz » (fichier exercices.js).") : null,
        el("div", { class: "actions" }, bEnr,
          el("button", { class: "btn", type: "button", onclick: apercu }, "👀 Aperçu"),
          nouveau ? null : el("button", { class: "btn danger", type: "button", style: "margin-left:auto", onclick: effacer }, "🗑 Supprimer l'exercice"))),
        cadre);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ---------- PAGES ET QUIZ ---------- */
  async function vuePages(zone) {
    await chargerArbre();
    const titres = new Map((typeof ACTIVITES !== "undefined" ? ACTIVITES : []).map(a => ["activites/" + a.fichier, a]));
    const rubriques = { cours: "📚 Cours", exercices: "✏️ Exercices", jeux: "🎲 Jeux et quiz", evaluations: "📋 Évaluations" };
    const pagesHtml = [...arbre.keys()].filter(p => /\.html$/.test(p) && !p.startsWith(DOSSIER_FICHIERS)).sort();
    const reglages = [...arbre.keys()].filter(p => /\.js$/.test(p) && !p.startsWith(DOSSIER_FICHIERS) && (/^[^/]+\.js$/.test(p) || /^activites\/livret\//.test(p))).sort();
    const groupes = {};
    for (const p of pagesHtml) {
      const a = titres.get(p);
      const g = a ? (rubriques[a.rubrique] || "Autres") : (p.includes("/") ? "📄 Autres pages" : "🏠 Pages principales");
      (groupes[g] = groupes[g] || []).push([p, a ? a.titre : p.split("/").pop()]);
    }
    groupes["⚙️ Réglages et données (avancé)"] = reglages.map(p => [p, p.split("/").pop() + (p === "catalogue.js" ? " — la liste de l'accueil" : p === FICHIER_EXOS ? " — tous les exercices" : "")]);

    const recherche = el("input", { type: "search", placeholder: "🔎 Chercher une page" });
    const items = el("div");
    const liste = el("div", { class: "liste" }, recherche, items);
    const droite = el("div", {}, el("div", { class: "carte" }, el("h2", {}, "📄 Pages et quiz"),
      el("p", {}, "Choisissez une page : son contenu s'affiche, vous pouvez corriger un texte, une question de quiz, une réponse… puis enregistrer."),
      el("p", {}, "💡 Le plus simple : utilisez la case « Chercher dans la page » pour retrouver la phrase à corriger. Modifiez seulement le texte entre guillemets, sans toucher aux guillemets, virgules ni accolades. Avant chaque enregistrement, la page est vérifiée : en cas d'erreur, rien n'est enregistré sans votre accord.")));
    zone.replaceChildren(el("div", { class: "deux" }, liste, droite));
    let actif = null;
    function dessinerListe() {
      const f = recherche.value.trim().toLowerCase();
      items.replaceChildren();
      for (const [g, ps] of Object.entries(groupes)) {
        const vis = ps.filter(([p, t]) => !f || (p + " " + t).toLowerCase().includes(f));
        if (!vis.length) continue;
        items.append(el("h4", {}, g), ...vis.map(([p, t]) => el("button", { class: "item" + (p === actif ? " actif" : ""), type: "button", onclick: () => { if (quitterOk()) ouvrir(p, t); } }, el("span", {}, t), el("small", {}, p))));
      }
    }
    recherche.addEventListener("input", dessinerListe);
    dessinerListe();

    async function ouvrir(chemin, titre) {
      actif = chemin; dessinerListe(); nonEnregistre = false;
      droite.replaceChildren(el("p", {}, "Chargement…"));
      const original = await lireTexte(chemin, true);
      const zoneTexte = el("textarea", { class: "editeur", spellcheck: true, oninput: () => { nonEnregistre = true; } }, original.replace(/\r\n/g, "\n"));
      const cherche = el("input", { type: "search", placeholder: "Chercher dans la page…", style: "flex:1;min-width:220px" });
      const compte = el("small");
      let depuis = 0;
      function chercher(suivant) {
        const q = cherche.value; if (!q) return;
        const t = zoneTexte.value, bas = t.toLowerCase(), qb = q.toLowerCase();
        let i = bas.indexOf(qb, suivant ? depuis : 0);
        if (i < 0) i = bas.indexOf(qb);
        const total = bas.split(qb).length - 1;
        if (i < 0) { compte.textContent = "Introuvable"; return; }
        depuis = i + 1;
        compte.textContent = `${bas.slice(0, i).split(qb).length} / ${total}`;
        zoneTexte.focus(); zoneTexte.setSelectionRange(i, i + q.length);
        // Fait défiler la zone jusqu'au texte trouvé.
        const avant = zoneTexte.value; zoneTexte.value = avant.slice(0, i); const h = zoneTexte.scrollHeight; zoneTexte.value = avant;
        zoneTexte.setSelectionRange(i, i + q.length);
        zoneTexte.scrollTop = Math.max(0, h - zoneTexte.clientHeight / 2);
      }
      cherche.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); chercher(true); } });
      const cadre = el("iframe", { class: "apercu", hidden: true, title: "Aperçu" });
      const estPage = /\.html$/.test(chemin);
      async function apercu() {
        cadre.hidden = false;
        cadre.srcdoc = avecBase(zoneTexte.value, chemin);
        cadre.scrollIntoView({ behavior: "smooth" });
      }
      async function enregistrer() {
        if (!nonEnregistre) return etat("Rien n'a changé.", "");
        b.disabled = true;
        etat("Vérification de la page…");
        const er = await verifier(zoneTexte.value, chemin);
        if (er.length && !confirm("⚠️ La page contient une erreur :\n\n" + texteErreurs(er) + "\n\nElle risque de ne plus fonctionner. Enregistrer quand même ?")) { b.disabled = false; return etat("⚠️ Non enregistré :\n" + texteErreurs(er), "ko"); }
        try {
          etat("Enregistrement…");
          await ecrire(chemin, memesFinsDeLigne(zoneTexte.value, original), `En ligne : modification de ${titre}`);
          nonEnregistre = false;
          etat("✅ Enregistré en ligne. Visible par les stagiaires d'ici quelques minutes (Ctrl + F5 pour forcer).", "ok");
        } catch (e) { etat("⚠️ " + e.message, "ko"); }
        b.disabled = false;
      }
      const b = el("button", { class: "btn fort", type: "button", onclick: enregistrer }, "💾 Enregistrer en ligne");
      droite.replaceChildren(el("div", { class: "carte" },
        el("h2", {}, titre),
        el("p", { class: "aide" }, chemin, " · ", estPage ? el("a", { href: SITE + chemin, target: "_blank" }, "ouvrir la page en ligne") : "fichier de réglages : modifiez avec précaution"),
        el("div", { class: "ligne", style: "margin-bottom:8px" }, cherche, el("button", { class: "btn petit", type: "button", onclick: () => chercher(true) }, "Suivant"), compte),
        zoneTexte,
        el("div", { class: "actions" }, b,
          estPage ? el("button", { class: "btn", type: "button", onclick: apercu }, "👀 Aperçu") : null,
          el("button", { class: "btn", type: "button", onclick: async () => { etat("Vérification…"); const er = await verifier(zoneTexte.value, chemin); etat(er.length ? "⚠️ Erreur :\n" + texteErreurs(er) : "✅ Aucune erreur détectée.", er.length ? "ko" : "ok"); } }, "🔍 Vérifier"),
          el("button", { class: "btn", type: "button", onclick: () => { if (confirm("Annuler toutes vos modifications non enregistrées ?")) { zoneTexte.value = original.replace(/\r\n/g, "\n"); nonEnregistre = false; } } }, "↩ Annuler mes changements"))),
        cadre);
    }
  }

  /* ---------- FICHIERS ---------- */
  async function vueFichiers(zone) {
    await chargerArbre();
    const tous = [...arbre.keys()].filter(p => p.startsWith(DOSSIER_FICHIERS)).sort((a, b) => a.localeCompare(b, "fr"));
    const racine = {};
    for (const p of tous) {
      const parts = p.slice(DOSSIER_FICHIERS.length).split("/");
      let n = racine;
      parts.slice(0, -1).forEach(d => { n[d] = n[d] || {}; n = n[d]; });
      (n["\u0000"] = n["\u0000"] || []).push(p);
    }
    const filtre = el("input", { type: "search", placeholder: "🔎 Chercher un fichier", style: "min-width:280px" });
    const arbreEl = el("div", { class: "arbre" });
    const nouveauDossier = el("input", { type: "text", placeholder: "ex. : word/nouveau-dossier", style: "min-width:240px" });
    zone.replaceChildren(el("div", { class: "carte" },
      el("h2", {}, "📎 Les fichiers des exercices"),
      el("p", {}, "Remplacer un fichier garde son nom : tous les liens du site continuent de marcher. Les informations d'auteur (nom, société) sont retirées automatiquement des fichiers Word, Excel, PowerPoint, PDF et des photos."),
      el("div", { class: "ligne" }, filtre,
        el("span", { style: "margin-left:auto" }, "Ajouter dans un nouveau dossier :"), nouveauDossier,
        el("button", { class: "btn petit", type: "button", onclick: async () => {
          const d = nouveauDossier.value.trim().replace(/^\/+|\/+$/g, "").split("/").map(nomPropre).join("/");
          if (!d) return etat("Tapez d'abord le nom du dossier.", "ko");
          await ajouter(DOSSIER_FICHIERS + d + "/");
        } }, "➕ Choisir le fichier")),
      arbreEl));

    async function ajouter(dossier) {
      const f = await choisirFichier();
      if (!f) return;
      try { if (await envoyerFichier(f, dossier + nomPropre(f.name))) vueFichiers(zone).then(() => etat(`✅ « ${nomPropre(f.name)} » ajouté dans ${dossier.replace(DOSSIER_FICHIERS, "")}`, "ok")); }
      catch (e) { etat("⚠️ " + e.message, "ko"); }
    }
    async function remplacer(p) {
      const ext = p.slice(p.lastIndexOf(".")).toLowerCase();
      const f = await choisirFichier(ext);
      if (!f) return;
      if (!f.name.toLowerCase().endsWith(ext) && !confirm(`Le fichier choisi n'est pas un ${ext}. Le mettre quand même à la place de « ${p.split("/").pop()} » ?`)) return;
      try {
        etat("Envoi…");
        const octets = await nettoyer(f.name, new Uint8Array(await f.arrayBuffer()));
        await ecrire(p, octets, `En ligne : remplacement du fichier ${p.replace(DOSSIER_FICHIERS, "")}`);
        etat(`✅ « ${p.split("/").pop()} » a été remplacé.`, "ok");
        dessiner();
      } catch (e) { etat("⚠️ " + e.message, "ko"); }
    }
    async function effacer(p) {
      const rel = p.slice(DOSSIER_FICHIERS.length);
      etat("Recherche des pages qui utilisent ce fichier…");
      const utilisateurs = [];
      for (const t of [...arbre.keys()].filter(x => /\.(html|js)$/.test(x) && !x.startsWith(DOSSIER_FICHIERS))) {
        try { if ((await lireTexte(t)).includes(rel)) utilisateurs.push(t); } catch {}
      }
      etat("");
      const avert = utilisateurs.length ? `\n\n⚠️ Il est encore utilisé dans : ${utilisateurs.join(", ")}. Ces liens ne marcheront plus.` : "";
      if (!confirm(`Supprimer « ${rel} » ?${avert}`)) return;
      try { await supprimer(p, `En ligne : suppression du fichier ${rel}`); etat("✅ Fichier supprimé.", "ok"); vueFichiers(zone); }
      catch (e) { etat("⚠️ " + e.message, "ko"); }
    }
    function noeud(n, chemin) {
      const f = filtre.value.trim().toLowerCase();
      const ul = el("ul");
      for (const d of Object.keys(n).filter(k => k !== "\u0000").sort((a, b) => a.localeCompare(b, "fr"))) {
        const sous = noeud(n[d], chemin + d + "/");
        if (f && !sous.children.length) continue;
        ul.append(el("li", {}, el("details", { class: "dossier", open: !!f },
          el("summary", {}, "📁 " + d + " ", el("button", { class: "btn petit", type: "button", onclick: e => { e.preventDefault(); ajouter(DOSSIER_FICHIERS + chemin + d + "/"); } }, "➕ Ajouter ici")), sous)));
      }
      for (const p of (n["\u0000"] || [])) {
        const nom = p.split("/").pop();
        if (f && !nom.toLowerCase().includes(f)) continue;
        ul.append(el("li", {}, el("div", { class: "fic" }, el("span", { class: "nom" }, nom), el("small", {}, taille(arbre.get(p).size)),
          el("a", { class: "btn petit", href: SITE + p, target: "_blank" }, "⬇ Voir"),
          el("button", { class: "btn petit", type: "button", onclick: () => remplacer(p) }, "🔁 Remplacer"),
          el("button", { class: "btn petit danger", type: "button", onclick: () => effacer(p) }, "🗑"))));
      }
      return ul;
    }
    function dessiner() { arbreEl.replaceChildren(noeud(racine, "")); }
    filtre.addEventListener("input", dessiner);
    dessiner();
  }

  /* ---------- HISTORIQUE ---------- */
  async function vueHistorique(zone) {
    const versions = await gh(`/commits?sha=${BRANCHE}&per_page=40`);
    const corps = el("tbody");
    zone.replaceChildren(el("div", { class: "carte" },
      el("h2", {}, "🕓 Les dernières modifications"),
      el("p", {}, "« Publication depuis le PC » : une mise en ligne faite avec METTRE_EN_LIGNE. « En ligne » : une modification faite ici. Pour revenir en arrière, cliquez sur « Annuler cette modification » : les fichiers concernés reprennent leur version d'avant."),
      el("div", { style: "overflow-x:auto" }, el("table", { class: "histo" }, el("thead", {}, el("tr", {}, el("th", {}, "Date"), el("th", {}, "Modification"), el("th", {}, ""))), corps))));
    for (const v of versions) {
      const msg = v.commit.message.split("\n")[0];
      const date = new Date(v.commit.author.date).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
      const detail = el("ul");
      const cell = el("td", {}, /^Mise a jour du site|^Fusion avec/.test(msg) ? "📤 Publication depuis le PC" : msg, detail);
      const voir = el("button", { class: "btn petit", type: "button", onclick: async () => {
        voir.disabled = true;
        const c = await gh(`/commits/${v.sha}`);
        detail.replaceChildren(...c.files.slice(0, 30).map(f => el("li", {}, `${{ added: "ajouté", removed: "supprimé", modified: "modifié", renamed: "renommé" }[f.status] || f.status} : ${f.filename}`)),
          c.files.length > 30 ? el("li", {}, `… et ${c.files.length - 30} autres`) : null);
      } }, "Voir les fichiers");
      const annuler = /^En ligne/.test(msg) && v.parents.length === 1 ? el("button", { class: "btn petit danger", type: "button", onclick: () => annulerVersion(v, msg) }, "↩ Annuler cette modification") : null;
      corps.append(el("tr", {}, el("td", { style: "white-space:nowrap" }, date), cell, el("td", {}, el("div", { class: "ligne" }, voir, annuler))));
    }
  }
  async function annulerVersion(v, msg) {
    if (!confirm(`Annuler « ${msg} » ?\n\nLes fichiers concernés reprendront leur version d'avant. Si on les a modifiés depuis, ces modifications-là seront aussi perdues.`)) return;
    try {
      etat("Retour en arrière…");
      await chargerArbre();
      const c = await gh(`/commits/${v.sha}`);
      const parent = v.parents[0].sha;
      for (const f of c.files) {
        if (f.status === "added") { if (arbre.has(f.filename)) await supprimer(f.filename, `En ligne : annulation de « ${msg} »`); }
        else {
          const octets = await gh(`/contents/${cheminApi(f.filename)}?ref=${parent}`, {}, true);
          await ecrire(f.filename, octets, `En ligne : annulation de « ${msg} »`);
        }
      }
      etat("✅ Modification annulée.", "ok");
      ouvrirVue("historique");
    } catch (e) { etat("⚠️ " + e.message, "ko"); }
  }

  /* ---------- Connexion ---------- */
  async function connecter(cleEssai) {
    cle = cleEssai;
    const depot = await gh("");
    if (depot.permissions && depot.permissions.push === false) throw new Error("Ce compte n'a pas le droit de modifier le dépôt.");
    let qui = "";
    try { qui = (await gh("https://api.github.com/user")).login; } catch {}
    $("qui").textContent = qui ? "Connectée : " + qui : "";
  }
  async function demarrer() {
    $("nom-depot").textContent = DEPOT.split("/")[1];
    document.querySelectorAll(".onglet").forEach(o => o.addEventListener("click", () => ouvrirVue(o.dataset.vue)));
    $("sortir").addEventListener("click", () => {
      if (!quitterOk()) return;
      localStorage.removeItem(CLE_STOCKAGE); sessionStorage.removeItem(CLE_STOCKAGE); cle = ""; nonEnregistre = false;
      $("outil").hidden = true; $("connexion").hidden = false; $("cle").value = "";
    });
    $("entrer").addEventListener("click", async () => {
      const essai = $("cle").value.trim();
      if (!essai) return;
      const m = $("connexion-msg"); m.textContent = "Vérification…"; m.className = "msg";
      try {
        await connecter(essai);
        (($("memoriser").checked) ? localStorage : sessionStorage).setItem(CLE_STOCKAGE, essai);
        $("connexion").hidden = true; $("outil").hidden = false; ouvrirVue("exercices");
      } catch (e) { m.textContent = "⚠️ " + e.message; m.className = "msg ko"; cle = ""; }
    });
    $("cle").addEventListener("keydown", e => { if (e.key === "Enter") $("entrer").click(); });
    if (cle) {
      try { await connecter(cle); $("outil").hidden = false; ouvrirVue("exercices"); return; }
      catch (e) { $("connexion-msg").textContent = "⚠️ " + e.message; $("connexion-msg").className = "msg ko"; }
    }
    $("connexion").hidden = false;
  }
  demarrer();
})();
