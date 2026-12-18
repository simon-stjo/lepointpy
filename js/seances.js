// Codes de séance : chaque code fixe le thème, les notions, la difficulté et le nombre de questions.
// Toute la classe qui saisit le même code reçoit exactement la même série.
// Pour ajouter une séance : copier une ligne et changer le code (lettres et chiffres, en majuscules).
// classe : snt, spe, st2s, nsi1 ou nsi2 (voir niveaux.js). Sans classe : nsi1.
// mode : 'progression' pour une série pas à pas (si le thème en a une), sinon révision.
//   En pas à pas, le nombre de questions est fixé par la progression (nb est indiqué pour information).
// ids : liste des modèles d’exercices à utiliser (voir les fichiers exos-*.js). Sans ids : tout le thème.
globalThis.SEANCES = {
  // ===== SECONDE SNT =====
  SNT1: { classe: 'snt', mode: 'progression', titre: 'Variables et affectations', theme: 'snt-var', activite: 'mix', niveau: 1, nb: 7 },
  SNT2: { classe: 'snt', mode: 'progression', titre: 'Les conditions', theme: 'snt-cond', activite: 'mix', niveau: 1, nb: 8 },
  SNT3: { classe: 'snt', mode: 'progression', titre: 'Les boucles', theme: 'snt-boucles', activite: 'mix', niveau: 1, nb: 8 },
  SNT4: { classe: 'snt', mode: 'progression', titre: 'Les fonctions', theme: 'snt-fonctions', activite: 'mix', niveau: 1, nb: 8 },
  SNT5: { classe: 'snt', titre: 'Bilan Python', theme: 'synthese', activite: 'mix', niveau: 2, nb: 15 },
  // ===== PREMIÈRE SPÉCIALITÉ MATHS =====
  SPE1: { classe: 'spe', titre: 'Suites : calculer un terme', theme: 'spe-suites', activite: 'mix', niveau: 1, nb: 10 },
  SPE2: { classe: 'spe', titre: 'Seuils et sommes', theme: 'spe-seuil', activite: 'mix', niveau: 2, nb: 10 },
  SPE3: { classe: 'spe', titre: 'Les listes', theme: 'spe-listes', activite: 'mix', niveau: 2, nb: 10 },
  SPE4: { classe: 'spe', titre: 'Fonctions et taux de variation', theme: 'spe-fonctions', activite: 'mix', niveau: 2, nb: 10 },
  SPE5: { classe: 'spe', titre: 'Simulations', theme: 'spe-proba', activite: 'mix', niveau: 2, nb: 10 },
  SPE6: { classe: 'spe', titre: 'Bilan algorithmique', theme: 'synthese', activite: 'mix', niveau: 2, nb: 15 },
  // ===== PREMIÈRE ST2S =====
  ST2S1: { classe: 'st2s', titre: 'Bases de Python', theme: 'st2s-bases', activite: 'mix', niveau: 1, nb: 10 },
  ST2S2: { classe: 'st2s', titre: 'Pourcentages et évolutions', theme: 'st2s-evol', activite: 'mix', niveau: 1, nb: 10 },
  ST2S3: { classe: 'st2s', titre: 'Suites', theme: 'st2s-suites', activite: 'mix', niveau: 1, nb: 10 },
  ST2S4: { classe: 'st2s', titre: 'Listes et statistiques', theme: 'st2s-stats', activite: 'mix', niveau: 1, nb: 10 },
  ST2S5: { classe: 'st2s', titre: 'Bilan', theme: 'synthese', activite: 'mix', niveau: 2, nb: 15 },
  // ===== TERMINALE NSI =====
  TNSI1: { classe: 'nsi2', titre: 'Récursivité : premiers pas', theme: 'tnsi-rec', activite: 'mix', niveau: 1, nb: 10 },
  TNSI2: { classe: 'nsi2', titre: 'Récursivité : approfondir', theme: 'tnsi-rec', activite: 'mix', niveau: 3, nb: 10 },
  TNSI3: { classe: 'nsi2', titre: 'Dictionnaires', theme: 'tnsi-dict', activite: 'mix', niveau: 1, nb: 10 },
  TNSI4: { classe: 'nsi2', titre: 'Dictionnaires : approfondir', theme: 'tnsi-dict', activite: 'mix', niveau: 2, nb: 10 },
  TNSI5: { classe: 'nsi2', titre: 'Programmation objet : premiers pas', theme: 'tnsi-poo', activite: 'mix', niveau: 1, nb: 10 },
  TNSI6: { classe: 'nsi2', titre: 'Programmation objet : méthodes', theme: 'tnsi-poo', activite: 'mix', niveau: 2, nb: 10 },
  TNSI7: { classe: 'nsi2', titre: 'Piles et files', theme: 'tnsi-piles', activite: 'mix', niveau: 2, nb: 10 },
  TNSI8: { classe: 'nsi2', titre: 'Bilan terminale', theme: 'synthese', activite: 'mix', niveau: 2, nb: 15 },
  // ===== PREMIÈRE NSI =====
  // ----- Boucles -----
  BOUCLE1: { titre: 'Boucle for et range', theme: 'boucles', ids: ['b-range', 'b-tours', 'b-trous-range'], activite: 'mix', niveau: 1, nb: 10 },
  BOUCLE2: { titre: 'Accumuler dans une boucle', theme: 'boucles', ids: ['b-accu', 'b-trous-for', 'p-boucles'], activite: 'mix', niveau: 1, nb: 10 },
  BOUCLE3: { titre: 'La boucle while', theme: 'boucles', ids: ['b-while', 'b-trous-while', 'p-boucles'], activite: 'mix', niveau: 2, nb: 10 },
  BOUCLE4: { titre: 'Bilan boucles', theme: 'boucles', activite: 'mix', niveau: 2, nb: 10 },
  BOUCLE5: { titre: 'Boucles : pour aller plus loin', theme: 'boucles', activite: 'mix', niveau: 3, nb: 10 },
  // ----- Listes -----
  LISTE1: { titre: 'Tuples et listes : indices', theme: 'listes', ids: ['l-types', 'l-index', 'l-trous-index'], activite: 'mix', niveau: 1, nb: 10 },
  LISTE2: { titre: 'Modifier une liste, méthodes', theme: 'listes', ids: ['l-modif', 'l-methodes', 'l-append'], activite: 'qcm', niveau: 1, nb: 10 },
  LISTE3: { titre: 'Parcourir une liste', theme: 'listes', ids: ['l-trous-parcours', 'l-append', 'p-listes'], activite: 'mix', niveau: 2, nb: 10 },
  LISTE4: { titre: 'Indices négatifs et tranches', theme: 'listes', ids: ['l-index', 'l-trous-index'], activite: 'mix', niveau: 2, nb: 10 },
  LISTE5: { titre: 'Listes de listes', theme: 'listes', ids: ['l-2d', 'l-trous-2d'], activite: 'mix', niveau: 2, nb: 10 },
  LISTE6: { titre: 'Listes en compréhension', theme: 'listes', ids: ['l-compr', 'l-append'], activite: 'qcm', niveau: 2, nb: 10 },
  LISTE7: { titre: 'Bilan listes (type DS)', theme: 'listes', activite: 'qcm', niveau: 2, nb: 15 },
  // ----- Parcours -----
  PARCOURS1: { titre: 'Minimum, moyenne, recherche', theme: 'parcours', activite: 'mix', niveau: 1, nb: 10 },
  PARCOURS2: { titre: 'Comprendre et adapter un parcours', theme: 'parcours', activite: 'mix', niveau: 2, nb: 10 },
  PARCOURS3: { titre: 'Chasse aux bugs', theme: 'parcours', ids: ['a-bugs-parcours', 'a-mystere'], activite: 'qcm', niveau: 3, nb: 10 },
  // ----- Tris -----
  TRI1: { titre: 'Les tris à la main', theme: 'tris', ids: ['a-tris'], activite: 'qcm', niveau: 1, nb: 10 },
  TRI2: { titre: 'Programmer les tris', theme: 'tris', ids: ['a-trous-tris', 'a-var-tris', 'p-tris'], activite: 'mix', niveau: 2, nb: 10 },
  TRI3: { titre: 'Bilan tris', theme: 'tris', activite: 'mix', niveau: 3, nb: 10 },
  // ----- Dichotomie et glouton -----
  DICHO1: { titre: 'Recherche par dichotomie', theme: 'dicho', ids: ['a-dicho', 'a-trous-dicho'], activite: 'mix', niveau: 1, nb: 10 },
  GLOUTON1: { titre: 'Rendu de monnaie', theme: 'dicho', ids: ['a-glouton', 'a-trous-glouton'], activite: 'mix', niveau: 1, nb: 10 },
  DICHO2: { titre: 'Bilan dichotomie et glouton', theme: 'dicho', activite: 'mix', niveau: 3, nb: 10 },
  // ----- Synthèse -----
  SYNTHESE1: { titre: 'Révisions : toutes les notions', theme: 'synthese', activite: 'mix', niveau: 2, nb: 15 },
  SYNTHESE2: { titre: 'Révisions : niveau expert', theme: 'synthese', activite: 'mix', niveau: 3, nb: 15 },
};
