// Organisation du site : niveaux, classes et thèmes.
// Chaque classe a ses thèmes ; « synthese » mélange tous les thèmes de la classe.
// etiquettesSeules : pas d’exercice où l’élève écrit lui-même (les trous se remplissent avec des étiquettes).
// decimauxSouples : dans les QCM, pas de piège entre un entier et le décimal de même valeur (12 / 12.0).
// syntheseCachee : la synthèse n’apparaît pas dans le menu, mais reste utilisable avec un code de séance.
globalThis.NIVEAUX = [
  { id: 'seconde', nom: 'Seconde', sous: 'SNT', classes: [
    { id: 'snt', nom: 'Seconde SNT', etiquettesSeules: true, syntheseCachee: true, themes: [
      { id: 'snt-var', nom: 'Variables', desc: 'affectations, types, calculs' },
      { id: 'snt-cond', nom: 'Conditions', desc: 'if, elif, else' },
      { id: 'snt-boucles', nom: 'Boucles', desc: 'for, range, while' },
      { id: 'snt-fonctions', nom: 'Fonctions', desc: 'def, paramètres, return' },
    ] },
  ] },
  { id: 'premiere', nom: 'Première', sous: 'Spécialité maths ou ST2S', classes: [
    { id: 'spe', nom: 'Première spécialité maths', court: 'Spécialité maths', etiquettesSeules: true, syntheseCachee: true, decimauxSouples: true, themes: [
      { id: 'spe-suites', nom: 'Suites', desc: 'calcul de termes' },
      { id: 'spe-seuil', nom: 'Seuils et sommes', desc: 'boucle while, somme de termes' },
      { id: 'spe-listes', nom: 'Listes', desc: 'compréhension, append, parcours' },
      { id: 'spe-fonctions', nom: 'Fonctions', desc: 'images, taux de variation' },
      { id: 'spe-proba', nom: 'Simulations', desc: 'random, fréquences' },
    ] },
    { id: 'st2s', nom: 'Première ST2S', court: 'ST2S', etiquettesSeules: true, syntheseCachee: true, decimauxSouples: true, themes: [
      { id: 'st2s-bases', nom: 'Bases de Python', desc: 'variables, conditions, fonctions' },
      { id: 'st2s-evol', nom: 'Pourcentages', desc: 'évolutions, coefficients' },
      { id: 'st2s-suites', nom: 'Suites', desc: 'arithmétiques, géométriques' },
      { id: 'st2s-stats', nom: 'Listes et statistiques', desc: 'moyenne, maximum, effectifs' },
    ] },
  ] },
  { id: 'nsi', nom: 'NSI', sous: 'Première ou Terminale', classes: [
    { id: 'nsi1', nom: 'Première NSI', court: 'Première', themes: [
      { id: 'boucles', nom: 'Boucles', desc: 'for, range, while' },
      { id: 'listes', nom: 'Listes', desc: 'indices, méthodes, listes de listes' },
      { id: 'parcours', nom: 'Parcours', desc: 'minimum, moyenne, recherche' },
      { id: 'tris', nom: 'Tris', desc: 'sélection, insertion' },
      { id: 'dicho', nom: 'Dichotomie et glouton', desc: 'recherche dichotomique, rendu de monnaie' },
    ] },
    { id: 'nsi2', nom: 'Terminale NSI', court: 'Terminale', themes: [
      { id: 'tnsi-rec', nom: 'Récursivité', desc: 'cas de base, appels récursifs' },
      { id: 'tnsi-dict', nom: 'Dictionnaires', desc: 'clés, valeurs, parcours' },
      { id: 'tnsi-poo', nom: 'Programmation objet', desc: 'classes, attributs, méthodes' },
      { id: 'tnsi-piles', nom: 'Piles et files', desc: 'empiler, dépiler, enfiler' },
    ], note: 'D’autres thèmes de terminale arriveront au fil de l’année.' },
  ] },
];

// Accès rapide : classe par id, et nom de chaque thème
globalThis.CLASSES = {};
globalThis.NOMS_THEMES = { synthese: 'Synthèse' };
for (const n of globalThis.NIVEAUX) for (const c of n.classes) {
  c.niveau = n.id;
  globalThis.CLASSES[c.id] = c;
  for (const t of c.themes) globalThis.NOMS_THEMES[t.id] = t.nom;
}
// Un modèle d’exercice peut servir dans plusieurs thèmes (theme : chaîne ou liste).
globalThis.dansTheme = (g, t) => (Array.isArray(g.theme) ? g.theme.includes(t) : g.theme === t);
