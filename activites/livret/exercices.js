/*
  LES EXERCICES À FAIRE DANS LES VRAIS LOGICIELS.
  Chaque exercice s'utilise dans un cours avec { exo: "son-nom" }.
  Les fichiers sont rangés dans activites/fichiers.

  taches   : les étapes que le stagiaire coche
  fichier  : le document à ouvrir
  corrige  : le corrigé en PDF, gardé pour le formateur (voir CORRIGES_VISIBLES dans livret.js)
  modele   : le modèle à reproduire, affiché à droite des étapes (une image du modèle seul, sans les consignes)
  texte    : le texte à saisir, affiché à droite de la même façon
  consigne : la consigne en PDF, pour que le texte soit saisi et non collé (consigneGros : en gros caractères)
  pack     : un dossier compressé à télécharger
*/
const EXERCICES = {
  /* ---------- WORD : saisie ---------- */
  "saisie-berenice": {
    app: "word", niveau: 1, duree: "15 min", titre: "La princesse Bérénice",
    objectif: "Saisir un texte, puis corriger ses fautes avec le bouton droit de la souris.",
    consigne: "word/consignes/saisie-verifications.pdf", texte: "word/modeles/texte-saisie-berenice.webp", consigneGros: "word/consignes/saisie-verifications-gros.pdf", corrige: "word/corriges/princesse-berenice.pdf", suite: "saisie-electricite",
    taches: ["Saisir le texte ci-dessous « La princesse Bérénice", "Corriger les fautes à l'aide du bouton droit de la souris.", "Relire le texte.", "Enregistrer le fichier dans le dossier Bases. N’oubliez pas de nommer votre fichier avec un nom qui vous permettra de l’identifier rapidement."]
  },
  "saisie-electricite": {
    app: "word", niveau: 1, duree: "15 min", titre: "L'électricité",
    objectif: "Le même entraînement, sur un texte un peu plus long.",
    consigne: "word/consignes/saisie-verifications.pdf", texte: "word/modeles/texte-saisie-electricite.webp", consigneGros: "word/consignes/saisie-verifications-gros.pdf", corrige: "word/corriges/electricite.pdf", suite: "saisie-large",
    taches: ["Saisir le texte ci-dessous « L’électricité »", "Corriger les fautes à l'aide du bouton droit de la souris.", "Relire le texte.", "Enregistrer le fichier dans le dossier Bases. N’oubliez pas de nommer votre fichier avec un nom qui vous permettra de l’identifier rapidement."]
  },
  "saisie-large": {
    app: "word", niveau: 1, duree: "15 min", titre: "Direction le grand large",
    objectif: "Dernier entraînement à la saisie : visez la régularité, sans vous presser.",
    consigne: "word/consignes/saisie-verifications.pdf", texte: "word/modeles/texte-saisie-large.webp", consigneGros: "word/consignes/saisie-verifications-gros.pdf", corrige: "word/corriges/grand-large.pdf",
    taches: ["Saisir le texte ci-dessous « Direction le grand large »", "Corriger les fautes à l'aide du bouton droit de la souris.", "Relire le document.", "Enregistrer le fichier dans le dossier Bases. N’oubliez pas de nommer votre fichier avec un nom qui vous permettra de l’identifier rapidement."]
  },

  /* ---------- WORD : couper, copier, coller ---------- */
  "ccc-jours": {
    app: "word", niveau: 1, duree: "15 min", titre: "Les jours de la semaine",
    objectif: "Remettre un texte dans l'ordre en déplaçant des paragraphes.",
    fichier: "word/jours-de-la-semaine.docx", consigne: "word/consignes/couper-copier-coller.pdf", consigneGros: "word/consignes/couper-copier-coller-gros.pdf", corrige: "word/corriges/jours-de-la-semaine.pdf", suite: "ccc-tante",
    taches: ["Ouvrir le document « Jours de la semaine » du dossier CCC.", "Sélectionner le titre « Jours de la semaine », le mettre en gras, en taille 18.", "Sélectionner le paragraphe commençant par « Le lundi… » et le déplacer en dessous du titre.", "Sélectionner le paragraphe commençant par « Le samedi… » et le déplacer tout en bas du document.", "Sélectionner le paragraphe commençant par « il y a des régions… » et le déplacer au-dessus du paragraphe commençant par « Le jeudi… ».", "Sélectionner le texte « la journée » se trouvant dans le paragraphe commençant par « Le jeudi » et le mettre avant « … est longue » se trouvant dans le même paragraphe n’oubliez pas la majuscule.", "Écrire ses prénoms et noms à la fin du texte.", "Enregistrer vos modifications puis imprimer (attention, pensez à corriger les fautes !)."]
  },
  "ccc-tante": {
    app: "word", niveau: 2, duree: "20 min", titre: "Chez ma tante",
    objectif: "Déplacer des paragraphes et gérer les lignes blanches.",
    fichier: "word/chez-ma-tante.docx", consigne: "word/consignes/couper-copier-coller.pdf", consigneGros: "word/consignes/couper-copier-coller-gros.pdf", corrige: "word/corriges/chez-ma-tante.pdf", suite: "ccc-ecologie",
    taches: ["Ouvrir le document « Chez ma tante » dans le dossier CCC.", "Sélectionner l’ensemble du document et le mettre en taille 13 et en police Comic Sans MS.", "Sélectionner le titre « Chez ma tante… », le mettre en gras, taille 20", "Sélectionner le paragraphe commençant par « À la fin du siècle… » et le placer en dessous du titre.", "Sélectionner le paragraphe commençant par « En 1984… » et le placer avant le paragraphe commençant par « Les prêts sur gages ».", "Sélectionner la ligne commençant par « D’après un article… » et la placer en bas du document.", "Sélectionner le sous-titre « les prêts sur gages », le mettre en gras, taille 15,", "Sauter une ligne entre chaque paragraphe.", "Sauter 3 lignes blanches entre le titre et le début du texte.", "Enregistrer vos modifications puis imprimer (attention, pensez à corriger les fautes !)."]
  },
  "ccc-ecologie": {
    app: "word", niveau: 2, duree: "20 min", titre: "L'écologie au quotidien",
    objectif: "Compléter un texte et reproduire sa présentation.",
    fichier: "word/ecologie.docx", consigne: "word/consignes/couper-copier-coller.pdf", modele: "word/modeles/ccc-ecologie.webp", texte: "word/modeles/texte-ccc-ecologie.webp", consigneGros: "word/consignes/couper-copier-coller-gros.pdf", corrige: "word/corriges/ecologie.pdf",
    taches: ["Ouvrir le document L’écologie", "Mettre tout le document en taille 13 et en police Arial", "Mettre le titre centré, en taille 20 et en gras", "Rajouter en fin de document, le texte suivant : <em>(le texte est dans la consigne en PDF)</em>", "Présenter l’ensemble du texte comme le document ci-joint (attention au gras et à l’italique).", "Imprimer."]
  },
  "ccc-dico": {
    app: "word", niveau: 2, duree: "25 min", titre: "Le dico",
    objectif: "Compléter un texte, remettre les définitions dans l'ordre et reproduire la présentation.",
    fichier: "word/le-dico.docx", consigne: "word/consignes/ccc-dico.pdf", modele: "word/modeles/ccc-dico.webp", texte: "word/modeles/texte-ccc-dico.webp", consigneGros: "word/consignes/ccc-dico-gros.pdf",
    taches: ["Ouvrir le document Le dico", "Mettre tout le document en taille 13 et en police Arial", "Mettre le titre DICO centré, en taille 26 et en gras", "Rajouter en fin de document le texte suivant : <em>(le texte est dans la consigne en PDF)</em>", "Présenter l’ensemble du texte comme le document ci-joint (attention au gras et à l’italique).", "Vérifier l’orthographe et la ponctuation.", "Imprimer."]
  },
  "ccc-pouvoir": {
    app: "word", niveau: 2, duree: "25 min", titre: "Pouvoir exécutif et législatif",
    objectif: "Déplacer des paragraphes et des mots pour remettre un texte en ordre.",
    fichier: "word/pouvoir-executif-et-legislatif.docx", consigne: "word/consignes/ccc-pouvoir.pdf", consigneGros: "word/consignes/ccc-pouvoir-gros.pdf",
    taches: ["Ouvrir le document « Pouvoir exécutif et législatif » du dossier CCC.", "Sélectionner le titre « Relation entre le pouvoir exécutif et législatif », le mettre en gras, en taille 18.", "Sélectionner le paragraphe commençant par « La constitution prévoit… » et le déplacer en dessous du titre.", "Sélectionner le paragraphe commençant par « L’utilisation de l’Article 49… » et le déplacer tout en bas du document.", "Sélectionner le paragraphe commençant par « Le président de la république… » et le déplacer au dessus du paragraphe commençant par « Engagement de la responsabilité… ».", "Sélectionner le texte « (majorité des exprimés) se trouvant dans le paragraphe commençant par « Le président… » et le mettre après « … la confiance » se trouvant dans le paragraphe commençant par « Engagement de la responsabilité… ».", "Sélectionner le mot « ministre » se trouvant dans le paragraphe « L’utilisation de l’Article 49… » et le copier après « … le Premier » se trouvant dans le paragraphe « Engagement de la responsabilité ».", "Enregistrer vos modifications puis imprimer (attention, pensez à corriger les fautes !)."]
  },

  /* ---------- WORD : police ---------- */
  "police-bureautique": {
    app: "word", niveau: 1, duree: "15 min", titre: "La bureautique",
    objectif: "Saisir, corriger, puis appliquer des mises en forme de police.",
    consigne: "word/consignes/police-bureautique.pdf", texte: "word/modeles/texte-police-bureautique.webp", consigneGros: "word/consignes/police-bureautique-gros.pdf",
    suite: "police-chien",
    taches: ["Saisir le texte « La bureautique » ci-dessous", "Enregistrer le document dans le dossier Bases", "Corriger les fautes", "Mettre tout le document en police High Tower Text et justifié", "Mettre le titre en Gras, taille 18, alignement gauche", "Mettre le reste du document en taille 14", "Mettre le deuxième paragraphe en gras", "Mettre la première ligne du troisième paragraphe en souligné", "Envoyer par mail le document au formateur"]
  },
  "police-chien": {
    app: "word", niveau: 2, duree: "25 min", titre: "La vie du chien",
    objectif: "Combiner les polices, les couleurs et les espacements, puis corriger les fautes.",
    fichier: "word/la-vie-du-chien.docx", consigne: "word/consignes/police-chien.pdf", modele: "word/modeles/police-chien.webp", consigneGros: "word/consignes/police-chien-gros.pdf", corrige: "word/corriges/la-vie-du-chien.pdf", suite: "police-alignements",
    taches: ["Charger le texte « La vie du chien» du dossier Bases", "Mettre tout le document en police Bradley Hand ITC taille 14, gras et justifié", "Appliquer un interligne de 1", "Mettre le titre en police ALGERIAN taille 26, couleur orange à 50%", "Ajouter un espace avant le premier sous titre", "Mettre le sous-titre en couleur orange à 25%", "Appliquer cette mise en forme à tous les sous titres", "Sauter une ligne entre chaque paragraphe", "Vous devez mettre en forme le document pour qu’il soit identique à celui de la page suivante", "Corriger les fautes", "Envoyer par mail le document au formateur"]
  },
  "police-alignements": {
    app: "word", niveau: 2, duree: "25 min", titre: "Police et alignements",
    objectif: "Un exercice de reproduction : chaque phrase dit ce qu'il faut lui appliquer.",
    corrige: "word/corriges/police-et-alignements.pdf",
    consigne: "word/consignes/police-alignements.pdf", modele: "word/modeles/police-alignements.webp", consigneGros: "word/consignes/police-alignements-gros.pdf",
    taches: ["Saisir tout ce document", "Lire et reproduire la mise en forme", "Enregistrer sous le nom : « Police et alignements » dans le dossier Police."]
  },
  "police-mercedes": {
    app: "word", niveau: 1, duree: "20 min", titre: "Mercedes",
    objectif: "Saisir un texte, puis mettre en forme un paragraphe, une ligne ou un mot précis. Le texte à saisir est dans la consigne en PDF.",
    consigne: "word/consignes/police-mercedes.pdf", texte: "word/modeles/texte-police-mercedes.webp", consigneGros: "word/consignes/police-mercedes-gros.pdf", suite: "police-feuille",
    taches: ["Saisir le texte « Mercedes » ci-dessous", "Enregistrer le fichier dans le dossier ExercicesWORD/Police", "Mettre le texte en police Comic sans Ms", "Mettre le titre en Gras, taille 18", "Mettre le reste du document en taille 14", "Mettre le deuxième paragraphe en gras", "Mettre la première ligne du troisième paragraphe en souligné", "Mettre \"Arles\" (3ème paragraphe) en Italique", "Imprimer le document et le remettre au formateur"]
  },
  "police-feuille": {
    app: "word", niveau: 1, duree: "15 min", titre: "La dernière feuille",
    objectif: "Saisir un poème et le présenter. Le texte à saisir est dans la consigne en PDF.",
    consigne: "word/consignes/police-feuille.pdf", texte: "word/modeles/texte-police-feuille.webp", consigneGros: "word/consignes/police-feuille-gros.pdf", suite: "police-herisson",
    taches: ["Saisir le texte « La dernière feuille » ci-dessous", "Enregistrer le document dans le dossier ExercicesWORD/Police", "Mettre tout le document avec la Police Baskerville Old Face", "Titre en taille 24 et en gras", "Le reste du texte en taille 18", "Théophile Gautier en Italique", "Imprimer le document et le remettre au formateur"]
  },
  "police-herisson": {
    app: "word", niveau: 2, duree: "30 min", titre: "La vie du Hérisson",
    objectif: "Saisir, corriger, puis reproduire une mise en forme. Le texte et le modèle sont dans la consigne en PDF.",
    consigne: "word/consignes/police-herisson.pdf", modele: "word/modeles/police-herisson.webp", consigneGros: "word/consignes/police-herisson-gros.pdf", suite: "police-congres",
    taches: ["Saisir le texte « La vie du Hérisson » ci dessous", "Enregistrer le fichier dans le dossier ExercicesWORD/Police", "Corriger les fautes", "Mettre tout le document en police Bradley Hand ITC taille 16", "Mettre le titre en police ALGERIAN taille 26", "Vous devez mettre en forme le document pour qu’il soit identique à celui de la page suivante", "Imprimer le document et remettez au formateur"]
  },
  "police-congres": {
    app: "word", niveau: 1, duree: "20 min", titre: "Congrès, séminaires et conférences à bord",
    objectif: "Saisir un texte, l'aligner et le justifier. Le texte à saisir est dans la consigne en PDF.",
    consigne: "word/consignes/police-congres.pdf", texte: "word/modeles/texte-police-congres.webp", consigneGros: "word/consignes/police-congres-gros.pdf", suite: "police-apprentissage",
    taches: ["Saisir le texte « Congrès » ci-dessous", "Enregistrer le sous le nom « Conférences à bord »dans le dossier Police", "Mettre tout le document en police taille 12", "Mettre en Italique le paragraphe commençant par « A bord…. »", "Mettre la dernière ligne en Gras, Italique et Souligné", "Centrer le titre et le mettre en gras", "Insérer une ligne entre le titre et le premier paragraphe du document", "Ecrivez votre Prénom en bas à droite à la fin du document", "Justifier le texte", "Imprimer"]
  },
  "police-apprentissage": {
    app: "word", niveau: 2, duree: "25 min", titre: "Apprentissage",
    objectif: "Saisir, corriger, puis appliquer des effets de texte. Le texte à saisir est dans la consigne en PDF.",
    consigne: "word/consignes/police-apprentissage.pdf", texte: "word/modeles/texte-police-apprentissage.webp", consigneGros: "word/consignes/police-apprentissage-gros.pdf", suite: "police-types",
    taches: ["Saisir le texte « Apprentissage » ci-dessous", "Enregistrer le sous le nom « L’apprentissage » dans le dossier Police", "Corriger les fautes", "Justifier le texte", "Mettre tout le document en police Forte taille 14", "Mettre le titre en taille 22, centré et appliquer un effet remplissage bleu", "Accentuer la réflexion en semi-réflexion contact", "Souligner la phrase commençant par « L’apprentissage…. »", "Centrer la dernière phrase, surlignage Jaune", "Insérer une ligne entre le titre et le texte", "Écrire son Prénom en alignement droite à la fin du texte", "Imprimer"]
  },
  "police-types": {
    app: "word", niveau: 2, duree: "30 min", titre: "Types de documents",
    objectif: "Reproduire un document à l'identique : puces, soulignements et couleurs. Le modèle est dans la consigne en PDF.",
    consigne: "word/consignes/police-types.pdf", modele: "word/modeles/police-types.webp", consigneGros: "word/consignes/police-types-gros.pdf",
    taches: ["Saisir tout ce document", "Présenter à l’identique (police utilisée : Comic Sans MS)", "Enregistrer sous le nom « Types de documents » dans le dans le dossier Police"]
  },

  /* ---------- WORD : mise en page ---------- */
  "mep-voyages": {
    app: "word", niveau: 2, duree: "30 min", titre: "Voyages",
    objectif: "Retraits, surbrillance et mise en page, avec tout le texte sur une seule page.",
    fichier: "word/voyages.docx", consigne: "word/consignes/mise-en-page.pdf", modele: "word/modeles/mep-voyages.webp", consigneGros: "word/consignes/mise-en-page-gros.pdf", corrige: "word/corriges/voyages.pdf", suite: "mep-effets",
    taches: ["Ouvrir sur le réseau le texte « Voyages » se trouvant dans Mise en page", "Présenter le document comme le résultat final se trouvant en deuxième page.", "Mettre le texte en COMIC Sans MS, en taille 14.", "Le titre est en police Matura MT Script, en taille 26 avec le Word Art Remplissage Vert d’eau et un contour bleu", "Le premier paragraphe est en souligné vagues", "Les deuxièmes et troisièmes paragraphes ont un retrait à droite de 2 cm avec un surbrillance cyan.", "Les deux paragraphes suivants sont à l’inverse avec une surbrillance grise.", "Mettre le dernier paragraphe en italique, avec de la lumière bleue de 1,8 pts.", "Faite en sorte que le tout tienne sur une page sans toucher à la taille du titre tout en restant lisible à 100%.", "ATTENTION AUX FAUTES"]
  },
  "mep-effets": {
    app: "word", niveau: 3, duree: "40 min", titre: "Les effets spéciaux au cinéma",
    objectif: "Reproduire un modèle avec interlignes, surbrillance, bordure de paragraphe et bordure de page.",
    fichier: "word/effets-speciaux.docx", consigne: "word/consignes/mise-en-page.pdf", modele: "word/modeles/mep-effets.webp", consigneGros: "word/consignes/mise-en-page-gros.pdf", corrige: "word/corriges/effets-speciaux.pdf",
    taches: ["Ouvrir sur le réseau le texte « Effets spéciaux » se trouvant dans Mise en page", "Mettre le titre est en Old English Text taille 25, centré avec effet de texte remplissage vert olive en jaune, contour noir et lumière violet en 18 points", "Le texte est en Agency FB taille 12", "Utiliser les interlignes, la surbrillance, le soulignement, la bordure de paragraphe et la bordure de page", "Faire la mise en forme pour obtenir un résultat identique à la page suivante", "Une fois terminé, vérifier et présenter le travail au formateur"]
  },
  "mep-cruise": {
    app: "word", niveau: 2, duree: "35 min", titre: "Le cruise blue",
    objectif: "Retraits, effets de texte et correction des fautes. Le modèle est dans la consigne en PDF.",
    fichier: "word/le-cruise-blue.docx", consigne: "word/consignes/mep-cruise.pdf", modele: "word/modeles/mep-cruise.webp", consigneGros: "word/consignes/mep-cruise-gros.pdf", suite: "mep-europe",
    taches: ["Ouvrir sur le réseau le texte « Le cruise blue » se trouvant dans Paragraphes", "Présenter le document comme le résultat final se trouvant en deuxième page.", "La police utilisée pour les paragraphes du texte est la COMIC Sans MS, en taille 12.", "Le titre est en police Matura MT Script, en taille 26 avec le Word Art Remplissage Vert d’eau et un contour bleu", "Les retraits gauche et droit sont tous à 4 cm", "L’énumération de « cabines confortables… à transats » sont en ombré externe décalage vers le centre", "Dans le dernier paragraphe « îlots flottants d’hospitalité » est en gras, italique Word Art Remplissage Noir avec le contour bleu et une lumière variation vert d’eau accentuation 5.", "ATTENTION AUX FAUTES"]
  },
  "mep-europe": {
    app: "word", niveau: 2, duree: "40 min", titre: "L'Europe « à la carte »",
    objectif: "Saisir un texte, puis reproduire sa mise en page. Le texte et le modèle sont dans la consigne en PDF.",
    consigne: "word/consignes/mep-europe.pdf", texte: "word/modeles/texte-mep-europe.webp", modele: "word/modeles/mep-europe.webp", consigneGros: "word/consignes/mep-europe-gros.pdf", suite: "mep-cruise-bordures",
    taches: ["Saisir le texte « L’europe à la carte » ci-dessous", "Enregistrer le fichier dans le dossier Paragraphes sous le nom « L’Europe »", "Faire la mise en forme pour obtenir un résultat identique à la page suivante", "Imprimer le document"]
  },
  "mep-cruise-bordures": {
    app: "word", niveau: 3, duree: "40 min", titre: "Le cruise blue : bordures et trames",
    objectif: "Bordures de paragraphe, trames de fond et bordure de page.",
    fichier: "word/le-cruise-blue.docx", consigne: "word/consignes/mep-cruise-bordures.pdf", consigneGros: "word/consignes/mep-cruise-bordures-gros.pdf",
    taches: ["Ouvrir le fichier « Le cruise Blue »", "Enregistrer le dans le dossier Paragraphes dans ExercicesWord à l’aide de la commande enregistrer-sous", "Nommer le fichier « cruise blue bordures »", "Effacer la mise en forme du document", "Mettre le titre en Mistral taille 30", "Mettre le reste du texte en Agency taille 16", "Appliquer 12 pt avant et 6 après chaque paragraphe sauf pour le paragraphe « cabine confortables…jusqu’à transats »", "Appliquer au titre un effet Word Art noir accentuation 1", "Mettre un contour noir et un remplissage bleu foncé 40%", "Appliquer une bordure au titre double vague bleue en haut et en bas, remplissage bleu accentuation 1", "Appliquer au titre une trame de fond remplissage blanc 15% et une trame style 5% avec un remplissage bleu foncé à 40%", "Appliquer au 5e paragraphe une bordure encadrement double ligne bleu foncé texte 2, largeur 1<sup>1/2</sup> pt et une trame de fond bleu accentuation 1 en 60%", "Appliquer un alignement droit à la signature", "Mettre une bordure de page en rapport au sujet du texte", "Prévenir par mail le formateur une fois le travail effectué."]
  },
  "mep-dico-bordures": {
    app: "word", niveau: 2, duree: "25 min", titre: "Le dico : bordures et trames",
    objectif: "Encadrer un titre, ajouter une trame de fond et une bordure de page.",
    fichier: "word/le-dico.docx", consigne: "word/consignes/mep-dico-bordures.pdf", consigneGros: "word/consignes/mep-dico-bordures-gros.pdf",
    taches: ["Ouvrir le texte « Le Dico »", "Mettre un encadrement de type Ombre avec un style double", "Mettre à l’encadrement du titre une trame de fond blanche 25%", "Réduire la largeur de l’encadrement de 4 cm à gauche et à droite", "Agrandir la hauteur de 2 cm en haut et en bas", "Appliquer une bordure de page personnalisé en rapport avec le sujet du texte", "Relire et enregistrer dans le dossier ExercicesWORD/Paragraphes en modifiant le nommage du fichier"]
  },
  "mep-bien-aimee": {
    app: "word", niveau: 2, duree: "25 min", titre: "À ma bien-aimée",
    objectif: "Reproduire un poème de Paul Éluard : bordures, trames et bordure de page.",
    modele: "word/modeles/mep-bien-aimee.webp",
    taches: ["Reproduire le document ci-dessous <em>(bouton « Voir le modèle à côté »)</em>"]
  },

  /* ---------- WORD : paragraphes, puces et numéros ---------- */
  "puces-canada": {
    app: "word", niveau: 2, duree: "40 min", titre: "Le Canada",
    objectif: "Maîtriser les espacements, les retraits et l'interligne sur un long document.",
    fichier: "word/le-canada.docx", consigne: "word/consignes/puces-et-numeros.pdf", consigneGros: "word/consignes/puces-et-numeros-gros.pdf", corrige: "word/corriges/le-canada.pdf", suite: "puces-coniferes",
    taches: ["Ouvrir le document \"Le Canada\" se trouvant dans le dossier Paragraphes", "Mettre tout le document en police COMIC SANS MS et en justifié.", "Mettre le titre « LE CANADA » en taille 20, centré, avec la couleur de police que vous voulez.", "Sélectionner le paragraphe se trouvant sous le titre « Le Canada » et le mettre en justifié, en ombré et avec un espace de 12 pts au dessus.", "Sélectionner le titre « Les premières explorations » et le mettre en police ARIAL, en taille 12, en gras, avec les caractères en rouge accentuation 2 et avec un espace de 9 pts au dessus et 6 pts en dessous.", "Appliquer la présentation du titre « Les premières explorations » sur tous les autres titres.", "Sélectionner tous les paragraphes concernant « Les premières explorations » et leur appliquer 1 ligne blanche après ainsi qu’un retrait à gauche de 1 cm.", "Sélectionner le paragraphe concernant « Colons européens au Canada » et leur appliquer 1 ligne blanche après ainsi qu’un interligne double.", "Sélectionner tous les paragraphes concernant « Le Canada devient colonie anglaise » et leur appliquer 1 ligne blanche après ainsi qu’un retrait à gauche de 2 cm.", "Sélectionner tous les paragraphes concernant « Le droit des colons » et leur appliquer 1 ligne blanche après ainsi qu’un interligne de 1,5.", "Sélectionner tous les paragraphes concernant « Dominion du Canada » et leur appliquer 1 ligne blanche après ainsi qu’un retrait à gauche de 1 cm.", "Sélectionner tous les paragraphes concernant « Nation indépendante » et leur appliquer 1 ligne blanche après ainsi qu’un retrait à droite de 1 cm.", "Numéroter les pages en bas à droite avec une numérotation I, II, III etc…."]
  },
  "puces-coniferes": {
    app: "word", niveau: 2, duree: "40 min", titre: "Les conifères et leurs belles variétés",
    objectif: "Lettrine, titres numérotés et puces personnalisées.",
    fichier: "word/les-coniferes.docx", consigne: "word/consignes/puces-et-numeros.pdf", consigneGros: "word/consignes/puces-et-numeros-gros.pdf", corrige: "word/corriges/les-coniferes.pdf",
    taches: ["Ouvrir le document \"Les conifères et leurs belles variétés\" se trouvant dans le dossier Paragraphes.", "Mettre tout le document en police COMIC Sans MS, en taille 11 et en justifié", "Présenter le titre « Les conifères et leurs belles variétés » sur deux lignes comme vous voulez de façon à ce qu’il ressorte et qu’il soit lisible.", "Rajouter 4 lignes blanches entre le titre et le début du texte.", "Sélectionner le texte de « Les conifères... » à « ...comme ceux des pins. » et le mettre en italique avec un interligne de 1,5 lignes.", "Mettre une lettrine dans le texte sur le L de « Les conifères…. ».", "Sélectionner le titre « Pin Sylvestre » et le mettre en taille 14, en bleu, avec un espace de 9 pts au dessus et 6 pt en dessous. Numéroter ce titre au format 1.", "Appliquer la présentation du titre « Pins Sylvestre » sur tous les autres titres en vérifiant la numérotation.", "Sélectionner toutes les lignes concernant « Pins sylvestre » et leur appliquer des puces •.", "Sélectionner toutes les lignes concernant « Pin montagnard » et leur appliquer des puces ♦.", "Sélectionner toutes les lignes concernant « Pin noir » et leur appliquer des puces ■ en couleur rouge.", "Sélectionner toutes les lignes concernant « Pin cembro » et leur appliquer des puces ♦ en couleur bleu.", "Sélectionner toutes les lignes concernant « Pin parasol » et leur appliquer des puces • et appliquer une couleur de votre choix.", "Sélectionner toutes les lignes concernant « Pin maritime » et leur appliquer des puces ♦ couleur noire, en taille 12.", "Sélectionner toutes les lignes concernant « Sapin blanc» et leur appliquer des puces ■ couleur noire, en taille 12.", "Sélectionner toutes les lignes concernant « Sapin roux» et leur appliquer des puces • couleur noire, en taille 12.", "Sélectionner toutes les lignes concernant « Mélèze» et leur appliquer des puces ☎ se trouvant dans les symboles sous le nom de la police Wingdings (sur la première ligne).", "N’oubliez pas d’enregistrer vos modifications"]
  },
  "puces-matoutou": {
    app: "word", niveau: 3, duree: "45 min", titre: "Le matoutou de crabes",
    objectif: "Récupérer une recette sur Internet et la mettre en forme, avec des puces personnalisées. La consigne est à la dernière page du PDF.",
    consigne: "word/consignes/puces-et-numeros.pdf", consigneGros: "word/consignes/puces-et-numeros-gros.pdf",
    taches: ["Rechercher sur Internet la recette de Matoutou de crabes du site ma cuisine créole", "Faites un copier-coller de la recette dans un document Word (attention conserver uniquement le texte)", "Positionner le titre à droite.", "Mettre le titre en police Brush Script MT taille 50, effet Word Art remplissage rouge", "Le reste du texte est en Lucida Calligraphy", "Sélectionner de \"Préparation à 30 minutes\" et mettez le taille 16, en gras, en souligné Vague et appliquez un espacement avant de 6 pt et un espacement après de 12 pt", "Sélectionner tous les ingrédients et mettez les en taille 16, centré avec un espacement de 1,15 entre les lignes.", "Appliquez une puce assiette à tous les ingrédients (Police Webdings)", "Sélectionner le titre la recette et mettez-le en taille 20 en gras couleur rouge foncé avec un effet Word Art Remplissage Blanc Contour.", "Justifier les 4ers paragraphes et appliquez à chacun d'eux un espacement avant et après de 12 pts.", "Appliquez à ces paragraphes, une puce alignement des nombres gauche : 1), 2)…en rouge.", "Sautez une ligne, le 5e paragraphe à un alignement droit avec un retrait gauche à 5 cm, un surlignement rouge foncé et une couleur de police blanche.", "Appliquez à ce paragraphe un effet Word Art Remplissage Noir Contour Brun tanné", "Sautez deux lignes, le dernier paragraphe est en taille 20, italique avec un effet de lumière rouge accentuation 2.", "Enregistrer le document dans le dossier ExercicesWord/Paragraphes sous le nom \"Matoutou\".", "Imprimer en recto-verso"]
  },

  /* ---------- WORD : tabulations ---------- */
  "tab-bruit": {
    app: "word", niveau: 2, duree: "15 min", titre: "Le bruit",
    objectif: "Aligner des chiffres à droite avec des points de suite.",
    corrige: "word/corriges/le-bruit.pdf", suite: "tab-accidents",
    modele: "word/modeles/tab-bruit.webp", consigne: "word/consignes/tab-bruit.pdf", consigneGros: "word/consignes/tab-bruit-gros.pdf",
    taches: ["Saisissez le titre <strong>LE BRUIT</strong> et appuyez sur {Entrée}. Le titre n'a <strong>pas</strong> de tabulation.", "<strong>Sélectionnez les 6 lignes</strong> de « Vent dans les feuilles » à « Moteur à réaction au sol » (ou placez-vous sur la ligne vide sous le titre avant de les saisir).", "Sur ces lignes, réglez une <strong>tabulation droite</strong> avec des <strong>points de suite 2</strong> (les points « ....... »).", "Sur chacune de ces 6 lignes : saisissez le texte, appuyez sur {Tab}, puis saisissez le chiffre.", "Vérifiez que les 6 chiffres sont bien alignés à droite.", "Enregistrez sous le nom « Le bruit »."]
  },
  "tab-accidents": {
    app: "word", niveau: 3, duree: "30 min", titre: "Casque et gravité des accidents",
    objectif: "Un tableau de chiffres sans tableau : plusieurs tabulations sur une même ligne.",
    corrige: "word/corriges/accidents.pdf", suite: "tab-reservation",
    modele: "word/modeles/tab-accidents.webp", consigne: "word/consignes/tab-accidents.pdf", consigneGros: "word/consignes/tab-accidents-gros.pdf",
    taches: ["Saisissez le titre <strong>CASQUE ET GRAVITÉ DES ACCIDENTS…</strong> sur deux lignes. Le titre n'a <strong>pas</strong> de tabulation.", "<strong>Sélectionnez les 7 lignes</strong> du tableau, de « Nombre de tués sur 100 usagers » à « Paris sans casque » (ou placez-vous sur la ligne vide sous le titre avant de les saisir).", "Sur ces 7 lignes, réglez une <strong>tabulation droite à 10 cm</strong> avec des <strong>points de suite 2</strong> (les points « ....... »).", "Toujours sur ces 7 lignes, ajoutez des <strong>tabulations droites à 12, 14 et 16 cm</strong>.", "Sur chaque ligne : le texte, {Tab}, le 1er nombre, {Tab}, le 2e, {Tab}, le 3e. La première ligne donne les années : N-21, N-11, N-1.", "Enregistrez sous le nom « Accidents »."]
  },
  "tab-reservation": {
    app: "word", niveau: 3, duree: "30 min", titre: "La réservation",
    objectif: "Reproduire un formulaire : tabulations gauche et droite, points de suite et bordure en vagues.",
    modele: "word/modeles/tab-reservation.webp", corrige: "word/corriges/reservation.pdf",
    taches: ["Ouvrez le modèle et observez-le.", "Soulignez le titre avec une bordure « vague ».", "Les tabulations se règlent <strong>ligne par ligne</strong> : les lignes qui n'ont pas la même présentation n'ont pas les mêmes tabulations. Travaillez par groupe de lignes, comme ci-dessous. Le titre n'a pas de tabulation.", "<strong>Groupe 1 : Nom / Prénom, N° / Rue, Code postal / Ville et Téléphone.</strong> Sélectionnez ces 4 lignes et réglez : une tabulation <strong>droite à 7 cm</strong> avec points de suite 2, une tabulation <strong>gauche à 8,5 cm</strong>, une tabulation <strong>droite à 15,5 cm</strong> avec points de suite 2. Saisie : « Nom : », {Tab}, {Tab}, « Prénom : », {Tab}. Pour Téléphone : « Téléphone : », puis une seule fois {Tab}.", "<strong>Groupe 2 : la ligne Période.</strong> Réglez : <strong>droite à 7 cm</strong> avec points de suite 2, <strong>gauche à 8 cm</strong>, <strong>droite à 13 cm</strong> avec points de suite 2. Saisie : « Période : du », {Tab}, {Tab}, « au », {Tab}.", "<strong>Groupe 3 : la ligne Nombre de personnes.</strong> Réglez : <strong>droite à 7 cm</strong> avec points de suite 2, <strong>gauche à 8 cm</strong>, <strong>droite à 11 cm</strong> avec points de suite 2. Saisie : « Nombre de personnes : », {Tab}, {Tab}, « dont », {Tab}, puis « enfant(s) de -12 ans ».", "<strong>Groupe 4 : 1er, 2ème, 3ème choix et Fait le.</strong> Une seule tabulation <strong>droite à 7 cm</strong> avec points de suite 2. Saisie : le texte, puis une fois {Tab}.", "<strong>Je joins un chèque de… et Signature :</strong> observez leur place sur le modèle et reproduisez-la (pour « Signature : », une tabulation gauche à 9 cm).", "Comparez votre formulaire avec le modèle.", "Enregistrez sous le nom « Réservation »."]
  },

  /* ---------- WORD : suppléments (un modèle à reproduire) ---------- */
  "sup-bulletin": {
    app: "word", niveau: 3, duree: "45 min", titre: "Bulletin d'inscription",
    objectif: "Un formulaire : encadrés, points de suite, cases et puces.",
    modele: "word/modeles/sup-bulletin.webp",
    taches: ["Reproduire le modèle."]
  },
  "sup-uzer": {
    app: "word", niveau: 2, duree: "30 min", titre: "Château d'Uzer : bon de commande",
    objectif: "Un bon de commande : titre encadré, cases à cocher et colonnes alignées.",
    modele: "word/modeles/sup-uzer.webp",
    taches: ["Reproduire le modèle."]
  },
  "sup-nain": {
    app: "word", niveau: 3, duree: "45 min", titre: "Le Nain rouge : questionnaire",
    objectif: "Un questionnaire : numéros, cases à cocher et bordure de page.",
    modele: "word/modeles/sup-nain.webp",
    taches: ["Reproduire le modèle."]
  },
  "sup-commercants": {
    app: "word", niveau: 2, duree: "25 min", titre: "Les commerçants du centre-ville",
    objectif: "Un titre encadré et une liste en trois colonnes.",
    modele: "word/modeles/sup-commercants.webp",
    taches: ["Reproduire le modèle."]
  },
  "sup-clients": {
    app: "word", niveau: 2, duree: "30 min", titre: "Clients débiteurs",
    objectif: "Une liste en colonnes, avec des montants alignés à droite.",
    modele: "word/modeles/sup-clients.webp",
    taches: ["Reproduire le modèle."]
  },
  "sup-selection": {
    app: "word", niveau: 2, duree: "30 min", titre: "La sélection du mois de juin",
    objectif: "Un tarif : rubriques, marques et prix alignés.",
    modele: "word/modeles/sup-selection.webp",
    taches: ["Reproduire le modèle."]
  },
  "sup-alsace": {
    app: "word", niveau: 3, duree: "45 min", titre: "Les commerçants du comité d'entreprise",
    objectif: "Trois listes en colonnes, avec des titres sur fond gris.",
    modele: "word/modeles/sup-alsace.webp",
    taches: ["Reproduire le modèle."]
  },

  /* ---------- WORD : insertion ---------- */
  "ins-labo": {
    app: "word", niveau: 2, duree: "30 min", titre: "Les métiers du laboratoire",
    objectif: "WordArt, image avec habillage et en-tête.",
    fichier: "word/metiers-du-laboratoire.docx", consigne: "word/consignes/insertion.pdf", consigneGros: "word/consignes/insertion-gros.pdf", corrige: "word/corriges/metiers-du-laboratoire.pdf", suite: "ins-entrepreneuriat",
    taches: ["Charger le texte « Les métiers du Laboratoire » depuis le dossier Mise en page.", "Centrer le titre taille 20, en gras et majuscules, remplissage bleu, contour noir, lumière bleu accentuation 5.", "Justifier les 1er et 3e paragraphes.", "Centrer le 2e paragraphe.", "Appliquer un interligne de 1.5 pt aux 1er et 3e paragraphe.", "Appliquer un interligne de 1.15 pt au 2e paragraphe.", "Insérer une image en ligne d’un outil de laboratoire.", "Mettez l’image en habillage carré, position centrée.", "Appliquer un retrait gauche de 1 cm sur les deux premiers paragraphes.", "Insérer une en-tête intégrale trame de fond rouge foncé", "Saisir la mention \"Document confidentiel\" à droite, en majuscules, police Arial en gras.", "Sauter une ligne avant le dernier paragraphe.", "Appliquer la couleur rouge aux étapes critiques de l’analyse en laboratoire.", "Corriger les fautes"]
  },
  "ins-entrepreneuriat": {
    app: "word", niveau: 2, duree: "30 min", titre: "L'entrepreneuriat",
    objectif: "Liste numérotée, forme, image et pied de page.",
    fichier: "word/entrepreneuriat.docx", consigne: "word/consignes/insertion.pdf", consigneGros: "word/consignes/insertion-gros.pdf", corrige: "word/corriges/entrepreneuriat.pdf", suite: "ins-formations",
    taches: ["Charger le texte « L’entrepreneuriat ».", "Mettre en forme le titre selon votre choix.", "Sauter une ligne après « …une fois lancée »", "Créer une liste numérotée pour les différentes étapes de la création d’entreprise.", "Insérer une forme flèche remplissage orange habillage carré d’environ 6 cm de large à gauche du 2e paragraghe pour illustrer les étapes de la création d’entreprise (étude de marché, business plan, recherche de financement, etc.).", "Ajouter une image représentant une personne au travail à droite du 1er paragraphe.", "Appliquer un cadre rectangle arrondi réfléchi avec un habillage rapproché.", "Insérez un pied de page avec la date et le numéro de page, aligné à droite.", "Appliquer une couleur verte aux exemples de dispositifs d’accompagnement.", "Corriger les fautes"]
  },
  "ins-formations": {
    app: "word", niveau: 3, duree: "35 min", titre: "Les formations qualifiantes",
    objectif: "Effets WordArt, illustration, pied de page prédéfini et surlignage.",
    fichier: "word/formations-qualifiantes.docx", consigne: "word/consignes/insertion.pdf", consigneGros: "word/consignes/insertion-gros.pdf", corrige: "word/corriges/formations-qualifiantes.pdf",
    taches: ["Chargez le texte « Les formations qualifiantes » depuis le dossier Mise en page.", "Appliquer un interligne de 1,15 point depuis le titre à tout le texte.", "Justifiez tout le texte et ajoutez un espace avant et après les paragraphes de 12 points.", "Mettre le titre en majuscules et centré", "Appliquer un effet Word Art remplissage dégradé violet, taille 20", "Sauter une ligne après « qualifiantes » et après « les » dans le titre.", "Insérez une illustration de ClipArt représentant des personnes en situation de handicap en formation.", "Ajoutez un pied de page Rétrospective avec la mention \"Document pédagogique\" à gauche et la numérotation des pages à droite.", "Appliquer un surlignage jaune aux phrases clés mentionnant les domaines de formation.", "Mettez les mots importants, comme \"accessibilité\" et \"inclusion\", en gras."]
  },

  /* ---------- EXCEL ET POWERPOINT ---------- */
  "xl-budget": {
    app: "excel", niveau: 1, duree: "20 min", titre: "Le budget fournitures",
    objectif: "Créer un petit tableau, avec ses formules et sa mise en forme.",
    corrige: "excel/budget-fournitures-corrige.pdf", suite: "xl-courses",
    consigne: "excel/budget-fournitures.pdf", consigneGros: "excel/budget-fournitures-gros.pdf",
    taches: ["Créez un classeur nommé <code>Exo Excel.xlsx</code> dans votre dossier Excel.", "En A1, tapez le titre : Budget Fournitures.", "En ligne 3, créez les colonnes : Article (A3), Prix Unitaire (B3), Quantité (C3) et Total (D3).", "Remplissez les lignes 4 et 5 avec les données de la consigne.", "En D4 et D5, calculez le total de chaque ligne (prix × quantité).", "En D7, calculez le total général avec <code>=SOMME(D4:D5)</code>.", "Mettez les colonnes B et D au format monétaire (€) et les titres de la ligne 3 en gras.", "Appliquez un remplissage jaune à la cellule D7."]
  },
  "xl-premier": {
    app: "excel", niveau: 1, duree: "20 min", titre: "Mon premier tableau : le carnet d'adresses",
    objectif: "Saisir un petit tableau dans un classeur vide, ajuster les colonnes et enregistrer.",
    modele: "excel/carnet-adresses-modele.webp", suite: "xl-entete",
    taches: [
      "Ouvrez Excel et choisissez <strong>Nouveau classeur vide</strong>.",
      "Cliquez en A1 et tapez <code>Nom</code>, appuyez sur {Tab}, tapez <code>Prénom</code>, {Tab}, <code>Ville</code>, {Tab}, <code>Téléphone</code>, puis {Entrée}.",
      "Saisissez les 5 premières personnes du modèle, une par ligne. Tapez les numéros de téléphone avec les espaces : sinon Excel efface le 0 du début.",
      "Élargissez les colonnes : double-cliquez sur le trait entre deux lettres de colonnes (entre A et B, puis entre B et C…).",
      "Mettez la ligne 1 en gras : cliquez sur le numéro 1 à gauche, puis {Ctrl+G}.",
      "Enregistrez avec {F12} dans votre dossier Excel, sous le nom <code>Carnet d'adresses</code>.",
      "Ajoutez la 6e personne (DUBOIS Marc) en ligne 7, puis enregistrez à nouveau avec {Ctrl+S}.",
      "Corrigez une cellule : cliquez dessus, appuyez sur {F2}, modifiez, puis {Entrée}. Vérifiez : votre tableau ressemble au modèle."
    ]
  },
  "xl-entete": {
    app: "excel", niveau: 1, duree: "25 min", titre: "Un tableau avec un titre et des en-têtes : le planning",
    objectif: "Présenter un tableau propre : un titre centré, une ligne d'en-têtes en couleur, des bordures.",
    modele: "excel/planning-ateliers-modele.webp", suite: "xl-budget",
    taches: [
      "Dans un nouveau classeur vide, tapez le titre en A1 : <code>Planning des ateliers - semaine du 7 décembre</code>.",
      "En ligne 3, tapez les en-têtes : Jour (A3), Horaire (B3), Atelier (C3), Salle (D3), Places (E3).",
      "Lignes 4 à 8 : saisissez les 5 ateliers du modèle. Ajustez la largeur des colonnes.",
      "Le titre : sélectionnez A1:E1, puis Accueil > <strong>Fusionner et centrer</strong>. Mettez-le en gras, taille 16.",
      "Les en-têtes : sélectionnez A3:E3, mettez-les en gras, centrés, avec une couleur de remplissage bleu clair (le pot de peinture).",
      "Les bordures : sélectionnez A3:E8, puis Accueil > Bordures > <strong>Toutes les bordures</strong>.",
      "Centrez les colonnes Salle et Places.",
      "En D9, tapez <code>Total</code>. En E9, tapez <code>=SOMME(E4:E8)</code> puis {Entrée} : Excel affiche 44 places.",
      "Vérifiez avec {Ctrl+P} : le tableau tient sur une page. Enregistrez sous <code>Planning des ateliers</code>."
    ]
  },
  "xl-courses": {
    app: "excel", niveau: 1, duree: "20 min", titre: "Ma liste de courses", objectif: "Calculer le prix de chaque article, le total des courses et ce qu'il reste sur le budget.", fichier: "excel/liste-courses.xlsx", corrige: "excel/liste-courses-corrige.pdf", suite: "xl-semaine",
    taches: [
      "Ouvrez le fichier <code>liste-courses.xlsx</code> et enregistrez-le dans votre dossier Excel.",
      "En D4, calculez le total du lait : <code>=B4*C4</code>.",
      "Recopiez la formule jusqu'en D11 avec la poignée de recopie (le petit carré en bas à droite de la cellule).",
      "En D12, calculez le total des courses : <code>=SOMME(D4:D11)</code>.",
      "En G4, calculez ce qu'il vous reste sur votre budget : <code>=G3-D12</code>.",
      "Mettez les prix et les totaux au format Monétaire (€), puis la cellule D12 en gras sur fond jaune.",
      "Vérifiez : les courses coûtent 27,60 € et il vous reste 22,40 €."
    ]
  },
  "xl-semaine": {
    app: "excel", niveau: 1, duree: "20 min", titre: "Ma semaine de travail", objectif: "Compter ses heures de la semaine et les comparer à son contrat avec la fonction SI.", fichier: "excel/semaine-travail.xlsx", corrige: "excel/semaine-travail-corrige.pdf", suite: "xl-depenses",
    taches: [
      "Ouvrez le fichier <code>semaine-travail.xlsx</code> et enregistrez-le dans votre dossier Excel.",
      "En D4, additionnez le matin et l'après-midi : <code>=B4+C4</code>, puis recopiez jusqu'en D8.",
      "En D9, le total de la semaine : <code>=SOMME(D4:D8)</code>.",
      "En B11, la moyenne par jour : <code>=MOYENNE(D4:D8)</code>. En B12, la journée la plus longue : <code>=MAX(D4:D8)</code>.",
      "En B14, comparez au contrat : <code>=SI(D9>=B13;&quot;Contrat respecté&quot;;&quot;Il manque des heures&quot;)</code>.",
      "Vérifiez : 34,5 heures dans la semaine, il manque donc des heures."
    ]
  },
  "xl-depenses": {
    app: "excel", niveau: 1, duree: "25 min", titre: "Mes dépenses du mois en graphique", objectif: "Faire le total de ses dépenses et les montrer dans un graphique.", fichier: "excel/depenses-mois.xlsx", corrige: "excel/depenses-mois-corrige.pdf", suite: "xl-facture",
    taches: [
      "Ouvrez le fichier <code>depenses-mois.xlsx</code> et enregistrez-le dans votre dossier Excel.",
      "En B10, le total des dépenses : <code>=SOMME(B4:B9)</code>.",
      "Sélectionnez A3:B9, puis Insertion > Graphique en secteurs.",
      "Titre du graphique : « Répartition de mes dépenses ». Affichez les pourcentages : bouton + du graphique > Étiquettes de données.",
      "Créez un second graphique, en histogramme, avec les mêmes données, et placez-le sous le premier.",
      "Vérifiez : le loyer représente un peu plus de la moitié des dépenses (52 %)."
    ]
  },
  "xl-facture": {
    app: "excel", niveau: 2, duree: "30 min", titre: "La facture du client", objectif: "Calculer une facture avec la TVA, grâce à une référence absolue ($).", fichier: "excel/facture.xlsx", corrige: "excel/facture-corrige.pdf", suite: "xl-ventes",
    taches: [
      "Ouvrez le fichier <code>facture.xlsx</code> et enregistrez-le dans votre dossier Excel.",
      "En D7, le total HT de la ligne : <code>=B7*C7</code>.",
      "En E7, la TVA : <code>=D7*$I$6</code>. Les $ bloquent la cellule du taux quand on recopie la formule (<code>F4</code> les ajoute).",
      "En F7, le total TTC : <code>=D7+E7</code>.",
      "Sélectionnez D7:F7 et recopiez jusqu'à la ligne 11.",
      "Ligne 13 : faites la somme de chaque colonne (<code>=SOMME(D7:D11)</code>, puis recopiez vers la droite).",
      "Format Monétaire pour les montants. Vérifiez : la facture fait 147,42 € TTC."
    ]
  },
  "xl-ventes": {
    app: "excel", niveau: 2, duree: "30 min", titre: "Les ventes de l'équipe", objectif: "Savoir qui atteint son objectif avec SI et NB.SI, et le voir en couleur.", fichier: "excel/ventes-equipe.xlsx", corrige: "excel/ventes-equipe-corrige.pdf", suite: "xl-commandes",
    taches: [
      "Ouvrez le fichier <code>ventes-equipe.xlsx</code> et enregistrez-le dans votre dossier Excel.",
      "En E4, le total du trimestre : <code>=SOMME(B4:D4)</code>, puis recopiez jusqu'en E9.",
      "En F4 : <code>=SI(E4>=$I$3;&quot;Oui&quot;;&quot;Non&quot;)</code>, puis recopiez jusqu'en F9.",
      "En F11, comptez les vendeurs qui atteignent l'objectif : <code>=NB.SI(F4:F9;&quot;Oui&quot;)</code>.",
      "Sélectionnez E4:E9 : Accueil > Mise en forme conditionnelle. En rouge les totaux inférieurs à l'objectif, en vert les autres.",
      "Vérifiez : 3 vendeurs atteignent l'objectif."
    ]
  },
  "xl-commandes": {
    app: "excel", niveau: 2, duree: "25 min", titre: "Trier et filtrer les commandes", objectif: "Retrouver vite une information dans une longue liste.", fichier: "excel/commandes.xlsx", corrige: "excel/commandes-corrige.pdf", suite: "xl-tcd",
    taches: [
      "Ouvrez le fichier <code>commandes.xlsx</code> et enregistrez-le dans votre dossier Excel.",
      "Triez du plus gros au plus petit montant : cliquez dans la colonne Montant, puis Données > Trier du plus grand au plus petit.",
      "Activez les filtres : Données > Filtrer.",
      "N'affichez que les commandes d'Évry (flèche de la colonne Ville).",
      "Effacez ce filtre, puis n'affichez que les écrans (colonne Produit).",
      "Figez la ligne des titres : Affichage > Figer les volets > Figer la ligne supérieure.",
      "Vérifiez : la plus grosse commande fait 420 € et 9 commandes viennent d'Évry."
    ]
  },
  "xl-tcd": {
    app: "excel", niveau: 3, duree: "30 min", titre: "Le tableau croisé dynamique des commandes",
    objectif: "Résumer une longue liste en quelques clics : le total des commandes par ville, puis par produit.",
    fichier: "excel/commandes.xlsx", suite: "xl-recherchev",
    taches: [
      "Ouvrez le fichier <code>commandes.xlsx</code> et enregistrez-le sous <code>Commandes TCD</code> dans votre dossier Excel.",
      "Cliquez dans le tableau, puis Insertion > <strong>Tableau croisé dynamique</strong> > Nouvelle feuille de calcul > OK.",
      "Dans le volet de droite, faites glisser <strong>Ville</strong> dans Lignes et <strong>Montant</strong> dans Valeurs.",
      "Mettez les montants au format Monétaire : clic droit sur un montant > Format de nombre > Monétaire.",
      "Triez du plus grand au plus petit : clic droit sur un montant > Trier > Trier du plus grand au plus petit.",
      "Ajoutez <strong>Produit</strong> dans Colonnes : vous voyez chaque produit, ville par ville.",
      "Retirez Ville des Lignes et mettez Produit à la place : quel produit rapporte le plus ?",
      "Vérifiez : Corbeil arrive en tête avec 798,80 €, devant Évry (793,90 €) qui a pourtant plus de commandes. Les écrans rapportent 759,60 €. Le total général fait 2 282,55 €."
    ]
  },
  "xl-recherchev": {
    app: "excel", niveau: 3, duree: "30 min", titre: "Le bon de commande avec RECHERCHEV",
    objectif: "Remplir automatiquement un bon de commande à partir d'une liste de tarifs, sur une autre feuille.",
    fichier: "excel/bon-commande.xlsx", corrige: "excel/bon-commande-corrige.pdf",
    taches: [
      "Ouvrez le fichier <code>bon-commande.xlsx</code> et enregistrez-le dans votre dossier Excel. Regardez les deux onglets en bas : Bon de commande et Tarifs.",
      "Sur la feuille Bon de commande, en B5 : <code>=RECHERCHEV(A5;Tarifs!$A$4:$C$11;2;FAUX)</code>. Excel cherche la référence P03 dans les tarifs et affiche la 2e colonne : la désignation.",
      "En C5, le prix : la même formule, mais avec 3 à la place de 2 (la 3e colonne des tarifs).",
      "En E5, le total de la ligne : <code>=C5*D5</code>.",
      "Sélectionnez B5:C5, recopiez jusqu'à la ligne 9, puis faites de même pour E5.",
      "En E11, le total du bon : <code>=SOMME(E5:E9)</code>.",
      "Testez : en A7, remplacez P05 par P07. La désignation, le prix et les totaux changent tout seuls.",
      "Remettez P05, puis vérifiez : le bon de commande fait 142,30 €."
    ]
  },
  "ppt-formatech": {
    app: "powerpoint", niveau: 1, duree: "25 min", titre: "Bienvenue chez Formatech",
    objectif: "Créer une courte présentation de 3 diapositives.",
    corrige: "powerpoint/formatech-corrige.pdf", suite: "ppt-schema",
    taches: ["Créez une présentation <code>test_ppt.pptx</code> dans votre dossier PowerPoint.", "<strong>Diapositive 1 :</strong> titre « Bienvenue chez Formatech » (Aptos Display, taille 60), sous-titre « Rapport d'activité 2026 » (Aptos, taille 24).", "<strong>Diapositive 2 :</strong> titre « Nos Résultats » (taille 44). Insérez une forme contenant « +15% de croissance » (Aptos gras, taille 36).", "<strong>Diapositive 3 :</strong> titre « Contact » (taille 44). Insérez une image et une zone de texte en bas : « Fin de présentation » (Aptos, taille 28)."]
  },

  "ppt-moi": {
    app: "powerpoint", niveau: 1, duree: "25 min", titre: "Me présenter en 4 diapositives", objectif: "Une courte présentation de soi, à réutiliser pour un entretien ou un stage.", corrige: "powerpoint/me-presenter-corrige.pdf", suite: "ppt-affiche",
    taches: [
      "Créez une présentation vide et enregistrez-la sous <code>Me_presenter.pptx</code> dans votre dossier PowerPoint.",
      "Choisissez un thème : onglet Création.",
      "<strong>Diapositive 1</strong> (Titre) : votre prénom et votre nom, et le sous-titre « Mon parcours et mon projet ».",
      "<strong>Diapositive 2</strong> « Mes expériences » : 3 puces sur vos expériences (emploi, stage, bénévolat…).",
      "<strong>Diapositive 3</strong> « Mes compétences » : 4 puces sur ce que vous savez faire.",
      "<strong>Diapositive 4</strong> « Mon projet » : 3 puces sur votre projet professionnel.",
      "Ajoutez les numéros de diapositives : Insertion > En-tête et pied de page.",
      "Lancez le diaporama avec {F5}."
    ]
  },
  "ppt-affiche": {
    app: "powerpoint", niveau: 1, duree: "25 min", titre: "Une affiche pour un événement", objectif: "Mettre en page une affiche sur une seule diapositive, puis l'enregistrer en PDF.", consigne: "powerpoint/affiche-consigne.pdf", consigneGros: "powerpoint/affiche-consigne-gros.pdf", corrige: "powerpoint/affiche-corrige.pdf", suite: "ppt-formatech",
    taches: [
      "Créez une présentation, puis passez la diapositive en disposition Vide (Accueil > Disposition > Vide).",
      "Changez la couleur de fond : Création > Mettre en forme l'arrière-plan.",
      "Le titre en WordArt : Insertion > WordArt, avec le titre de la consigne.",
      "Une zone de texte (Insertion > Zone de texte) pour la date, le lieu et les animations, centrée, taille 28.",
      "Une forme (Insertion > Formes > rectangle à coins arrondis) avec le texte des inscriptions, en gras.",
      "Une petite décoration : une étoile ou une icône (Insertion > Icônes).",
      "Enregistrez l'affiche en PDF : Fichier > Exporter > Créer un document PDF."
    ]
  },
  "ppt-schema": {
    app: "powerpoint", niveau: 2, duree: "25 min", titre: "Un schéma SmartArt et un tableau", objectif: "Présenter des étapes avec un SmartArt et un planning avec un tableau.", consigne: "powerpoint/schema-tableau-consigne.pdf", consigneGros: "powerpoint/schema-tableau-consigne-gros.pdf", corrige: "powerpoint/schema-tableau-corrige.pdf", suite: "ppt-animer",
    taches: [
      "Créez une présentation de 2 diapositives en disposition « Titre seul ».",
      "<strong>Diapositive 1</strong> : titre « Ma recherche d'emploi », puis Insertion > SmartArt > Processus > Processus de base.",
      "Tapez les 5 étapes de la consigne. S'il manque une case : Création SmartArt > Ajouter une forme.",
      "Changez les couleurs du SmartArt : Création SmartArt > Modifier les couleurs.",
      "<strong>Diapositive 2</strong> : titre « Mon planning de la semaine », puis Insertion > Tableau de 3 colonnes et 6 lignes.",
      "Remplissez le tableau avec la consigne et choisissez un style de tableau.",
      "Enregistrez sous <code>Ma_recherche.pptx</code>."
    ]
  },
  "ppt-presenter": {
    app: "powerpoint", niveau: 2, duree: "45 min", titre: "Présenter à l'oral",
    objectif: "Préparer ses notes, se chronométrer, puis présenter sa présentation devant le groupe pendant 2 minutes.",
    taches: [
      "Ouvrez votre présentation « Me présenter » (ou le fichier des bons réflexes numériques de l'exercice précédent).",
      "Sous chaque diapositive, écrivez vos notes : 3 ou 4 mots-clés, pas de phrases complètes.",
      "Répétez à voix haute avec Diaporama > Vérification du minutage : visez 2 minutes en tout.",
      "Lancez le diaporama en mode Présentateur avec {Alt+F5} et repérez vos notes, le minuteur et la diapositive suivante.",
      "Présentez devant le groupe ou le formateur : annoncez le sujet, expliquez chaque diapositive sans la lire, concluez.",
      "Répondez à une question du public.",
      "Auto-évaluation : j'ai regardé le public, je n'ai pas lu mes diapositives, j'ai parlé assez fort et lentement, j'ai tenu les 2 minutes."
    ]
  },
  "ppt-animer": {
    app: "powerpoint", niveau: 2, duree: "30 min", titre: "Animer une présentation", objectif: "Ajouter transitions, animations et notes, puis présenter.", fichier: "powerpoint/bons-reflexes-numeriques.pptx", suite: "ppt-presenter",
    taches: [
      "Ouvrez le fichier <code>bons-reflexes-numeriques.pptx</code> et enregistrez-le dans votre dossier PowerPoint.",
      "Onglet Transitions : choisissez Fondu, puis Appliquer partout.",
      "Diapositive 2 : sélectionnez la zone des puces, puis Animations > Apparaître. Les puces arrivent une par une.",
      "Faites de même pour les diapositives 3 à 5 (astuce : Animations > Reproduire l'animation).",
      "Sous la diapositive 3, dans les notes, écrivez : « Montrer un exemple de mail frauduleux ».",
      "Masquez la diapositive 6 : clic droit sur sa miniature > Masquer la diapositive.",
      "Lancez le diaporama ({F5}), vérifiez que tout s'enchaîne, puis enregistrez."
    ]
  },

  /* ---------- FICHIERS ET DOSSIERS ---------- */
  "gf-demarrage": {
    app: "windows", niveau: 1, duree: "20 min", titre: "Étape 1 : le dossier Bureautique",
    objectif: "Téléchargez le dossier <strong>Bureautique</strong> : il sert pour les 5 étapes de ce parcours, qui se suivent. Commencez par ranger le dossier 1 - Base.",
    pack: "packs/bureautique.zip", suite: "gf-deplacer",
    taches: ["Téléchargez le dossier Bureautique, faites un clic droit dessus > Extraire tout, et placez-le dans votre dossier de formation.", "Ouvrez le dossier Bureautique, puis le dossier 1 - Base.", "Renommez « Nouveau dossier » en Word et « Nouveau dossier (2) » en Internet.", "Rangez les dossiers ExercicesWORD et ImagesWORD dans le dossier Word.", "Rangez le dossier RecherchesINTERNET dans le dossier Internet.", "Dans ExercicesWORD, créez 5 dossiers : 1 - Base, 2 - Police, 3 - Paragraphes, 4 - Tabulations, 5 - Mise en page.", "Respectez bien les majuscules, les minuscules, les espaces et les tirets. Prévenez le formateur : il valide avant l'étape suivante."]
  },
  "gf-deplacer": {
    app: "windows", niveau: 2, duree: "30 min", titre: "Étape 2 : le cabinet Quichon et le garage Arkanault",
    objectif: "Un couple partage le même ordinateur, l'un est vétérinaire et l'autre garagiste. Suite à un bug, tout s'est mélangé dans le dossier <strong>Entreprise</strong> : à vous de ranger. Continuez dans votre dossier <strong>Bureautique</strong>, celui de l'étape 1 : ne le téléchargez pas une deuxième fois.", consigne: "fichiers-dossiers/consignes-deplacer.pdf", consigneGros: "fichiers-dossiers/consignes-deplacer-gros.pdf", suite: "gf-renommer",
    taches: ["Dans le dossier Entreprise, créez ANIMAUX et VEHICULES s'ils n'existent pas.", "Déplacez Chats, Chiens, Insectes, Animaux Fermes et Animaux Exotiques dans ANIMAUX.", "Déplacez Autos, Bus, Motos, Utilitaires et Vélos-Trotinettes dans VEHICULES.", "Copiez Vaccinations2024 et Opérations2024 (dossier Chats) dans tous les dossiers d'ANIMAUX.", "Copiez Carrosserie et Mécanique (dossier Autos) dans tous les dossiers de VEHICULES.", "Déplacez ANIMAUX dans CABINET et VEHICULES dans GARAGE.", "Rangez les fichiers Comptabilité et Prospectus dans leur dossier. Déplacez Inventaire et Liste de clients dans CABINET, et copiez-les dans GARAGE."]
  },
  "gf-renommer": {
    app: "windows", niveau: 2, duree: "30 min", titre: "Étape 3 : la maison de Nathalie et Paul",
    objectif: "Nathalie ne comprend pas le rangement de Paul : renommez leurs dossiers et leurs fichiers, dans le dossier <strong>Maison</strong>. Continuez dans votre dossier <strong>Bureautique</strong>, celui de l'étape 1 : ne le téléchargez pas une deuxième fois.",
    consigne: "fichiers-dossiers/consignes-renommer.pdf", consigneGros: "fichiers-dossiers/consignes-renommer-gros.pdf", suite: "gf-nommage",
    taches: ["Renommez les dossiers : Documents → PERSONNEL, Documents administratifs → ADMINISTRATIF, Documents emploi → EMPLOI, Documents fiscaux → FISCAL.", "Dans ADMINISTRATIF : cOURRIER mONSIEUR LE maire → Courrier Mairie 101223, Lettre de réclamation SFR → Prlv SFR 050124.", "Dans EMPLOI : renommez les contrats (CT NATHALIE 2010, CT PAUL 2015) et les statuts (Statuts GARAGE, Statuts CABINET).", "Renommez les deux fichiers Excel selon leur contenu : Budget famille 2024 et Budget vacances 2024.", "Suivez la suite de la consigne pour le dossier PERSONNEL."]
  },
  "gf-nommage": {
    app: "windows", niveau: 2, duree: "30 min", titre: "Étape 4 : visualiser et nommer des PDF",
    objectif: "Le grand frère de Paul, fan de Disney et de smartphones, a copié des PDF numérotés dans le dossier <strong>Vide grenier</strong>. Renommez-les d'après leur contenu, sans les ouvrir. Continuez dans votre dossier <strong>Bureautique</strong>, celui de l'étape 1 : ne le téléchargez pas une deuxième fois.",
    suite: "gf-supprimer",
    taches: ["Ouvrez le dossier Vide grenier dans l'Explorateur de fichiers.", "Onglet Affichage > Volet de visualisation : cliquez sur un PDF pour voir son contenu sans l'ouvrir.", "Les fichiers qui commencent par 487 sont des affiches de films Disney : renommez-les NomDuFilm, tout attaché (exemple : LaPetiteSirene).", "Les fichiers qui commencent par 972 sont des fiches de smartphones : renommez-les Marque Modèle - Variante Couleur (exemple : Samsung Galaxy - J8 Or).", "Respectez exactement le format : majuscules, minuscules, espaces et tirets.", "Faites une capture d'écran où l'on voit les nouveaux noms ({Impr écran}), imprimez-la et remettez-la au formateur."]
  },
  "gf-supprimer": {
    app: "windows", niveau: 3, duree: "30 min", titre: "Étape 5 : le vide-grenier de la famille Quichon",
    objectif: "Faire du tri dans le dossier <strong>Vide grenier</strong> : supprimer les dossiers et les fichiers inutiles, en une seule suppression par dossier. Continuez dans votre dossier <strong>Bureautique</strong>, celui de l'étape 1 : ne le téléchargez pas une deuxième fois.", consigne: "fichiers-dossiers/consignes-supprimer.pdf", consigneGros: "fichiers-dossiers/consignes-supprimer-gros.pdf",
    indices: [
      ["série ou film ?", "Une <strong>série</strong> a plusieurs saisons et des épisodes : les sous-dossiers SAISON ou INTEGRALE sont un bon signe, mais tous les dossiers n'en ont pas. Un <strong>film</strong> raconte une histoire en une seule fois. Attention : certains dossiers sont des films américains… ce ne sont pas des séries !"],
      ["américaine ou française ?", "Trois séries de la vidéothèque sont <strong>françaises</strong> : leurs héros parlent français et elles passent sur TF1. Pensez à une ange gardienne, à une commissaire de police et à une grande famille."],
      ["la réponse", "À supprimer : les 3 films américains <strong>RAMBO</strong>, <strong>ROCKY</strong> et <strong>STAR WARS</strong>, et les 3 séries françaises <strong>JOSEPHINE ANGE GARDIEN</strong>, <strong>JULIE LESCAUT</strong> et <strong>UNE FAMILLE FORMIDABLE</strong>. Sélectionnez les 6 dossiers avec {Ctrl} enfoncé, puis supprimez-les en une seule fois."]
    ],
    taches: ["Supprimez les dossiers MOBILIER, SACS et VAISSELLE.", "Dans TELEPHONES, supprimez ALCATEL, NOKIA, SAGEM et SAMSUNG.", "Dans VIDEOTHEQUE, ne conservez que les séries américaines : 6 dossiers sont à supprimer (besoin d'aide ? ouvrez les 💡 indices juste sous cette liste).", "Dans VIDEOTHEQUE, supprimez les fichiers notés « vendu », ainsi que les doublons.", "Dans VETEMENTS, supprimez les fichiers inutiles (vendu, déchiré…)."]
  },

  /* ---------- FONCTIONS COMMUNES ---------- */
  "commun-modele": {
    app: "word", niveau: 2, duree: "20 min", titre: "Un modèle de compte rendu",
    objectif: "Préparer un document réutilisable, puis l'enregistrer comme modèle.",
    taches: ["Créez un document Word et définissez les styles Titre 1, Titre 2 et Normal.", "Ajoutez des zones à remplir entre crochets : [Titre de la réunion], [Date], [Participants].", "Ajoutez le numéro de page dans le pied de page.", "Fichier > Enregistrer sous > « Modèle Word (*.dotx) », avec un nom explicite.", "Rouvrez le modèle par un double-clic : vérifiez qu'il crée bien un nouveau document."]
  },
  "commun-numero": {
    app: "word", niveau: 1, duree: "10 min", titre: "Numéroter un long document",
    objectif: "Essayer les formats de numérotation sur un vrai document.",
    fichier: "word/le-canada.docx",
    taches: ["Insertion > Numéro de page > Bas de page : choisissez une position à droite.", "Ouvrez « Format des numéros de page » et choisissez les chiffres romains : I, II, III.", "Activez « Première page différente » : le numéro disparaît de la première page.", "Ajoutez la date automatique dans l'en-tête."]
  },

  /* ---------- WINDOWS ---------- */
  "win-demarrer": {
    app: "windows", niveau: 1, duree: "15 min", titre: "Le menu Démarrer et la barre des tâches",
    objectif: "Ouvrir une application de deux façons, puis garder ses applications préférées à portée de main.",
    suite: "win-fenetres",
    taches: ["Cliquez sur le bouton Démarrer (le logo Windows, en bas de l'écran). Cherchez la Calculatrice dans la liste des applications et ouvrez-la.", "Fermez la Calculatrice. Appuyez sur la touche {Windows}, tapez « calc » sans cliquer nulle part, puis appuyez sur {Entrée} : elle s'ouvre.", "Faites un clic droit sur l'icône de la Calculatrice dans la barre des tâches, puis cliquez sur « Épingler à la barre des tâches ». Fermez-la, puis rouvrez-la d'un seul clic.", "Dans le menu Démarrer, faites un clic droit sur le Bloc-notes, puis cliquez sur « Épingler au menu Démarrer ».", "Remettez tout comme avant pour le stagiaire suivant : clic droit, puis « Détacher de la barre des tâches » et « Détacher du menu Démarrer »."]
  },
  "win-fenetres": {
    app: "windows", niveau: 1, duree: "15 min", titre: "Gérer les fenêtres",
    objectif: "Réduire, agrandir, déplacer, et travailler avec deux fenêtres côte à côte.",
    suite: "win-ancrage",
    taches: ["Ouvrez l'Explorateur de fichiers avec {Windows+E}, puis le Bloc-notes.", "Essayez les 3 boutons en haut à droite d'une fenêtre : Réduire (—), Agrandir (☐), puis Restaurer. Retrouvez la fenêtre réduite en cliquant sur son icône dans la barre des tâches.", "Déplacez une fenêtre en la tenant par sa barre de titre (tout en haut). Changez sa taille en tirant un bord ou un coin.", "Mettez les deux fenêtres côte à côte : cliquez dans l'une, appuyez sur {Windows+←}, puis cliquez sur l'autre fenêtre dans les vignettes proposées à droite.", "Passez d'une fenêtre à l'autre avec {Alt+Tab}, sans la souris.", "Affichez le Bureau d'un coup avec {Windows+D}. Refaites {Windows+D} : vos fenêtres reviennent."]
  },
  "win-ancrage": {
    app: "windows", niveau: 1, duree: "20 min", titre: "Ancrer ses fenêtres",
    objectif: "Ranger plusieurs fenêtres à l'écran pour tout voir d'un coup, avec la souris puis au clavier.",
    taches: ["Ouvrez quatre fenêtres : Word, Excel, l'Explorateur de fichiers ({Windows+E}) et le navigateur.", "Prenez Word par sa barre de titre et glissez-le contre le <strong>bord gauche</strong> de l'écran jusqu'à voir la zone claire, puis lâchez : il occupe la moitié gauche. Dans les vignettes proposées à droite, cliquez sur Excel : il remplit l'autre moitié.", "Glissez l'Explorateur dans le <strong>coin haut droit</strong> de l'écran : il prend un quart. Faites de même avec le navigateur dans le coin bas droit.", "Survolez le bouton <strong>Agrandir ☐</strong> d'une fenêtre (ou appuyez sur {Windows+Z}) et choisissez la disposition en <strong>trois colonnes</strong>. Remplissez les trois emplacements.", "Au clavier : cliquez dans Word, puis appuyez sur {Windows+←}, {Windows+→}, {Windows+↑} et {Windows+↓}. Observez ce que fait chaque raccourci.", "Survolez Word dans la barre des tâches : le <strong>groupe d'ancrage</strong> apparaît. Réduisez tout avec {Windows+D}, puis cliquez sur le groupe : toutes les fenêtres reviennent à leur place."]
  },
  "win-double-ecran": {
    app: "windows", niveau: 2, duree: "20 min", titre: "Travailler sur deux écrans",
    objectif: "Brancher et régler un second écran, puis y répartir son travail. À faire sur un poste à deux écrans.",
    taches: ["Vérifiez que le second écran est branché (HDMI, DisplayPort ou USB-C) et allumé.", "Appuyez sur {Windows+P} et essayez les 4 modes : Écran du PC uniquement, Dupliquer, Étendre, Second écran uniquement. Terminez sur <strong>Étendre</strong>.", "Ouvrez <strong>Paramètres › Système › Écran</strong>. Cliquez sur <strong>Identifier</strong> : notez quel écran est le 1 et lequel est le 2.", "Vérifiez la disposition : les rectangles 1 et 2 sont-ils placés comme les écrans sur la table ? Sinon, glissez le rectangle 2 au bon endroit et cliquez sur Appliquer. Testez : la souris doit passer d'un écran à l'autre du bon côté.", "Ouvrez Word et le navigateur. Glissez le navigateur sur l'autre écran par sa barre de titre. Ramenez-le avec {Windows+Maj+←} ou {Windows+Maj+→}.", "Organisez votre poste : sur un écran, une page Internet sur la moitié gauche et Word sur la moitié droite ; sur l'autre écran, l'Explorateur en plein écran. Montrez le résultat au formateur."]
  },
  "win-capture": {
    app: "windows", niveau: 1, duree: "10 min", titre: "Ma première capture d'écran",
    objectif: "Capturer une partie de l'écran et retrouver la capture.",
    suite: "win-rechercher",
    taches: ["Appuyez sur la touche {Impr écran} : l'outil Capture d'écran s'ouvre.", "Choisissez la capture Rectangle et sélectionnez une zone de l'écran.", "Ouvrez l'Explorateur de fichiers, puis Images > Captures d'écran : votre capture y est déjà enregistrée.", "Refaites une capture en choisissant cette fois le mode Fenêtre, et retrouvez-la dans le même dossier."]
  },
  "win-rechercher": {
    app: "windows", niveau: 2, duree: "20 min", titre: "Retrouver un fichier perdu",
    objectif: "« Je ne sais plus où je l'ai enregistré ! » : quatre façons de retrouver un fichier.",
    suite: "win-confort",
    taches: ["Ouvrez l'Explorateur de fichiers. Sur la page « Accueil », regardez la liste « Récent » : ce sont les derniers fichiers ouverts.", "Allez dans Documents, puis tapez le début du nom d'un de vos fichiers dans la case « Rechercher », en haut à droite. Attendez les résultats.", "Dans la même case, tapez <code>*.pdf</code> : tous les PDF du dossier s'affichent, même ceux rangés dans des sous-dossiers.", "Faites un clic droit sur un résultat, puis « Ouvrir l'emplacement du fichier » : vous voyez dans quel dossier il est rangé.", "Passez en affichage Détails, puis cliquez sur l'en-tête de colonne « Modifié le » : les fichiers sont triés par date.", "Essayez aussi la recherche de Windows, à côté du bouton Démarrer : tapez le nom d'un de vos fichiers, il apparaît."]
  },
  "win-confort": {
    app: "windows", niveau: 2, duree: "15 min", titre: "Régler l'ordinateur pour mieux voir",
    objectif: "Les réglages d'accessibilité de Windows : utiles pour soi, et pour aider quelqu'un d'autre.",
    suite: "win-raccourcis",
    taches: ["Ouvrez les Paramètres avec {Windows+I}.", "Allez dans Accessibilité > Taille du texte. Agrandissez le texte, cliquez sur Appliquer et observez le résultat.", "Dans Accessibilité > Pointeur de la souris et toucher, grossissez le pointeur et changez sa couleur.", "Lancez la Loupe en appuyant sur {Windows} et la touche <kbd>+</kbd> en même temps. Zoomez sur l'écran, puis quittez la Loupe avec {Windows+Échap}.", "Dans Système > Son, réglez le volume. Dans Système > Écran, réglez la luminosité si votre écran le permet.", "Remettez les réglages d'origine pour le stagiaire suivant : texte à 100 %, pointeur normal."]
  },
  "win-raccourcis": {
    app: "windows", niveau: 2, duree: "15 min", titre: "Les raccourcis qui font gagner du temps",
    objectif: "Quelques raccourcis de Windows que les habitués utilisent tous les jours.",
    taches: ["Dans le Bloc-notes, copiez trois phrases différentes, l'une après l'autre, avec {Ctrl+C}.", "Appuyez sur {Windows+V} : l'historique du presse-papiers s'affiche (s'il est désactivé, cliquez sur Activer). Collez la première phrase copiée.", "Ouvrez le panneau des émojis avec {Windows+.} et ajoutez un émoji dans votre texte.", "Annulez votre dernière action avec {Ctrl+Z}, puis rétablissez-la avec {Ctrl+Y}.", "Ouvrez le Gestionnaire des tâches avec {Ctrl+Maj+Échap}. Repérez l'application qui utilise le plus de mémoire, puis fermez-le sans rien arrêter.", "Verrouillez votre session avec {Windows+L} avant de quitter votre poste, puis reconnectez-vous."]
  },

  /* ---------- INTERNET ET MAILS ---------- */
  "net-navigateur": {
    app: "internet", niveau: 1, duree: "20 min", titre: "Naviguer avec les onglets",
    objectif: "La barre d'adresse, les onglets, les favoris et l'historique.",
    suite: "net-telecharger",
    taches: ["Dans la barre d'adresse, tapez une adresse de site, par exemple <code>francetravail.fr</code>, et validez : vous arrivez directement sur le site. Tapez ensuite « météo Évry » : cette fois, le navigateur lance une recherche.", "Ouvrez un nouvel onglet avec {Ctrl+T} et allez sur un deuxième site. Passez d'un onglet à l'autre en cliquant dessus.", "Ajoutez une des deux pages à vos favoris : cliquez sur l'étoile ☆ au bout de la barre d'adresse.", "Grossissez la page en appuyant sur {Ctrl} et la touche <kbd>+</kbd>, puis revenez à la taille normale avec {Ctrl+0}.", "Fermez un onglet avec {Ctrl+W}, puis rouvrez-le avec {Ctrl+Maj+T}.", "Ouvrez l'historique avec {Ctrl+H} et retrouvez le premier site visité aujourd'hui."]
  },
  "net-telecharger": {
    app: "internet", niveau: 1, duree: "15 min", titre: "Télécharger un fichier et le retrouver",
    objectif: "Où vont les fichiers téléchargés ? Comment les ranger au bon endroit ?",
    fichier: "internet/fichier-a-telecharger.pdf", suite: "net-recherches",
    taches: ["Cliquez sur le bouton « Télécharger le fichier » ci-dessus.", "Ouvrez la liste des téléchargements du navigateur avec {Ctrl+J}, puis ouvrez le fichier. Notez le mot secret écrit dedans.", "Ouvrez l'Explorateur de fichiers et allez dans le dossier Téléchargements : le fichier y est.", "Déplacez-le dans votre dossier de formation, par exemple Documents > BUREAUTIQUE > 05_Internet.", "Renommez-le <code>Mon_premier_telechargement.pdf</code>."]
  },
  "net-recherches": {
    app: "internet", niveau: 2, duree: "45 min", titre: "Recherches sur Internet",
    objectif: "Trouver des informations réelles sur plusieurs sites et apprendre à vérifier ce qu'on trouve.",
    consigne: "internet/recherches-internet.pdf", consigneGros: "internet/recherches-internet-gros.pdf", suite: "net-fiable",
    taches: ["<strong>Pages Jaunes :</strong> trouvez l'adresse de France Travail à Évry et le numéro de la bibliothèque universitaire d'Évry.", "<strong>France Travail :</strong> trouvez comment obtenir de l'aide pour rédiger un bon CV.", "<strong>Allociné :</strong> trouvez comment connaître les films encore à l'affiche.", "<strong>Société Delacroix :</strong> cherchez un train de Paris à Tours, arrivée avant 9 h 30, sans correspondance.", "Faites une capture d'écran de vos recherches de train."]
  },
  "net-fiable": {
    app: "internet", niveau: 2, duree: "30 min", titre: "Vérifier une information",
    objectif: "Sur Internet, tout n'est pas vrai ni gratuit : apprendre à reconnaître un site sérieux.",
    taches: ["Cherchez « refaire sa carte d'identité ». Dans les résultats, repérez les liens marqués « Sponsorisé » ou « Annonce » : ce sont des publicités.", "Trouvez la page du site officiel de l'administration : son adresse se termine par <code>.gouv.fr</code>. Notez si la démarche est payante et quels documents il faut.", "Regardez la barre d'adresse : vérifiez le cadenas 🔒 et lisez l'adresse complète du site, sans vous fier seulement au logo.", "Choisissez une actualité du jour et vérifiez-la sur deux sites d'information différents. Notez la date de chaque article.", "Sur l'un de ces sites, trouvez qui l'a écrit ou qui le publie : rubrique « Qui sommes-nous » ou « Mentions légales », souvent tout en bas de la page."]
  },
  "net-corriger-mail": {
    app: "internet", niveau: 1, duree: "30 min", titre: "Corriger des mails",
    objectif: "Corriger les fautes d'orthographe et de présentation de vrais exemples.",
    consigne: "internet/corriger-un-mail.pdf", consigneGros: "internet/corriger-un-mail-gros.pdf", suite: "net-repondre-mail",
    taches: ["Ouvrez la consigne et lisez les mails.", "Corrigez l'orthographe de chaque mail.", "Corrigez la présentation : formule de politesse, retours à la ligne, signature.", "Proposez un objet clair pour chaque mail."]
  },
  "net-repondre-mail": {
    app: "internet", niveau: 2, duree: "30 min", titre: "Répondre à un mail",
    objectif: "Préparer une réponse adaptée, sur une boîte d'entraînement Yopmail.",
    consigne: "internet/repondre-un-mail.pdf", consigneGros: "internet/repondre-un-mail-gros.pdf", suite: "net-piece-jointe",
    taches: ["Ouvrez le site yopmail.com.", "Choisissez un mail de la consigne et préparez une réponse adaptée.", "Vérifiez l'orthographe et la présentation.", "Signez avec vos prénom et nom."]
  },
  "net-piece-jointe": {
    app: "internet", niveau: 2, duree: "20 min", titre: "Envoyer un mail avec une pièce jointe",
    objectif: "Dans votre messagerie (Outlook, Gmail…), envoyer un vrai mail avec un fichier joint, puis répondre et transférer.",
    taches: ["Créez un nouveau message adressé à vous-même, ou à l'adresse donnée par le formateur.", "Écrivez un objet clair, par exemple « Exercice pièce jointe – Prénom NOM ».", "Joignez un fichier de votre dossier de formation : cliquez sur le trombone 📎, puis choisissez le fichier.", "Rédigez quelques lignes : formule d'appel (« Bonjour, »), message, formule de politesse, signature.", "Envoyez. Ouvrez le mail reçu, téléchargez la pièce jointe et vérifiez qu'elle s'ouvre.", "Répondez à ce mail, puis transférez-le. Observez la différence dans l'objet : « RE : » pour une réponse, « TR : » pour un transfert."]
  },
  "net-raccourci": {
    app: "internet", niveau: 1, duree: "15 min", titre: "Un raccourci de site sur le bureau",
    objectif: "Ouvrir un site avec un double-clic, sans taper son adresse.",
    suite: "net-raccourci-dossier",
    taches: ["Ouvrez un site utile pour vous, par exemple <code>francetravail.fr</code>.", "Réduisez la fenêtre du navigateur pour voir le bureau à côté.", "Glissez la petite icône à gauche de l'adresse jusqu'au bureau.", "Renommez le raccourci avec un nom court : cliquez une fois dessus, puis appuyez sur {F2}.", "Fermez le navigateur, puis ouvrez le site avec un double-clic sur le raccourci."]
  },
  "net-raccourci-dossier": {
    app: "internet", niveau: 2, duree: "20 min", titre: "Un dossier pour mes sites préférés",
    objectif: "Ranger plusieurs raccourcis au même endroit.",
    suite: "net-image",
    taches: ["Sur le bureau ou dans votre dossier de formation, créez un dossier « Mes sites ».", "Ouvrez un site, cliquez dans la barre d'adresse et copiez l'adresse avec {Ctrl+C}.", "Ouvrez le dossier « Mes sites ». Faites un clic droit dans la partie vide > <strong>Nouveau</strong> > <strong>Raccourci</strong>.", "Collez l'adresse avec {Ctrl+V}, cliquez sur <strong>Suivant</strong>, donnez un nom clair, puis cliquez sur <strong>Terminer</strong>.", "Recommencez avec deux autres sites.", "Déplacez aussi dans ce dossier le raccourci créé sur le bureau.", "Ouvrez chaque raccourci pour vérifier qu'il mène au bon site."]
  },
  "net-image": {
    app: "internet", niveau: 1, duree: "15 min", titre: "Enregistrer une image et la retrouver",
    objectif: "Enregistrer une image libre de droits au bon endroit, avec un nom clair.",
    taches: ["Allez sur <code>pixabay.com</code>, un site d'images gratuites, et cherchez « tournesol ».", "Cliquez sur une image qui vous plaît pour l'ouvrir en grand. Ne choisissez pas les images marquées « Sponsorisé ».", "Faites un clic droit sur l'image > <strong>Enregistrer l'image sous</strong>.", "Choisissez le dossier <strong>Images</strong>, tapez le nom <code>tournesol</code>, puis cliquez sur <strong>Enregistrer</strong>.", "Ouvrez l'Explorateur avec {Windows+E} et retrouvez votre image dans le dossier Images.", "Insérez-la dans un document Word : <strong>Insertion</strong> > <strong>Images</strong> > <strong>Cet appareil</strong>."]
  },

  /* ---------- LES GRANDS DÉFIS ---------- */
  "defi-word-1": {"app":"word","niveau":2,"titre":"Mon premier document Word","taches":["Ouvrez un nouveau document et saisissez un paragraphe de votre choix (environ 50 mots).","Avec la marge : mettez la première ligne en gras, taille 14 ; justifiez le paragraphe entier ; passez tout le document en Times New Roman.","Appliquez différents alignements (gauche, centré, droite) à des phrases séparées.","Enregistrez sous le nom <code>Mon_Premier_Document_Word.docx</code>."]},
  "defi-word-2": {"app":"word","niveau":2,"titre":"Appliquer les styles à un document","taches":["<strong>Préparation :</strong> ouvrez le fichier et lisez-le pour comprendre sa structure et ses sections.","<strong>Application :</strong> utilisez les styles prédéfinis (Titre 1, Titre 2, Titre 3, Normal, Citation…) ou créez les vôtres pour formater chaque élément de façon cohérente.","<strong>Vérification :</strong> corrigez toute incohérence et ajustez les espacements et les alignements."]},
  "defi-word-3": {"app":"word","niveau":2,"titre":"Rapport de gestion et publipostage","taches":["Ouvrez le fichier « Rapport de gestion 2024 » (réseau P:) et appliquez les styles Titre 1, Titre 2 et Normal à tout le document.","Insérez une table des matières automatique en début de document, puis mettez-la à jour après avoir ajouté une nouvelle section.","Créez un tableau à 3 colonnes (Nom, Prénom, Service) avec 5 lignes de données fictives. Appliquez un style de tableau professionnel.","Réalisez un publipostage simple : créez une lettre de convocation type et fusionnez-la avec une liste de 5 destinataires (fichier Excel sur le réseau P:), puis prévisualisez les résultats."]},
  "defi-excel-1": {"app":"excel","niveau":2,"titre":"Tableau_Produits.xlsx","taches":["Dans un nouveau classeur, saisissez 5 produits avec leurs quantités et prix unitaires. Calculez le montant de chaque ligne avec une formule.","Avec la recopie, générez une série de jours (du lundi au vendredi) et une numérotation de 1 à 20.","Mettez en forme : format monétaire pour les prix, gras pour les en-têtes, couleur de fond pour la ligne de total.","Utilisez =SOMME(), =MOYENNE(), =MIN() et =MAX(), puis enregistrez sous <code>Tableau_Produits.xlsx</code>."]},
  "defi-excel-2": {"app":"excel","niveau":2,"titre":"Références, conditions et TCD","taches":["Reprenez vos produits et calculez la TVA avec une référence absolue : le taux de 20 % est dans une cellule fixe.","Avec =SI(), affichez « Stock OK » si la quantité dépasse 10, sinon « Réapprovisionner ». Avec =NB.SI(), comptez les produits en rupture.","Mise en forme conditionnelle : cellules en rouge si le stock est inférieur à 5, en vert s'il dépasse 20.","Créez un TCD à partir d'un tableau de ventes (fichier du réseau P:) pour analyser le chiffre d'affaires par catégorie et par mois.","Générez un graphique en barres à partir de ce TCD."]},
  "defi-powerpoint-1": {"app":"powerpoint","niveau":2,"titre":"Une présentation professionnelle","taches":["Créez une nouvelle présentation vierge : Fichier > Nouveau.","Affichage > Masque des diapositives : personnalisez l'apparence, avec un logo et des couleurs cohérentes.","Ajoutez au moins 5 diapositives avec différentes dispositions (titre, contenu, deux colonnes…).","Appliquez des transitions sobres et animez les éléments clés (titres, listes à puces).","Ajoutez le pied de page avec la date et la numérotation, puis enregistrez en modèle <code>.potx</code>."]},
  "defi-powerpoint-2": {"app":"powerpoint","niveau":2,"titre":"Une présentation de 5 diapositives","taches":["Sur un sujet de votre choix : 1 diapositive de titre, 3 de contenu, 1 de conclusion.","Sur chaque diapositive : un titre, un texte en puces et au moins une image.","Appliquez un thème cohérent (onglet Création), puis personnalisez les couleurs et les polices.","Lancez le diaporama ({F5}), naviguez, puis enregistrez sous <code>Ma_Presentation.pptx</code>."]},
  "defi-powerpoint-3": {"app":"powerpoint","niveau":2,"titre":"Masque, transitions et mode Présentateur","taches":["Dans le masque, ajoutez un logo en haut à droite et une couleur de fond cohérente.","Appliquez la transition « Fondu » à toutes les diapositives et l'animation « Apparition » sur les listes à puces.","Insérez un pied de page avec la date automatique et la numérotation (Insertion > En-tête et pied de page).","Enregistrez en modèle (<code>.potx</code>), puis présentez en mode Présentateur : guidez-vous avec les notes et le pointeur laser."]},
  "defi-fichiers-1": {"app":"windows","niveau":2,"titre":"Créer un PDF depuis Word","taches":["<strong>Méthode 1, Enregistrer sous :</strong> Fichier > Enregistrer sous, choisissez l'emplacement, sélectionnez PDF (*.pdf) dans « Type de fichier », puis Enregistrer.","<strong>Méthode 2, Exporter :</strong> Fichier > Exporter > Créer un document PDF/XPS, choisissez l'emplacement, puis Publier.","<strong>Méthode 3, Imprimer en PDF :</strong> {Ctrl+P}, sélectionnez l'imprimante Microsoft Print to PDF, cliquez sur Imprimer, puis choisissez l'emplacement et le nom.","<strong>Vérification :</strong> dans l'Explorateur, vérifiez que l'icône est rouge avec la mention PDF et que l'extension est bien .pdf."]},
  "defi-fichiers-2": {"app":"windows","niveau":2,"titre":"Premier classement numérique","objectif":"Vous allez créer votre espace de travail personnel pour la formation bureautique.","taches":["Ouvrez l'Explorateur avec {Windows+E} et allez dans Documents. Testez les modes Icônes, Liste et Détails, puis gardez le mode Détails.","Dans Documents > BUREAUTIQUE, vérifiez les dossiers présents et créez uniquement ceux qui manquent : <code>01_Gestion_Fichiers</code>, <code>02_Word</code>, <code>03_Excel</code>, <code>04_PowerPoint</code>, <code>05_Internet</code>.","Dans chaque dossier, vérifiez qu'un sous-dossier <code>Images</code> existe. Sinon, créez-le. Exemple : Documents > BUREAUTIQUE > 02_Word > Images."]},
  "defi-fichiers-3": {"app":"windows","niveau":2,"titre":"Créer une arborescence avec nommage","taches":["<strong>Créez les dossiers :</strong> <code>ENTREPRISE_LUMINA_DESIGN</code>, <code>01_RH_ET_SOCIAL</code>, <code>03_STUDIO_CREATIF</code>, <code>Identites_Visuelles</code>, <code>Notes_de_Frais</code>, <code>Service_Commercial</code>.","<strong>Créez 9 fichiers.</strong> Images : logo principal.png, charte graphique.png, photo equipe.jpg, photo bureau.jpg. Word : note frais janvier.docx. PowerPoint : presentation agence.pptx, formation interne.pptx. Excel : budget agence.xlsx, suivi notes frais.xlsx.","<strong>Renommez 5 fichiers :</strong> logo principal.png → <code>Logo_Principal_Lumina.png</code> ; note frais janvier.docx → <code>Note_Frais_Janvier_2026.docx</code> ; photo equipe.jpg → <code>Photo_Equipe_Studio.jpg</code> ; presentation agence.pptx → <code>Presentation_Agence_2026.pptx</code> ; budget agence.xlsx → <code>Budget_Agence_2026.xlsx</code>.","<strong>Rangez les fichiers</strong> dans les bons dossiers, puis comparez avec la solution."],"solution":{"bouton":"👀 Voir l'arborescence attendue","contenu":[{"img":"p023_0","alt":"ENTREPRISE_LUMINA_DESIGN contient 03_STUDIO_CREATIF avec Presentation_Agence_2026.pptx, Budget_Agence_2026.xlsx et le sous-dossier Identites_Visuelles (Logo_Principal_Lumina.png, charte graphique.png, Photo_Equipe_Studio.jpg, photo bureau.jpg). 01_RH_ET_SOCIAL contient formation interne.pptx et Service_Commercial, lui-même avec Notes_de_Frais (Note_Frais_Janvier_2026.docx, suivi notes frais.xlsx)."}]}},
  "defi-windows-1": {"app":"windows","niveau":2,"titre":"Personnaliser et maîtriser Windows 11","taches":["<strong>Personnaliser le Bureau :</strong> faites un clic droit sur le Bureau, changez le fond d'écran, puis choisissez un thème de couleur dans les paramètres.","<strong>Naviguer entre les applications :</strong> ouvrez le Bloc-notes, l'Explorateur de fichiers et un navigateur. Passez de l'un à l'autre avec {Alt+Tab}, sans la souris.","<strong>Gérer les notifications :</strong> ouvrez le centre de notifications, vérifiez le Wi-Fi et le volume, puis épinglez une application à la barre des tâches.","<strong>Gérer l'affichage :</strong> appuyez sur {Windows+P} et explorez les 4 modes. Si un second écran est disponible, testez le mode Étendre et déplacez une fenêtre avec {Windows+Maj+Flèche}."]},
  "defi-internet-1": {"app":"internet","niveau":2,"titre":"Rédiger un e-mail professionnel","taches":["Rédigez un message clair et concis, avec un objet précis et une formule de politesse appropriée.","Structurez le corps du message et ajoutez une signature complète.","Envoyez-le à un collègue (destinataire principal) avec une pièce jointe PDF.","Mettez un autre collègue en copie (Cc)."]},
  "defi-internet-2": {"app":"internet","niveau":2,"titre":"Collaborer sur Teams et Outlook Calendar","taches":["Créez un canal Microsoft Teams dédié à un nouveau projet.","Partagez dans ce canal un document Word depuis OneDrive.","Invitez un collègue à co-éditer le document en temps réel avec vous.","Avec Outlook Calendar, planifiez une réunion de suivi en vérifiant les disponibilités de chacun."]},
  /* ---------- LE CV (Optim'Pro) ---------- */
  "cv-mise-en-forme": {
    app: "word", niveau: 2, duree: "45 min", titre: "Mettre en forme un CV",
    objectif: "Le CV de Julie contient toutes les informations, mais rien n'est mis en forme. Rendez-le clair, aéré et professionnel, sur une seule page.",
    fichier: "word/cv/cv-brut.docx", corrige: "word/cv/cv-corrige.pdf", suite: "cv-intitules",
    indices: [
      ["les rubriques", "Sélectionnez « Expérience professionnelle », puis onglet <strong>Accueil</strong>, groupe <strong>Styles</strong>, <strong>Titre 1</strong>. Faites de même pour chaque rubrique : elles auront toutes la même allure."],
      ["aligner les dates", "Placez le curseur juste après la date, supprimez l'espace et appuyez sur {Tab}. Toutes les dates finissent alignées sur la même colonne."],
      ["une seule page", "Onglet <strong>Mise en page</strong> > <strong>Marges</strong> > <strong>Étroites</strong>. Évitez les lignes vides en trop : réglez plutôt l'espacement avant les titres."]
    ],
    taches: [
      "Passez tout le document dans une seule police lisible, par exemple <strong>Calibri</strong> ou <strong>Arial</strong>, taille 11.",
      "Écrivez le nom en grand (20 à 24), en gras et en couleur : <strong>Julie MARTIN</strong>, le nom de famille en majuscules.",
      "Regroupez l'adresse, le téléphone et le mail sur une ou deux lignes, sous le nom.",
      "Mettez en valeur le poste visé, « Agent administratif polyvalent », en gras et en couleur.",
      "Appliquez le style <strong>Titre 1</strong> à chaque rubrique : Expérience professionnelle, Formation, Compétences, Langues, Centres d'intérêt.",
      "Mettez les dates en gras et alignez-les avec une tabulation.",
      "Transformez les missions de chaque emploi en <strong>liste à puces</strong>.",
      "Vérifiez que tout tient sur <strong>une seule page</strong> (Fichier > Imprimer pour voir l'aperçu).",
      "Enregistrez en Word sous <code>CV_Julie_MARTIN.docx</code>, puis en PDF (Fichier > Enregistrer sous > PDF) : c'est le PDF qu'on envoie aux recruteurs."
    ]
  },
  "cv-intitules": {
    app: "word", niveau: 2, duree: "30 min", titre: "Reformuler les intitulés d'un CV",
    objectif: "Ce CV est écrit comme on parle : « Mes boulots », « je range bien »… Remplacez chaque intitulé par une formulation professionnelle.",
    fichier: "word/cv/cv-intitules.docx", corrige: "word/cv/cv-intitules-corrige.pdf", suite: "cv-le-mien",
    indices: [
      ["les rubriques", "Les rubriques d'un CV ont des noms connus des recruteurs : Expérience professionnelle, Formation, Compétences, Langues, Centres d'intérêt."],
      ["les missions", "Pas de « je ». Commencez chaque mission par un nom (« Accueil du public », « Gestion du courrier ») ou par un verbe à l'infinitif (« Accueillir le public »), mais gardez la même forme dans toute la liste."],
      ["le poste visé", "« Je cherche du travail » ne dit pas quel travail. Écrivez le métier visé : « Agent administratif polyvalent »."]
    ],
    taches: [
      "Remplacez « Je cherche du travail » par le poste visé.",
      "Renommez les rubriques : « Mes boulots », « L'école », « Ce que je sais faire », « Autres trucs ».",
      "Pour chaque emploi, écrivez l'intitulé du poste puis l'employeur : « Hôtesse d'accueil – Mairie de Ville-sur-Seine ».",
      "Reformulez chaque mission sans « je », avec la même forme pour toute la liste.",
      "Reformulez les compétences (« je suis gentille au téléphone » → « Accueil téléphonique courtois »).",
      "Relisez : plus aucun mot familier (boulot, truc, asso, ordi, des fois).",
      "Enregistrez sous <code>CV_intitules_corrige.docx</code>."
    ]
  },
  "cv-le-mien": {
    app: "word", niveau: 3, duree: "1 h", titre: "Mon propre CV",
    objectif: "À vous : construire votre CV avec les mêmes règles. Ne l'enregistrez que dans votre dossier personnel.",
    taches: [
      "Partez d'un document vierge ou d'un modèle de CV (Fichier > Nouveau > tapez « CV »).",
      "Écrivez le poste que vous visez sous votre nom.",
      "Remplissez les rubriques : Expérience professionnelle, Formation, Compétences, Langues, Centres d'intérêt.",
      "Formulez chaque mission sans « je », avec la même forme pour toute la liste.",
      "Appliquez une seule police, des titres de rubrique identiques et des listes à puces.",
      "Tenez sur une page, puis faites relire votre CV par votre formateur.",
      "Enregistrez en Word et en PDF, avec un nom clair : <code>CV_Prénom_NOM.pdf</code>."
    ]
  },

  /* ---------- LA VISIOCONFÉRENCE ---------- */
  "visio-zoom": {
    app: "visio", niveau: 1, duree: "15 min", titre: "Tester son matériel avec Zoom",
    objectif: "Zoom propose une réunion de test : idéal pour vérifier son micro, ses haut-parleurs et sa caméra avant un vrai rendez-vous.",
    taches: [
      "Dans le navigateur, allez sur <code>zoom.us/test</code> et cliquez sur <strong>Rejoindre</strong>.",
      "Autorisez l'accès au micro et à la caméra quand le navigateur le demande.",
      "Vérifiez les haut-parleurs : entendez-vous la sonnerie de test ?",
      "Vérifiez le micro : parlez, puis écoutez si votre voix est répétée.",
      "Vérifiez la caméra : votre image s'affiche-t-elle ? Êtes-vous bien éclairé, cadré au niveau des yeux ?",
      "Repérez les boutons du bas : couper le micro, couper la vidéo, converser (chat), partager l'écran, quitter."
    ]
  },
  "visio-teams": {
    app: "visio", niveau: 2, duree: "20 min", titre: "Rejoindre une réunion Teams",
    objectif: "Rejoindre une réunion Teams depuis un lien, sans forcément installer l'application.",
    taches: [
      "Ouvrez le lien de réunion Teams donné par votre formateur (dans un mail ou sur le tableau).",
      "Choisissez <strong>Continuer sur ce navigateur</strong> si vous n'avez pas l'application.",
      "Tapez votre prénom et votre nom, puis réglez le micro et la caméra avant d'entrer.",
      "Cliquez sur <strong>Rejoindre maintenant</strong> et attendez qu'on vous fasse entrer.",
      "Pendant la réunion : levez la main, écrivez un message dans la conversation, activez le flou d'arrière-plan.",
      "Partagez votre écran quand le formateur vous le demande, puis arrêtez le partage.",
      "Quittez la réunion avec le bouton rouge <strong>Quitter</strong>."
    ]
  },
  "visio-meet": {
    app: "visio", niveau: 2, duree: "20 min", titre: "Organiser une réunion Google Meet",
    objectif: "Créer une réunion Meet et y inviter quelqu'un. Il faut un compte Google.",
    taches: [
      "Allez sur <code>meet.google.com</code> et connectez-vous avec votre compte Google.",
      "Cliquez sur <strong>Nouvelle réunion</strong> > <strong>Créer une réunion pour une date ultérieure</strong>, et copiez le lien.",
      "Envoyez ce lien par mail à un camarade, avec un objet clair et l'heure de la réunion.",
      "Rejoignez la réunion avec le lien et faites entrer votre camarade.",
      "Testez ensemble : micro, caméra, chat, réactions et partage d'écran.",
      "Mettez fin à la réunion."
    ]
  },
  "visio-entretien": {
    app: "visio", niveau: 3, duree: "30 min", titre: "Préparer un entretien en visio",
    objectif: "Se mettre dans les conditions d'un vrai entretien à distance.",
    taches: [
      "Choisissez un endroit calme, avec un fond neutre et la lumière face à vous.",
      "Placez la caméra à hauteur des yeux et vérifiez le cadrage : la tête et les épaules.",
      "Fermez les autres applications et coupez les notifications du téléphone.",
      "Testez votre matériel 15 minutes avant (zoom.us/test ou l'aperçu de Teams ou de Meet).",
      "Gardez sous la main votre CV, un stylo, un papier et un verre d'eau.",
      "Faites une simulation d'entretien de 5 minutes avec un camarade, puis échangez vos conseils."
    ]
  },
  "visio-sans-lien": {
    app: "visio", niveau: 2, duree: "20 min", titre: "Rejoindre une vraie réunion Zoom sans lien",
    objectif: "Votre formateur ouvre une réunion et écrit au tableau l'ID de réunion et le code secret.",
    taches: [
      "Notez l'ID de réunion et le code secret écrits au tableau.",
      "Dans le navigateur, tapez <code>zoom.us/join</code> dans la barre d'adresse et validez avec {Entrée}.",
      "Tapez l'ID de réunion, puis cliquez sur <strong>Rejoindre</strong>.",
      "Cliquez sur <strong>Annuler</strong> si le navigateur propose d'ouvrir l'application, puis sur <strong>Rejoindre depuis votre navigateur</strong>.",
      "Tapez le code secret et votre prénom, puis entrez dans la réunion.",
      "Activez le son de l'ordinateur, dites bonjour, puis coupez votre micro.",
      "Quittez la réunion.",
      "Recommencez avec l'application <strong>Zoom Workplace</strong>, si elle est installée."
    ]
  },

  /* ---------- LES OUTILS GOOGLE (Optim'Pro) ---------- */
  "google-docs": {
    app: "google", niveau: 2, duree: "30 min", titre: "Google Docs : une lettre partagée",
    objectif: "Écrire un document dans Google Docs, le partager pour une relecture, puis le télécharger en Word et en PDF.",
    taches: [
      "Allez sur <code>drive.google.com</code>, cliquez sur <strong>Nouveau</strong> > <strong>Google Docs</strong>.",
      "Renommez le document en haut à gauche : <code>Lettre_demande_stage</code>.",
      "Écrivez une courte lettre pour demander un stage : vos coordonnées, l'objet, trois paragraphes, une formule de politesse.",
      "Mettez en forme : titre en gras, texte justifié, interligne 1,15.",
      "Cliquez sur <strong>Partager</strong>, ajoutez l'adresse de votre formateur et choisissez <strong>Commentateur</strong>.",
      "Remarquez qu'il n'y a pas de bouton Enregistrer : tout s'enregistre tout seul dans le Drive.",
      "Téléchargez la lettre : <strong>Fichier</strong> > <strong>Télécharger</strong> > <strong>Microsoft Word (.docx)</strong>, puis <strong>Document PDF</strong>."
    ]
  },
  "google-sheets": {
    app: "google", niveau: 2, duree: "30 min", titre: "Google Sheets : un budget du mois",
    objectif: "Faire un tableau de budget avec des formules, comme dans Excel.",
    taches: [
      "Dans le Drive : <strong>Nouveau</strong> > <strong>Google Sheets</strong>, renommez-le <code>Budget_du_mois</code>.",
      "En A1 et B1, écrivez <strong>Dépense</strong> et <strong>Montant</strong>, puis 6 dépenses avec leur montant (loyer, courses, transport…).",
      "Sous la liste, écrivez <strong>Total</strong> et calculez-le avec <code>=SOMME(B2:B7)</code>.",
      "Mettez les montants au format monétaire (bouton <strong>€</strong> ou Format > Nombre > Devise).",
      "Figez la première ligne : <strong>Affichage</strong> > <strong>Figer</strong> > <strong>1 ligne</strong>.",
      "Insérez un graphique en secteurs des dépenses : <strong>Insertion</strong> > <strong>Graphique</strong>.",
      "Téléchargez le fichier au format Excel : Fichier > Télécharger > Microsoft Excel (.xlsx)."
    ]
  },
  "google-slides": {
    app: "google", niveau: 2, duree: "30 min", titre: "Google Slides : me présenter en 3 diapositives",
    objectif: "Faire une courte présentation de soi et la projeter.",
    taches: [
      "Dans le Drive : <strong>Nouveau</strong> > <strong>Google Slides</strong>, renommez-la <code>Ma_presentation</code>.",
      "Choisissez un thème dans le panneau de droite.",
      "Diapositive 1 : votre prénom et le métier qui vous intéresse.",
      "Diapositive 2 : trois qualités ou compétences, en liste à puces.",
      "Diapositive 3 : une image (Insertion > Image > Rechercher sur le Web) et une phrase sur votre projet.",
      "Ajoutez une transition entre les diapositives (Diapositive > Transition).",
      "Cliquez sur <strong>Diaporama</strong> en haut à droite pour présenter, puis {Échap} pour sortir."
    ]
  },
  "google-collaborer": {
    app: "google", niveau: 3, duree: "30 min", titre: "Travailler à plusieurs sur un même document",
    objectif: "Modifier un document en même temps qu'un camarade, commenter et retrouver une ancienne version.",
    taches: [
      "Créez un Google Docs « Liste de courses de la fête » et partagez-le avec un camarade en <strong>Éditeur</strong>.",
      "Écrivez chacun en même temps : repérez le curseur de couleur de votre camarade.",
      "Sélectionnez un mot et ajoutez un commentaire (bouton <strong>+</strong> à droite, ou {Ctrl+Alt+M}).",
      "Répondez au commentaire de votre camarade, puis marquez-le comme résolu.",
      "Passez en mode <strong>Suggestion</strong> (crayon en haut à droite) et proposez une modification.",
      "Ouvrez <strong>Fichier</strong> > <strong>Historique des versions</strong> et retrouvez la première version."
    ]
  },

  /* ---------- L'INTELLIGENCE ARTIFICIELLE (ESAT) ---------- */
  "ia-premiere-question": {
    app: "ia", niveau: 1, duree: "15 min", titre: "Poser une question à un assistant IA",
    objectif: "Utiliser un assistant IA, par exemple Copilot, avec l'aide de votre formateur.",
    taches: [
      "Ouvrez l'assistant indiqué par votre formateur, par exemple <code>copilot.microsoft.com</code>.",
      "Posez une question simple : « Donne-moi une recette facile avec des pâtes et des tomates. »",
      "Lisez la réponse en entier.",
      "Demandez une modification : « Plus simple, avec 4 étapes seulement. »",
      "Remarquez : l'IA garde le fil de la conversation, on peut lui demander de corriger sa réponse."
    ]
  },
  "ia-verifier": {
    app: "ia", niveau: 2, duree: "20 min", titre: "Vérifier ce que dit l'IA",
    objectif: "L'IA peut se tromper. Comparer sa réponse avec une autre source.",
    taches: [
      "Demandez à l'assistant : « À quelle heure ferme la mairie de ma ville le samedi ? »",
      "Cherchez la même information sur le site officiel de la mairie.",
      "Comparez : les deux réponses sont-elles identiques ?",
      "Demandez à l'assistant d'où vient son information : « Quelle est ta source ? »",
      "Retenez : pour une information importante (horaires, santé, argent, démarches), on vérifie toujours."
    ]
  },
  "ia-mail": {
    app: "ia", niveau: 2, duree: "20 min", titre: "Faire écrire un message par l'IA",
    objectif: "Demander de l'aide pour écrire un message, puis le relire et l'adapter soi-même.",
    taches: [
      "Demandez : « Écris un message court et poli pour prévenir mon responsable que je serai en retard de 15 minutes à cause du bus. »",
      "Lisez le message : est-il clair ? Est-il trop long ?",
      "Demandez une version plus courte, ou plus simple.",
      "Recopiez le message dans un mail ou un SMS, en remplaçant les mots entre crochets par les vrais (prénom, heure).",
      "Vérifiez qu'aucune information personnelle n'a été donnée à l'IA : ni nom complet, ni adresse, ni numéro."
    ]
  },
  "ia-simplifier": {
    app: "ia", niveau: 1, duree: "15 min", titre: "Simplifier un texte difficile",
    objectif: "Faire réécrire un texte compliqué avec des mots faciles, puis vérifier que le sens n'a pas changé.",
    taches: [
      "Lisez ce texte : « Toute absence doit faire l'objet d'un justificatif, à transmettre au secrétariat dans un délai de quarante-huit heures. »",
      "Ouvrez l'assistant indiqué par votre formateur, par exemple <code>copilot.microsoft.com</code>.",
      "Écrivez : « Réécris ce texte avec des mots simples et des phrases courtes : », puis recopiez le texte.",
      "Lisez la réponse. Retrouvez-vous les 3 informations : un papier, au secrétariat, en 2 jours ?",
      "Demandez : « Que veut dire justificatif ? Donne un exemple. »",
      "Expliquez le texte à voix haute, avec vos mots à vous."
    ]
  },
  "ia-dicter": {
    app: "ia", niveau: 1, duree: "15 min", titre: "Écrire avec sa voix",
    objectif: "Utiliser la dictée de Windows. Il faut un micro et une connexion Internet.",
    taches: [
      "Ouvrez Word ou le Bloc-notes, puis cliquez dans la page.",
      "Appuyez sur {Windows+H}. Une petite barre avec un micro apparaît.",
      "Dites lentement : « Bonjour, je serai en retard ce matin à cause du bus. »",
      "Regardez le texte : y a-t-il des erreurs ?",
      "Corrigez les erreurs avec le clavier.",
      "Cliquez sur le micro pour arrêter la dictée."
    ]
  },
  "ia-ecouter": {
    app: "ia", niveau: 1, duree: "10 min", titre: "Écouter une page Internet",
    objectif: "Faire lire une page à voix haute par Edge. Prenez un casque si vous êtes plusieurs dans la salle.",
    taches: [
      "Ouvrez Edge, puis une page avec du texte, par exemple un article de <code>fr.vikidia.org</code>.",
      "Appuyez sur {Ctrl+Maj+U} : la lecture commence.",
      "Suivez le texte des yeux : le mot lu est surligné.",
      "Ouvrez les options de la voix, en haut, et ralentissez la lecture.",
      "Arrêtez la lecture, puis dites en une phrase ce que vous avez compris."
    ]
  },
  "ia-organiser": {
    app: "ia", niveau: 2, duree: "20 min", titre: "Préparer une sortie avec l'IA",
    objectif: "Faire une demande complète avec les 4 ingrédients : quoi, pour qui, les détails, la forme.",
    taches: [
      "Écrivez : « Fais la liste de ce qu'il faut emporter pour un pique-nique de 6 personnes, en été. Présente la liste en 3 parties. »",
      "Lisez la liste : manque-t-il quelque chose ?",
      "Ajoutez un détail : « Une personne ne mange pas de viande. » Regardez ce qui change.",
      "Demandez : « Garde seulement les 10 choses les plus importantes. »",
      "Recopiez la liste dans Word et corrigez-la à votre idée.",
      "Enregistrez le document dans votre dossier de formation."
    ]
  },
  "ia-comparer": {
    app: "ia", niveau: 2, duree: "15 min", titre: "Comparer deux demandes",
    objectif: "Voir la différence entre une demande vague et une demande précise.",
    taches: [
      "Écrivez une demande vague : « Parle-moi des abeilles. »",
      "Regardez la réponse : est-elle longue ? Est-elle facile à lire ?",
      "Ouvrez une nouvelle conversation.",
      "Écrivez une demande précise : « Explique en 3 phrases simples pourquoi les abeilles sont utiles. »",
      "Comparez les deux réponses. Laquelle préférez-vous, et pourquoi ?",
      "Choisissez une information de la réponse et vérifiez-la sur un autre site."
    ]
  },
  "ia-image": {
    app: "ia", niveau: 2, duree: "20 min", titre: "Créer une image, puis la regarder de près",
    objectif: "Décrire une image à l'IA et repérer ses défauts. Votre formateur vous dira si votre outil peut créer des images.",
    taches: [
      "Imaginez une image simple : qui, où, avec quelles couleurs.",
      "Écrivez : « Crée l'image d'un chat orange qui lit un livre dans un jardin. »",
      "Regardez l'image de près : les pattes, le livre, l'arrière-plan. Trouvez-vous un défaut ?",
      "Demandez un seul changement, par exemple : « Mets une chaise verte. »",
      "Regardez ce qui a changé. Est-ce bien ce que vous vouliez ?",
      "Retenez : on n'utilise pas la photo d'une vraie personne sans son accord."
    ]
  }
};
