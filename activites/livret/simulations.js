/*
  LES SIMULATEURS DU LIVRET : petits Word, Excel, Explorateur, messagerie…
  Chacun s'utilise dans un cours avec { sim: "nom" }. Rien n'est envoyé sur Internet.
*/
const Simulations = (() => {
  const S = {};

  /* Suit une liste de missions et affiche où on en est. */
  function missions(liste, ctx, apres) {
    let i = 0;
    const zone = ctx.el("div", { class: "mission", role: "status" });
    const montre = () => {
      if (i < liste.length) {
        const t = liste[i].t || liste[i];
        zone.innerHTML = ctx.riche(`🎯 ${liste.length > 1 ? `Mission ${i + 1} / ${liste.length} : ` : "Mission : "}${t}`);
      } else {
        zone.className = "mission fini";
        zone.textContent = "🌟 Bravo, mission accomplie ! ⭐";
        ctx.reussi();
        if (apres) apres();
      }
    };
    montre();
    return {
      zone,
      get actuelle() { return liste[i]; },
      get index() { return i; },
      get finie() { return i >= liste.length; },
      suivante() { i++; montre(); }
    };
  }
  const memes = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
  const retour = ctx => ctx.el("div", { class: "retour", role: "status" });
  function dire(z, classe, texte, ctx) { z.className = "retour " + classe; z.innerHTML = ctx.riche(texte); }

  /* ---------- Maquette d'une fenêtre : on explore puis on retrouve les zones ---------- */
  S.maquette = (r, o, ctx) => {
    const { el, melange } = ctx;
    const infos = el("div", { class: "maq-infos", role: "status", html: "Cliquez sur une zone pour découvrir à quoi elle sert." });
    let defi = null;
    const ratees = new Set();
    const mq = el("div", { class: "maq" + (o.classe ? " " + o.classe : ""), style: `grid-template-columns:${o.colonnes};grid-template-rows:${o.lignes}` });
    // Le décor (fond d'écran, barre des tâches…) : dessiné sous les zones, il ne se clique pas.
    (o.decor || []).forEach(d => mq.append(el("div", { class: "maq-decor " + (d.classe || ""), style: `grid-area:${d.aire}`, "aria-hidden": "true", html: d.html || "" })));
    const nomDe = b => b.querySelector(".zone-nom");
    const titre = el("div", { class: "mission", hidden: true, role: "status" });
    o.zones.forEach((z, i) => {
      const b = el("button", { class: "zone" + (z.classe ? " " + z.classe : ""), type: "button", style: `grid-area:${z.aire}`, "aria-label": z.nom });
      if (z.dessin) b.append(el("span", { class: "zone-dessin", "aria-hidden": "true", html: z.dessin }));
      b.append(el("span", { class: "zone-nom", html: z.nom }));
      b.addEventListener("click", () => {
        if (defi) {
          if (i === defi[0]) {
            b.classList.add("ok");
            nomDe(b).textContent = o.zones[i].nom;
            defi.shift();
            if (defi.length) montre(); else {
              defi = null;
              titre.className = "mission fini";
              titre.textContent = "🌟 Toutes les zones sont retrouvées ! ⭐";
              const detail = o.zones.map((z, n) => ({ q: z.nom, ok: !ratees.has(n), donne: ratees.has(n) ? "trouvée après une erreur" : "trouvée du premier coup" }));
              const score = detail.filter(x => x.ok).length;
              ctx.reussi({ type: "Retrouver les zones", score, total: o.zones.length, detail });
              infos.hidden = false;
              infos.replaceChildren(ctx.blocScore(score, o.zones.length));
              lancer.hidden = false;
              lancer.textContent = "Recommencer le défi";
            }
          } else {
            b.classList.add("ko");
            ratees.add(defi[0]);
            setTimeout(() => b.classList.remove("ko"), 600);
          }
          return;
        }
        noms().forEach(x => x.classList.remove("choisi"));
        b.classList.add("choisi");
        infos.innerHTML = ctx.riche(`<strong>${z.nom}</strong> : ${z.texte}`);
      });
      mq.append(b);
    });
    const noms = () => [...mq.querySelectorAll(".zone")];
    function montre() { titre.innerHTML = ctx.riche(`🎯 Cliquez sur : <strong>${o.zones[defi[0]].nom}</strong>`); }
    const lancer = el("button", { class: "btn btn-petit", type: "button", onclick: () => {
      defi = melange(o.zones.map((z, i) => i));
      ratees.clear();
      noms().forEach((b, i) => {
        b.classList.remove("ok", "ko", "choisi");
        nomDe(b).textContent = "?";
      });
      titre.hidden = false;
      titre.className = "mission";
      infos.hidden = true;
      lancer.hidden = true;
      montre();
    } }, "🎯 Le défi : retrouver chaque zone");
    r.append(titre, mq, infos, el("div", { class: "barre-btn" }, lancer));
  };

  /* ---------- Modes d'affichage avec Windows + P ---------- */
  S.projection = (r, o, ctx) => {
    const { el } = ctx;
    const modes = [
      ["Écran du PC uniquement", "Seul l'écran principal reste actif.", ["allume", "eteint"], ["Écran 1", "Éteint"], false],
      ["Dupliquer", "Les deux écrans affichent la même image.", ["allume", "allume"], ["Même image", "Même image"], false],
      ["Étendre", "Les écrans forment un seul grand bureau.", ["allume gauche", "allume droite"], ["Grand bureau…", "…sur deux écrans"], true],
      ["Second écran uniquement", "Seul l'écran externe est utilisé.", ["eteint", "allume"], ["Éteint", "Écran 2"], false]
    ];
    const ecrans = el("div", { class: "ecrans" });
    const texte = el("p", { role: "status", style: "font-weight:700;text-align:center;margin:0" });
    const outils = el("div", { class: "sim-outils" }, el("span", { html: "{Windows+P} :" }));
    modes.forEach((m, i) => outils.append(el("button", { class: "outil", type: "button", onclick: () => choisir(i) }, m[0])));
    function choisir(i) {
      const m = modes[i];
      [...outils.querySelectorAll("button")].forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      ecrans.className = "ecrans" + (m[4] ? " colle" : "");
      ecrans.replaceChildren(el("div", { class: "mon " + m[2][0] }, m[3][0]), el("div", { class: "mon " + m[2][1] }, m[3][1]));
      texte.textContent = m[1];
    }
    outils.firstChild.innerHTML = ctx.riche("{Windows} + {P} :");
    choisir(0);
    r.append(outils, ecrans, texte);
  };

  /* ---------- Ancrer des fenêtres (Snap) ---------- */
  S.snap = (r, o, ctx) => {
    const { el } = ctx;
    const places = {
      "Moitié gauche": [0, 0, 50, 100], "Moitié droite": [50, 0, 50, 100], "Coin haut gauche": [0, 0, 50, 50], "Coin haut droit": [50, 0, 50, 50],
      "Coin bas gauche": [0, 50, 50, 50], "Coin bas droit": [50, 50, 50, 50], "Plein écran": [0, 0, 100, 100]
    };
    const fen = {
      Word: el("div", { class: "fen" }, "📄 Word"),
      Excel: el("div", { class: "fen" }, "📊 Excel")
    };
    const pos = { Word: null, Excel: null };
    const place = (n, p) => {
      const [x, y, w, h] = places[p];
      fen[n].style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
      pos[n] = p;
    };
    fen.Word.style.cssText = "left:9%;top:12%;width:42%;height:52%";
    fen.Excel.style.cssText = "left:36%;top:32%;width:42%;height:52%";
    let active = "Word";
    const m = missions([
      { t: "ancrez <strong>Word</strong> sur la moitié gauche de l'écran.", n: "Word", p: "Moitié gauche" },
      { t: "ancrez <strong>Excel</strong> sur la moitié droite.", n: "Excel", p: "Moitié droite" },
      { t: "passez <strong>Word</strong> dans le coin haut gauche.", n: "Word", p: "Coin haut gauche" }
    ], ctx);
    const choixF = el("div", { class: "sim-outils" }, el("span", { style: "font-weight:800" }, "Fenêtre :"));
    Object.keys(fen).forEach(n => choixF.append(el("button", { class: "outil", type: "button", "aria-pressed": String(n === active), "data-n": n, onclick: e => {
      active = n;
      choixF.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === n)));
    } }, n)));
    const dest = el("div", { class: "sim-outils" }, ...Object.keys(places).map(p => el("button", { class: "outil", type: "button", onclick: () => {
      place(active, p);
      const a = m.actuelle;
      if (a && a.n === active && a.p === p) m.suivante();
    } }, p)));
    r.append(m.zone, el("div", { class: "bureau-snap", role: "img", "aria-label": "Bureau avec les fenêtres Word et Excel" }, fen.Word, fen.Excel), el("div", { style: "height:10px" }), choixF, dest);
  };

  /* ---------- Sélection dans l'Explorateur : Maj et Ctrl pour de vrai ---------- */
  S.selection = (r, o, ctx) => {
    const { el } = ctx;
    const fichiers = ["Budget_2026.xlsx", "Compte_rendu.docx", "Facture_mars.pdf", "Lettre_client.docx", "Logo.png", "Photo_equipe.jpg", "Planning.xlsx", "Presentation.pptx"];
    const sel = new Set();
    let ancre = 0, ctrl = false, maj = false;
    const m = missions([
      { t: "sélectionnez seulement <strong>Facture_mars.pdf</strong> (un simple clic).", attendu: [2] },
      { t: "sélectionnez les fichiers qui se suivent, de <strong>Compte_rendu</strong> à <strong>Logo</strong> : clic sur le premier, {Maj} enfoncée, clic sur le dernier.", attendu: [1, 2, 3, 4] },
      { t: "sélectionnez <strong>Budget</strong>, <strong>Logo</strong> et <strong>Planning</strong>, qui ne se suivent pas : {Ctrl} enfoncée et un clic sur chacun.", attendu: [0, 4, 6] }
    ], ctx);
    const liste = el("div", { class: "expl" }, el("div", { class: "expl-tete" }, "📁 Documents > Formation"));
    const compte = el("p", { role: "status", style: "margin:7px 0 0;font-weight:700;font-size:.92rem" }, "0 élément sélectionné");
    const boutons = fichiers.map((f, i) => {
      const b = el("button", { class: "elem", type: "button", "aria-pressed": "false" }, el("span", { "aria-hidden": "true" }, "📄"), el("span", {}, f));
      b.addEventListener("click", e => {
        const avecMaj = e.shiftKey || maj, avecCtrl = e.ctrlKey || e.metaKey || ctrl;
        if (avecMaj) {
          sel.clear();
          for (let k = Math.min(ancre, i); k <= Math.max(ancre, i); k++) sel.add(k);
        } else if (avecCtrl) {
          sel.has(i) ? sel.delete(i) : sel.add(i);
          ancre = i;
        } else {
          sel.clear();
          sel.add(i);
          ancre = i;
        }
        maj_();
      });
      liste.append(b);
      return b;
    });
    function maj_() {
      boutons.forEach((b, i) => {
        b.classList.toggle("sel", sel.has(i));
        b.setAttribute("aria-pressed", String(sel.has(i)));
      });
      compte.textContent = sel.size > 1 ? `${sel.size} éléments sélectionnés` : `${sel.size} élément sélectionné`;
      const a = m.actuelle;
      if (a && memes(sel, new Set(a.attendu))) {
        m.suivante();
        sel.clear();
        setTimeout(maj_, 700);
      }
    }
    const tMaj = el("button", { class: "outil", type: "button", "aria-pressed": "false", onclick: () => { maj = !maj; ctrl = false; touches(); } }, "Maj enfoncée");
    const tCtrl = el("button", { class: "outil", type: "button", "aria-pressed": "false", onclick: () => { ctrl = !ctrl; maj = false; touches(); } }, "Ctrl enfoncée");
    function touches() { tMaj.setAttribute("aria-pressed", String(maj)); tCtrl.setAttribute("aria-pressed", String(ctrl)); }
    r.append(m.zone, liste, compte,
      el("p", { style: "margin:9px 0 5px;font-size:.92rem", html: "Utilisez les vraies touches de votre clavier. Sur tablette, ces boutons les remplacent :" }),
      el("div", { class: "sim-outils" }, tMaj, tCtrl));
  };

  /* ---------- Modes d'affichage de l'Explorateur ---------- */
  S.affichages = (r, o, ctx) => {
    const { el } = ctx;
    const f = [
      ["📁", "00-DIRECTION", "08/05/2026 15:50", "Dossier de fichiers", ""],
      ["📁", "01_RH_ET_SOCIAL", "08/05/2026 15:57", "Dossier de fichiers", ""],
      ["📊", "Budget_Agence_2026.xlsx", "12/05/2026 09:10", "Feuille Excel", "28 Ko"],
      ["📄", "Compte_rendu_mai.docx", "14/05/2026 11:02", "Document Word", "54 Ko"],
      ["🖼️", "Logo_Principal.png", "02/05/2026 16:40", "Image PNG", "212 Ko"],
      ["📕", "Facture_2026-05.pdf", "20/05/2026 08:30", "Document PDF", "96 Ko"]
    ];
    const vues = {
      "Grandes icônes": ["Des vignettes en grille. La taille se règle : très grandes, grandes, moyennes ou petites.", () => el("div", { class: "vues-icones grand" }, ...f.map(x => el("div", {}, el("b", {}, x[0]), x[1])))],
      "Petites icônes": ["La même grille, avec des icônes plus petites : plus de fichiers tiennent à l'écran.", () => el("div", { class: "vues-icones" }, ...f.map(x => el("div", {}, el("b", {}, x[0]), x[1])))],
      "Liste": ["Des colonnes compactes avec de petites icônes. Pratique pour parcourir beaucoup de fichiers.", () => el("div", { class: "vues-liste" }, ...f.map(x => el("div", {}, `${x[0]} ${x[1]}`)))],
      "Détails": ["Nom, date, type et taille en colonnes. Idéal pour trier et comparer les fichiers.", () => el("div", { class: "defile-x" }, el("table", { class: "mini-t" },
        el("thead", {}, el("tr", {}, ...["Nom", "Modifié le", "Type", "Taille"].map(t => el("th", {}, t)))),
        el("tbody", {}, ...f.map(x => el("tr", {}, el("td", {}, `${x[0]} ${x[1]}`), el("td", {}, x[2]), el("td", {}, x[3]), el("td", {}, x[4]))))))],
      "Mosaïques": ["Une icône moyenne avec le nom. Bon compromis entre lisibilité et densité d'information.", () => el("div", { class: "vues-mosa" }, ...f.map(x => el("div", {}, el("b", {}, x[0]), el("span", {}, x[1]))))],
      "Contenu": ["Chaque élément sur une ligne, avec des informations. Un aperçu rapide sans ouvrir le fichier.", () => el("div", { class: "vues-cont" }, ...f.map(x => el("div", {}, el("b", {}, x[0]), el("span", {}, x[1], el("small", {}, `${x[3]} · ${x[2]}`)))))]
    };
    const zone = el("div", { class: "expl" });
    const texte = el("p", { role: "status", style: "margin:8px 0 0;font-weight:700" });
    const outils = el("div", { class: "sim-outils" }, ...Object.keys(vues).map(n => el("button", { class: "outil", type: "button", "data-n": n, onclick: () => choisir(n) }, n)));
    function choisir(n) {
      outils.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === n)));
      zone.replaceChildren(el("div", { class: "expl-tete" }, "📁 ENTREPRISE_LUMINA_DESIGN"), vues[n][1]());
      texte.textContent = vues[n][0];
    }
    choisir("Grandes icônes");
    r.append(outils, zone, texte);
  };

  /* ---------- Arborescence : on ouvre les dossiers et le chemin s'écrit ---------- */
  S.arborescence = (r, o, ctx) => {
    const { el } = ctx;
    const arbre = { n: "Disque dur (C:)", i: "💽", e: [
      { n: "Programmes", i: "📁", e: [{ n: "Microsoft Office", i: "📁", e: [{ n: "WINWORD.EXE", i: "⚙️" }] }] },
      { n: "Utilisateurs", i: "📁", e: [{ n: "Documents", i: "📁", e: [
        { n: "Travail", i: "📁", e: [{ n: "Rapport_2024.docx", i: "📄" }, { n: "Budget_2024.xlsx", i: "📊" }] },
        { n: "Fichier.docx", i: "📄" }
      ] }, { n: "Images", i: "📁", e: [{ n: "Photo.jpg", i: "🖼️" }] }] }
    ] };
    const m = missions([
      { t: "ouvrez les dossiers pour trouver <strong>Rapport_2024.docx</strong>.", n: "Rapport_2024.docx" },
      { t: "trouvez maintenant <strong>Photo.jpg</strong>.", n: "Photo.jpg" }
    ], ctx);
    const chemin = el("div", { class: "expl-tete", role: "status" }, "C:\\");
    const ouverts = new Set(["Disque dur (C:)"]);
    let actif = null;
    const zone = el("div", { style: "padding:8px" });
    function rendu(noeud, parents) {
      const li = el("li");
      const cheminN = [...parents, noeud.n];
      const b = el("button", { type: "button", class: actif === noeud.n ? "sel" : "", "aria-expanded": noeud.e ? String(ouverts.has(noeud.n)) : null, onclick: () => {
        actif = noeud.n;
        if (noeud.e) ouverts.has(noeud.n) ? ouverts.delete(noeud.n) : ouverts.add(noeud.n);
        chemin.textContent = "C:\\" + cheminN.slice(1).join("\\");
        if (m.actuelle && m.actuelle.n === noeud.n) m.suivante();
        dessine();
      } }, el("span", { "aria-hidden": "true" }, noeud.e ? (ouverts.has(noeud.n) ? "📂" : noeud.i) : noeud.i), noeud.n);
      li.append(b);
      if (noeud.e && ouverts.has(noeud.n)) li.append(el("ul", { class: "arbre" }, ...noeud.e.map(x => rendu(x, cheminN))));
      return li;
    }
    function dessine() { zone.replaceChildren(el("ul", { class: "arbre racine" }, rendu(arbre, []))); }
    dessine();
    r.append(m.zone, el("div", { class: "expl" }, chemin, zone));
  };

  /* ---------- Déplacer ou copier : voir la différence ---------- */
  S.deplacer = (r, o, ctx) => {
    const { el } = ctx;
    let A = ["rapport.docx", "photo.jpg", "budget.xlsx"], B = [];
    let sel = null, presse = null, histo = [];
    const m = missions([
      { t: "<strong>copiez</strong> rapport.docx dans Archives : il doit exister aux deux endroits.", ok: () => A.includes("rapport.docx") && B.includes("rapport.docx") },
      { t: "<strong>déplacez</strong> photo.jpg dans Archives : il ne doit rester qu'à un seul endroit.", ok: () => !A.includes("photo.jpg") && B.includes("photo.jpg") }
    ], ctx);
    const info = retour(ctx);
    const boiteA = el("div", { class: "dossier-boite" }), boiteB = el("div", { class: "dossier-boite" });
    let dest = "A";
    function fichier(f, d) {
      return el("button", { class: "fichier-v" + (sel && sel.f === f && sel.d === d ? " sel" : "") + (presse && presse.type === "x" && presse.f === f && presse.d === d ? " coupe" : ""), type: "button", onclick: () => { sel = { f, d }; dessine(); } }, "📄 " + f);
    }
    function dessine() {
      boiteA.replaceChildren(el("h4", {}, "📁 Documents"), ...A.map(f => fichier(f, "A")));
      boiteB.replaceChildren(el("h4", {}, "📁 Archives"), ...B.map(f => fichier(f, "B")));
      if (!B.length) boiteB.append(el("small", {}, "(dossier vide)"));
    }
    const action = (type) => {
      if (!sel) return dire(info, "ko", "Sélectionnez d'abord un fichier.", ctx);
      presse = { type, f: sel.f, d: sel.d };
      dire(info, "info", type === "x" ? `{Ctrl+X} : ${sel.f} est coupé. Il attend d'être collé.` : `{Ctrl+C} : ${sel.f} est copié. L'original ne bouge pas.`, ctx);
      dessine();
    };
    const coller = () => {
      if (!presse) return dire(info, "ko", "Rien à coller : utilisez d'abord {Ctrl+C} ou {Ctrl+X}.", ctx);
      const cible = presse.d === "A" ? B : A, source = presse.d === "A" ? A : B;
      if (cible.includes(presse.f)) return dire(info, "ko", "Ce fichier est déjà dans ce dossier.", ctx);
      histo.push([A.slice(), B.slice()]);
      cible.push(presse.f);
      if (presse.type === "x") {
        source.splice(source.indexOf(presse.f), 1);
        dire(info, "info", `Déplacé : ${presse.f} n'existe plus qu'à un seul endroit.`, ctx);
      } else dire(info, "info", `Copié : ${presse.f} existe maintenant en deux exemplaires.`, ctx);
      presse = null; sel = null;
      if (m.actuelle && m.actuelle.ok()) m.suivante();
      dessine();
    };
    const outils = el("div", { class: "sim-outils" },
      el("button", { class: "outil", type: "button", onclick: () => action("c"), html: "{Ctrl+C} Copier" }),
      el("button", { class: "outil", type: "button", onclick: () => action("x"), html: "{Ctrl+X} Couper" }),
      el("button", { class: "outil", type: "button", onclick: coller, html: "{Ctrl+V} Coller dans l'autre dossier" }),
      el("button", { class: "outil", type: "button", onclick: () => {
        if (!histo.length) return dire(info, "ko", "Rien à annuler.", ctx);
        [A, B] = histo.pop();
        dire(info, "info", "{Ctrl+Z} : la dernière action est annulée.", ctx);
        dessine();
      }, html: "{Ctrl+Z} Annuler" }));
    dessine();
    r.append(m.zone, el("div", { class: "deux-dossiers" }, boiteA, boiteB), outils, info);
  };

  /* ---------- Nommer ses fichiers : les règles se vérifient en direct ---------- */
  S.nommage = (r, o, ctx) => {
    const { el } = ctx;
    const cas = [
      { nom: "rapport final.xlsx", ctx: "un rapport de ventes de mai 2024", ext: ".xlsx", ex: "Rapport_Ventes_2024-05.xlsx" },
      { nom: "mon cv copie.docx", ctx: "le CV de Jean Martin", ext: ".docx", ex: "CV_Martin_Jean.docx" },
      { nom: "facture été.pdf", ctx: "une facture du client Alpha, mai 2024", ext: ".pdf", ex: "Facture_ClientAlpha_2024-05.pdf" }
    ];
    const m = missions(cas.map(c => ({ t: `renommez « ${c.nom} » : c'est ${c.ctx}.`, c })), ctx, () => { saisie.disabled = true; valider.disabled = true; });
    const saisie = el("input", { type: "text", autocomplete: "off", spellcheck: "false", "aria-label": "Nouveau nom du fichier", style: "flex:1 1 220px", value: cas[0].nom });
    const regles = [
      ["Pas d'espace", v => !/\s/.test(v)],
      ["Pas d'accent", v => v === v.normalize("NFD").replace(/[̀-ͯ]/g, "") && !/[çœæ]/i.test(v)],
      ["Une structure claire : au moins deux parties reliées par _", (v, c) => v.replace(c.ext, "").split("_").filter(x => x.length > 1).length >= 2],
      ["L'extension est conservée", (v, c) => v.toLowerCase().endsWith(c.ext)],
      ["Pas de nom vague (nouveau, final, copie, document1)", v => !/(nouveau|final|copie|document\d*)/i.test(v)]
    ];
    const ul = el("ul", { class: "regles" });
    const info = retour(ctx);
    const verifie = () => {
      const c = m.actuelle && m.actuelle.c;
      if (!c) return false;
      const res = regles.map(([t, f]) => f(saisie.value.trim(), c));
      ul.replaceChildren(...regles.map(([t], i) => el("li", { class: res[i] ? "ok" : "ko" }, t)));
      return res.every(Boolean);
    };
    saisie.addEventListener("input", () => { verifie(); info.className = "retour"; info.textContent = ""; });
    const valider = el("button", { class: "btn btn-petit", type: "button" }, "Renommer ({F2})");
    valider.innerHTML = ctx.riche("Renommer {F2}");
    const envoi = () => {
      if (verifie()) {
        const c = m.actuelle.c;
        dire(info, "ok", `Parfait ! Autre exemple possible : ${c.ex}`, ctx);
        m.suivante();
        if (m.actuelle) { saisie.value = m.actuelle.c.nom; verifie(); }
      } else {
        const c = m.actuelle.c;
        dire(info, "ko", `Pas encore : regardez les règles en rouge. Exemple de modèle : Contenu_Contexte_Date${c.ext}`, ctx);
      }
    };
    valider.addEventListener("click", envoi);
    saisie.addEventListener("keydown", e => { if (e.key === "Enter") envoi(); });
    verifie();
    r.append(m.zone, el("div", { class: "sim-outils" }, saisie, valider), ul, info);
  };

  /* ---------- Word : sélectionner avec la marge ---------- */
  S["word-selection"] = (r, o, ctx) => {
    const { el } = ctx;
    const paras = [
      ["La bureautique regroupe les outils", "qui servent à produire des documents."],
      ["Word permet de rédiger des lettres", "et de mettre en forme des rapports."]
    ];
    const m = missions([
      { t: "sélectionnez une <strong>ligne entière</strong> : 1 clic dans la marge, à gauche du texte.", type: "ligne" },
      { t: "sélectionnez un <strong>paragraphe entier</strong> : double-clic dans la marge.", type: "para" },
      { t: "sélectionnez <strong>tout le document</strong> : triple-clic dans la marge.", type: "doc" },
      { t: "sélectionnez un seul <strong>mot</strong> : double-clic sur ce mot.", type: "mot" }
    ], ctx);
    const doc = el("div", { class: "doc" });
    const info = el("p", { role: "status", style: "margin:7px 0 0;font-weight:700;font-size:.95rem" }, "Rien n'est sélectionné.");
    const lignes = [];
    function efface() { doc.querySelectorAll(".sel").forEach(x => x.classList.remove("sel")); }
    function marque(type, nom) {
      info.textContent = "Sélectionné : " + nom;
      if (m.actuelle && m.actuelle.type === type) m.suivante();
    }
    function clicMarge(p, l, n) {
      efface();
      if (n >= 3) { lignes.forEach(x => x.t.classList.add("sel")); marque("doc", "tout le document"); }
      else if (n === 2) { lignes.filter(x => x.p === p).forEach(x => x.t.classList.add("sel")); marque("para", "le paragraphe"); }
      else { lignes.find(x => x.p === p && x.l === l).t.classList.add("sel"); marque("ligne", "la ligne"); }
    }
    paras.forEach((para, p) => {
      const bloc = el("div", { class: "doc-para" });
      para.forEach((txt, l) => {
        const t = el("div", { class: "doc-txt" });
        txt.split(" ").forEach((mot, i) => {
          const s = el("span", {}, mot);
          s.addEventListener("click", e => {
            if (e.detail === 2) { efface(); s.classList.add("sel"); marque("mot", `le mot « ${mot} »`); }
            else if (e.detail >= 3) { efface(); lignes.filter(x => x.p === p).forEach(x => x.t.classList.add("sel")); info.textContent = "Sélectionné : le paragraphe"; }
          });
          t.append(s, " ");
        });
        const mg = el("button", { class: "doc-marge", type: "button", "aria-label": `Marge, ligne ${l + 1} du paragraphe ${p + 1}` }, "⇗");
        mg.addEventListener("click", e => clicMarge(p, l, e.ctrlKey ? 3 : (e.detail || nbClavier)));
        lignes.push({ p, l, t });
        bloc.append(el("div", { class: "doc-ligne" }, mg, t));
      });
      doc.append(bloc);
    });
    let nbClavier = 1;
    const alt = el("div", { class: "sim-outils", style: "margin-top:9px" },
      el("span", { style: "font-size:.9rem;font-weight:700" }, "Sans souris, avec Tab puis Entrée dans la marge :"),
      ...[[1, "1 clic"], [2, "Double-clic"], [3, "Triple-clic"]].map(([n, t]) => el("button", { class: "outil btn-petit", type: "button", "aria-pressed": String(n === 1), "data-n": n, onclick: e => {
        nbClavier = n;
        alt.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.n === n)));
      } }, t)));
    r.append(m.zone, doc, info, alt);
  };

  /* ---------- Word : mettre en forme ---------- */
  S["word-forme"] = (r, o, ctx) => {
    const { el } = ctx;
    const lignes = [
      { t: "Compte rendu de réunion", g: false, i: false, s: false, taille: 12, al: "left" },
      { t: "La réunion s'est tenue lundi matin avec toute l'équipe du service.", g: false, i: false, s: false, taille: 12, al: "left" },
      { t: "Prochaine réunion : vendredi à 10 h.", g: false, i: false, s: false, taille: 12, al: "left" }
    ];
    let actif = 0;
    const m = missions([
      { t: "mettez le <strong>titre</strong> (1ʳᵉ ligne) en <strong>gras</strong>, <strong>taille 16</strong>.", ok: () => lignes[0].g && lignes[0].taille === 16 },
      { t: "<strong>centrez</strong> le titre.", ok: () => lignes[0].al === "center" },
      { t: "<strong>justifiez</strong> la 2ᵉ ligne.", ok: () => lignes[1].al === "justify" },
      { t: "mettez la dernière ligne en <strong>italique</strong>.", ok: () => lignes[2].i }
    ], ctx);
    const zone = el("div", { class: "doc lignes-f", style: "padding:8px" });
    function dessine() {
      zone.replaceChildren(...lignes.map((l, i) => el("button", { type: "button", class: i === actif ? "sel" : "", "aria-pressed": String(i === actif),
        style: `font-weight:${l.g ? 800 : 500};font-style:${l.i ? "italic" : "normal"};text-decoration:${l.s ? "underline" : "none"};font-size:${l.taille / 12}em;text-align:${l.al}`,
        onclick: () => { actif = i; dessine(); } }, l.t)));
    }
    const ch = fn => () => {
      fn(lignes[actif]);
      dessine();
      while (m.actuelle && m.actuelle.ok()) m.suivante();
    };
    const taille = el("select", { "aria-label": "Taille de police", onchange: e => ch(l => l.taille = +e.target.value)() }, ...[11, 12, 14, 16].map(n => el("option", { value: n, selected: n === 12 }, String(n))));
    const outils = el("div", { class: "sim-outils" },
      el("button", { class: "outil", type: "button", title: "Gras (Ctrl+G)", onclick: ch(l => l.g = !l.g) }, el("b", {}, "G")),
      el("button", { class: "outil", type: "button", title: "Italique (Ctrl+I)", onclick: ch(l => l.i = !l.i) }, el("i", {}, "I")),
      el("button", { class: "outil", type: "button", title: "Souligné (Ctrl+U)", onclick: ch(l => l.s = !l.s) }, el("u", {}, "S")),
      taille,
      ...[["left", "Gauche"], ["center", "Centré"], ["right", "Droite"], ["justify", "Justifié"]].map(([a, t]) => el("button", { class: "outil", type: "button", onclick: ch(l => l.al = a) }, t)));
    dessine();
    r.append(m.zone, outils, zone, el("p", { style: "margin:7px 0 0;font-size:.92rem", html: "Cliquez d'abord sur la ligne à modifier, puis sur un outil." }));
  };

  /* ---------- Word : les styles et la table des matières ---------- */
  S["word-styles"] = (r, o, ctx) => {
    const { el } = ctx;
    const lignes = [
      { t: "1. Présentation de la société", a: "T1", s: "N" },
      { t: "Alpha Services accompagne les PME depuis dix ans.", a: "N", s: "N" },
      { t: "1.1 Les chiffres clés", a: "T2", s: "N" },
      { t: "Le chiffre d'affaires a progressé en 2024.", a: "N", s: "N" },
      { t: "2. Les perspectives", a: "T1", s: "N" },
      { t: "2.1 Les nouveaux marchés", a: "T2", s: "N" }
    ];
    let actif = 0, couleur = "#17324d", tdm = false, perime = false;
    const noms = { T1: "Titre 1", T2: "Titre 2", N: "Normal" };
    const info = retour(ctx);
    const m = missions([
      { t: "appliquez <strong>Titre 1</strong> aux titres de parties, <strong>Titre 2</strong> aux sous-titres. Le reste reste en Normal.", ok: () => lignes.every(l => l.a === l.s) },
      { t: "changez la couleur du style <strong>Titre 1</strong> : tous les titres changent d'un coup.", ok: () => couleur !== "#17324d" },
      { t: "insérez la <strong>table des matières</strong> automatique (onglet Références).", ok: () => tdm },
      { t: "ajoutez une partie au document, puis <strong>mettez à jour</strong> la table.", ok: () => tdm && !perime && lignes.length > 6 }
    ], ctx);
    const zone = el("div", { class: "doc lignes-f", style: "padding:8px" });
    const table = el("div");
    function dessine() {
      zone.replaceChildren(...lignes.map((l, i) => el("button", { type: "button", class: (i === actif ? "sel " : "") + (l.s === "T1" ? "st-t1" : l.s === "T2" ? "st-t2" : ""), style: l.s === "T1" ? `color:${couleur}` : "", "aria-pressed": String(i === actif), onclick: () => { actif = i; dessine(); } }, l.t)));
      table.replaceChildren();
      if (tdm) {
        const titres = (table.dataset.ok ? JSON.parse(table.dataset.ok) : []);
        table.append(el("div", { class: "tdm" }, el("strong", {}, "Table des matières"), ...titres.map(([t, s]) => el("div", { class: s === "T2" ? "n2" : "" }, `${t} ........ ${titres.findIndex(x => x[0] === t) + 1}`)),
          perime ? el("p", { style: "margin:5px 0 0;color:#8c1d13;font-weight:800" }, "⚠ Le document a changé : la table n'est plus à jour.") : null));
      }
    }
    const fixeTdm = () => { table.dataset.ok = JSON.stringify(lignes.filter(l => l.s !== "N").map(l => [l.t, l.s])); };
    const verif = () => { while (m.actuelle && m.actuelle.ok()) m.suivante(); };
    const styles = el("div", { class: "sim-outils" }, ...Object.entries(noms).map(([k, n]) => el("button", { class: "outil", type: "button", onclick: () => { lignes[actif].s = k; dessine(); verif(); } }, n)));
    const autres = el("div", { class: "sim-outils" },
      el("button", { class: "outil", type: "button", onclick: () => { couleur = couleur === "#17324d" ? "#b42318" : couleur === "#b42318" ? "#0b7285" : "#b42318"; dessine(); verif(); } }, "🎨 Modifier le style Titre 1"),
      el("button", { class: "outil", type: "button", onclick: () => {
        if (!lignes.some(l => l.s === "T1")) return dire(info, "ko", "Word ne trouve aucun titre : appliquez d'abord les styles de titre.", ctx);
        tdm = true; perime = false; fixeTdm(); info.className = "retour"; info.textContent = ""; dessine(); verif();
      } }, "📑 Insérer la table des matières"),
      el("button", { class: "outil", type: "button", onclick: () => {
        if (lignes.length > 6) return dire(info, "info", "La partie 3 est déjà ajoutée.", ctx);
        lignes.push({ t: "3. La conclusion", a: "T1", s: "T1" });
        perime = tdm;
        dessine();
      } }, "➕ Ajouter une partie"),
      el("button", { class: "outil", type: "button", onclick: () => {
        if (!tdm) return dire(info, "ko", "Insérez d'abord la table des matières.", ctx);
        perime = false; fixeTdm(); dessine(); verif();
      } }, "🔄 Mettre à jour la table"));
    dessine();
    r.append(m.zone, el("p", { style: "margin:0 0 7px;font-size:.92rem" }, "Cliquez sur une ligne, puis sur un style :"), styles, zone, el("div", { style: "height:9px" }), autres, table, info);
  };

  /* ---------- Word : le publipostage ---------- */
  S.publipostage = (r, o, ctx) => {
    const { el } = ctx;
    const gens = [
      { Prénom: "Alice", Nom: "Durand", Ville: "Lyon" },
      { Prénom: "Karim", Nom: "Benali", Ville: "Lille" },
      { Prénom: "Marie", Nom: "Petit", Ville: "Nantes" }
    ];
    const ordre = ["Prénom", "Nom", "Ville"];
    let places = 0, apercu = false, i = 0, fusion = false;
    const m = missions([
      { t: "cliquez sur les champs dans l'ordre pour remplir la lettre : <strong>Prénom</strong>, <strong>Nom</strong>, <strong>Ville</strong>.", ok: () => places === 3 },
      { t: "activez <strong>Aperçu des résultats</strong> et regardez chaque destinataire.", ok: () => apercu },
      { t: "cliquez sur <strong>Terminer &amp; fusionner</strong>.", ok: () => fusion }
    ], ctx);
    const lettre = el("div", { class: "lettre" });
    const info = retour(ctx);
    const champ = (nom, p, g = gens[i]) => {
      if (p >= places) return el("span", { class: "champ-vide" }, "?");
      return apercu ? el("span", { class: "champ-v" }, g[nom]) : el("span", { class: "champ-f" }, `«${nom}»`);
    };
    const texte = g => [ "Bonjour ", champ("Prénom", 0, g), " ", champ("Nom", 1, g), ",", el("br"), "Vous êtes convoqué(e) à la réunion du 12 mars, à ", champ("Ville", 2, g), ".", el("br"), "Cordialement." ];
    const barre = el("div", { class: "sim-outils" });
    function dessine() {
      if (fusion) {
        lettre.className = "";
        lettre.replaceChildren(...gens.map(g => el("div", { class: "lettre", style: "margin-bottom:7px" }, ...texte(g))));
        barre.replaceChildren();
        info.className = "retour ok";
        info.textContent = "1 lettre type + 1 liste de 3 personnes = 3 courriers personnalisés.";
        return;
      }
      lettre.replaceChildren(...texte());
      barre.replaceChildren(
        ...ordre.map((n, k) => el("button", { class: "outil", type: "button", disabled: places > k, onclick: () => {
          if (k === places) { places++; info.className = "retour"; info.textContent = ""; }
          else dire(info, "ko", `Dans cette lettre, le champ suivant est «${ordre[places]}».`, ctx);
          verif();
        } }, `«${n}»`)),
        el("button", { class: "outil", type: "button", "aria-pressed": String(apercu), onclick: () => {
          if (places < 3) return dire(info, "ko", "Insérez d'abord tous les champs.", ctx);
          apercu = !apercu; verif();
        } }, "👁 Aperçu des résultats"),
        apercu ? el("button", { class: "outil", type: "button", "aria-label": "Destinataire précédent", onclick: () => { i = (i + gens.length - 1) % gens.length; dessine(); } }, "◀") : null,
        apercu ? el("span", { style: "font-weight:800" }, `${i + 1} / ${gens.length}`) : null,
        apercu ? el("button", { class: "outil", type: "button", "aria-label": "Destinataire suivant", onclick: () => { i = (i + 1) % gens.length; dessine(); } }, "▶") : null,
        el("button", { class: "outil", type: "button", onclick: () => {
          if (!apercu) return dire(info, "ko", "Toujours prévisualiser avant de fusionner !", ctx);
          fusion = true; verif();
        } }, "✅ Terminer & fusionner"));
    }
    function verif() { while (m.actuelle && m.actuelle.ok()) m.suivante(); dessine(); }
    const source = el("div", { class: "defile-x", style: "margin-bottom:9px" }, el("table", { class: "mini-t" },
      el("thead", {}, el("tr", {}, ...ordre.map(n => el("th", {}, n)))),
      el("tbody", {}, ...gens.map(g => el("tr", {}, ...ordre.map(n => el("td", {}, g[n])))))));
    dessine();
    r.append(m.zone, el("strong", {}, "📊 La source de données (Excel)"), source, barre, el("strong", {}, "📄 Le document principal (Word)"), lettre, info);
  };

  /* ---------- Excel : le calcul des formules ---------- */
  const LETTRES = "ABCDEFGHIJ";
  function evalue(source, cellule, noms = {}) {
    const txt = source.replace(/^=/, "");
    const reg = /\s*("(?:[^"])*"|\$?[A-Za-z]{1,2}\$?\d+|\$?[A-Za-z]:\$?[A-Za-z]|\d+(?:[.,]\d+)?|[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ_.0-9]*|<>|<=|>=|[-+*/()=<>;:%])/y;
    const jetons = [];
    let pos = 0;
    while (pos < txt.length) {
      reg.lastIndex = pos;
      const j = reg.exec(txt);
      if (!j) { if (!txt.slice(pos).trim()) break; throw "#NOM?"; }
      jetons.push(j[1]);
      pos = reg.lastIndex;
    }
    let k = 0;
    const voit = () => jetons[k];
    const prend = t => { if (jetons[k] === t) { k++; return true; } return false; };
    const nombre = v => {
      if (v === "" || v === null || v === undefined) return 0;
      if (typeof v === "number") return v;
      if (typeof v === "boolean") return v ? 1 : 0;
      if (Array.isArray(v)) return nombre(v[0]);
      const n = parseFloat(String(v).replace(",", "."));
      if (isNaN(n)) throw "#VALEUR!";
      return n;
    };
    const plage = (a, b) => {
      const cl = s => s.replace(/\$/g, "").toUpperCase();
      const [ca, la] = [cl(a).charCodeAt(0) - 65, parseInt(cl(a).slice(1))];
      const [cb, lb] = [cl(b).charCodeAt(0) - 65, parseInt(cl(b).slice(1))];
      const res = [];
      for (let c = Math.min(ca, cb); c <= Math.max(ca, cb); c++)
        for (let l = Math.min(la, lb); l <= Math.max(la, lb); l++) res.push(cellule(LETTRES[c] + l));
      return res;
    };
    const aplat = args => args.flat(Infinity);
    const nums = args => aplat(args).filter(x => typeof x === "number");
    const critere = c => {
      if (typeof c === "number") return x => x === c;
      const m = String(c).match(/^(<>|<=|>=|<|>|=)?(.*)$/);
      const op = m[1] || "=";
      const v = m[2];
      const n = parseFloat(v.replace(",", "."));
      if (!isNaN(n) && /^[\d.,\s]+$/.test(v)) {
        return x => typeof x === "number" && (op === ">" ? x > n : op === "<" ? x < n : op === ">=" ? x >= n : op === "<=" ? x <= n : op === "<>" ? x !== n : x === n);
      }
      const re = new RegExp("^" + v.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$", "i");
      return x => op === "<>" ? !re.test(String(x)) : re.test(String(x));
    };
    const fonctions = {
      SOMME: a => nums(a).reduce((s, x) => s + x, 0),
      MOYENNE: a => { const n = nums(a); if (!n.length) throw "#DIV/0!"; return n.reduce((s, x) => s + x, 0) / n.length; },
      MIN: a => Math.min(...nums(a)),
      MAX: a => Math.max(...nums(a)),
      NB: a => nums(a).length,
      NBVAL: a => aplat(a).filter(x => x !== "" && x !== null && x !== undefined).length,
      SI: a => a[0] ? a[1] : a[2],
      "NB.SI": a => { const t = critere(a[1]); return [].concat(a[0]).filter(t).length; },
      "SOMME.SI": a => {
        const t = critere(a[1]), p = [].concat(a[0]), s = a[2] ? [].concat(a[2]) : p;
        return p.reduce((tot, x, i) => tot + (t(x) && typeof s[i] === "number" ? s[i] : 0), 0);
      }
    };
    function compare() {
      let g = somme();
      while (["=", "<>", "<", ">", "<=", ">="].includes(voit())) {
        const op = jetons[k++], d = somme();
        const a = typeof g === "string" ? g.toLowerCase() : g === "" ? 0 : g;
        const b = typeof d === "string" ? d.toLowerCase() : d === "" ? 0 : d;
        g = op === "=" ? a === b : op === "<>" ? a !== b : op === "<" ? a < b : op === ">" ? a > b : op === "<=" ? a <= b : a >= b;
      }
      return g;
    }
    function somme() {
      let g = produit();
      while (voit() === "+" || voit() === "-") {
        const op = jetons[k++], d = produit();
        g = op === "+" ? nombre(g) + nombre(d) : nombre(g) - nombre(d);
      }
      return g;
    }
    function produit() {
      let g = unaire();
      while (voit() === "*" || voit() === "/") {
        const op = jetons[k++], d = unaire();
        if (op === "/" && nombre(d) === 0) throw "#DIV/0!";
        g = op === "*" ? nombre(g) * nombre(d) : nombre(g) / nombre(d);
      }
      return g;
    }
    function unaire() {
      if (prend("-")) return -nombre(unaire());
      if (prend("+")) return nombre(unaire());
      let v = atome();
      while (prend("%")) v = nombre(v) / 100;
      return v;
    }
    function atome() {
      const t = jetons[k++];
      if (t === undefined) throw "#N/A";
      if (t === "(") { const v = compare(); if (!prend(")")) throw "#NOM?"; return v; }
      if (t[0] === '"') return t.slice(1, -1);
      if (/^\d/.test(t)) return parseFloat(t.replace(",", "."));
      if (/^\$?[A-Za-z]:\$?[A-Za-z]$/.test(t)) {
        const c = t.replace(/\$/g, "").toUpperCase();
        return plage(c[0] + "1", c[2] + "12");
      }
      if (/^\$?[A-Za-z]{1,2}\$?\d+$/.test(t)) {
        if (prend(":")) return plage(t, jetons[k++] || "");
        return cellule(t.replace(/\$/g, "").toUpperCase());
      }
      const U = t.toUpperCase();
      if (voit() === "(") {
        k++;
        const f = fonctions[U];
        if (!f) throw "#NOM?";
        const args = [];
        if (!prend(")")) {
          do { args.push(prend(";") ? "" : compare()); } while (prend(";"));
          if (!prend(")")) throw "#NOM?";
        }
        return f(args);
      }
      const nom = Object.keys(noms).find(n => n.toUpperCase() === U);
      if (nom) { const [a, b] = noms[nom].split(":"); return b ? plage(a, b) : cellule(a); }
      if (U === "VRAI") return true;
      if (U === "FAUX") return false;
      throw "#NOM?";
    }
    const res = compare();
    if (k < jetons.length) throw "#NOM?";
    return Array.isArray(res) ? res[0] : res;
  }

  S.excel = (r, o, ctx) => {
    const { el } = ctx;
    const hauteur = o.donnees.length, largeur = Math.max(...o.donnees.map(l => l.length));
    const brut = {};
    o.donnees.forEach((l, y) => l.forEach((v, x) => { if (v !== "" && v !== null) brut[LETTRES[x] + (y + 1)] = v; }));
    const liste = o.missions || [];
    const m = liste.length ? missions(liste, ctx, () => { aide.hidden = true; vise = null; dessine(); }) : null;
    let actif = liste[0] ? liste[0].cellule : "A1", vise = liste[0] ? liste[0].cellule : null;
    function valeur(c, pile = new Set()) {
      const b = brut[c];
      if (b === undefined) return "";
      if (typeof b === "string" && b[0] === "=") {
        if (pile.has(c)) throw "#REF!";
        const p = new Set(pile).add(c);
        return evalue(b, x => valeur(x, p), o.noms);
      }
      return b;
    }
    const affiche = c => {
      try {
        const v = valeur(c);
        if (typeof v === "number") return Math.round(v * 100) / 100 + "";
        if (typeof v === "boolean") return v ? "VRAI" : "FAUX";
        return v;
      } catch (e) { return typeof e === "string" ? e : "#NOM?"; }
    };
    const nomZone = el("div", { class: "xl-nom", title: "Zone Nom" });
    const saisie = el("input", { type: "text", autocomplete: "off", spellcheck: "false", "aria-label": "Barre de formule" });
    const info = retour(ctx);
    const grille = el("div", { class: "xl" });
    const aide = el("button", { class: "btn btn-petit", type: "button", onclick: () => {
      if (m && m.actuelle) dire(info, "info", `Un indice : ${m.actuelle.aide || "Toute formule commence par ="}`, ctx);
    } }, "💡 Un indice");
    if (!m) aide.hidden = true;
    function dessine() {
      const tete = el("tr", {}, el("th", {}), ...Array.from({ length: largeur }, (_, x) => el("th", { scope: "col" }, LETTRES[x])));
      const corps = Array.from({ length: hauteur }, (_, y) => el("tr", {}, el("th", { scope: "row" }, String(y + 1)), ...Array.from({ length: largeur }, (_, x) => {
        const c = LETTRES[x] + (y + 1);
        const v = affiche(c);
        const estTexte = v !== "" && isNaN(parseFloat(v)) && v[0] !== "#";
        return el("td", { class: (c === actif ? "actif " : "") + (c === vise ? "vise " : "") + (estTexte ? "txt" : "") },
          el("button", { type: "button", "aria-label": `Cellule ${c}${v !== "" ? ", " + v : ""}`, onclick: () => choisir(c) }, v));
      })));
      grille.replaceChildren(el("table", {}, el("thead", {}, tete), el("tbody", {}, ...corps)));
      nomZone.textContent = actif;
      saisie.value = brut[actif] === undefined ? "" : brut[actif];
    }
    function choisir(c, focus = true) {
      actif = c;
      dessine();
      if (focus) saisie.focus({ preventScroll: true });
    }
    function valider() {
      const v = saisie.value.trim();
      if (v === "") delete brut[actif];
      else if (v[0] === "=") brut[actif] = v;
      else {
        const n = parseFloat(v.replace(",", "."));
        brut[actif] = /^-?[\d]+([.,]\d+)?$/.test(v) ? n : v;
        if (/^(somme|moyenne|min|max|nb|si)\b|\(/i.test(v)) dire(info, "ko", "Excel lit ceci comme du texte : toute formule commence par =", ctx);
      }
      const a = affiche(actif);
      if (a[0] === "#") {
        dire(info, "ko", a === "#NOM?" ? "#NOM? : Excel ne reconnaît pas un mot. Vérifiez l'orthographe, les parenthèses et les ; entre les éléments." : `${a} : le calcul est impossible. Vérifiez les cellules utilisées.`, ctx);
      } else if (v[0] === "=") { info.className = "retour"; info.textContent = ""; }
      if (m && m.actuelle) {
        const q = m.actuelle;
        let bon = false;
        try {
          const val = valeur(q.cellule);
          bon = String(brut[q.cellule])[0] === "=" && (typeof q.attendu === "number" ? Math.abs(val - q.attendu) < .01 : String(val).toLowerCase() === String(q.attendu).toLowerCase());
          if (bon && q.contient && !new RegExp(q.contient, "i").test(String(brut[q.cellule]))) bon = false;
        } catch {}
        if (bon) {
          dire(info, "ok", `Bravo ! ${q.cellule} affiche ${affiche(q.cellule)}.`, ctx);
          m.suivante();
          if (m.actuelle) { vise = m.actuelle.cellule; actif = vise; }
        } else if (actif === q.cellule && a[0] !== "#" && v) {
          dire(info, "ko", "Le résultat n'est pas encore celui attendu. Relisez la mission ou demandez un indice.", ctx);
        }
      }
      dessine();
    }
    saisie.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); valider(); } });
    dessine();
    if (m) r.append(m.zone);
    r.append(el("div", { class: "xl-barre" }, nomZone, el("span", { "aria-hidden": "true", style: "font-style:italic;font-weight:800;color:#107c41" }, "fx"), saisie,
      el("button", { class: "btn btn-petit", type: "button", onclick: valider }, "✓ Entrée")), grille, info, el("div", { class: "barre-btn" }, aide));
  };
  S.excel.evalue = evalue;

  /* ---------- Excel : la recopie incrémentée ---------- */
  S.recopie = (r, o, ctx) => {
    const { el } = ctx;
    const jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
    const mois = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin"];
    const series = {
      "Lundi": { d: ["Lundi"], n: i => jours[i % 7], c: () => "Lundi", t: "Les jours et les mois sont reconnus : Excel complète la série." },
      "Janvier": { d: ["Janvier"], n: i => mois[i % 6], c: () => "Janvier", t: "Les jours et les mois sont reconnus : Excel complète la série." },
      "1 puis 2": { d: [1, 2], n: i => i + 1, c: i => [1, 2][i % 2], t: "Avec 2 cellules sélectionnées, Excel détecte le pas (+1)." },
      "5 puis 10": { d: [5, 10], n: i => 5 * (i + 1), c: i => [5, 10][i % 2], t: "Avec 2 cellules sélectionnées, Excel détecte le pas (+5)." },
      "1 seul": { d: [1], n: () => 1, c: i => i + 1, t: "Un nombre seul est recopié à l'identique. Avec Ctrl enfoncée, Excel compte : 1, 2, 3…" },
      "=A1*B1": { d: ["=A1*B1"], n: i => `=A${i + 1}*B${i + 1}`, c: i => `=A${i + 1}*B${i + 1}`, t: "Les références relatives s'adaptent à chaque ligne." },
      "Total": { d: ["Total"], n: () => "Total", c: () => "Total", t: "Un texte simple est recopié sans incrémenter." }
    };
    let choix = "Lundi", nb = 1, ctrl = false;
    const zone = el("div", { class: "xl" }), texte = el("p", { role: "status", style: "font-weight:700;margin:8px 0 0" });
    const outils = el("div", { class: "sim-outils" }, ...Object.keys(series).map(n => el("button", { class: "outil", type: "button", "data-n": n, onclick: () => { choix = n; nb = series[n].d.length; dessine(); } }, n)));
    const bCtrl = el("button", { class: "outil", type: "button", "aria-pressed": "false", onclick: () => { ctrl = !ctrl; bCtrl.setAttribute("aria-pressed", String(ctrl)); dessine(); } }, "Ctrl enfoncée");
    function dessine() {
      const s = series[choix];
      outils.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === choix)));
      const lignes = [];
      for (let i = 0; i < 8; i++) {
        const v = i < s.d.length ? s.d[i] : i < nb ? (ctrl ? s.c(i) : s.n(i)) : "";
        lignes.push(el("tr", {}, el("th", { scope: "row" }, String(i + 1)), el("td", { class: (i === nb - 1 ? "actif" : "") + (typeof v === "string" ? " txt" : ""), style: i < s.d.length ? "background:#e9f5ee" : "" }, el("button", { type: "button", tabindex: "-1", "aria-hidden": "true" }, String(v)))));
      }
      zone.replaceChildren(el("table", {}, el("thead", {}, el("tr", {}, el("th", {}), el("th", { scope: "col" }, "A"))), el("tbody", {}, ...lignes)));
      texte.textContent = nb > s.d.length ? s.t : "Tirez la poignée pour voir ce qu'Excel propose.";
    }
    dessine();
    r.append(el("p", { style: "margin:0 0 6px;font-weight:800" }, "1. Choisissez un départ :"), outils,
      el("div", { class: "sim-outils" }, el("span", { style: "font-weight:800" }, "2. Tirez :"),
        el("button", { class: "btn btn-petit btn-fort", type: "button", onclick: () => { nb = Math.min(8, nb + 1); dessine(); } }, "⬇ Tirer la poignée"),
        bCtrl,
        el("button", { class: "btn btn-petit", type: "button", onclick: () => { nb = series[choix].d.length; dessine(); } }, "Effacer")),
      zone, texte);
  };

  /* ---------- Excel : références relatives et absolues ---------- */
  S.references = (r, o, ctx) => {
    const { el } = ctx;
    const prix = [100, 250, 80, 40];
    const formes = ["B1", "$B$1", "B$1", "$B1"];
    let f = 0, recopie = false;
    const m = missions([{ t: "calculez la TVA de toutes les lignes : trouvez l'écriture qui garde le taux fixe quand on recopie." }], ctx);
    const zone = el("div", { class: "xl" });
    const info = el("p", { role: "status", style: "font-weight:700;margin:8px 0 0" });
    const fige = () => formes[f].includes("$1");
    const refLigne = i => (fige() ? formes[f] : formes[f].replace("1", String(1 + i)));
    const bF4 = el("button", { class: "btn btn-petit btn-fort", type: "button", onclick: () => { f = (f + 1) % 4; recopie = false; dessine(); }, html: "Appuyer sur {F4}" });
    function dessine() {
      const lignes = prix.map((p, i) => {
        const montre = i === 0 || recopie;
        const fo = `=A${i + 3}*${refLigne(i)}`;
        const taux = i === 0 || fige() ? .2 : 0;
        return el("tr", {}, el("th", { scope: "row" }, String(i + 3)), el("td", {}, el("button", { type: "button", tabindex: "-1" }, String(p))),
          el("td", { class: "txt" }, el("button", { type: "button", tabindex: "-1" }, montre ? fo : "")),
          el("td", { style: montre && !taux ? "background:#fdeceb" : montre ? "background:#e2f6ea" : "" }, el("button", { type: "button", tabindex: "-1" }, montre ? String(p * taux) : "")));
      });
      zone.replaceChildren(el("table", {},
        el("thead", {}, el("tr", {}, el("th", {}), ...["A", "B", "C"].map(x => el("th", { scope: "col" }, x)))),
        el("tbody", {},
          el("tr", {}, el("th", { scope: "row" }, "1"), el("td", { class: "txt" }, el("button", { type: "button", tabindex: "-1" }, "Taux de TVA")), el("td", { style: "background:#fff3cf" }, el("button", { type: "button", tabindex: "-1" }, "20%")), el("td", {})),
          el("tr", {}, el("th", { scope: "row" }, "2"), ...["Prix", "Formule", "TVA"].map(x => el("td", { class: "txt" }, el("button", { type: "button", tabindex: "-1" }, x)))),
          ...lignes)));
      const types = { "B1": "relative : la ligne et la colonne changent quand on recopie", "$B$1": "absolue : rien ne bouge", "B$1": "mixte : seule la ligne 1 est figée", "$B1": "mixte : seule la colonne B est figée" };
      info.innerHTML = ctx.riche(`Taux écrit <code>${formes[f]}</code>, référence ${types[formes[f]]}.` + (recopie ? (fige() ? " Toutes les lignes utilisent bien B1. ✓" : " Le taux glisse vers des cellules vides : la TVA est fausse !") : ""));
    }
    dessine();
    r.append(m.zone, el("div", { class: "sim-outils" }, bF4,
      el("button", { class: "btn btn-petit", type: "button", onclick: () => { recopie = true; dessine(); if (fige() && !m.finie) m.suivante(); } }, "⬇ Recopier vers le bas")), zone, info);
  };

  /* ---------- Excel : trier et filtrer ---------- */
  S.trifiltre = (r, o, ctx) => {
    const { el } = ctx;
    const donnees = [["Dupont", "Nord", 1200], ["Martin", "Sud", 850], ["Bernard", "Nord", 430], ["Petit", "Est", 1500], ["Robert", "Sud", 990], ["Richard", "Est", 310], ["Durand", "Nord", 760], ["Moreau", "Sud", 1120]];
    let tri = null, sens = 1;
    const services = new Set(["Nord", "Sud", "Est"]);
    const m = missions([
      { t: "triez la colonne <strong>Nom</strong> de A à Z.", ok: () => tri === 0 && sens === 1 },
      { t: "triez les <strong>Ventes</strong> du plus grand au plus petit.", ok: () => tri === 2 && sens === -1 },
      { t: "filtrez pour n'afficher que la région <strong>Nord</strong>.", ok: () => services.size === 1 && services.has("Nord") }
    ], ctx);
    const zone = el("div", { class: "defile-x" });
    const info = el("p", { role: "status", style: "font-weight:700;margin:8px 0 0" });
    const verif = () => { while (m.actuelle && m.actuelle.ok()) m.suivante(); dessine(); };
    const noms = ["Nom", "Région", "Ventes"];
    function dessine() {
      const lignes = donnees.filter(l => services.has(l[1])).sort((a, b) => tri === null ? 0 : (tri === 2 ? a[2] - b[2] : a[tri].localeCompare(b[tri], "fr")) * sens);
      zone.replaceChildren(el("table", { class: "mini-t" },
        el("thead", {}, el("tr", {}, ...noms.map((n, i) => el("th", { class: i === 2 ? "num" : "", "aria-sort": tri === i ? (sens > 0 ? "ascending" : "descending") : null }, n + (tri === i ? (sens > 0 ? " ▲" : " ▼") : ""))))),
        el("tbody", {}, ...lignes.map(l => el("tr", {}, el("td", {}, l[0]), el("td", {}, l[1]), el("td", { class: "num" }, l[2] + " €"))))));
      info.textContent = `${lignes.length} lignes affichées sur ${donnees.length}.` + (lignes.length < donnees.length ? " Les autres sont masquées, pas supprimées." : "");
    }
    const bTri = (i, s, t) => el("button", { class: "outil", type: "button", onclick: () => { tri = i; sens = s; verif(); } }, t);
    dessine();
    r.append(m.zone,
      el("div", { class: "sim-outils" }, el("span", { style: "font-weight:800" }, "Trier :"), bTri(0, 1, "Nom A → Z"), bTri(0, -1, "Nom Z → A"), bTri(2, 1, "Ventes ↗ plus petit d'abord"), bTri(2, -1, "Ventes ↘ plus grand d'abord")),
      el("div", { class: "sim-outils" }, el("span", { style: "font-weight:800" }, "Filtrer la région :"), ...["Nord", "Sud", "Est"].map(s => el("label", { class: "champ" },
        el("input", { type: "checkbox", checked: true, onchange: e => { e.target.checked ? services.add(s) : services.delete(s); verif(); } }), s))),
      zone, info);
  };

  /* ---------- Excel : la mise en forme conditionnelle ---------- */
  S.mfc = (r, o, ctx) => {
    const { el } = ctx;
    const ventes = [["Lundi", 80], ["Mardi", 145], ["Mercredi", 60], ["Jeudi", 210], ["Vendredi", 120], ["Samedi", 95]];
    let mode = "Surbrillance", op = "sup", seuil = 150;
    const m = missions([{ t: "alertez sur les <strong>ventes inférieures à 100 €</strong> : règle « Inférieur à » et seuil à 100." }], ctx);
    const zone = el("div", { class: "defile-x" });
    const max = 210;
    const icone = v => v >= 140 ? "🟢" : v >= 90 ? "🟡" : "🔴";
    const nuance = v => { const t = (v - 60) / 150; return `rgb(${Math.round(226 - t * 170)},${Math.round(243 - t * 90)},${Math.round(246 - t * 60)})`; };
    function dessine() {
      zone.replaceChildren(el("table", { class: "mini-t" }, el("thead", {}, el("tr", {}, el("th", {}, "Jour"), el("th", {}, "Ventes"))),
        el("tbody", {}, ...ventes.map(([j, v]) => {
          const vrai = op === "inf" ? v < seuil : v > seuil;
          const style = mode === "Surbrillance" && vrai ? "background:#fdeceb;color:#8c1d13;font-weight:800" : mode === "Nuances" ? `background:${nuance(v)}` : "";
          const cont = [];
          if (mode === "Barres") cont.push(el("span", { class: "barre-donnee", style: `width:${v / max * 110}px` }));
          if (mode === "Icônes") cont.push(icone(v) + " ");
          cont.push(v + " €");
          return el("tr", {}, el("td", {}, j), el("td", { style }, ...cont));
        }))));
    }
    const nSeuil = el("output", {}, "");
    const curseur = el("input", { type: "range", min: 50, max: 220, step: 10, value: seuil, "aria-label": "Seuil en euros", oninput: e => { seuil = +e.target.value; nSeuil.textContent = seuil + " €"; verif(); } });
    nSeuil.textContent = seuil + " €";
    const selOp = el("select", { "aria-label": "Type de règle", onchange: e => { op = e.target.value; verif(); } }, el("option", { value: "sup" }, "Supérieur à…"), el("option", { value: "inf" }, "Inférieur à…"));
    const reglage = el("div", {}, el("div", { class: "sim-outils" }, selOp), el("div", { class: "curseur" }, el("span", {}, "Seuil de la règle"), nSeuil, curseur));
    const modes = el("div", { class: "sim-outils" }, ...["Surbrillance", "Barres", "Nuances", "Icônes"].map(n => el("button", { class: "outil", type: "button", "aria-pressed": String(n === mode), "data-n": n, onclick: () => {
      mode = n;
      modes.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === n)));
      reglage.hidden = n !== "Surbrillance";
      dessine();
    } }, n === "Barres" ? "Barres de données" : n === "Nuances" ? "Nuances de couleurs" : n === "Icônes" ? "Jeux d'icônes" : "Règle de surbrillance")));
    function verif() {
      if (m.actuelle && op === "inf" && seuil === 100) m.suivante();
      dessine();
    }
    dessine();
    r.append(m.zone, modes, reglage, zone);
  };

  /* ---------- Excel : le tableau croisé dynamique ---------- */
  S.tcd = (r, o, ctx) => {
    const { el } = ctx;
    const source = [
      ["Café", "Nord", "Janvier", 320], ["Café", "Sud", "Janvier", 210], ["Thé", "Nord", "Janvier", 150], ["Thé", "Sud", "Janvier", 90], ["Chocolat", "Nord", "Janvier", 400], ["Chocolat", "Sud", "Janvier", 260],
      ["Café", "Nord", "Février", 280], ["Café", "Sud", "Février", 240], ["Thé", "Nord", "Février", 170], ["Thé", "Sud", "Février", 120], ["Chocolat", "Nord", "Février", 350], ["Chocolat", "Sud", "Février", 310]
    ];
    const champs = ["Produit", "Région", "Mois"];
    let photo = source.map(l => l.slice());
    let cfg = { l: "Région", c: "", v: "Somme", f: "" };
    let change = false;
    const m = missions([
      { t: "analysez les ventes par produit et par mois : <strong>Lignes = Produit</strong>, <strong>Colonnes = Mois</strong>.", ok: () => cfg.l === "Produit" && cfg.c === "Mois" && cfg.v === "Somme" },
      { t: "ajoutez un filtre pour ne voir que la région <strong>Nord</strong>.", ok: () => cfg.f === "Nord" },
      { t: "cliquez sur <strong>Modifier la source</strong>, puis sur <strong>Actualiser</strong> pour voir le changement.", ok: () => change === "fait" }
    ], ctx);
    const zone = el("div", { class: "defile-x" });
    const info = el("p", { role: "status", style: "font-weight:700;margin:8px 0 0" });
    const calc = t => !t.length ? "" : cfg.v === "Somme" ? t.reduce((a, b) => a + b, 0) : cfg.v === "Moyenne" ? Math.round(t.reduce((a, b) => a + b, 0) / t.length) : cfg.v === "Nombre" ? t.length : Math.max(...t);
    function dessine() {
      const iL = champs.indexOf(cfg.l), iC = champs.indexOf(cfg.c);
      const lignes = photo.filter(x => !cfg.f || x[1] === cfg.f);
      const vL = [...new Set(lignes.map(x => x[iL]))];
      const vC = iC >= 0 ? [...new Set(lignes.map(x => x[iC]))] : [];
      const val = (a, b) => calc(lignes.filter(x => (a === null || x[iL] === a) && (b === null || x[iC] === b)).map(x => x[3]));
      zone.replaceChildren(el("table", { class: "mini-t" },
        el("thead", {}, el("tr", {}, el("th", {}, cfg.l), ...vC.map(c => el("th", { class: "num" }, c)), el("th", { class: "num" }, vC.length ? "Total" : `${cfg.v} des ventes`))),
        el("tbody", {}, ...vL.map(a => el("tr", {}, el("td", {}, a), ...vC.map(c => el("td", { class: "num" }, String(val(a, c)))), el("td", { class: "num tot" }, String(val(a, null)))))),
        el("tfoot", {}, el("tr", {}, el("td", {}, "Total général"), ...vC.map(c => el("td", { class: "num" }, String(val(null, c)))), el("td", { class: "num" }, String(val(null, null)))))));
    }
    const sel = (cle, nom, options) => el("label", { class: "champ" }, nom + " ", el("select", { onchange: e => {
      cfg[cle] = e.target.value;
      if (cfg.c === cfg.l) { cfg.c = ""; [...r.querySelectorAll("select")][1].value = ""; }
      verif();
    } }, ...options.map(([v, t]) => el("option", { value: v, selected: cfg[cle] === v }, t))));
    function verif() { while (m.actuelle && m.actuelle.ok()) m.suivante(); dessine(); }
    dessine();
    r.append(m.zone,
      el("div", { class: "sim-outils" },
        sel("l", "Lignes", champs.map(c => [c, c])),
        sel("c", "Colonnes", [["", "(aucune)"], ...champs.map(c => [c, c])]),
        sel("v", "Valeurs", ["Somme", "Moyenne", "Nombre", "Max"].map(c => [c, c])),
        sel("f", "Filtre", [["", "(toutes les régions)"], ["Nord", "Nord"], ["Sud", "Sud"]])),
      zone, info,
      el("div", { class: "barre-btn" },
        el("button", { class: "btn btn-petit", type: "button", onclick: () => {
          source[0][3] += 100;
          change = true;
          info.textContent = "La source a changé (Café, Nord, Janvier : +100 €). Le TCD, lui, n'a pas bougé.";
        } }, "✏️ Modifier la source"),
        el("button", { class: "btn btn-petit btn-fort", type: "button", onclick: () => {
          photo = source.map(l => l.slice());
          if (change) { change = "fait"; info.textContent = "Actualisé : le TCD a rechargé les données."; }
          else info.textContent = "Rien de nouveau dans la source pour le moment.";
          verif();
        } }, "🔄 Actualiser")));
  };

  /* ---------- Excel : le graphique suit les données ---------- */
  S.graphique = (r, o, ctx) => {
    const { el } = ctx;
    const d = [["Janvier", 1200], ["Février", 1350], ["Mars", 1000]];
    const parts = ["#0a7ea4", "#d9480f", "#6741d9"];
    let type = "Histogramme";
    const NS = "http://www.w3.org/2000/svg";
    const s = (t, a, txt) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (txt !== undefined) n.textContent = txt; return n; };
    const zone = el("div", { class: "graph" });
    const bulle = v => s("title", {}, `${v[0]} : ${v[1]} €`);
    function dessine() {
      const W = 460, H = 240, g = 46, b = 30, h = 14, max = Math.max(...d.map(x => x[1]), 100) * 1.12;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": `${type} des ventes : ` + d.map(x => `${x[0]} ${x[1]} euros`).join(", ") });
      const y = v => H - b - (v / max) * (H - b - h);
      const pasX = (W - g - 10) / d.length;
      const encre = "#4b5c66";
      if (type !== "Camembert") {
        [0, .5, 1].forEach(t => {
          const v = Math.round(max * t / 100) * 100;
          svg.append(s("line", { x1: g, x2: W - 10, y1: y(v), y2: y(v), stroke: "#e6e6e1" }), s("text", { x: g - 6, y: y(v) + 4, "text-anchor": "end", "font-size": 11, fill: encre }, String(v)));
        });
        d.forEach((v, i) => svg.append(s("text", { x: g + pasX * (i + .5), y: H - 10, "text-anchor": "middle", "font-size": 12, fill: encre }, v[0])));
      }
      if (type === "Histogramme") {
        d.forEach((v, i) => {
          const l = Math.min(pasX * .5, 58), x = g + pasX * (i + .5) - l / 2, yy = y(v[1]), r0 = 4;
          const p = s("path", { d: `M${x},${y(0)}V${yy + r0}Q${x},${yy} ${x + r0},${yy}H${x + l - r0}Q${x + l},${yy} ${x + l},${yy + r0}V${y(0)}Z`, fill: parts[0] });
          p.append(bulle(v));
          svg.append(p);
        });
      } else if (type === "Courbe") {
        const pts = d.map((v, i) => [g + pasX * (i + .5), y(v[1])]);
        svg.append(s("polyline", { points: pts.map(p => p.join(",")).join(" "), fill: "none", stroke: parts[0], "stroke-width": 2 }));
        pts.forEach((p, i) => {
          const c = s("circle", { cx: p[0], cy: p[1], r: 5, fill: parts[0], stroke: "#fff", "stroke-width": 2 });
          c.append(bulle(d[i]));
          svg.append(c);
        });
      } else {
        const tot = d.reduce((a, x) => a + x[1], 0) || 1;
        let a = -Math.PI / 2;
        const cx = 150, cy = H / 2, R = 96;
        d.forEach((v, i) => {
          const fin = a + v[1] / tot * Math.PI * 2;
          const grand = fin - a > Math.PI ? 1 : 0;
          const p = s("path", { d: `M${cx},${cy}L${cx + R * Math.cos(a)},${cy + R * Math.sin(a)}A${R},${R} 0 ${grand} 1 ${cx + R * Math.cos(fin)},${cy + R * Math.sin(fin)}Z`, fill: parts[i], stroke: "#fff", "stroke-width": 2 });
          p.append(bulle(v));
          svg.append(p);
          const ly = 62 + i * 42;
          svg.append(s("rect", { x: 290, y: ly - 11, width: 12, height: 12, rx: 3, fill: parts[i] }), s("text", { x: 309, y: ly, "font-size": 14, fill: "#1b2a33" }, `${v[0]} : ${Math.round(v[1] / tot * 100)} %`));
          a = fin;
        });
      }
      zone.replaceChildren(svg);
    }
    const types = el("div", { class: "sim-outils" }, ...["Histogramme", "Courbe", "Camembert"].map(n => el("button", { class: "outil", type: "button", "aria-pressed": String(n === type), "data-n": n, onclick: () => {
      type = n;
      types.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === n)));
      dessine();
    } }, n)));
    const table = el("table", { class: "mini-t" }, el("thead", {}, el("tr", {}, el("th", {}, "Mois"), el("th", {}, "Ventes (modifiables)"))),
      el("tbody", {}, ...d.map((v, i) => el("tr", {}, el("td", {}, v[0]), el("td", {}, el("input", { type: "number", min: 0, step: 50, value: v[1], "aria-label": `Ventes de ${v[0]}`, style: "width:110px", oninput: e => { d[i][1] = Math.max(0, +e.target.value || 0); dessine(); } }))))));
    dessine();
    r.append(types, zone, el("div", { class: "defile-x", style: "margin-top:9px" }, table),
      el("p", { style: "margin:7px 0 0;font-size:.92rem;font-weight:700" }, "Changez un chiffre : le graphique se met à jour tout seul."));
  };

  /* ---------- PowerPoint : présenter au clavier ---------- */
  S.diaporama = (r, o, ctx) => {
    const { el } = ctx;
    const diapos = [
      { t: "Notre projet", l: ["Présentation à l'équipe"], d: "#e7f0fb" },
      { t: "Le contexte", l: ["Pourquoi ce projet", "Pour qui", "Quand"], d: "#fff3cf" },
      { t: "Trois idées clés", l: ["Une idée par diapositive", "Peu de texte", "Un visuel fort"], d: "#e2f6ea" },
      { t: "Le planning", l: ["Janvier : préparation", "Mars : lancement"], d: "#fdeceb" },
      { t: "Merci !", l: ["Vos questions ?"], d: "#f0e8fb" }
    ];
    let i = 0, vus = 1, ecran = "", tape = "", quitte = false;
    const m = missions([
      { t: "cliquez dans la diapositive, puis passez à la suivante avec {→} ou {Espace}.", ok: () => i >= 1 },
      { t: "allez directement à la diapositive 4 : tapez {4} puis {Entrée}.", ok: () => i === 3 && !ecran },
      { t: "faites une pause discrète : écran noir avec {B}.", ok: () => ecran === "b" },
      { t: "quittez le diaporama avec {Échap}.", ok: () => quitte }
    ], ctx);
    const scene = el("div", { class: "scene", tabindex: "0", role: "application", "aria-label": "Diaporama : utilisez le clavier" });
    const info = el("p", { role: "status", style: "font-weight:700;margin:8px 0 0;font-size:.95rem" });
    const verif = () => { while (m.actuelle && m.actuelle.ok()) m.suivante(); };
    function dessine() {
      if (quitte) {
        scene.replaceChildren(el("div", { class: "scene-blanc" }, "Fin du diaporama. Cliquez ici pour le relancer."));
        info.textContent = "";
        return;
      }
      const d = diapos[i];
      const vue = el("div", { class: "diapo", style: `--diapo:${d.d}` }, el("h4", {}, d.t), el("ul", {}, ...d.l.slice(0, vus).map(x => el("li", {}, x))));
      scene.replaceChildren(vue);
      if (ecran === "b") scene.append(el("div", { class: "scene-noir" }, "Écran noir : appuyez sur B pour revenir"));
      if (ecran === "w") scene.append(el("div", { class: "scene-blanc" }, "Écran blanc : appuyez sur W pour revenir"));
      info.textContent = `Diapositive ${i + 1} / ${diapos.length}` + (vus < d.l.length ? " · l'animation suivante attend un clic" : "") + (tape ? ` · numéro tapé : ${tape}` : "");
    }
    function avance() {
      const d = diapos[i];
      if (vus < d.l.length) vus++;
      else if (i < diapos.length - 1) { i++; vus = 1; }
    }
    function recule() { if (i > 0) { i--; vus = diapos[i].l.length; } }
    const action = t => {
      if (quitte) { quitte = false; i = 0; vus = 1; dessine(); return; }
      if (ecran && t !== "b" && t !== "w" && t !== "esc") { ecran = ""; dessine(); return; }
      if (t === "next") { avance(); }
      if (t === "prev") recule();
      if (t === "b") ecran = ecran === "b" ? "" : "b";
      if (t === "w") ecran = ecran === "w" ? "" : "w";
      if (t === "esc") { quitte = true; ecran = ""; }
      verif();
      dessine();
    };
    scene.addEventListener("click", () => { scene.focus({ preventScroll: true }); action("next"); });
    scene.addEventListener("keydown", e => {
      const k = e.key;
      if (/^\d$/.test(k)) { tape += k; dessine(); e.preventDefault(); return; }
      if (k === "Enter" && tape) {
        const n = parseInt(tape);
        tape = "";
        if (n >= 1 && n <= diapos.length) { i = n - 1; vus = diapos[i].l.length; ecran = ""; }
        verif(); dessine(); e.preventDefault();
        return;
      }
      const map = { ArrowRight: "next", Enter: "next", " ": "next", ArrowLeft: "prev", Backspace: "prev", b: "b", B: "b", w: "w", W: "w", Escape: "esc" };
      if (map[k]) { e.preventDefault(); e.stopPropagation(); action(map[k]); }
    });
    dessine();
    const b = (t, a) => el("button", { class: "outil", type: "button", html: t, onclick: () => { action(a); } });
    r.append(m.zone, scene, info,
      el("div", { class: "sim-outils", style: "margin-top:9px" }, b("{←} Précédente", "prev"), b("{→} Suivante", "next"), b("{B} Noir", "b"), b("{W} Blanc", "w"), b("{Échap} Quitter", "esc"),
        el("button", { class: "outil", type: "button", html: "{4} {Entrée}", onclick: () => { if (quitte) return; ecran = ""; i = 3; vus = diapos[3].l.length; verif(); dessine(); } })));
  };

  /* ---------- PowerPoint : le masque change toutes les diapositives ---------- */
  S.masque = (r, o, ctx) => {
    const { el } = ctx;
    const titres = ["Titre", "Sommaire", "Contexte", "Résultats", "Conclusion"];
    let fond = "#ffffff", texte = "#1b2a33", logo = false, police = "inherit";
    const m = missions([
      { t: "dans le masque, ajoutez le <strong>logo</strong>.", ok: () => logo },
      { t: "choisissez une <strong>couleur de fond</strong> : toutes les diapositives changent d'un seul coup.", ok: () => fond !== "#ffffff" }
    ], ctx);
    const zone = el("div", { class: "vignettes" });
    function dessine() {
      zone.replaceChildren(...titres.map(t => el("div", { class: "vignette", style: `background:${fond};color:${texte};font-family:${police}` }, logo ? el("em", { "aria-hidden": "true" }, "🦋") : null, t, el("i"), el("i"), el("i"))));
    }
    const verif = () => { while (m.actuelle && m.actuelle.ok()) m.suivante(); dessine(); };
    dessine();
    r.append(m.zone, el("div", { class: "sim-outils" },
      el("span", { style: "font-weight:800" }, "Masque :"),
      el("button", { class: "outil", type: "button", onclick: () => { logo = !logo; verif(); } }, "🦋 Logo"),
      ...[["#ffffff", "#1b2a33", "Blanc"], ["#17324d", "#ffffff", "Bleu nuit"], ["#e2f6ea", "#14523a", "Vert doux"], ["#fff3cf", "#5b4300", "Soleil"]].map(([f, t, n]) => el("button", { class: "outil", type: "button", onclick: () => { fond = f; texte = t; verif(); } }, n)),
      el("button", { class: "outil", type: "button", onclick: () => { police = police === "inherit" ? "Georgia, serif" : "inherit"; dessine(); } }, "Police globale")),
      zone);
  };

  /* ---------- Messagerie : qui voit quoi avec À, Cc et Cci ---------- */
  S.cci = (r, o, ctx) => {
    const { el } = ctx;
    const place = { Alice: "À", Bruno: "Cc", Chloé: "Cci" };
    const zone = el("div", {});
    const info = el("p", { role: "status", style: "font-weight:700;margin:8px 0 0" });
    const outils = el("div", { class: "gens" }, el("span", { style: "font-weight:800;align-self:center" }, "Voir le message reçu par :"), ...Object.keys(place).map(n => el("button", { class: "outil", type: "button", "data-n": n, onclick: () => choisir(n) }, `${n} (${place[n]})`)));
    const textes = {
      Alice: "Alice est la destinataire principale : le message la concerne directement. Elle voit Bruno, mais pas Chloé.",
      Bruno: "Bruno est en copie : il est simplement informé. Lui non plus ne voit pas Chloé.",
      Chloé: "Chloé est en copie cachée : elle voit tout le monde, mais personne ne sait qu'elle a reçu le message."
    };
    function choisir(n) {
      outils.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === n)));
      zone.replaceChildren(el("div", { class: "mail" },
        el("div", { class: "mail-l" }, el("b", {}, "De :"), "Vous"),
        el("div", { class: "mail-l" }, el("b", {}, "À :"), "Alice"),
        el("div", { class: "mail-l" }, el("b", {}, "Cc :"), "Bruno"),
        n === "Chloé" ? el("div", { class: "mail-l", style: "background:#fff3cf" }, el("b", {}, "Cci :"), "Chloé (visible par elle seule)") : null,
        el("div", { class: "mail-l" }, el("b", {}, "Objet :"), "Réunion de lundi")));
      info.textContent = textes[n];
    }
    choisir("Alice");
    r.append(outils, zone, info);
  };

  /* ---------- Sécurité : repérer les pièges d'un faux message ---------- */
  S.phishing = (r, o, ctx) => {
    const { el } = ctx;
    const pieges = 4;
    let trouves = 0;
    const info = retour(ctx);
    const etat = el("div", { class: "mission", role: "status" }, `🎯 Mission : cliquez sur les ${pieges} signes d'alerte de ce message.`);
    const ind = (texte, ok, expl) => {
      const b = el("button", { class: "indice", type: "button" }, texte);
      b.addEventListener("click", () => {
        if (b.dataset.vu) return;
        b.dataset.vu = "1";
        if (ok) {
          b.classList.add("ok");
          trouves++;
          dire(info, "ok", `${expl} (${trouves} / ${pieges})`, ctx);
          if (trouves === pieges) {
            etat.className = "mission fini";
            etat.textContent = "🌟 Tous les pièges sont démasqués ! ⭐";
            ctx.reussi();
            dire(info, "ok", "Le réflexe d'or : ne cliquez jamais. En cas de doute, tapez vous-même l'adresse du site officiel dans le navigateur.", ctx);
          }
        } else {
          b.classList.add("ras");
          dire(info, "info", expl, ctx);
        }
      });
      return b;
    };
    r.append(etat, el("div", { class: "mail" },
      el("div", { class: "mail-l" }, el("b", {}, "De :"), ind("service-client@ma-banqque-secure.xyz", true, "Expéditeur suspect : l'adresse est inconnue ou légèrement modifiée.")),
      el("div", { class: "mail-l" }, el("b", {}, "Objet :"), ind("Votre relevé mensuel", false, "Rien de suspect dans cet objet pris seul.")),
      el("div", { class: "mail-c" },
        el("p", { style: "margin:0 0 8px" }, ind("Bonjour,", false, "Une formule de politesse banale : ce n'est pas un signe d'alerte.")),
        el("p", { style: "margin:0 0 8px" }, ind("Votre compte sera suspendu dans 24 heures. Agissez immédiatement !", true, "Ton urgent ou menaçant : on veut vous faire agir sans réfléchir.")),
        el("p", { style: "margin:0 0 8px" }, ind("Nous avon detecté une activitée anormal sur votre compte.", true, "Des fautes d'orthographe flagrantes.")),
        el("p", { style: "margin:0 0 8px" }, "Connectez-vous ici : ", ind("www.ma-banque.fr", true, "Lien incohérent : le texte affiche ma-banque.fr, mais le lien mène ailleurs. Passez la souris sans cliquer pour vérifier.")),
        el("p", { style: "margin:0" }, ind("Le service client", false, "Une signature ordinaire : ce n'est pas ce qui trahit ce message.")))),
      info);
  };

  /* ---------- Sécurité : tester la solidité d'un mot de passe (rien n'est gardé) ---------- */
  S.motdepasse = (r, o, ctx) => {
    const { el } = ctx;
    const regles = [
      ["Au moins 12 caractères", v => v.length >= 12],
      ["Des majuscules", v => /[A-ZÀ-Ý]/.test(v)],
      ["Des minuscules", v => /[a-zà-ÿ]/.test(v)],
      ["Des chiffres", v => /\d/.test(v)],
      ["Des caractères spéciaux (@, #, !…)", v => /[^A-Za-zÀ-ÿ0-9\s]/.test(v)]
    ];
    const ul = el("ul", { class: "regles" });
    const jauge = el("i", { style: "width:0" });
    const etat = el("div", { class: "mission", role: "status" }, "🎯 Mission : inventez un mot de passe qui respecte les 5 règles.");
    const champ = el("input", { type: "text", autocomplete: "off", spellcheck: "false", style: "width:100%", "aria-label": "Mot de passe à tester", oninput: e => maj(e.target.value) });
    function maj(v) {
      const res = regles.map(([t, f]) => f(v));
      const n = res.filter(Boolean).length;
      ul.replaceChildren(...regles.map(([t], i) => el("li", { class: res[i] ? "ok" : "" }, t)));
      jauge.style.width = n / 5 * 100 + "%";
      jauge.style.background = n < 3 ? "#b42318" : n < 5 ? "#c98a00" : "#1a7f4b";
      if (n === 5) {
        etat.className = "mission fini";
        etat.textContent = "🌟 Solide ! ⭐ Ne l'utilisez pas pour de vrai : il a été tapé pour l'exercice.";
        ctx.reussi();
      }
    }
    maj("");
    r.append(etat, champ, el("div", { class: "force", "aria-hidden": "true" }, jauge), ul,
      el("p", { style: "margin:9px 0 0;font-size:.92rem;font-weight:700" }, "⚠️ N'écrivez jamais ici un vrai mot de passe. Rien n'est enregistré, mais c'est une bonne habitude."));
  };

  /* ---------- Écologie : calculer son empreinte de la semaine ---------- */
  S.co2 = (r, o, ctx) => {
    const { el } = ctx;
    const usages = [
      ["E-mails sans pièce jointe", 0.3, 100, 5, 40, "par semaine"],
      ["E-mails avec pièce jointe de 1 Mo", 19, 50, 1, 5, "par semaine"],
      ["Heures de visioconférence", 575, 20, 1, 2, "h par semaine"],
      ["Heures de streaming vidéo HD", 36, 40, 1, 5, "h par semaine"],
      ["Heures de navigation web", 20, 40, 1, 10, "h par semaine"],
      ["Requêtes à une IA générative", 7, 100, 5, 10, "par semaine"]
    ];
    const vals = usages.map(u => u[4]);
    const total = el("div", { class: "total-co2", role: "status" });
    const lignes = usages.map((u, i) => {
      const out = el("output", {}, "");
      const c = el("div", { class: "curseur" }, el("span", {}, u[0]), out,
        el("input", { type: "range", min: 0, max: u[2], step: u[3], value: vals[i], "aria-label": u[0], oninput: e => { vals[i] = +e.target.value; maj(); } }));
      c.dataset.i = i;
      c.sortie = out;
      return c;
    });
    function maj() {
      lignes.forEach((c, i) => { c.sortie.textContent = `${vals[i]} ${usages[i][5]}`; });
      const g = vals.reduce((s, v, i) => s + v * usages[i][1], 0);
      const t = g >= 1000 ? `${(g / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} kg` : `${Math.round(g)} g`;
      const parts = usages.map((u, i) => [u[0], vals[i] * u[1]]).sort((a, b) => b[1] - a[1]);
      total.textContent = `🌍 Environ ${t} de CO₂ par semaine. Le poste le plus lourd : ${parts[0][1] ? parts[0][0].toLowerCase() : "aucun"}.`;
    }
    maj();
    r.append(...lignes, total, el("p", { style: "margin:8px 0 0;font-size:.9rem", html: "Ordres de grandeur du livret. Pour la visioconférence, le calcul prend le milieu de la fourchette (150 à 1 000 g par heure)." }));
  };

  /* ---------- Mémo : une liste qu'on filtre et qu'on cherche ---------- */
  S.memo = (r, o, ctx) => {
    const { el } = ctx;
    const groupes = o.groupes || [];
    let groupe = "", mot = "";
    const zone = el("div", { class: "memo-liste" });
    const compte = el("p", { role: "status", style: "margin:7px 0;font-weight:800;font-size:.92rem" });
    const norm = t => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    function dessine() {
      const q = norm(mot);
      const res = o.lignes.filter(l => (!groupe || l[2] === groupe) && norm(l[0] + " " + l[1]).includes(q));
      compte.textContent = `${res.length} résultat${res.length > 1 ? "s" : ""}`;
      zone.replaceChildren(...res.map(l => el("div", { class: "memo-ligne" }, el("strong", { html: l[0] }), el("span", { html: l[1] }))));
    }
    const filtres = el("div", { class: "sim-outils" }, ...["", ...groupes].map(g => el("button", { class: "outil", type: "button", "aria-pressed": String(g === groupe), "data-g": g, onclick: () => {
      groupe = g;
      filtres.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.g === g)));
      dessine();
    } }, g || "Tout")));
    const champ = el("input", { type: "text", autocomplete: "off", placeholder: o.placeholder || "Chercher…", "aria-label": "Chercher dans la liste", style: "width:100%;margin-bottom:9px", oninput: e => { mot = e.target.value; dessine(); } });
    dessine();
    r.append(champ);
    if (groupes.length) r.append(filtres);
    r.append(compte, zone);
  };

  /* ---------- Chasse aux fautes : cliquer sur chaque mot mal écrit ---------- */
  // Dans le texte, [[faute|correction]] signale un mot à corriger.
  S.fautes = (r, o, ctx) => {
    const { el } = ctx;
    const textes = o.textes;
    const faits = new Set();
    const bilans = {};
    let actif = 0;
    const barre = el("div", { class: "niveaux" });
    const zone = el("div");
    function dessine() {
      const x = textes[actif];
      const morceaux = x.texte.split(/(\[\[[^\]]+\]\])/);
      const total = morceaux.filter(m => m.startsWith("[[")).length;
      let trouves = 0, faux = 0;
      const motsFaux = [];
      const info = el("div", { class: "retour", role: "status" });
      const etat = el("div", { class: "mission", role: "status" });
      const maj = () => { etat.textContent = `🎯 ${x.titre} : ${total - trouves} faute${total - trouves > 1 ? "s" : ""} à trouver. Cliquez sur les mots mal écrits.`; };
      const corps = el("div", { class: "fautes-texte" });
      morceaux.forEach(m => {
        if (m.startsWith("[[")) {
          const [mauvais, bon] = m.slice(2, -2).split("|");
          const b = el("button", { type: "button", "data-faute": "1" }, mauvais);
          b.addEventListener("click", () => {
            if (b.classList.contains("corrige")) return;
            b.classList.add("corrige");
            b.textContent = bon;
            trouves++;
            info.className = "retour ok";
            info.textContent = `« ${mauvais} » s'écrit « ${bon} ».`;
            maj();
            if (trouves === total) {
              etat.className = "mission fini";
              etat.textContent = faux ? `🌟 Toutes les fautes sont trouvées, avec ${faux} clic${faux > 1 ? "s" : ""} en trop. ⭐` : "🌟 Toutes les fautes sont trouvées, sans erreur ! ⭐";
              faits.add(actif);
              dessineBarre();
              const detail = morceaux.filter(z => z.startsWith("[[")).map(z => {
                const [a, b2] = z.slice(2, -2).split("|");
                return { q: `« ${a} » s'écrit « ${b2} »`, ok: true };
              }).concat(motsFaux.map(z => ({ q: `« ${z} » était correct`, ok: false, donne: "cliqué par erreur" })));
              bilans[actif] = { score: total, total: total + faux, detail };
              zone.append(ctx.blocScore(total, total + faux));
              const liste = ctx.listeCorrection(detail, "📋 Les corrections de ce texte");
              if (liste) zone.append(liste);
              if (faits.size === textes.length) {
                const tout = Object.values(bilans);
                ctx.reussi({ type: "Chasse aux fautes", score: tout.reduce((s, x) => s + x.score, 0), total: tout.reduce((s, x) => s + x.total, 0), detail: tout.flatMap(x => x.detail) });
              }
            }
          });
          corps.append(b);
        } else {
          m.split(/(\s+)/).forEach(mot => {
            if (!mot.trim()) { corps.append(mot); return; }
            const b = el("button", { type: "button" }, mot);
            b.addEventListener("click", () => {
              faux++;
              if (!motsFaux.includes(mot)) motsFaux.push(mot);
              b.classList.add("non");
              setTimeout(() => b.classList.remove("non"), 500);
              info.className = "retour ko";
              info.textContent = `« ${mot} » est correct.`;
            });
            corps.append(b);
          });
        }
      });
      maj();
      zone.replaceChildren(etat, corps, info);
    }
    function dessineBarre() {
      barre.replaceChildren(...textes.map((x, i) => el("button", { class: "outil", type: "button", "aria-pressed": String(i === actif), onclick: () => { actif = i; dessineBarre(); dessine(); } }, (faits.has(i) ? "✓ " : "") + x.titre)));
    }
    dessineBarre();
    dessine();
    r.append(barre, zone);
  };

  /* ---------- Positionnement : quelques questions par module, puis les priorités ---------- */
  // Les réponses sont communes avec les quiz de positionnement des modules : rien n'est demandé deux fois.
  S.positionnement = (r, o, ctx) => {
    const { el, melange } = ctx;
    const liste = o.modules.flatMap(m => m.questions.map(q => ({ ...q, m })));
    const reponseDe = q => ctx.positionnement.lire().reponses[q.q];
    const deja = liste.filter(reponseDe).length;
    const pose = () => {
      const i = liste.findIndex(q => !reponseDe(q));
      if (i < 0) return bilan();
      const q = liste[i];
      const choix = el("div", { class: "choix" });
      [...melange(q.r.map((t, k) => ({ t, k }))), { t: "Je ne sais pas", k: -1 }].forEach(({ t, k }) => {
        choix.append(el("button", { class: "rep", type: "button", "data-k": k, html: t, onclick: () => { ctx.positionnement.noter(q.q, k, t); pose(); } }));
      });
      r.replaceChildren(
        el("div", { class: "jeu-titre" }, el("span", {}, q.m.icone + " " + q.m.titre), el("small", {}, "Question " + (i + 1) + " / " + liste.length)),
        el("div", { class: "jauge-pos", "aria-hidden": "true" }, el("i", { style: "width:" + (i / liste.length * 100) + "%" })),
        deja && i < liste.length ? el("p", { class: "conseil-final" }, "✓ " + deja + " réponse" + (deja > 1 ? "s" : "") + " déjà donnée" + (deja > 1 ? "s" : "") + " dans les quiz des modules : elles sont reprises.") : "",
        el("p", { class: "question", html: q.q }), choix);
    };
    const bilan = () => {
      const reponses = liste.map(q => {
        const x = reponseDe(q);
        return { q: q.m.icone + " " + q.q, donne: x.donne, bonne: q.r[0], ok: x.k === 0 };
      });
      const score = reponses.filter(x => x.ok).length;
      const note = m => m.questions.filter(q => { const x = reponseDe(q); return x && x.k === 0; }).length;
      if (!ctx.memoire.lire()) {
        ctx.reussi({ type: "Positionnement", score, total: liste.length, detail: reponses });
        ctx.memoire.garder({ fait: 1 });
        o.modules.forEach(m => { if (!ctx.positionnement.lire().modules[m.cle]) ctx.positionnement.module(m.cle, note(m), m.questions.length); });
      }
      const tri = [...o.modules].sort((a, b) => note(a) / a.questions.length - note(b) / b.questions.length);
      const niveau = p => p < .5 ? ["🔴", "À travailler en priorité"] : p < 1 ? ["🟡", "À consolider"] : ["🟢", "Déjà à l'aise"];
      r.replaceChildren(
        el("div", { class: "jeu-titre" }, el("span", {}, "✓ Vos priorités")),
        el("p", {}, "Commencez par le haut de la liste. Ce n'est pas une note : ce quiz sert seulement à vous orienter."),
        ctx.blocScore(score, liste.length),
        el("div", { class: "priorites" }, ...tri.map(m => {
          const n = note(m), t = m.questions.length, [pastille, texte] = niveau(n / t);
          return el("div", { class: "priorite" },
            el("div", {}, el("strong", {}, m.icone + " " + m.titre), el("small", {}, pastille + " " + texte + " · " + n + " / " + t)),
            n === t
              ? el("a", { class: "btn btn-petit", href: "../index.html#/quiz-" + m.cle, target: "_top" }, "Voir les quiz")
              : el("a", { class: "btn btn-petit btn-fort", href: "../index.html#/" + m.cours, target: "_top" }, "Aller au cours"));
        })),
        ctx.listeCorrection(reponses) || "",
        el("div", { class: "barre-btn" }, el("button", { class: "btn btn-petit", type: "button", onclick: () => {
          const p = ctx.positionnement.lire();
          liste.forEach(q => { delete p.reponses[q.q]; });
          o.modules.forEach(m => { delete p.modules[m.cle]; });
          ctx.positionnement.ecrire(p);
          ctx.memoire.oublier();
          pose();
        } }, "Recommencer")));
    };
    pose();
  };

  /* ---------- Commun aux jeux de la souris et du CV : la fin de partie ---------- */
  function finPartie(r, ctx, { score, total, detail, type, unite, message, rejouer }) {
    const { el } = ctx;
    ctx.reussi({ type, score, total, detail });
    r.replaceChildren(
      el("div", { class: "mission fini" }, message || "🌟 Partie terminée ! ⭐"),
      ctx.blocScore(score, total, unite),
      ctx.listeCorrection(detail) || "",
      el("div", { class: "barre-btn" }, el("button", { class: "btn btn-petit", type: "button", onclick: rejouer }, "🔁 Rejouer")));
  }
  const dessinIcone = (cle, emoji, taille = 48) => (typeof ICONE === "function" && cle && typeof ICONES !== "undefined" && ICONES[cle]) ? ICONE(cle, taille) : `<span style="font-size:${Math.round(taille * .8)}px">${emoji || "📄"}</span>`;

  /* ---------- CV : choisir la bonne reformulation ---------- */
  // items : [{ mal, bonne, pieges: [[texte, pourquoi], …], e }]
  S.reformuler = (r, o, ctx) => {
    const { el, melange } = ctx;
    function partie() {
      const items = melange(o.items).slice(0, o.nombre || o.items.length);
      const detail = [];
      let i = 0, score = 0;
      function pose() {
        if (i >= items.length) return finPartie(r, ctx, { score, total: items.length, detail, type: "Reformuler", message: score === items.length ? "🌟 Un sans-faute : vos intitulés sont prêts pour le CV ! ⭐" : "🌟 Partie terminée ! Relisez les intitulés à revoir. ⭐", rejouer: partie });
        const x = items[i];
        const info = el("div", { class: "retour", role: "status" });
        const suite = el("button", { class: "btn btn-petit btn-fort", type: "button", hidden: true, onclick: () => { i++; pose(); } }, i + 1 < items.length ? "Suivant ➜" : "Voir mon score");
        const choix = el("div", { class: "choix" });
        const props = melange([{ t: x.bonne, bon: true }, ...x.pieges.map(([t, p]) => ({ t, p }))]);
        props.forEach(pr => choix.append(el("button", { class: "rep", type: "button", html: pr.t, onclick: e => {
          if (!suite.hidden) return;
          choix.querySelectorAll("button").forEach(b => { b.disabled = true; if (b.textContent === x.bonne) b.classList.add("ok"); });
          if (pr.bon) { score++; info.className = "retour ok"; info.innerHTML = ctx.riche(`✅ Bien vu ! ${x.e || ""}`); }
          else { e.currentTarget.classList.add("ko"); info.className = "retour ko"; info.innerHTML = ctx.riche(`❌ ${pr.p} La bonne reformulation : <strong>${x.bonne}</strong>.`); }
          detail.push({ q: `« ${x.mal} »`, donne: pr.t, bonne: x.bonne, ok: !!pr.bon, e: pr.bon ? "" : pr.p });
          suite.hidden = false;
          suite.focus();
        } })));
        r.replaceChildren(
          el("div", { class: "jeu-titre" }, el("span", {}, "✍️ Le bon intitulé"), el("small", {}, `Intitulé ${i + 1} / ${items.length} · ⭐ ${score}`)),
          el("p", { class: "question" }, "Sur le brouillon du CV, il est écrit :"),
          el("div", { class: "cv-mal" }, `« ${x.mal} »`),
          el("p", {}, "Quelle reformulation mettre sur le CV ?"),
          choix, info, el("div", { class: "barre-btn" }, suite));
      }
      pose();
    }
    partie();
  };

  /* ---------- IA : compléter une demande et voir la réponse s'améliorer ---------- */
  // Les réponses sont écrites à l'avance : aucune IA n'est appelée.
  // situations : [{ titre, depart, reponse, etapes: [{ question, bonne, pieges: [[texte, pourquoi], …], reponse }], fin }]
  S.demandeIA = (r, o, ctx) => {
    const { el, melange } = ctx;
    const bulle = (qui, nom, texte) => el("div", { class: "bulle-ia " + qui }, el("b", {}, nom), el("span", { html: texte }));
    function partie() {
      const detail = [];
      let s = 0, score = 0;
      const total = o.situations.reduce((n, x) => n + x.etapes.length, 0);
      function situation() {
        const x = o.situations[s];
        let i = 0, demande = x.depart, reponse = x.reponse;
        function pose() {
          const e = x.etapes[i];
          const derniere = s + 1 >= o.situations.length;
          const info = el("div", { class: "retour", role: "status" });
          const choix = el("div", { class: "choix" });
          const bas = el("div", { class: "barre-btn" });
          if (e) {
            let rate = false;
            melange([{ t: e.bonne, bon: true }, ...e.pieges.map(([t, p]) => ({ t, p }))]).forEach(pr => choix.append(el("button", { class: "rep", type: "button", html: pr.t, onclick: ev => {
              if (!pr.bon) {
                if (!rate) detail.push({ q: `${x.titre} : ${e.question}`, donne: pr.t, bonne: e.bonne, ok: false, e: pr.p });
                rate = true;
                ev.currentTarget.classList.add("ko");
                ev.currentTarget.disabled = true;
                dire(info, "ko", `❌ ${pr.p} Essayez encore.`, ctx);
                return;
              }
              if (!rate) { score++; detail.push({ q: `${x.titre} : ${e.question}`, donne: pr.t, bonne: e.bonne, ok: true }); }
              demande += " " + e.bonne;
              reponse = e.reponse;
              i++;
              pose();
              r.querySelector(".bulle-ia.ia").focus({ preventScroll: true });
            } })));
          } else {
            dire(info, "ok", "✅ " + x.fin, ctx);
            bas.append(el("button", { class: "btn btn-petit btn-fort", type: "button", onclick: () => {
              if (!derniere) { s++; situation(); return; }
              finPartie(r, ctx, { score, total, detail, type: "Demande à l'IA", unite: "bons choix du premier coup", message: "🌟 Vous savez faire une bonne demande ! ⭐", rejouer: partie });
            } }, derniere ? "Voir mon score" : `Suivant : ${o.situations[s + 1].titre} ➜`));
          }
          const ia = bulle("ia", "🤖 L'IA répond", reponse);
          ia.tabIndex = -1;
          r.replaceChildren(
            el("div", { class: "jeu-titre" }, el("span", {}, "💬 " + x.titre), el("small", {}, `Situation ${s + 1} / ${o.situations.length} · ⭐ ${score}`)),
            bulle("moi", "🙋 Ma demande", demande), ia,
            ...(e ? [el("p", { class: "question", html: e.question }), choix] : []),
            info, bas,
            el("p", { class: "exo-note" }, "Pour s'entraîner : les réponses sont écrites à l'avance, ce n'est pas une vraie IA."));
        }
        pose();
      }
      situation();
    }
    partie();
  };

  /* ---------- Repérer des passages dans un texte (erreurs de l'IA, informations personnelles…) ---------- */
  // Dans les lignes : [[passage à trouver|explication]] et [[?passage normal|explication]].
  S.reperer = (r, o, ctx) => {
    const { el } = ctx;
    const tout = o.lignes.join(" ");
    const total = tout.split("[[").length - tout.split("[[?").length;
    let trouves = 0;
    const info = retour(ctx);
    const etat = el("div", { class: "mission", role: "status" }, "🎯 " + o.consigne);
    const passage = (texte, aTrouver, expl) => {
      const b = el("button", { class: "indice", type: "button" }, texte);
      b.addEventListener("click", () => {
        if (b.dataset.vu) { dire(info, aTrouver ? "ok" : "info", expl, ctx); return; }
        b.dataset.vu = "1";
        b.classList.add(aTrouver ? "ok" : "ras");
        if (!aTrouver) { dire(info, "info", expl, ctx); return; }
        trouves++;
        dire(info, "ok", `${expl} (${trouves} / ${total})`, ctx);
        if (trouves === total) {
          etat.className = "mission fini";
          etat.textContent = `🌟 ${o.fin} ⭐`;
          ctx.reussi();
        }
      });
      return b;
    };
    const ligne = t => {
      const p = el("p", {});
      let i = 0;
      for (const m of t.matchAll(/\[\[(\??)([^|]+)\|([\s\S]+?)\]\](?!\])/g)) {
        p.append(t.slice(i, m.index), passage(m[2], !m[1], m[3]));
        i = m.index + m[0].length;
      }
      p.append(t.slice(i));
      return p;
    };
    r.append(etat, el("div", { class: "texte-reperer" }, el("b", {}, o.auteur), ...o.lignes.map(ligne)), info);
  };

  /* ---------- CV : construire l'intitulé avec des étiquettes ---------- */
  // items : [{ mal, solutions: ["…"], mots: [...], pieges: [[mot, pourquoi], …], e }]
  S.etiquettes = (r, o, ctx) => {
    const { el, melange } = ctx;
    const propre = t => t.replace(/\s+/g, " ").replace(/\s+([,–-])/g, " $1").trim();
    function partie() {
      const items = melange(o.items).slice(0, o.nombre || o.items.length);
      const detail = [];
      let i = 0, score = 0;
      function pose() {
        if (i >= items.length) return finPartie(r, ctx, { score, total: items.length, detail, type: "Construire l'intitulé", message: "🌟 Tous les intitulés sont construits ! ⭐", rejouer: partie });
        const x = items[i];
        let essais = 0, fini = false;
        const pieges = new Map((x.pieges || []).map(([m, p]) => [m, p]));
        const reserve = el("div", { class: "etiq-reserve" });
        const ligne = el("div", { class: "etiq-ligne", "aria-label": "Votre intitulé" });
        const vide = el("span", { class: "etiq-vide" }, "Cliquez sur les étiquettes dans l'ordre…");
        ligne.append(vide);
        const info = el("div", { class: "retour", role: "status" });
        const maj = () => { vide.hidden = ligne.querySelectorAll(".etiq").length > 0; };
        melange([...x.mots, ...pieges.keys()]).forEach(m => {
          const b = el("button", { class: "etiq", type: "button" }, m);
          b.addEventListener("click", () => {
            if (fini) return;
            (b.parentNode === reserve ? ligne : reserve).append(b);
            maj();
          });
          reserve.append(b);
        });
        const verifier = el("button", { class: "btn btn-petit btn-fort", type: "button", onclick: () => {
          if (fini) return;
          const mots = [...ligne.querySelectorAll(".etiq")].map(b => b.textContent);
          if (!mots.length) { info.className = "retour ko"; info.textContent = "Cliquez d'abord sur les étiquettes pour construire l'intitulé."; return; }
          const phrase = propre(mots.join(" "));
          const bon = x.solutions.some(s => propre(s) === phrase);
          essais++;
          if (bon) {
            fini = true;
            if (essais === 1) score++;
            info.className = "retour ok";
            info.innerHTML = ctx.riche(`✅ ${essais === 1 ? "Parfait, du premier coup !" : "C'est juste !"} ${x.e || ""}`);
            detail.push({ q: `« ${x.mal} »`, donne: phrase, bonne: x.solutions[0], ok: essais === 1, e: essais > 1 ? "Trouvé au " + essais + "e essai." : "" });
            fin();
            return;
          }
          const piege = mots.find(m => pieges.has(m));
          info.className = "retour ko";
          if (essais >= 3) {
            fini = true;
            info.innerHTML = ctx.riche(`❌ La bonne réponse : <strong>${x.solutions[0]}</strong>. ${x.e || ""}`);
            detail.push({ q: `« ${x.mal} »`, donne: phrase, bonne: x.solutions[0], ok: false });
            fin();
          } else if (piege) info.innerHTML = ctx.riche(`❌ Retirez « ${piege} » : ${pieges.get(piege)}`);
          else if (mots.length < x.mots.length) info.textContent = "❌ Il manque des mots : l'intitulé n'est pas complet.";
          else info.textContent = "❌ Les bons mots sont là, mais pas dans le bon ordre. Cliquez sur une étiquette pour la remettre en bas.";
        } }, "Vérifier");
        const effacer = el("button", { class: "btn btn-petit", type: "button", onclick: () => { if (fini) return; ligne.querySelectorAll(".etiq").forEach(b => reserve.append(b)); maj(); } }, "Tout effacer");
        const suite = el("button", { class: "btn btn-petit btn-fort", type: "button", hidden: true, onclick: () => { i++; pose(); } }, i + 1 < items.length ? "Suivant ➜" : "Voir mon score");
        function fin() { verifier.hidden = effacer.hidden = true; suite.hidden = false; ligne.classList.add(info.classList.contains("ok") ? "ok" : "ko"); suite.focus(); }
        r.replaceChildren(
          el("div", { class: "jeu-titre" }, el("span", {}, "🧩 Construire l'intitulé"), el("small", {}, `Intitulé ${i + 1} / ${items.length} · ⭐ ${score}`)),
          el("p", { class: "question" }, "Le brouillon dit :"),
          el("div", { class: "cv-mal" }, `« ${x.mal} »`),
          el("p", {}, "Construisez la version professionnelle. Attention : certaines étiquettes sont des pièges."),
          ligne, reserve, info, el("div", { class: "barre-btn" }, effacer, verifier, suite));
      }
      pose();
    }
    partie();
  };

  /* ---------- Souris : attraper les cibles (clic gauche) ---------- */
  S.sourisCibles = (r, o, ctx) => {
    const { el } = ctx;
    const nb = o.nombre || 12;
    function accueil() {
      r.replaceChildren(
        el("div", { class: "mission" }, o.pave ? `🎯 ${nb} cibles vont apparaître l'une après l'autre. Déplacez le pointeur avec un doigt, puis touchez le pavé une fois (un petit tap) pour cliquer dessus. Elles rapetissent !` : `🎯 ${nb} cibles vont apparaître l'une après l'autre. Cliquez dessus avec le bouton gauche, le plus vite possible. Elles rapetissent !`),
        el("div", { class: "souris-aire souris-depart" }, el("button", { class: "btn btn-fort", type: "button", onclick: partie }, "▶ Commencer")));
    }
    function partie() {
      let n = 0, rates = 0;
      const debut = Date.now();
      const etat = el("div", { class: "mission", role: "status" });
      const aire = el("div", { class: "souris-aire" });
      const cible = el("button", { class: "souris-cible", type: "button", "aria-label": "Cible" }, "🎯");
      const maj = () => { etat.textContent = `🎯 Cible ${Math.min(n + 1, nb)} / ${nb} · ratés : ${rates}`; };
      function place() {
        const t = Math.round(76 - (n / (nb - 1)) * 44);
        const w = aire.clientWidth || 500, h = aire.clientHeight || 300;
        cible.style.width = cible.style.height = t + "px";
        cible.style.fontSize = Math.round(t * .6) + "px";
        cible.style.left = Math.round(Math.random() * Math.max(0, w - t - 8) + 4) + "px";
        cible.style.top = Math.round(Math.random() * Math.max(0, h - t - 8) + 4) + "px";
      }
      cible.addEventListener("click", e => {
        e.stopPropagation();
        n++;
        aire.append(el("span", { class: "souris-touche", style: `left:${cible.style.left};top:${cible.style.top}` }, "✔"));
        setTimeout(() => aire.querySelector(".souris-touche")?.remove(), 450);
        if (n >= nb) {
          const s = Math.round((Date.now() - debut) / 100) / 10;
          return finPartie(r, ctx, { score: nb, total: nb + rates, unite: o.pave ? "taps réussis" : "clics réussis", type: o.pave ? "Tap" : "Clic gauche", message: `🌟 ${nb} cibles en ${String(s).replace(".", ",")} secondes${rates ? `, avec ${rates} ${o.pave ? "tap" : "clic"}${rates > 1 ? "s" : ""} à côté` : ", sans un seul raté"} ! ⭐`, detail: [{ q: "Cibles touchées", donne: String(nb), ok: true }, { q: o.pave ? "Taps à côté" : "Clics à côté", donne: String(rates), ok: rates === 0, e: o.pave ? "Arrêtez le doigt sur la cible, puis tapez sans glisser." : "Gardez la souris immobile au moment de cliquer." }], rejouer: accueil });
        }
        maj(); place();
      });
      aire.addEventListener("click", () => { rates++; maj(); aire.classList.add("rate"); setTimeout(() => aire.classList.remove("rate"), 250); });
      aire.append(cible);
      r.replaceChildren(etat, aire);
      maj(); place();
    }
    accueil();
  };

  /* ---------- Souris : le double-clic pour ouvrir ---------- */
  // fichiers : [[nom, cleIcone, contenu]] ; missions : noms à ouvrir
  S.sourisDouble = (r, o, ctx) => {
    const { el, melange } = ctx;
    function partie() {
      const missions = melange(o.missions);
      let m = 0, erreurs = 0, aideClic = false;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const aire = el("div", { class: "souris-aire souris-bureau" });
      const fenetre = el("div", { class: "souris-fenetre", hidden: true });
      const maj = () => { etat.innerHTML = ctx.riche(`🎯 Mission ${m + 1} / ${missions.length} : ouvrez <strong>${missions[m]}</strong>. ` + (o.pave
        ? `Faites glisser un doigt sur le pavé pour placer le pointeur sur l'icône « ${missions[m]} », puis touchez <strong>deux fois rapidement</strong> le pavé avec l'index, sans faire glisser le doigt entre les deux.`
        : `Placez le pointeur sur l'icône « ${missions[m]} », puis appuyez <strong>deux fois rapidement</strong> avec l'index sur le bouton gauche, sans bouger la souris entre les deux.`)); };
      let dernier = { b: null, t: 0 };
      o.fichiers.forEach(([nom, cle, contenu]) => {
        const b = el("button", { class: "souris-icone", type: "button" });
        b.innerHTML = dessinIcone(cle, "", 48) + `<span>${nom}</span>`;
        b.addEventListener("click", () => {
          aire.querySelectorAll(".souris-icone").forEach(x => x.classList.toggle("choisi", x === b));
          const t = Date.now();
          if (dernier.b === b && t - dernier.t > 500 && t - dernier.t < 1600) { info.className = "retour ko"; info.textContent = o.pave ? "Presque ! Les deux taps étaient trop lents. Tapez deux fois plus vite, sans faire glisser le doigt." : "Presque ! Les deux clics étaient trop lents. Cliquez deux fois plus vite, sans bouger la souris."; }
          else if (!aideClic && t - dernier.t > 1600) { aideClic = true; info.className = "retour info"; info.textContent = o.pave ? "Un seul tap sélectionne l'icône (elle devient bleue). Pour ouvrir : deux petits taps rapides, sans faire glisser le doigt." : "Un seul clic sélectionne l'icône (elle devient bleue). Pour ouvrir, faites un double-clic : deux clics rapides, sans bouger."; }
          dernier = { b, t };
        });
        b.addEventListener("dblclick", () => {
          if (!fenetre.hidden) return;
          if (nom !== missions[m]) {
            erreurs++;
            info.className = "retour ko";
            info.innerHTML = ctx.riche(`❌ Vous avez ouvert « ${nom} ». Lisez bien la mission : il faut ouvrir <strong>${missions[m]}</strong>.`);
            detail.push({ q: `Ouvrir ${missions[m]}`, donne: nom, bonne: missions[m], ok: false });
            return;
          }
          info.className = "retour ok";
          info.textContent = "✅ Bravo, le " + (o.pave ? "double-tap" : "double-clic") + " a ouvert « " + nom + " ». Fermez la fenêtre avec la croix ✕" + (o.pave ? " (un tap dessus)." : ".");
          detail.push({ q: `Ouvrir ${missions[m]}`, donne: nom, ok: true });
          fenetre.replaceChildren(
            el("div", { class: "souris-fenetre-barre" }, el("span", { html: dessinIcone(cle, "", 18) + " " + nom }), el("button", { type: "button", class: "souris-fermer", "aria-label": "Fermer", onclick: () => {
              fenetre.hidden = true;
              m++;
              if (m >= missions.length) return finPartie(r, ctx, { score: missions.length, total: missions.length + erreurs, unite: "ouvertures réussies", type: o.pave ? "Double-tap" : "Double-clic", detail, message: o.pave ? "🌟 Vous maîtrisez le double-tap ! ⭐" : "🌟 Vous maîtrisez le double-clic ! ⭐", rejouer: partie });
              info.className = "retour"; info.textContent = "";
              maj();
            } }, "✕")),
            el("div", { class: "souris-fenetre-corps", html: contenu }));
          fenetre.hidden = false;
        });
        aire.append(b);
      });
      aire.append(fenetre);
      r.replaceChildren(etat, aire, info);
      maj();
    }
    partie();
  };

  /* ---------- Souris : le clic droit et son menu ---------- */
  S.sourisDroit = (r, o, ctx) => {
    const { el } = ctx;
    const MENU_FICHIER = ["Ouvrir", "Couper", "Copier", "Renommer", "Supprimer", "Propriétés"];
    const MENU_FOND = ["Affichage", "Trier par", "Actualiser", "Nouveau dossier", "Personnaliser"];
    function partie() {
      let m = 0, erreurs = 0, aideGauche = false;
      const missions = o.missions;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const aire = el("div", { class: "souris-aire souris-bureau", title: "" });
      const menu = el("div", { class: "souris-menu", role: "menu", hidden: true });
      const maj = () => { etat.innerHTML = ctx.riche(`🎯 Mission ${m + 1} / ${missions.length} : ${missions[m].t}`); };
      const icones = new Map();
      function ajoute([nom, cle]) {
        const b = el("button", { class: "souris-icone", type: "button" });
        b.innerHTML = dessinIcone(cle, "", 48) + `<span>${nom}</span>`;
        b.dataset.nom = nom;
        b.addEventListener("click", e => {
          e.stopPropagation();
          menu.hidden = true;
          aire.querySelectorAll(".souris-icone").forEach(x => x.classList.toggle("choisi", x === b));
          if (!aideGauche) { aideGauche = true; info.className = "retour info"; info.innerHTML = o.pave ? "C'est un tap à <strong>un</strong> doigt : il sélectionne seulement. Pour le menu, touchez le pavé avec <strong>deux doigts en même temps</strong> (ou appuyez en bas à droite du pavé)." : "C'est un clic <strong>gauche</strong> : il sélectionne seulement. Pour le menu, cliquez avec le bouton <strong>droit</strong> (sur le pavé tactile : touchez avec deux doigts en même temps)."; }
        });
        b.addEventListener("contextmenu", e => { e.preventDefault(); e.stopPropagation(); ouvre(e, nom); });
        icones.set(nom, b);
        aire.insertBefore(b, menu);
      }
      function ouvre(e, nom) {
        aire.querySelectorAll(".souris-icone").forEach(x => x.classList.toggle("choisi", x.dataset.nom === nom));
        const liste = nom ? MENU_FICHIER : MENU_FOND;
        menu.replaceChildren(...liste.map(a => el("button", { type: "button", role: "menuitem", onclick: ev => { ev.stopPropagation(); choisit(nom, a); } }, a)));
        const box = aire.getBoundingClientRect();
        menu.hidden = false;
        const x = Math.min(e.clientX - box.left, box.width - menu.offsetWidth - 4);
        const y = Math.min(e.clientY - box.top, box.height - menu.offsetHeight - 4);
        menu.style.left = Math.max(4, x) + "px";
        menu.style.top = Math.max(4, y) + "px";
      }
      function choisit(nom, action) {
        menu.hidden = true;
        const x = missions[m];
        const bonneCible = (x.cible || null) === (nom || null);
        if (!bonneCible || action !== x.action) {
          erreurs++;
          info.className = "retour ko";
          info.innerHTML = !bonneCible
            ? (x.cible ? `❌ Ce ${o.pave ? "tap à deux doigts" : "clic droit"} était sur ${nom ? "« " + nom + " »" : "le fond du bureau"}. Pointez <strong>${x.cible}</strong>, puis ${o.pave ? "tapez avec deux doigts" : "faites le clic droit"}.` : `❌ Pour créer un dossier, pointez le <strong>fond du bureau</strong>, là où il n'y a pas d'icône, puis ${o.pave ? "tapez avec deux doigts" : "faites le clic droit"}.`)
            : `❌ Le menu est le bon, mais il fallait choisir <strong>${x.action}</strong>.`;
          detail.push({ q: x.t.replace(/<[^>]+>/g, ""), donne: (nom || "Fond du bureau") + " › " + action, bonne: (x.cible || "Fond du bureau") + " › " + x.action, ok: false });
          return;
        }
        detail.push({ q: x.t.replace(/<[^>]+>/g, ""), donne: (nom || "Fond du bureau") + " › " + action, ok: true });
        info.className = "retour ok";
        info.innerHTML = "✅ " + x.ok;
        if (action === "Renommer" && x.nouveau) { const b = icones.get(nom); b.querySelector("span").textContent = x.nouveau; b.dataset.nom = x.nouveau; icones.set(x.nouveau, b); icones.delete(nom); }
        if (action === "Supprimer") { icones.get(nom).remove(); icones.delete(nom); }
        if (action === "Nouveau dossier") ajoute(["Nouveau dossier", "dossier"]);
        m++;
        if (m >= missions.length) return setTimeout(() => finPartie(r, ctx, { score: missions.length, total: missions.length + erreurs, unite: "actions réussies", type: o.pave ? "Tap à deux doigts" : "Clic droit", detail, message: o.pave ? "🌟 Le tap à deux doigts n'a plus de secret pour vous ! ⭐" : "🌟 Le clic droit n'a plus de secret pour vous ! ⭐", rejouer: partie }), 1400);
        maj();
      }
      aire.append(menu);
      o.fichiers.forEach(ajoute);
      aire.addEventListener("contextmenu", e => { e.preventDefault(); ouvre(e, null); });
      aire.addEventListener("click", () => { menu.hidden = true; aire.querySelectorAll(".souris-icone").forEach(x => x.classList.remove("choisi")); });
      r.replaceChildren(etat, aire, info);
      maj();
    }
    partie();
  };

  /* ---------- Souris : glisser-déposer ---------- */
  // bacs : [[nom, cleIcone]] ; fichiers : [[nom, cleIcone, numéroDuBac, pourquoi]]
  S.sourisGlisser = (r, o, ctx) => {
    const { el, melange } = ctx;
    function partie() {
      let ranges = 0, erreurs = 0;
      const fichiers = melange(o.fichiers);
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const aire = el("div", { class: "souris-aire souris-glisser" });
      const pile = el("div", { class: "souris-pile" });
      const bacs = el("div", { class: "souris-bacs" });
      const maj = () => { etat.textContent = o.pave ? `🎯 Rangez chaque fichier dans le bon dossier : pointez le fichier, appuyez en bas à gauche du pavé avec le pouce et gardez-le appuyé, glissez avec un autre doigt, puis relâchez le pouce sur le dossier. Encore ${fichiers.length - ranges}.` : `🎯 Rangez chaque fichier dans le bon dossier : maintenez le bouton gauche enfoncé sur le fichier, déplacez-le, puis lâchez. Encore ${fichiers.length - ranges}.`; };
      const zones = o.bacs.map(([nom, cle], k) => {
        const z = el("div", { class: "souris-bac", "data-k": k });
        z.innerHTML = dessinIcone(cle, "📁", 52) + `<strong>${nom}</strong><small>0 fichier</small>`;
        z.compte = 0;
        bacs.append(z);
        return z;
      });
      fichiers.forEach(([nom, cle, k, pourquoi]) => {
        const f = el("div", { class: "souris-fichier", tabindex: "0", role: "button", "aria-label": nom });
        f.innerHTML = dessinIcone(cle, "📄", 40) + `<span>${nom}</span>`;
        let depart = null, bouge = false;
        f.addEventListener("pointerdown", e => {
          if (e.button !== 0) return;
          e.preventDefault();
          f.setPointerCapture(e.pointerId);
          depart = { x: e.clientX, y: e.clientY };
          bouge = false;
          f.classList.add("prise");
        });
        f.addEventListener("pointermove", e => {
          if (!depart) return;
          const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
          if (Math.abs(dx) + Math.abs(dy) > 4) bouge = true;
          f.style.transform = `translate(${dx}px, ${dy}px)`;
          const sous = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains("souris-bac"));
          zones.forEach(z => z.classList.toggle("survol", z === sous));
        });
        const lache = e => {
          if (!depart) return;
          depart = null;
          f.classList.remove("prise");
          f.style.transform = "";
          zones.forEach(z => z.classList.remove("survol"));
          if (!bouge) { info.className = "retour info"; info.textContent = o.pave ? "Ce n'était qu'un tap. Gardez le pouce appuyé en bas du pavé pendant que l'autre doigt glisse (ou : deux taps, et au deuxième gardez le doigt posé et glissez)." : "Ce n'était qu'un clic. Gardez le bouton gauche enfoncé pendant que vous déplacez le fichier, puis lâchez-le sur le dossier."; return; }
          const sous = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains("souris-bac"));
          if (!sous) { info.className = "retour info"; info.textContent = "Le fichier est revenu à sa place : lâchez-le bien au-dessus d'un dossier."; return; }
          const kb = +sous.dataset.k;
          if (kb !== k) {
            erreurs++;
            info.className = "retour ko";
            info.innerHTML = ctx.riche(`❌ « ${nom} » ne va pas dans ${o.bacs[kb][0]}. ${pourquoi}`);
            detail.push({ q: nom, donne: o.bacs[kb][0], bonne: o.bacs[k][0], ok: false, e: pourquoi });
            return;
          }
          ranges++;
          sous.compte++;
          sous.querySelector("small").textContent = sous.compte + " fichier" + (sous.compte > 1 ? "s" : "");
          sous.classList.add("recu"); setTimeout(() => sous.classList.remove("recu"), 500);
          f.remove();
          info.className = "retour ok";
          info.innerHTML = ctx.riche(`✅ « ${nom} » est rangé dans ${o.bacs[k][0]}. ${pourquoi}`);
          if (!detail.some(d => d.q === nom)) detail.push({ q: nom, donne: o.bacs[k][0], ok: true });
          if (ranges >= fichiers.length) return setTimeout(() => finPartie(r, ctx, { score: fichiers.length, total: fichiers.length + erreurs, unite: "fichiers bien rangés", type: "Glisser-déposer", detail, message: "🌟 Tout est rangé ! Le glisser-déposer, c'est acquis. ⭐", rejouer: partie }), 900);
          maj();
        };
        f.addEventListener("pointerup", lache);
        f.addEventListener("pointercancel", () => { depart = null; f.classList.remove("prise"); f.style.transform = ""; });
        pile.append(f);
      });
      aire.append(pile, bacs);
      r.replaceChildren(etat, aire, info);
      maj();
    }
    partie();
  };

  /* ---------- Souris : la molette (défiler et zoomer) ---------- */
  S.sourisMolette = (r, o, ctx) => {
    const { el } = ctx;
    // Chaque jour de la page devient un bouton : les missions demandent de descendre ou remonter jusqu'à l'un d'eux.
    const P = !!o.pave;
    const BAS = P ? "posez <strong>deux doigts</strong> sur le pavé et faites-les glisser pour <strong>descendre</strong>" : "tournez la molette <strong>vers vous</strong> pour <strong>descendre</strong>";
    const HAUT = P ? "faites glisser <strong>deux doigts</strong> dans l'autre sens pour <strong>remonter</strong>" : "tournez la molette <strong>vers l'avant</strong> (vers l'écran) pour <strong>remonter</strong>";
    const CLIC = P ? "touchez une fois le pavé avec l'index" : "cliquez";
    const MISSIONS = [
      { jour: "Mercredi", t: `Le pointeur au-dessus de la page, ${BAS} jusqu'à la recette de <strong>Mercredi</strong>, puis ${CLIC} sur « Mercredi ».`, ok: "Vous êtes descendu jusqu'à mercredi." },
      { jour: "Samedi", t: `Continuez : ${BAS} encore jusqu'à <strong>Samedi</strong>, puis ${CLIC} dessus.`, ok: "Samedi, trouvé !" },
      { tresor: true, t: `Descendez <strong>tout en bas</strong> de la page jusqu'au trésor 💎, puis ${CLIC} dessus.`, ok: "Trésor trouvé, tout en bas de la page !" },
      { jour: "Jeudi", t: `Maintenant, ${HAUT} jusqu'à <strong>Jeudi</strong>, puis ${CLIC} dessus.`, ok: "Vous êtes remonté jusqu'à jeudi." },
      { jour: "Mardi", t: `${HAUT.charAt(0).toUpperCase() + HAUT.slice(1)} encore jusqu'à <strong>Mardi</strong>, puis ${CLIC} dessus.`, ok: "Mardi, trouvé !" },
      { haut: true, t: `Remontez <strong>tout en haut</strong> de la page et ${CLIC} sur le bouton <strong>⬆ J'y suis</strong>.`, ok: "Vous êtes tout en haut de la page." },
      { zoom: 150, t: P ? "Le pointeur au-dessus de la page, <strong>écartez deux doigts</strong> (le pouce et l'index) sur le pavé pour agrandir le texte jusqu'à <strong>150 %</strong>." : "Le pointeur au-dessus de la page, maintenez la touche {Ctrl} enfoncée avec la main gauche et tournez la molette <strong>vers l'avant</strong> pour agrandir le texte jusqu'à <strong>150 %</strong>.", ok: P ? "Le texte est agrandi : écarter deux doigts, c'est le zoom." : "Le texte est agrandi : {Ctrl} + molette, c'est le zoom." },
      { zoom: 100, t: P ? "<strong>Rapprochez deux doigts</strong> (on pince) pour revenir à <strong>100 %</strong>." : "Maintenez {Ctrl} et tournez la molette <strong>vers vous</strong> pour revenir à <strong>100 %</strong>.", ok: "Retour à la taille normale." }
    ];
    function partie() {
      let m = 0, zoom = 100, erreurs = 0;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const maj = () => { etat.innerHTML = ctx.riche(`🎯 Mission ${m + 1} / ${MISSIONS.length} : ${MISSIONS[m].t}`); };
      const loupe = el("div", { class: "souris-loupe", "aria-live": "polite" }, "🔍 100 %");
      const page = el("div", { class: "souris-page", tabindex: "0" });
      const contenu = el("div", { class: "souris-page-contenu" });
      const essai = (bon, nom) => {
        const x = MISSIONS[m];
        if (!x) return;
        if (bon(x)) return suivante("✅ " + x.ok);
        if (x.zoom) return;
        erreurs++;
        info.className = "retour ko";
        info.innerHTML = ctx.riche(`❌ Ça, c'est ${nom}. La mission demande ${x.jour ? "« " + x.jour + " »" : x.tresor ? "le trésor 💎, tout en bas" : "le bouton « J'y suis », tout en haut"}.`);
      };
      const haut = el("button", { class: "btn btn-petit", type: "button", onclick: () => essai(x => x.haut, "le bouton du haut") }, "⬆ J'y suis");
      contenu.append(haut, el("h3", {}, o.titre || "Les recettes de la semaine"));
      (o.lignes || []).forEach(t => {
        const p = el("p", { html: t });
        const fort = p.querySelector("strong");
        const jour = fort && fort.textContent.trim();
        if (jour && /^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche)$/.test(jour)) {
          const b = el("button", { class: "souris-jour", type: "button", onclick: () => essai(x => x.jour === jour, "« " + jour + " »") }, jour);
          fort.replaceWith(b);
        }
        contenu.append(p);
      });
      const tresor = el("button", { class: "souris-tresor", type: "button", onclick: () => essai(x => x.tresor, "le trésor") }, "💎 Le trésor !");
      contenu.append(tresor);
      page.append(contenu);
      const zoomer = () => { contenu.style.fontSize = zoom + "%"; loupe.textContent = "🔍 " + zoom + " %"; };
      const surZoom = e => {
        if (!page.isConnected) { window.removeEventListener("wheel", surZoom); return; }
        if (!e.ctrlKey) return;
        e.preventDefault();
        zoom = Math.max(50, Math.min(250, zoom + (e.deltaY < 0 ? 10 : -10)));
        zoomer();
        const x = MISSIONS[m];
        if (x && x.zoom === 150 && zoom >= 150) suivante("✅ " + x.ok);
        else if (x && x.zoom === 100 && zoom <= 100) suivante("✅ " + x.ok);
      };
      // Sur toute la fenêtre : {Ctrl} + molette (ou pincer) zoome la page d'exercice, jamais tout le site.
      window.addEventListener("wheel", surZoom, { passive: false });
      function suivante(t) {
        detail.push({ q: MISSIONS[m].t.replace(/<[^>]+>/g, "").replace(/[{}]/g, "").replace(/ Le pointeur au-dessus de la page,/, ""), ok: true });
        info.className = "retour ok";
        info.innerHTML = ctx.riche(t);
        m++;
        if (m >= MISSIONS.length) return setTimeout(() => finPartie(r, ctx, { score: MISSIONS.length, total: MISSIONS.length + erreurs, unite: "missions réussies", type: P ? "Deux doigts" : "Molette", detail, message: P ? "🌟 Défiler et zoomer à deux doigts : c'est acquis ! ⭐" : "🌟 Descendre, remonter et zoomer avec la molette : c'est acquis ! ⭐", rejouer: partie }), 1200);
        maj();
      }
      r.replaceChildren(etat, el("div", { class: "souris-molette" }, loupe, page), info);
      maj();
    }
    partie();
  };

  /* ---------- Souris : sélectionner du texte ---------- */
  // missions : [{ t, attendu }] ; texte : paragraphes
  S.sourisSelection = (r, o, ctx) => {
    const { el } = ctx;
    // Un double-clic sur « d'entraînement » prend aussi le « d' » : on l'accepte.
    const norme = t => t.replace(/\s+/g, " ").replace(/^[\s«»"',.;:!?]+|[\s«»"',.;:!?]+$/g, "").replace(/^(?:[dlnsjcm]|qu)['’]/i, "").trim().toLowerCase();
    function partie() {
      let m = 0, essais = 0;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const texte = el("div", { class: "souris-texte" }, ...o.texte.map(t => el("p", {}, t)));
      const maj = () => {
        const x = o.missions[m];
        etat.innerHTML = ctx.riche(`🎯 Mission ${m + 1} / ${o.missions.length} : ${x.t}`);
        // Un geste en plusieurs temps : une étape par ligne, numérotée.
        if (x.etapes) etat.append(el("ol", { class: "souris-etapes" }, ...x.etapes.map(e => { const li = el("li"); li.innerHTML = ctx.riche(e); return li; })));
      };
      let attente = null;
      const controle = () => {
        if (m >= o.missions.length) return;
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !texte.contains(sel.anchorNode)) return;
        const lu = norme(sel.toString());
        const x = o.missions[m];
        if (lu === norme(x.attendu)) {
          detail.push({ q: x.t.replace(/<[^>]+>/g, "").replace(/[{}]/g, ""), ok: essais === 0, e: essais ? "Réussi après " + (essais + 1) + " essais." : "" });
          info.className = "retour ok";
          info.innerHTML = ctx.riche("✅ " + x.ok);
          m++; essais = 0;
          if (m >= o.missions.length) {
            const score = detail.filter(d => d.ok).length;
            return setTimeout(() => { window.getSelection().removeAllRanges(); finPartie(r, ctx, { score, total: detail.length, unite: "sélections du premier coup", type: "Sélection", detail, message: "🌟 Vous savez sélectionner du texte à la souris ! ⭐", rejouer: partie }); }, 1500);
          }
          setTimeout(maj, 300);
        } else {
          essais++;
          info.className = "retour ko";
          info.innerHTML = ctx.riche(`❌ Vous avez sélectionné « ${sel.toString().trim().slice(0, 80)}${sel.toString().trim().length > 80 ? "…" : ""} ». ${x.aide || "Cliquez ailleurs pour désélectionner, puis réessayez."}`);
        }
      };
      const plusTard = () => { clearTimeout(attente); attente = setTimeout(controle, 350); };
      texte.addEventListener("mouseup", plusTard);
      texte.addEventListener("keyup", plusTard);
      r.replaceChildren(etat, texte, info);
      maj();
    }
    partie();
  };

  /* ---------- Ancrer les fenêtres pour de vrai : glisser vers un bord, un coin, ou le bouton Agrandir ---------- */
  // o.ecrans : 1 ou 2 (mode Étendre) ; o.fenetres : [[nom, cleIcone]] ; o.missions : [{ t, attendu: { Nom: { ecran, zone } }, ok }]
  // Zones : G, D, HG, HD, BG, BD, PLEIN, T1, T2, T3 (trois colonnes).
  S.ancrage = (r, o, ctx) => {
    const { el } = ctx;
    const ZONES = { G: [0, 0, 50, 100], D: [50, 0, 50, 100], HG: [0, 0, 50, 50], HD: [50, 0, 50, 50], BG: [0, 50, 50, 50], BD: [50, 50, 50, 50], PLEIN: [0, 0, 100, 100], T1: [0, 0, 33.34, 100], T2: [33.33, 0, 33.34, 100], T3: [66.66, 0, 33.34, 100] };
    const NOMS = { G: "la moitié gauche", D: "la moitié droite", HG: "le coin haut gauche", HD: "le coin haut droit", BG: "le coin bas gauche", BD: "le coin bas droit", PLEIN: "le plein écran", T1: "le tiers gauche", T2: "le tiers du milieu", T3: "le tiers droit" };
    const DISPOS = [["Deux moitiés", ["G", "D"]], ["Trois colonnes", ["T1", "T2", "T3"]], ["Une moitié et deux quarts", ["G", "HD", "BD"]], ["Quatre quarts", ["HG", "HD", "BG", "BD"]]];
    const nbEcrans = o.ecrans || 1;
    function partie() {
      let m = 0, z = 10, erreurs = 0;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const bureau = el("div", { class: "anc-bureau" + (nbEcrans > 1 ? " deux" : "") });
      const ecrans = [];
      for (let k = 0; k < nbEcrans; k++) {
        // Le plan : la partie de l'écran au-dessus de la barre des tâches, où vivent les fenêtres.
        const e = el("div", { class: "anc-plan" });
        const cadre = el("div", { class: "anc-ecran" }, el("span", { class: "anc-num" }, nbEcrans > 1 ? "Écran " + (k + 1) : ""), e, el("div", { class: "anc-barre" }, el("span", {}, "⊞")));
        const ap = el("div", { class: "anc-apercu", hidden: true });
        e.append(ap);
        e.apercu = ap;
        e.barre = cadre.querySelector(".anc-barre");
        ecrans.push(e);
        bureau.append(el("div", { class: "anc-moniteur" }, cadre, el("div", { class: "anc-pied" })));
      }
      const fen = {};
      const posDe = n => fen[n].pos;
      function applique(n, pos) {
        const f = fen[n];
        f.pos = pos;
        const [x, y, w, h] = pos.zone ? ZONES[pos.zone] : [pos.x, pos.y, pos.w, pos.h];
        if (f.parentNode !== ecrans[pos.ecran]) ecrans[pos.ecran].insertBefore(f, ecrans[pos.ecran].apercu);
        Object.assign(f.style, { left: x + "%", top: y + "%", width: w + "%", height: h + "%" });
        f.classList.toggle("ancree", !!pos.zone);
        devant(n);
      }
      function devant(n) { fen[n].style.zIndex = ++z; Object.values(fen).forEach(x => x.classList.toggle("active", x === fen[n])); }
      function verifie() {
        const x = o.missions[m];
        if (!x) return;
        const ok = Object.entries(x.attendu).every(([n, a]) => (a.ecran === undefined || posDe(n).ecran === a.ecran) && (a.zone === undefined || posDe(n).zone === a.zone));
        if (!ok) return false;
        detail.push({ q: x.t.replace(/<[^>]+>/g, ""), ok: true });
        info.className = "retour ok";
        info.innerHTML = ctx.riche("✅ " + (x.ok || "Bien joué !"));
        m++;
        if (m >= o.missions.length) setTimeout(() => finPartie(r, ctx, { score: o.missions.length, total: o.missions.length + erreurs, unite: "missions réussies", type: nbEcrans > 1 ? "Deux écrans" : "Ancrage", detail, message: nbEcrans > 1 ? "🌟 Vous savez travailler sur deux écrans ! ⭐" : "🌟 Vos fenêtres sont parfaitement rangées ! ⭐", rejouer: partie }), 1300);
        else maj();
        return true;
      }
      function rate(texte) {
        erreurs++;
        info.className = "retour ko";
        info.innerHTML = ctx.riche(texte);
      }
      // Le bouton Agrandir : clic = plein écran ; survol = les dispositions
      let panneau = null, minuterie = null;
      function fermePanneau() { if (panneau) { panneau.remove(); panneau = null; } }
      function ouvrePanneau(n, bouton) {
        clearTimeout(minuterie);
        fermePanneau();
        const e = ecrans[posDe(n).ecran];
        panneau = el("div", { class: "anc-dispos", role: "menu", "aria-label": "Dispositions d'ancrage" });
        DISPOS.forEach(([nom, zones]) => {
          const g = el("div", { class: "anc-dispo", title: nom });
          zones.forEach(zn => {
            const [x, y, w, h] = ZONES[zn];
            g.append(el("button", { type: "button", "aria-label": nom + " : " + NOMS[zn], style: `left:${x}%;top:${y}%;width:${w}%;height:${h}%`, onclick: ev => {
              ev.stopPropagation();
              fermePanneau();
              applique(n, { ecran: posDe(n).ecran, zone: zn });
              if (verifie() === false) controleRate(n);
            } }));
          });
          panneau.append(g);
        });
        const be = e.getBoundingClientRect(), bb = bouton.getBoundingClientRect();
        e.append(panneau);
        panneau.style.top = Math.max(2, bb.bottom - be.top + 2) + "px";
        panneau.style.left = Math.max(2, Math.min(bb.right - be.left - panneau.offsetWidth, be.width - panneau.offsetWidth - 2)) + "px";
        panneau.style.zIndex = ++z + 50;
        panneau.addEventListener("pointerenter", () => clearTimeout(minuterie));
        panneau.addEventListener("pointerleave", () => { minuterie = setTimeout(fermePanneau, 400); });
      }
      // Une fenêtre a été posée : si la mission la concernait et que ce n'est pas bon, on explique.
      function controleRate(n) {
        const x = o.missions[m];
        if (!x || !x.attendu[n]) return;
        const a = x.attendu[n], p = posDe(n);
        if (a.zone && p.zone && p.zone !== a.zone && Object.keys(x.attendu).length === 1) rate(`❌ « ${n} » est sur ${NOMS[p.zone]}. La mission demande ${NOMS[a.zone]}.`);
        else if (a.ecran !== undefined && p.ecran !== a.ecran && Object.keys(x.attendu).length === 1) rate(`❌ « ${n} » est sur l'écran ${p.ecran + 1}. La mission demande l'écran ${a.ecran + 1}.`);
      }
      (o.fenetres).forEach(([n, cle, depart], i) => {
        const titre = el("div", { class: "anc-titre" }, el("span", { class: "anc-nom", html: dessinIcone(cle, "", 16) + " " + n }));
        const btnAgr = el("button", { type: "button", class: "anc-btn", "aria-label": "Agrandir (survolez pour les dispositions)", title: "Agrandir" }, "☐");
        titre.append(el("span", { class: "anc-btns" }, el("button", { type: "button", class: "anc-btn", tabindex: "-1", "aria-hidden": "true" }, "—"), btnAgr, el("button", { type: "button", class: "anc-btn anc-x", tabindex: "-1", "aria-hidden": "true" }, "✕")));
        const f = el("div", { class: "anc-fen", "data-nom": n }, titre, el("div", { class: "anc-corps", html: dessinIcone(cle, "", 34) }));
        fen[n] = f;
        f.addEventListener("pointerdown", () => devant(n));
        btnAgr.addEventListener("pointerenter", () => ouvrePanneau(n, btnAgr));
        btnAgr.addEventListener("pointerleave", () => { minuterie = setTimeout(fermePanneau, 500); });
        btnAgr.addEventListener("click", ev => {
          ev.stopPropagation();
          if (panneau) { fermePanneau(); }
          const p = posDe(n);
          if (p.zone === "PLEIN") applique(n, p.avant || { ecran: p.ecran, x: 10, y: 10, w: 46, h: 50 });
          else applique(n, { ecran: p.ecran, zone: "PLEIN", avant: p });
          if (verifie() === false) controleRate(n);
        });
        titre.addEventListener("dblclick", ev => { if (ev.target.closest(".anc-btn")) return; btnAgr.click(); });
        // Glisser la fenêtre par sa barre de titre
        let prise = null;
        titre.addEventListener("pointerdown", e => {
          if (e.button !== 0 || e.target.closest(".anc-btn")) return;
          e.preventDefault();
          fermePanneau();
          titre.setPointerCapture(e.pointerId);
          const b = f.getBoundingClientRect();
          prise = { x: e.clientX, y: e.clientY, dx: e.clientX - b.left, dy: e.clientY - b.top, bx: b.left, by: b.top, w: b.width, h: b.height, bouge: false };
        });
        const cible = e => {
          let k = 0, meilleur = Infinity;
          ecrans.forEach((s, i2) => { const b = s.getBoundingClientRect(); const d = e.clientX < b.left ? b.left - e.clientX : e.clientX > b.right ? e.clientX - b.right : 0; if (d < meilleur) { meilleur = d; k = i2; } });
          const b = ecrans[k].getBoundingClientRect();
          const px = Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100));
          const py = Math.max(0, Math.min(100, (e.clientY - b.top) / b.height * 100));
          const bordG = px <= 3, bordD = px >= 97, haut = py <= 4, bas = py >= 93;
          // En mode deux écrans, le bord commun entre les écrans ne sert pas à ancrer : on passe d'un écran à l'autre.
          const interieurG = nbEcrans > 1 && k === 1, interieurD = nbEcrans > 1 && k === 0;
          let zone = null;
          if ((bordG && !interieurG) && (haut || py <= 10)) zone = "HG";
          else if ((bordD && !interieurD) && (haut || py <= 10)) zone = "HD";
          else if ((bordG && !interieurG) && bas) zone = "BG";
          else if ((bordD && !interieurD) && bas) zone = "BD";
          else if (bordG && !interieurG) zone = "G";
          else if (bordD && !interieurD) zone = "D";
          else if (haut) zone = "PLEIN";
          const w = prise.w / b.width * 100, h = prise.h / b.height * 100;
          const x = Math.max(0, Math.min(100 - w, (e.clientX - prise.dx - b.left) / b.width * 100));
          const y = Math.max(0, Math.min(100 - h, (e.clientY - prise.dy - b.top) / b.height * 100));
          return { ecran: k, zone, x, y, w: Math.min(w, 70), h: Math.min(h, 80) };
        };
        titre.addEventListener("pointermove", e => {
          if (!prise) return;
          const dx = e.clientX - prise.x, dy = e.clientY - prise.y;
          if (!prise.bouge && Math.abs(dx) + Math.abs(dy) < 4) return;
          if (!prise.bouge && posDe(n).zone) {
            // On décroche une fenêtre ancrée : elle reprend une taille normale, sous la souris.
            const b = ecrans[posDe(n).ecran].getBoundingClientRect();
            prise.w = b.width * .46; prise.h = b.height * .5; prise.dx = Math.min(prise.dx, prise.w / 2);
            f.style.width = prise.w + "px"; f.style.height = prise.h + "px";
          }
          prise.bouge = true;
          f.classList.add("prise");
          f.style.transform = `translate(${e.clientX - prise.dx - prise.bx}px, ${e.clientY - prise.dy - prise.by}px)`;
          const c = cible(e);
          ecrans.forEach((s, i2) => {
            const ap = s.apercu;
            if (i2 === c.ecran && c.zone) {
              const [x, y, w, h] = ZONES[c.zone];
              Object.assign(ap.style, { left: x + "%", top: y + "%", width: w + "%", height: h + "%", zIndex: z + 1 });
              ap.hidden = false;
            } else ap.hidden = true;
          });
        });
        const lache = e => {
          if (!prise) return;
          const bouge = prise.bouge;
          const c = bouge ? cible(e) : null;
          prise = null;
          f.classList.remove("prise");
          f.style.transform = "";
          ecrans.forEach(s => s.apercu.hidden = true);
          if (!bouge) return;
          applique(n, c.zone ? { ecran: c.ecran, zone: c.zone } : { ecran: c.ecran, x: c.x, y: c.y, w: c.w, h: c.h });
          if (verifie() === false) controleRate(n);
        };
        titre.addEventListener("pointerup", lache);
        titre.addEventListener("pointercancel", lache);
        applique(n, depart || { ecran: 0, x: 3 + i * 17, y: 6 + i * 9, w: 42, h: 48 });
      });
      // La barre des tâches : un clic ramène la fenêtre devant les autres.
      ecrans.forEach(e => {
        const barre = e.barre;
        o.fenetres.forEach(([n, cle]) => barre.append(el("button", { type: "button", class: "anc-tache", title: n, "aria-label": "Afficher " + n, html: dessinIcone(cle, "", 16), onclick: () => devant(n) })));
      });
      const maj = () => { etat.innerHTML = ctx.riche(`🎯 Mission ${m + 1} / ${o.missions.length} : ${o.missions[m].t}`); };
      r.replaceChildren(etat, el("p", { class: "anc-aide" }, "Une fenêtre est cachée ? Cliquez sur son icône dans la barre des tâches, en bas de l'écran."), bureau, info);
      maj();
    }
    partie();
  };

  /* ---------- Paramètres > Affichage : placer les écrans comme sur la table ---------- */
  S.dispositionEcrans = (r, o, ctx) => {
    const { el, melange } = ctx;
    const PLACES = { gauche: "à gauche", droite: "à droite", dessus: "au-dessus", dessous: "en dessous" };
    function partie() {
      const situations = melange(o.situations);
      let m = 0, erreurs = 0, place = "droite", principal = 1;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const zone = el("div", { class: "disp-zone" });
      const e1 = el("div", { class: "disp-ecran un" }, "1");
      const e2 = el("div", { class: "disp-ecran deux", tabindex: "0", role: "button", "aria-label": "Écran 2 : glissez-le à sa place" }, "2");
      zone.append(e1, e2);
      let choisi = 2;
      const coche = el("input", { type: "checkbox", id: "disp-principal" });
      const ligneP = el("label", { class: "disp-option", for: "disp-principal" }, coche, " En faire mon écran principal");
      const titreChoisi = el("strong");
      const majChoisi = () => {
        e1.classList.toggle("choisi", choisi === 1); e2.classList.toggle("choisi", choisi === 2);
        titreChoisi.textContent = "Écran " + choisi + " sélectionné";
        coche.checked = principal === choisi; coche.disabled = principal === choisi;
      };
      e1.addEventListener("click", () => { choisi = 1; majChoisi(); });
      e2.addEventListener("click", () => { if (!e2.bouge) { choisi = 2; majChoisi(); } });
      coche.addEventListener("change", () => { if (coche.checked) { principal = choisi; majChoisi(); } });
      function dessine() { zone.dataset.place = place; }
      // Glisser l'écran 2 autour de l'écran 1
      let prise = null;
      e2.addEventListener("pointerdown", ev => { if (ev.button !== 0) return; ev.preventDefault(); e2.setPointerCapture(ev.pointerId); prise = { x: ev.clientX, y: ev.clientY }; e2.bouge = false; });
      e2.addEventListener("pointermove", ev => {
        if (!prise) return;
        const dx = ev.clientX - prise.x, dy = ev.clientY - prise.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) e2.bouge = true;
        e2.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      e2.addEventListener("pointerup", ev => {
        if (!prise) return;
        prise = null;
        e2.style.transform = "";
        if (!e2.bouge) return;
        const b = e1.getBoundingClientRect();
        const cx = ev.clientX - (b.left + b.width / 2), cy = ev.clientY - (b.top + b.height / 2);
        place = Math.abs(cx) / b.width > Math.abs(cy) / b.height ? (cx < 0 ? "gauche" : "droite") : (cy < 0 ? "dessus" : "dessous");
        dessine();
        setTimeout(() => { e2.bouge = false; }, 50);
      });
      const identifier = el("button", { class: "btn btn-petit", type: "button", onclick: () => {
        zone.classList.add("identifie");
        setTimeout(() => zone.classList.remove("identifie"), 1500);
      } }, "Identifier");
      const appliquer = el("button", { class: "btn btn-petit btn-fort", type: "button", onclick: () => {
        const s = situations[m];
        if (!s) return;
        const okPlace = place === s.place, okPrincipal = !s.principal || principal === s.principal;
        if (okPlace && okPrincipal) {
          detail.push({ q: s.t.replace(/<[^>]+>/g, ""), ok: true });
          info.className = "retour ok";
          info.innerHTML = ctx.riche("✅ " + (s.ok || `C'est réglé : la souris passera d'un écran à l'autre du bon côté.`));
          m++;
          if (m >= situations.length) return setTimeout(() => finPartie(r, ctx, { score: situations.length, total: situations.length + erreurs, unite: "réglages réussis", type: "Disposition des écrans", detail, message: "🌟 Vos écrans sont bien réglés ! ⭐", rejouer: partie }), 1300);
          maj();
        } else {
          erreurs++;
          detail.push({ q: s.t.replace(/<[^>]+>/g, ""), ok: false, donne: `écran 2 ${PLACES[place]}, écran principal : ${principal}`, bonne: `écran 2 ${PLACES[s.place]}` + (s.principal ? `, écran principal : ${s.principal}` : "") });
          info.className = "retour ko";
          info.innerHTML = !okPlace ? `❌ Sur la table, l'écran 2 est ${PLACES[s.place]} de l'écran 1. Glissez le rectangle 2 ${PLACES[s.place]} du 1, comme sur la table.` : `❌ La disposition est bonne, mais l'écran principal doit être l'écran ${s.principal} : cliquez dessus, puis cochez « En faire mon écran principal ».`;
        }
      } }, "Appliquer");
      const maj = () => {
        etat.innerHTML = ctx.riche(`🎯 Situation ${m + 1} / ${situations.length} : ${situations[m].t}`);
        place = "droite"; principal = 1; choisi = 2; dessine(); majChoisi();
      };
      r.replaceChildren(etat,
        el("div", { class: "disp-fenetre" },
          el("div", { class: "disp-tete" }, "⚙️ Paramètres › Système › Écran"),
          el("p", { class: "disp-aide" }, "Sélectionnez un écran pour modifier ses paramètres. Faites-le glisser pour le réorganiser."),
          zone,
          el("div", { class: "disp-outils" }, titreChoisi, identifier),
          ligneP,
          el("div", { class: "barre-btn" }, appliquer)),
        info);
      maj();
    }
    partie();
  };

  /* ---------- Le pavé tactile : un parcours de gestes ---------- */
  // Le navigateur reçoit les gestes du pavé comme ceux d'une souris : tap = clic, deux doigts = clic droit ou défilement, pincer = Ctrl + molette.
  S.paveTactile = (r, o, ctx) => {
    const { el } = ctx;
    const ETAPES = [
      { titre: "Taper pour cliquer", geste: "☝️ 1 doigt, un petit tap", t: "Touchez <strong>une fois</strong> le pavé avec un doigt sur chaque étoile ⭐ (sans appuyer fort). Il y en a 5." },
      { titre: "Double-tap pour ouvrir", geste: "☝️☝️ 1 doigt, deux taps rapides", t: "Ouvrez le dossier <strong>Photos</strong> : deux petits taps rapides, sans bouger le doigt." },
      { titre: "Taper à deux doigts", geste: "✌️ 2 doigts ensemble, un tap", t: "Pointez le fichier <strong>Lettre.docx</strong>, puis touchez le pavé avec <strong>deux doigts en même temps</strong> : c'est le clic droit. Choisissez ensuite <strong>Renommer</strong>." },
      { titre: "Défiler à deux doigts", geste: "✌️ 2 doigts qui glissent vers le haut ou le bas", t: "Posez deux doigts sur le pavé et faites-les glisser pour descendre jusqu'au 🎁 cadeau, puis tapez dessus." },
      { titre: "Défiler sur le côté", geste: "✌️ 2 doigts qui glissent vers la gauche ou la droite", t: "Avec deux doigts, glissez sur le côté pour faire défiler les photos jusqu'à la dernière, le 🌈 arc-en-ciel, et tapez dessus." },
      { titre: "Pincer pour zoomer", geste: "🤏 Écarter ou rapprocher deux doigts", t: "Pointez l'image, puis <strong>écartez deux doigts</strong> sur le pavé pour l'agrandir jusqu'à <strong>200 %</strong>. (Sans pavé : {Ctrl} + molette.)" },
      { titre: "Revenir à 100 %", geste: "🤏 Rapprocher deux doigts", t: "Maintenant, <strong>rapprochez deux doigts</strong> pour revenir à <strong>100 %</strong>." },
      { titre: "Faire glisser", geste: "👍 Appuyer avec le pouce + ☝️ glisser avec un doigt", t: "Glissez la photo dans le dossier : appuyez sur le bas du pavé avec le pouce et <strong>gardez-le appuyé</strong>, glissez avec l'autre doigt, puis relâchez au-dessus du dossier. Autre façon : deux taps, et au deuxième, on garde le doigt posé et on glisse." }
    ];
    function partie() {
      let k = 0, erreurs = 0;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const geste = el("div", { class: "pave-geste" });
      const info = el("div", { class: "retour", role: "status" });
      const aire = el("div", { class: "souris-aire pave-aire" });
      const reussi = texte => {
        detail.push({ q: ETAPES[k].titre, ok: true });
        info.className = "retour ok";
        info.innerHTML = ctx.riche("✅ " + texte);
        k++;
        if (k >= ETAPES.length) return setTimeout(() => finPartie(r, ctx, { score: ETAPES.length, total: ETAPES.length + erreurs, unite: "gestes réussis", type: "Pavé tactile", detail, message: "🌟 Vous maîtrisez les gestes du pavé tactile ! ⭐", rejouer: partie }), 1200);
        setTimeout(montre, 900);
      };
      const conseil = (texte, compte = true) => { if (compte) erreurs++; info.className = compte ? "retour ko" : "retour info"; info.innerHTML = ctx.riche(texte); };
      let zoom = 100;
      function montre() {
        const x = ETAPES[k];
        etat.innerHTML = ctx.riche(`🎯 Geste ${k + 1} / ${ETAPES.length} : ${x.titre}`);
        geste.innerHTML = ctx.riche(`<b>${x.geste}</b><span>${x.t}</span>`);
        info.className = "retour"; info.textContent = "";
        aire.className = "souris-aire pave-aire";
        aire.replaceChildren();
        aire.oncontextmenu = null;
        if (k === 0) {
          let reste = 5;
          const place = b => { b.style.left = (8 + Math.random() * 80) + "%"; b.style.top = (10 + Math.random() * 72) + "%"; };
          const b = el("button", { class: "pave-etoile", type: "button", "aria-label": "Étoile" }, "⭐");
          b.addEventListener("click", () => { reste--; if (reste <= 0) reussi("Un petit tap = un clic gauche."); else { info.className = "retour info"; info.textContent = `Bien ! Encore ${reste}.`; place(b); } });
          place(b);
          aire.append(b);
        } else if (k === 1) {
          aire.classList.add("souris-bureau");
          let dernier = 0;
          ["Photos", "Musique", "Documents"].forEach(nom => {
            const b = el("button", { class: "souris-icone", type: "button" });
            b.innerHTML = dessinIcone(nom === "Musique" ? "musique" : "dossier", "", 48) + `<span>${nom}</span>`;
            b.addEventListener("click", () => {
              aire.querySelectorAll(".souris-icone").forEach(i => i.classList.toggle("choisi", i === b));
              const t = Date.now();
              if (nom === "Photos" && t - dernier > 500 && t - dernier < 1600) conseil("Presque : les deux taps étaient trop lents. Tapez deux fois plus vite.", false);
              else if (t - dernier > 1600) conseil("Un seul tap sélectionne seulement. Pour ouvrir : deux taps rapides.", false);
              dernier = t;
            });
            b.addEventListener("dblclick", () => { if (nom === "Photos") reussi("Deux taps rapides = un double-clic : le dossier est ouvert."); else conseil(`Vous avez ouvert « ${nom} ». C'est <strong>Photos</strong> qu'il faut ouvrir.`); });
            aire.append(b);
          });
        } else if (k === 2) {
          aire.classList.add("souris-bureau");
          const menu = el("div", { class: "souris-menu", hidden: true });
          [["Lettre.docx", "word"], ["Vacances.jpg", "image"]].forEach(([nom, cle]) => {
            const b = el("button", { class: "souris-icone", type: "button" });
            b.innerHTML = dessinIcone(cle, "", 48) + `<span>${nom}</span>`;
            b.addEventListener("click", e => { e.stopPropagation(); menu.hidden = true; conseil("Ça, c'est un tap à <strong>un</strong> doigt : il sélectionne. Pour le menu, tapez avec <strong>deux doigts en même temps</strong>.", false); });
            b.addEventListener("contextmenu", e => {
              e.preventDefault(); e.stopPropagation();
              if (nom !== "Lettre.docx") { conseil("Bon geste, mais sur le mauvais fichier : pointez <strong>Lettre.docx</strong>."); return; }
              menu.replaceChildren(...["Ouvrir", "Copier", "Renommer", "Supprimer", "Propriétés"].map(a => el("button", { type: "button", onclick: ev => {
                ev.stopPropagation(); menu.hidden = true;
                if (a === "Renommer") { b.querySelector("span").textContent = "Lettre de motivation.docx"; reussi("Deux doigts = un clic droit, et son menu."); }
                else conseil(`Le menu est bien ouvert, mais il fallait choisir <strong>Renommer</strong>.`);
              } }, a)));
              const box = aire.getBoundingClientRect();
              menu.hidden = false;
              menu.style.left = Math.min(e.clientX - box.left, box.width - 190) + "px";
              menu.style.top = Math.min(e.clientY - box.top, box.height - 200) + "px";
            });
            aire.append(b);
          });
          aire.append(menu);
          aire.oncontextmenu = e => e.preventDefault();
          aire.onclick = () => { menu.hidden = true; };
        } else if (k === 3) {
          const page = el("div", { class: "pave-defile" });
          for (let i = 1; i <= 14; i++) page.append(el("p", {}, `Ligne ${i} : continuez à glisser vers le bas avec deux doigts… 👇`));
          page.append(el("button", { class: "souris-tresor", type: "button", onclick: () => reussi("Deux doigts qui glissent = la molette.") }, "🎁 Le cadeau !"));
          aire.classList.add("pave-plein");
          aire.append(page);
        } else if (k === 4) {
          const bande = el("div", { class: "pave-bande" });
          ["🏖️", "🏔️", "🌻", "🐶", "🍰", "🚲", "🎈", "🌙", "🍉"].forEach(e => bande.append(el("button", { class: "pave-photo", type: "button", onclick: () => conseil("Continuez à glisser sur le côté : l'arc-en-ciel est tout au bout.", false) }, e)));
          bande.append(el("button", { class: "pave-photo dernier", type: "button", onclick: () => reussi("Deux doigts sur le côté = défiler vers la gauche ou la droite.") }, "🌈"));
          aire.classList.add("pave-plein", "pave-centre");
          aire.append(bande, el("p", { class: "pave-astuce" }, "↔️ Sans pavé tactile : {Maj} + molette fait défiler sur le côté."));
          aire.querySelector(".pave-astuce").innerHTML = ctx.riche(aire.querySelector(".pave-astuce").textContent);
        } else if (k === 5 || k === 6) {
          const loupe = el("div", { class: "souris-loupe" }, "🔍 " + zoom + " %");
          const img = el("div", { class: "pave-image", style: `font-size:${zoom * 0.9}px` }, "🦋");
          aire.classList.add("pave-centre");
          aire.append(loupe, img);
          const surZoom = e => {
            if (!aire.isConnected || (k !== 5 && k !== 6)) { window.removeEventListener("wheel", surZoom); return; }
            if (!e.ctrlKey && !aire.contains(e.target)) return;
            if (!e.ctrlKey) { if (Math.abs(e.deltaY) > 0) conseil("C'est un défilement. Pour zoomer, <strong>écartez</strong> ou <strong>rapprochez</strong> deux doigts (ou {Ctrl} + molette).", false); return; }
            e.preventDefault();
            zoom = Math.max(50, Math.min(300, Math.round(zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08))));
            loupe.textContent = "🔍 " + zoom + " %";
            img.style.fontSize = zoom * 0.9 + "px";
            if (k === 5 && zoom >= 200) reussi("Écarter deux doigts = zoomer.");
            else if (k === 6 && zoom <= 100) { zoom = 100; reussi("Rapprocher deux doigts = dézoomer."); }
          };
          // Sur toute la fenêtre : même si le pointeur est à côté de l'image, la page ne zoome pas et ne saute pas.
          window.addEventListener("wheel", surZoom, { passive: false });
        } else if (k === 7) {
          aire.classList.add("pave-glisse");
          const photo = el("div", { class: "souris-fichier", role: "button", "aria-label": "Plage.jpg" });
          photo.innerHTML = dessinIcone("image", "🖼️", 44) + "<span>Plage.jpg</span>";
          const dossier = el("div", { class: "souris-bac" });
          dossier.innerHTML = dessinIcone("dossier", "📁", 56) + "<strong>Images</strong>";
          let depart = null, bouge = false;
          photo.addEventListener("pointerdown", e => { if (e.button !== 0) return; e.preventDefault(); photo.setPointerCapture(e.pointerId); depart = { x: e.clientX, y: e.clientY }; bouge = false; photo.classList.add("prise"); });
          photo.addEventListener("pointermove", e => {
            if (!depart) return;
            const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
            if (Math.abs(dx) + Math.abs(dy) > 4) bouge = true;
            photo.style.transform = `translate(${dx}px, ${dy}px)`;
            const sous = document.elementsFromPoint(e.clientX, e.clientY).includes(dossier);
            dossier.classList.toggle("survol", sous);
          });
          photo.addEventListener("pointerup", e => {
            if (!depart) return;
            depart = null; photo.classList.remove("prise"); photo.style.transform = ""; dossier.classList.remove("survol");
            if (!bouge) { conseil("Ce n'était qu'un tap. Gardez le bouton (ou le doigt) appuyé pendant que vous glissez.", false); return; }
            if (document.elementsFromPoint(e.clientX, e.clientY).includes(dossier)) { photo.remove(); dossier.classList.add("recu"); reussi("Appuyer, glisser, relâcher : la photo est rangée."); }
            else conseil("La photo est revenue : relâchez-la bien au-dessus du dossier.", false);
          });
          aire.append(photo, dossier);
        }
      }
      r.replaceChildren(etat, geste, aire, info);
      montre();
    }
    partie();
  };

  /* ---------- Le labyrinthe : guider le pointeur sans sortir du chemin ---------- */
  // o.niveaux : [{ nom, largeur, chemin: [[x, y], …] }] en % de l'aire ; le chemin relie les points par des segments droits.
  S.labyrinthe = (r, o, ctx) => {
    const { el } = ctx;
    function partie() {
      let n = 0, sorties = 0;
      const detail = [];
      const etat = el("div", { class: "mission", role: "status" });
      const info = el("div", { class: "retour", role: "status" });
      const aire = el("div", { class: "souris-aire laby" });
      function niveau() {
        const x = o.niveaux[n];
        let actif = false, sortiesNiveau = 0;
        etat.innerHTML = ctx.riche(`🎯 Niveau ${n + 1} / ${o.niveaux.length} : ${x.nom}. Posez le pointeur sur 🟢 <strong>Départ</strong>, puis suivez le chemin jusqu'à 🏁 <strong>Arrivée</strong> sans en sortir.`);
        aire.replaceChildren();
        const segs = [];
        for (let i = 0; i < x.chemin.length - 1; i++) {
          const [x1, y1] = x.chemin[i], [x2, y2] = x.chemin[i + 1];
          const s = el("div", { class: "laby-seg", style: `left:calc(${Math.min(x1, x2)}% - ${x.largeur / 2}px);top:calc(${Math.min(y1, y2)}% - ${x.largeur / 2}px);width:calc(${Math.abs(x2 - x1)}% + ${x.largeur}px);height:calc(${Math.abs(y2 - y1)}% + ${x.largeur}px)` });
          segs.push(s);
          aire.append(s);
        }
        const [dx, dy] = x.chemin[0], [ax, ay] = x.chemin[x.chemin.length - 1];
        const depart = el("div", { class: "laby-bout depart", style: `left:${dx}%;top:${dy}%;width:${x.largeur + 14}px;height:${x.largeur + 14}px` }, "🟢");
        const arrivee = el("div", { class: "laby-bout arrivee", style: `left:${ax}%;top:${ay}%;width:${x.largeur + 14}px;height:${x.largeur + 14}px` }, "🏁");
        aire.append(depart, arrivee);
        depart.addEventListener("pointerenter", () => { if (!actif) { actif = true; aire.classList.add("actif"); info.className = "retour info"; info.textContent = "C'est parti ! Doucement…"; } });
        arrivee.addEventListener("pointerenter", () => {
          if (!actif) return;
          actif = false; aire.classList.remove("actif");
          detail.push({ q: x.nom, ok: sortiesNiveau === 0, e: sortiesNiveau ? `${sortiesNiveau} sortie${sortiesNiveau > 1 ? "s" : ""} du chemin avant de réussir.` : "" });
          info.className = "retour ok";
          info.textContent = sortiesNiveau ? `✅ Arrivé ! (${sortiesNiveau} sortie${sortiesNiveau > 1 ? "s" : ""} du chemin)` : "✅ Arrivé sans sortir du chemin, bravo !";
          n++;
          if (n >= o.niveaux.length) return setTimeout(() => finPartie(r, ctx, { score: detail.filter(d => d.ok).length, total: detail.length, unite: "niveaux sans sortir du chemin", type: "Labyrinthe", detail, message: "🌟 Quelle précision ! Le pointeur vous obéit. ⭐", rejouer: partie }), 1200);
          setTimeout(niveau, 1000);
        });
        aire.onpointermove = e => {
          if (!actif) return;
          const sur = document.elementsFromPoint(e.clientX, e.clientY).some(m => segs.includes(m) || m === depart || m === arrivee);
          if (!sur) {
            actif = false; sorties++; sortiesNiveau++;
            aire.classList.remove("actif");
            aire.classList.add("rate"); setTimeout(() => aire.classList.remove("rate"), 300);
            info.className = "retour ko";
            info.textContent = "💥 Oups, sorti du chemin ! Revenez sur 🟢 Départ pour recommencer. Astuce : bougez lentement.";
          }
        };
      }
      r.replaceChildren(etat, aire, info);
      niveau();
    }
    partie();
  };

  /* ---------- Mises en situation : une suite d'écrans où il faut faire le bon geste ---------- */
  // Dans le dessin d'un écran : data-ok (bon clic), data-non="pourquoi" (mauvais clic), data-droit (clic droit attendu),
  // data-double (double-clic attendu), data-glisse et data-depot (glisser-déposer), data-valide (bouton qui contrôle les cases),
  // et sur une case : data-attend="réponse", data-type="chiffres|exact|adresse|libre", data-faux="message".
  function scenario(r, ctx, { titre, type, scenes, message }) {
    const { el } = ctx;
    function partie() {
      const st = {}, detail = [], liste = scenes(st);
      const total = liste.filter(s => !s.auto).length;
      let i = 0, score = 0;
      function ecran() {
        if (i >= liste.length) return finPartie(r, ctx, { score, total, detail, type, unite: "gestes réussis du premier coup", message, rejouer: partie });
        const s = liste[i];
        let rate = false, pris = false, passe = false;
        const info = el("div", { class: "retour", role: "status" });
        const mission = el("div", { class: "mission", role: "status", tabindex: "-1", html: "🎯 " + s.m });
        const zone = el("div", { class: "sc" });
        zone.innerHTML = s.html();
        const gagne = () => {
          if (passe) return;
          passe = true;
          if (!s.auto) { if (!rate) { score++; detail.push({ q: s.m, ok: true }); } }
          i++;
          ecran();
          const m = r.querySelector(".mission");
          if (m) { m.focus({ preventScroll: true }); if (m.getBoundingClientRect().top < 60) m.scrollIntoView({ block: "center" }); }
        };
        const non = t => {
          if (!rate && !s.auto) detail.push({ q: s.m, ok: false, e: t });
          rate = true;
          dire(info, "ko", "❌ " + t, ctx);
        };
        const dis = t => dire(info, "info", t, ctx);
        const net = (v, t) => t === "exact" ? v.trim() : t === "chiffres" ? v.replace(/[\s.-]/g, "") : v.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
        const valider = () => {
          for (const c of zone.querySelectorAll("input[data-type]")) {
            const v = net(c.value, c.dataset.type);
            const bon = c.dataset.type === "libre" ? c.value.trim() && c.value.trim() !== (c.dataset.defaut || "") : v === net(c.dataset.attend, c.dataset.type);
            if (!bon) { non(c.value.trim() ? c.dataset.faux : "Une case est vide : " + (c.getAttribute("aria-label") || "à remplir").toLowerCase() + "."); c.focus(); return; }
            if (c.dataset.garde) st[c.dataset.garde] = c.value.trim();
          }
          gagne();
        };
        zone.addEventListener("click", e => {
          const t = e.target.closest("[data-ok],[data-non],[data-droit],[data-double],[data-glisse],[data-depot],[data-valide]");
          if (!t) return;
          const d = t.dataset;
          if (d.ok !== undefined) gagne();
          else if (d.valide !== undefined) valider();
          else if (d.non !== undefined) non(d.non);
          else if (d.glisse !== undefined) { pris = true; t.classList.add("pris"); dis("C'est pris. Gardez le bouton appuyé et glissez, ou cliquez maintenant sur l'endroit où le déposer."); }
          else if (d.depot !== undefined) { if (pris) gagne(); else dis("Prenez d'abord l'élément à déplacer."); }
          else if (d.droit !== undefined) dis("C'était un clic gauche. Il faut un <strong>clic droit</strong> : le bouton de droite de la souris, ou deux doigts sur le pavé tactile.");
          else if (d.double !== undefined) { t.classList.add("pris"); dis("Un seul clic sélectionne. Pour ouvrir, il faut <strong>deux clics rapides</strong>."); }
        });
        zone.addEventListener("dblclick", e => { if (e.target.closest("[data-double]")) gagne(); });
        zone.addEventListener("contextmenu", e => {
          if (e.target.closest("input") && !e.target.closest("[data-droit]")) return;
          e.preventDefault();
          if (e.target.closest("[data-droit]")) gagne();
          else dis("Ici, le clic droit ne sert pas. Relisez la mission.");
        });
        zone.addEventListener("keydown", e => {
          if (e.key !== "Enter") return;
          if (e.target.matches("input")) { e.preventDefault(); valider(); }
          else if (e.target.closest("[data-double]")) { e.preventDefault(); gagne(); }
        });
        // {Ctrl+V} dans une case qui attend l'adresse copiée à l'étape d'avant.
        zone.addEventListener("paste", e => { const c = e.target.closest("[data-colle]"); if (c) { e.preventDefault(); c.value = c.dataset.colle; } });
        zone.querySelectorAll("[data-glisse]").forEach(g => {
          g.draggable = true;
          g.addEventListener("dragstart", e => { pris = true; e.dataTransfer.setData("text/plain", "raccourci"); e.dataTransfer.effectAllowed = "all"; });
        });
        zone.addEventListener("dragover", e => { if (e.target.closest("[data-depot]")) e.preventDefault(); });
        zone.addEventListener("drop", e => { e.preventDefault(); if (e.target.closest("[data-depot]") && pris) gagne(); else non("Ce n'est pas le bon endroit. Regardez bien où déposer."); });

        const aide = s.auto ? null : el("button", { class: "btn btn-petit", type: "button", onclick: () => {
          zone.querySelectorAll("[data-ok],[data-droit],[data-double],[data-glisse],[data-depot],[data-valide],input[data-type]").forEach(x => x.classList.add("montre"));
          if (s.aide) dis("💡 " + s.aide);
        } }, "💡 Aide");
        const n = liste.slice(0, i + 1).filter(x => !x.auto).length;
        r.replaceChildren(
          el("div", { class: "jeu-titre" }, el("span", {}, titre), el("small", {}, s.auto ? "Patientez…" : `Geste ${n} / ${total}`)),
          mission, zone, info,
          el("div", { class: "barre-btn" }, aide, el("small", { class: "sc-note" }, "Simulation : rien n'est envoyé, rien n'est enregistré.")));
        if (s.auto) setTimeout(() => { if (zone.isConnected) gagne(); }, s.auto);
      }
      ecran();
    }
    partie();
  }
  const scNav = (adresse, corps, onglet = "Nouvel onglet", options = "") => `<div class="sc-fen"><div class="sc-onglets"><span>🌐 ${onglet}</span></div>
    <div class="sc-barre"><span aria-hidden="true">← → ↻</span>${options || `<span class="sc-adresse">${adresse}</span>`}</div><div class="sc-page">${corps}</div></div>`;
  const scFen = (titre, corps, classe = "") => `<div class="sc-fen ${classe}"><div class="sc-titre"><span>${titre}</span><span aria-hidden="true">— ▢ ✕</span></div><div class="sc-page">${corps}</div></div>`;
  const scMenu = (...l) => `<div class="sc-menu">${l.map(([t, a]) => `<button type="button" ${a}>${t}</button>`).join("")}</div>`;
  const scIco = (icone, nom, a = "", fleche = false) => `<button type="button" class="sc-ico" ${a}><b aria-hidden="true">${icone}${fleche ? "<i>↗</i>" : ""}</b>${nom}</button>`;
  const pas = (t, p) => [t, `data-non="${p}"`];

  /* ---------- Zoom : rejoindre sans lien, avec l'ID de réunion et le code secret ---------- */
  // mode : "navigateur" ou "application"
  S.zoom = (r, o, ctx) => scenario(r, ctx, {
    titre: o.mode === "application" ? "🟦 Zoom avec l'application" : "🌐 Zoom avec le navigateur",
    type: "Simulation Zoom",
    message: "🌟 Vous savez rejoindre une réunion Zoom sans lien ! ⭐",
    scenes: st => {
      const hasard = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
      const id = `${hasard(812, 898)} ${hasard(1000, 9999)} ${hasard(1000, 9999)}`;
      const code = ["Soleil", "Atelier", "Jardin", "Bureau"][hasard(0, 3)] + hasard(11, 99);
      const note = `<div class="sc-papier"><b>📄 Votre papier</b>Réunion d'aujourd'hui, 10 h<br>ID de réunion : <strong>${id}</strong><br>Code secret : <strong>${code}</strong></div>`;
      const champId = `<label>ID de réunion<input type="text" inputmode="numeric" autocomplete="off" data-type="chiffres" data-attend="${id}" aria-label="ID de réunion" data-faux="Ce n'est pas le bon numéro. Recopiez l'<strong>ID de réunion</strong> du papier, chiffre par chiffre."></label>`;
      const champNom = `<label>Votre nom<input type="text" autocomplete="off" data-type="libre" data-garde="nom" aria-label="Votre nom" placeholder="Prénom (ou un prénom inventé)"></label>`;
      const champCode = `<label>Code secret<input type="text" autocomplete="off" spellcheck="false" data-type="exact" data-attend="${code}" aria-label="Code secret" data-faux="Le code ne correspond pas. Attention : la <strong>majuscule</strong> compte, et il n'y a pas d'espace."></label>`;
      const ok = t => `<button type="button" class="sc-bleu" data-valide>${t}</button>`;
      const propre = t => String(t || "Vous").replace(/[<>&"]/g, "");
      const reunion = (b, fen) => fen(`<div class="sc-visio"><div class="sc-vignettes"><span>👩‍🏫<small>La formatrice</small></span><span>🧑<small>Samir</small></span><span>🙂<small>${propre(st.nom)}</small></span></div>${b}</div>`);
      const commandes = (micro, quitter) => `<div class="sc-commandes"><button type="button" ${micro}>${micro === "data-ok" ? "🎤<small>Muet</small>" : "🔇<small>Activer le micro</small>"}</button><button type="button" data-non="Ce bouton coupe la caméra, ce n'est pas la mission.">📷<small>Vidéo</small></button><button type="button" data-non="Ce bouton ouvre la conversation écrite, ce n'est pas la mission.">💬<small>Converser</small></button><button type="button" class="sc-rouge" ${quitter}>Quitter</button></div>`;
      const nav = (a, t) => c => scNav(a, c, t);
      const app = c => scFen("Zoom Workplace", c);
      const suite = fen => [
        { auto: 3500, m: "Vous êtes dans la <strong>salle d'attente</strong>. Ne fermez rien : l'animateur va vous faire entrer.", html: () => fen(`<div class="sc-centre"><b class="sc-gros">⏳</b><p><strong>L'animateur vous fera bientôt entrer.</strong></p><p>Réunion d'aujourd'hui, 10 h</p></div>`) },
        { m: "On vous a fait entrer. Pour entendre et parler, activez le son de l'ordinateur.", aide: "Cherchez le bouton qui parle de l'audio de l'ordinateur.", html: () => reunion(`<div class="sc-boite"><p><strong>Comment voulez-vous entendre ?</strong></p><button type="button" class="sc-bleu" data-ok>Rejoindre l'audio par ordinateur</button><button type="button" data-non="Sans le son, vous n'entendrez pas la réunion.">Fermer</button></div>`, fen) },
        { m: "La réunion commence. <strong>Coupez votre micro</strong> pour ne pas gêner les autres.", aide: "Le micro est en bas à gauche.", html: () => reunion(commandes("data-ok", `data-non="Pas tout de suite ! La réunion vient de commencer."`), fen) },
        { m: "La réunion est finie. <strong>Quittez-la</strong>.", aide: "Le bouton pour partir est rouge, en bas à droite.", html: () => reunion(commandes(`data-non="Votre micro est déjà coupé. Cherchez le bouton pour partir."`, "data-ok"), fen) }
      ];
      if (o.mode === "application") return [
        { m: "Ouvrez l'application <strong>Zoom Workplace</strong> : faites un double-clic sur son icône.", aide: "Deux clics rapides sur l'icône bleue, sans bouger la souris.", html: () => `<div class="sc-bureau">${scIco("🗑️", "Corbeille", `data-non="C'est la Corbeille."`)}${scIco("📁", "Documents", `data-non="C'est un dossier."`)}${scIco("<em class='sc-logo'>zoom</em>", "Zoom Workplace", "data-double")}${scIco("📝", "Courrier.docx", `data-non="C'est un document Word."`)}</div>` },
        { m: "Vous n'avez pas de compte, et ce n'est pas grave. Choisissez le bouton pour <strong>rejoindre une réunion</strong>.", aide: "Pas besoin de se connecter ni de s'inscrire.", html: () => app(`<div class="sc-centre"><em class="sc-logo grand">zoom</em><button type="button" class="sc-bleu" data-ok>Rejoindre une réunion</button><button type="button" data-non="Se connecter sert à ceux qui ont un compte. Pour rejoindre, il n'y en a pas besoin.">Se connecter</button><button type="button" data-non="S'inscrire crée un compte. Ce n'est pas utile pour rejoindre une réunion.">S'inscrire</button></div>`) },
        { m: "Recopiez l'<strong>ID de réunion</strong>, écrivez votre nom, puis cliquez sur « Rejoindre ».", aide: "L'ID est le long numéro du papier. Les espaces ne comptent pas.", html: () => note + app(`<div class="sc-form"><h4>Rejoindre une réunion</h4>${champId}${champNom}${ok("Rejoindre")}</div>`) },
        { m: "Zoom demande le <strong>code secret</strong>. Recopiez-le, puis validez.", aide: "Le code commence par une majuscule : gardez la touche Maj appuyée.", html: () => note + app(`<div class="sc-form"><h4>Entrez le code secret de la réunion</h4>${champCode}${ok("Rejoindre la réunion")}</div>`) },
        { m: "Voici l'aperçu de votre caméra. Entrez dans la réunion, <strong>avec ou sans vidéo</strong>.", aide: "Les deux boutons du bas conviennent : c'est vous qui choisissez.", html: () => app(`<div class="sc-centre"><div class="sc-apercu">🙂</div><div class="sc-ligne"><button type="button" class="sc-bleu" data-ok>Rejoindre avec la vidéo</button><button type="button" data-ok>Rejoindre sans la vidéo</button></div></div>`) },
        ...suite(app)
      ];
      const page = nav("app.zoom.us", "Zoom");
      return [
        { m: "Dans la barre d'adresse, tapez <strong>zoom.us/join</strong>, puis appuyez sur {Entrée}.", aide: "La barre d'adresse est tout en haut. Le signe / se fait avec Maj et la touche « : ».", html: () => note + scNav("", `<div class="sc-centre"><p>Nouvel onglet</p></div>`, "Nouvel onglet", `<input class="sc-adresse" type="text" autocomplete="off" spellcheck="false" data-type="adresse" data-attend="zoom.us/join" aria-label="Barre d'adresse" placeholder="Rechercher ou entrer une adresse" data-faux="Vérifiez l'adresse : <strong>zoom.us/join</strong>, sans espace, avec un point et une barre /."><button type="button" data-valide aria-label="Valider l'adresse">➜</button>`) },
        { m: "Recopiez l'<strong>ID de réunion</strong>, puis cliquez sur « Rejoindre ».", aide: "L'ID est le long numéro du papier. Les espaces ne comptent pas.", html: () => note + scNav("🔒 zoom.us/join", `<div class="sc-haut"><em class="sc-logo">zoom</em><button type="button" data-non="Pas besoin de compte pour rejoindre une réunion.">Connexion</button></div><div class="sc-form"><h4>Rejoindre une réunion</h4>${champId}${ok("Rejoindre")}</div>`, "Rejoindre – Zoom") },
        { m: "Le navigateur veut ouvrir l'application. Nous voulons rester <strong>dans le navigateur</strong> : fermez ce message.", aide: "Cliquez sur « Annuler ».", html: () => page(`<div class="sc-boite"><p><strong>Ouvrir Zoom Workplace ?</strong></p><p>Ce site essaie d'ouvrir une application.</p><button type="button" data-non="Ce bouton ouvre l'application. Ici, on veut rester dans le navigateur.">Ouvrir</button><button type="button" class="sc-bleu" data-ok>Annuler</button></div>`) },
        { m: "Trouvez le lien pour rejoindre la réunion <strong>sans rien installer</strong>.", aide: "C'est un petit lien, en bas de la page.", html: () => page(`<div class="sc-centre"><em class="sc-logo grand">zoom</em><button type="button" class="sc-bleu" data-non="Ce bouton cherche l'application sur l'ordinateur.">Lancer la réunion</button><p>L'application n'est pas installée ? <button type="button" class="sc-lien" data-non="Cela installerait l'application. Sur un ordinateur du travail ou du centre, c'est souvent interdit.">Télécharger maintenant</button></p><p>Vous avez des problèmes ? <button type="button" class="sc-lien" data-ok>Rejoindre depuis votre navigateur</button></p></div>`) },
        { m: "Le navigateur demande s'il peut utiliser votre micro et votre caméra. <strong>Acceptez</strong>.", aide: "Sans cette autorisation, personne ne vous entend.", html: () => page(`<div class="sc-boite"><p><strong>zoom.us souhaite</strong></p><p>🎤 Utiliser votre micro<br>📷 Utiliser votre caméra</p><button type="button" class="sc-bleu" data-ok>Autoriser</button><button type="button" data-non="Si vous bloquez, personne ne pourra vous entendre ni vous voir.">Bloquer</button></div>`) },
        { m: "Recopiez le <strong>code secret</strong>, écrivez votre nom, puis cliquez sur « Rejoindre ».", aide: "Le code commence par une majuscule : gardez la touche Maj appuyée.", html: () => note + page(`<div class="sc-form"><h4>Entrer dans la réunion</h4>${champCode}${champNom}${ok("Rejoindre")}</div>`) },
        ...suite(page)
      ];
    }
  });

  /* ---------- Créer le raccourci d'un site sur le bureau, puis dans un dossier ---------- */
  // mode : "glisser" ou "nouveau"
  S.raccourci = (r, o, ctx) => {
    const adresse = "www.bibliotheque-exemple.fr";
    const site = `<div class="sc-site"><h4>📚 La bibliothèque</h4><p>Ouverte du mardi au samedi.</p></div>`;
    const bureau = (c, a = "") => `<div class="sc-bureau" ${a}>${scIco("🗑️", "Corbeille", `data-non="C'est la Corbeille."`)}${c}</div>`;
    const dossier = a => scIco("📁", "Mes sites", a);
    const rac = a => scIco("🌐", "Bibliothèque", a, true);
    const fin = [
      { m: "Le raccourci est créé. <strong>Essayez-le</strong> : ouvrez-le avec un double-clic.", aide: "La petite flèche montre que c'est un raccourci.", html: () => bureau(dossier(`data-non="C'est le dossier. Ouvrez plutôt le raccourci « Bibliothèque »."`) + rac("data-double")) },
      { m: "Le site s'ouvre, bravo. Rangez maintenant le raccourci : <strong>glissez-le dans le dossier « Mes sites »</strong>.", aide: "Gardez le bouton gauche appuyé, glissez jusqu'au dossier, puis lâchez. Vous pouvez aussi cliquer sur le raccourci, puis sur le dossier.", html: () => bureau(rac("data-glisse") + dossier("data-depot")) },
      { m: "Vérifiez qu'il est bien rangé : <strong>ouvrez le dossier « Mes sites »</strong>.", aide: "Double-clic sur le dossier.", html: () => bureau(dossier("data-double")) }
    ];
    scenario(r, ctx, {
      titre: "🔗 Un raccourci vers un site", type: "Simulation raccourci",
      message: "🌟 Votre raccourci est créé et rangé dans le dossier ! ⭐",
      scenes: () => o.mode === "nouveau" ? [
        { m: "Vous voulez retrouver ce site facilement. <strong>Cliquez sur son adresse</strong> pour la sélectionner.", aide: "L'adresse est en haut, dans la longue barre.", html: () => scNav("", site, "La bibliothèque", `<button type="button" class="sc-adresse" data-ok>🔒 ${adresse}</button>`) },
        { m: "L'adresse est en bleu : elle est sélectionnée. Faites un <strong>clic droit</strong> dessus.", aide: "Bouton de droite de la souris, ou deux doigts sur le pavé tactile.", html: () => scNav("", site, "La bibliothèque", `<button type="button" class="sc-adresse" data-droit>🔒 <mark>https://${adresse}</mark></button>`) },
        { m: "<strong>Copiez</strong> l'adresse.", aide: "On peut aussi faire {Ctrl+C}.", html: () => scNav(`🔒 <mark>https://${adresse}</mark>`, scMenu(pas("Couper", "Couper enlève l'adresse. On veut seulement la copier."), ["Copier", "data-ok"], pas("Coller", "Il n'y a encore rien à coller."), pas("Supprimer", "Cela effacerait l'adresse.")) + site, "La bibliothèque") },
        { m: "Vous êtes sur le bureau. Faites un <strong>clic droit sur un endroit vide</strong>.", aide: "Visez le fond bleu, pas une icône.", html: () => bureau(dossier(`data-non="C'est un dossier. Visez un endroit vide du bureau."`), "data-droit") },
        { m: "Dans le menu, choisissez <strong>Nouveau</strong>.", aide: "Le mot est suivi d'une petite flèche.", html: () => bureau(dossier("") + scMenu(pas("Affichage ▸", "Ce menu change la taille des icônes."), pas("Trier par ▸", "Ce menu range les icônes."), pas("Actualiser", "Cela rafraîchit seulement l'affichage."), ["Nouveau ▸", "data-ok"], pas("Personnaliser", "Ce menu change le fond d'écran."))) },
        { m: "Choisissez <strong>Raccourci</strong>.", aide: "Raccourci, et pas Dossier.", html: () => bureau(dossier("") + scMenu(pas("📁 Dossier", "Cela crée un dossier vide."), ["🔗 Raccourci", "data-ok"], pas("📄 Document texte", "Cela crée un fichier du Bloc-notes."))) },
        { m: "Cliquez dans la case et <strong>collez l'adresse</strong> avec {Ctrl+V}. Cliquez ensuite sur « Suivant ».", aide: "Vous pouvez aussi taper l'adresse : " + adresse + ".", html: () => scFen("Créer un raccourci", `<div class="sc-form"><h4>Pour quel élément souhaitez-vous créer un raccourci ?</h4><label>Entrez l'emplacement de l'élément :<input type="text" autocomplete="off" spellcheck="false" data-type="adresse" data-attend="${adresse}" data-colle="https://${adresse}" aria-label="Emplacement de l'élément" data-faux="L'adresse n'est pas la bonne : <strong>${adresse}</strong>."></label><button type="button" class="sc-bleu" data-valide>Suivant</button></div>`) },
        { m: "Donnez un <strong>nom clair</strong> au raccourci, par exemple « Bibliothèque ». Cliquez ensuite sur « Terminer ».", aide: "Effacez le nom proposé, puis tapez le vôtre.", html: () => scFen("Créer un raccourci", `<div class="sc-form"><h4>Comment souhaitez-vous nommer le raccourci ?</h4><label>Entrez un nom pour ce raccourci :<input type="text" autocomplete="off" data-type="libre" data-defaut="Nouveau raccourci Internet" value="Nouveau raccourci Internet" aria-label="Nom du raccourci" data-faux="Ce nom n'aide pas à retrouver le site. Écrivez par exemple « Bibliothèque »."></label><button type="button" class="sc-bleu" data-valide>Terminer</button></div>`) },
        ...fin
      ] : [
        { m: "<strong>Glissez le cadenas 🔒</strong> de la barre d'adresse jusqu'au bureau, à droite.", aide: "Gardez le bouton gauche appuyé sur le cadenas, glissez jusqu'au fond bleu, puis lâchez. Vous pouvez aussi cliquer sur le cadenas, puis sur le bureau.", html: () => `<div class="sc-deux">${scNav("", site, "La bibliothèque", `<span class="sc-adresse"><button type="button" class="sc-cadenas" data-glisse aria-label="Cadenas">🔒</button> ${adresse}</span>`)}<div class="sc-bureau" data-depot>${scIco("🗑️", "Corbeille")}${dossier("")}</div></div>` },
        ...fin
      ]
    });
  };

  /* ---------- Télécharger un fichier ou une image, et la retrouver ---------- */
  // mode : "fichier" ou "image"
  S.telecharger = (r, o, ctx) => {
    const explo = (ici, corps, a = {}, attr = "") => scFen("📁 Explorateur de fichiers", `<div class="sc-explo"><div class="sc-volet">${["Bureau", "Documents", "Images", "Téléchargements"].map(d => `<button type="button" class="${d === ici ? "ici" : ""}" ${d === ici && a[d] === undefined ? "" : a[d] ?? `data-non="Ce n'est pas le bon dossier. Relisez la mission."`}>${{ Bureau: "🖥️", Documents: "📄", Images: "🖼️", "Téléchargements": "⬇️" }[d]} ${d}</button>`).join("")}</div><div class="sc-liste" ${attr}>${corps}</div></div>`);
    const vieux = scIco("📄", "facture.pdf", `data-non="Ce n'est pas le bon fichier."`);
    const photo = a => `<div class="sc-site"><h4>🌻 Les fleurs du jardin</h4><button type="button" class="sc-photo" ${a} aria-label="Photo d'un tournesol">🌻</button><p>Le tournesol suit la lumière.</p></div>`;
    scenario(r, ctx, {
      titre: o.mode === "image" ? "🖼️ Enregistrer une image" : "⬇️ Télécharger un fichier", type: "Simulation téléchargement",
      message: o.mode === "image" ? "🌟 L'image est enregistrée au bon endroit ! ⭐" : "🌟 Le fichier est téléchargé et bien rangé ! ⭐",
      scenes: st => o.mode === "image" ? [
        { m: "Vous voulez garder cette photo. Faites un <strong>clic droit sur l'image</strong>.", aide: "Bouton de droite de la souris, ou deux doigts sur le pavé tactile.", html: () => scNav("🔒 www.jardin-exemple.fr", photo("data-droit"), "Les fleurs") },
        { m: "Choisissez <strong>Enregistrer l'image sous</strong>.", aide: "« Sous » veut dire que vous choisirez le dossier et le nom.", html: () => scNav("🔒 www.jardin-exemple.fr", scMenu(pas("Ouvrir l'image dans un nouvel onglet", "L'image s'ouvrirait en grand, sans être enregistrée."), ["Enregistrer l'image sous", "data-ok"], pas("Copier l'image", "Copier sert à coller l'image dans un document. Elle ne serait pas enregistrée."), pas("Copier le lien de l'image", "Cela copie seulement une adresse.")) + photo(""), "Les fleurs") },
        { m: "L'ordinateur propose « Téléchargements ». Choisissez plutôt le dossier <strong>Images</strong>.", aide: "Les dossiers sont à gauche.", html: () => explo("Téléchargements", "<p>Enregistrer dans : <strong>Téléchargements</strong></p>", { Images: "data-ok" }) },
        { m: "Donnez un <strong>nom clair</strong> à l'image, puis cliquez sur « Enregistrer ».", aide: "Par exemple : tournesol.", html: () => scFen("Enregistrer sous", `<div class="sc-form"><p>Dossier : 🖼️ <strong>Images</strong></p><label>Nom du fichier :<input type="text" autocomplete="off" data-type="libre" data-garde="nom" data-defaut="IMG_48213" value="IMG_48213" aria-label="Nom du fichier" data-faux="« IMG_48213 » ne dit pas ce que montre l'image. Écrivez par exemple « tournesol »."></label><button type="button" class="sc-bleu" data-valide>Enregistrer</button></div>`) },
        { m: "Retrouvez votre image : ouvrez le dossier <strong>Images</strong>.", aide: "Il est à gauche dans l'Explorateur.", html: () => explo("Documents", scIco("📄", "lettre.docx"), { Images: "data-ok" }) },
        { m: "La voici ! <strong>Ouvrez-la</strong> avec un double-clic.", aide: "Deux clics rapides sur l'image.", html: () => explo("Images", scIco("🏖️", "vacances.jpg", `data-non="Ce n'est pas l'image que vous venez d'enregistrer."`) + scIco("🌻", String(st.nom || "tournesol").replace(/[<>&"]/g, "").replace(/\.jpg$/i, "") + ".jpg", "data-double")) }
      ] : [
        { m: "<strong>Téléchargez le programme</strong> des ateliers.", aide: "Cherchez le lien qui dit « Télécharger ».", html: () => scNav("🔒 www.ateliers-exemple.fr", `<div class="sc-site"><h4>🎨 Les ateliers du mois</h4><p><button type="button" class="sc-lien" data-ok>⬇ Télécharger le programme (PDF, 200 Ko)</button></p><p><button type="button" class="sc-lien" data-non="C'est une publicité. Elle imite un bouton de téléchargement.">🎁 TÉLÉCHARGER GRATUIT ICI !!!</button></p><p><button type="button" class="sc-lien" data-non="Ce lien ouvre une autre page.">Nous contacter</button></p></div>`, "Les ateliers") },
        { m: "Le fichier est arrivé. <strong>Ouvrez le dossier</strong> où il est rangé.", aide: "Cliquez sur le petit dossier 📁, à côté du nom du fichier.", html: () => scNav("🔒 www.ateliers-exemple.fr", `<div class="sc-bulle"><b>Téléchargements</b><p>📕 programme.pdf</p><div class="sc-ligne"><button type="button" data-non="Cela ouvre le fichier pour le lire. Ici, on cherche où il est rangé.">Ouvrir le fichier</button><button type="button" data-ok aria-label="Afficher dans le dossier" title="Afficher dans le dossier">📁</button></div></div>`, "Les ateliers") },
        { m: "Le fichier est dans « Téléchargements ». Pour le ranger ailleurs, faites un <strong>clic droit</strong> sur programme.pdf.", aide: "Bouton de droite de la souris, ou deux doigts sur le pavé tactile.", html: () => explo("Téléchargements", scIco("📕", "programme.pdf", "data-droit") + vieux) },
        { m: "On veut le déplacer. Choisissez <strong>Couper</strong>.", aide: "Copier laisserait un deuxième exemplaire dans Téléchargements.", html: () => explo("Téléchargements", scIco("📕", "programme.pdf") + scMenu(pas("Ouvrir", "Cela ouvre le fichier pour le lire."), ["✂️ Couper", "data-ok"], pas("📋 Copier", "Copier laisserait un exemplaire dans Téléchargements. Ici, on veut déplacer."), pas("🗑️ Supprimer", "Le fichier irait dans la Corbeille."))) },
        { m: "Allez dans le dossier <strong>Documents</strong>.", aide: "Il est à gauche.", html: () => explo("Téléchargements", scIco("📕", "programme.pdf", `style="opacity:.5"`), { Documents: "data-ok" }) },
        { m: "Faites un <strong>clic droit dans la partie vide</strong> du dossier.", aide: "Visez le blanc, à côté du fichier.", html: () => explo("Documents", scIco("📄", "lettre.docx", `data-non="C'est un fichier. Visez un endroit vide."`), {}, "data-droit") },
        { m: "<strong>Collez</strong> le fichier.", aide: "On peut aussi faire {Ctrl+V}.", html: () => explo("Documents", scIco("📄", "lettre.docx") + scMenu(pas("Affichage ▸", "Ce menu change la taille des icônes."), pas("Nouveau ▸", "Ce menu crée un dossier ou un fichier."), ["📋 Coller", "data-ok"])) }
      ]
    });
  };

  return S;
})();
