// Terminale NSI : récursivité, piles et files.
(function () {
  const { py, pyRange, somme, qcm, trouer, Tuple, ERREUR } = globalThis.Outils;
  const E = globalThis.EXOS;

  // ================= RÉCURSIVITÉ =================
  const REC = [
    { code: 'def somme(n):\n    if n == 0:\n        return 0\n    return n + somme(n - 1)', nom: 'somme', f: (n) => (n * (n + 1)) / 2, desc: '0 + 1 + … + n', arg: (rng) => rng.int(3, 7) },
    { code: 'def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)', nom: 'fact', f: (n) => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; }, desc: 'n! = 1 × 2 × … × n', arg: (rng) => rng.int(3, 6) },
    { code: 'def f(n):\n    if n <= 1:\n        return 0\n    return 1 + f(n // 2)', nom: 'f', f: (n) => { let c = 0; while (n > 1) { n = Math.floor(n / 2); c++; } return c; }, desc: 'le nombre de divisions par 2 pour arriver à 1', arg: (rng) => rng.int(10, 100) },
    { code: 'def puissance(x, n):\n    if n == 0:\n        return 1\n    return x * puissance(x, n - 1)', nom: 'puissance', f: (n, x) => x ** n, desc: 'x à la puissance n', arg: (rng) => rng.int(2, 5), x: true },
  ];
  E.push({
    id: 't-rec', theme: 'tnsi-rec', notion: 'Fonctions récursives', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      if (niv <= 2) {
        const R = rng.pick(REC);
        const n = R.arg(rng), x = rng.int(2, 3);
        const r = R.x ? R.f(n, x) : R.f(n);
        const appel = R.x ? R.nom + '(' + x + ', ' + n + ')' : R.nom + '(' + n + ')';
        const rm = R.x ? R.f(n - 1, x) : R.f(n - 1), rp = R.x ? R.f(n + 1, x) : R.f(n + 1);
        return {
          consigne: 'Que renvoie l’appel `' + appel + '` ?', code: R.code,
          choix: qcm({ texte: String(r) }, [
            { texte: String(rm), feedback: 'Va jusqu’au cas de base : c’est le résultat pour ' + (n - 1) + '.' },
            { texte: String(rp), feedback: 'Vérifie le cas de base.' },
            { texte: String(R.nom === 'fact' ? 0 : R.x ? x * n : n), feedback: 'Déroule les appels jusqu’au cas de base, puis remonte.' },
          ], rng),
          indice: 'Écris la suite des appels jusqu’au cas de base, puis remonte les résultats.',
          explication: 'La fonction calcule ' + R.desc + ' : ' + appel + ' = ' + r + '.',
        };
      }
      const forme = rng.pick(['ordre', 'erreur', 'appels']);
      const n = rng.int(3, 5);
      if (forme === 'ordre') {
        const apres = rng.chance(0.5);
        const code = 'def f(n):\n    if n > 0:\n' + (apres ? '        f(n - 1)\n        print(n)' : '        print(n)\n        f(n - 1)');
        const desc = pyRange(n, 0, -1), asc = pyRange(1, n + 1);
        return {
          consigne: 'Qu’affiche l’appel `f(' + n + ')` (un nombre par ligne) ?', code,
          choix: qcm({ texte: (apres ? asc : desc).join(' ') }, [
            { texte: (apres ? desc : asc).join(' '), feedback: apres ? 'Le print a lieu APRÈS l’appel récursif : les affichages se font en remontant.' : 'Le print a lieu AVANT l’appel récursif.' },
            { texte: (apres ? asc.concat([0]) : desc.concat([0])).join(' '), feedback: 'Pour n = 0, la condition `n > 0` est fausse : rien n’est affiché.' },
            { texte: String(n), feedback: 'La fonction s’appelle elle-même : il y a plusieurs affichages.' },
          ], rng),
          indice: 'Pour chaque appel, regarde si l’affichage se fait avant ou après l’appel suivant.',
          explication: apres ? 'f(' + n + ') appelle d’abord f(' + (n - 1) + ')… jusqu’à f(0) ; les print se font ensuite en remontant : ' + asc.join(', ') + '.' : 'Chaque appel affiche n puis appelle f(n − 1) : ' + desc.join(', ') + '.',
        };
      }
      if (forme === 'erreur') {
        return {
          consigne: 'Que se passe-t-il lors de l’appel `somme(' + n + ')` ?', code: 'def somme(n):\n    return n + somme(n - 1)',
          choix: qcm({ texte: 'Python s’arrête avec une erreur (trop d’appels récursifs)', code: false }, [
            { texte: 'la fonction renvoie ' + (n * (n + 1)) / 2, code: false, feedback: 'Il n’y a pas de cas de base : les appels ne s’arrêtent jamais.' },
            { texte: 'la fonction renvoie 0', code: false, feedback: 'Aucune ligne ne renvoie 0 : il manque le cas de base.' },
            { texte: 'le programme tourne indéfiniment sans erreur', code: false, feedback: 'Python limite le nombre d’appels imbriqués : il déclenche une RecursionError.' },
          ], rng),
          indice: 'Quand la fonction s’arrête-t-elle de s’appeler ?',
          explication: 'Sans cas de base, somme(' + n + ') appelle somme(' + (n - 1) + '), somme(' + (n - 2) + ')… sans fin : Python déclenche une `RecursionError`.',
        };
      }
      const m = rng.int(3, 6);
      const appels = (k) => (k <= 1 ? 1 : 1 + appels(k - 1) + appels(k - 2));
      const a = appels(m);
      return {
        consigne: 'Combien d’appels de la fonction fibo (en comptant le premier) l’appel `fibo(' + m + ')` provoque-t-il ?', code: 'def fibo(n):\n    if n <= 1:\n        return n\n    return fibo(n - 1) + fibo(n - 2)',
        choix: qcm({ texte: String(a) }, [
          { texte: String(m + 1), feedback: 'Chaque appel (sauf les cas de base) en provoque DEUX : le nombre d’appels augmente très vite.' },
          { texte: String(2 * m), feedback: 'Dessine l’arbre des appels.' },
          { texte: String(appels(m - 1)), feedback: 'C’est le nombre d’appels pour fibo(' + (m - 1) + ').' },
        ], rng),
        indice: 'Dessine l’arbre des appels : fibo(' + m + ') appelle fibo(' + (m - 1) + ') et fibo(' + (m - 2) + ')…',
        explication: 'Le nombre d’appels A(n) vérifie A(n) = 1 + A(n − 1) + A(n − 2) : A(' + m + ') = ' + a + '. Les mêmes valeurs sont recalculées de nombreuses fois.',
      };
    },
  });

  // ================= PILES ET FILES =================
  E.push({
    id: 't-piles', theme: 'tnsi-piles', notion: 'Piles et files', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const vals = rng.distincts(5, 1, 30);
      if (niv === 3) {
        const L = vals.slice(0, 4);
        const pile = rng.chance(0.5);
        const r = pile ? L.slice().reverse() : L.slice();
        return {
          consigne: 'Quelle est la valeur de res à la fin de l’exécution ?',
          code: 'L = ' + py(L) + '\nstructure = []\nfor x in L:\n    structure.append(x)\nres = []\nwhile len(structure) > 0:\n    res.append(structure.' + (pile ? 'pop()' : 'pop(0)') + ')',
          choix: qcm({ texte: py(r) }, [
            { texte: py(pile ? L : L.slice().reverse()), feedback: pile ? '`pop()` retire le DERNIER élément : la structure est une pile (dernier entré, premier sorti).' : '`pop(0)` retire le PREMIER élément : la structure est une file (premier entré, premier sorti).' },
            { texte: '[]', feedback: 'Les éléments retirés sont ajoutés à res.' },
            { texte: py(r.slice(0, 3)), feedback: 'La boucle continue tant que la structure n’est pas vide.' },
          ], rng),
          indice: pile ? 'Une pile : le dernier élément ajouté est le premier retiré.' : 'Une file : le premier élément ajouté est le premier retiré.',
          explication: pile ? 'Avec une pile, on récupère les éléments dans l’ordre inverse : c’est ainsi qu’on inverse une liste.' : 'Avec une file, les éléments ressortent dans le même ordre.',
        };
      }
      const file = niv === 2;
      const ops = [];
      let s = [], x = null;
      const nbOps = 5;
      let k = 0;
      for (let i = 0; i < nbOps; i++) {
        if (s.length > 1 && (i === nbOps - 1 || rng.chance(0.35))) { ops.push('retirer'); }
        else ops.push(vals[k++]);
      }
      if (!ops.includes('retirer')) ops[nbOps - 1] = 'retirer';
      const nom = file ? 'f' : 'p';
      const lignes = [nom + ' = []'];
      let faux = [];
      for (const o of ops) {
        if (o === 'retirer') { lignes.push('x = ' + nom + '.' + (file ? 'pop(0)' : 'pop()')); x = file ? s.shift() : s.pop(); }
        else { lignes.push(nom + '.append(' + o + ')'); s.push(o); }
      }
      // simulation avec la mauvaise discipline
      let s2 = [], x2 = null;
      for (const o of ops) { if (o === 'retirer') x2 = file ? s2.pop() : s2.shift(); else s2.push(o); }
      const T = (a, b) => py(new Tuple([a, b]));
      return {
        consigne: 'Quelle est la valeur du couple `(x, ' + nom + ')` à la fin de l’exécution ?', code: lignes.join('\n'),
        choix: qcm({ texte: T(x, s) }, [
          { texte: T(x2, s2), feedback: file ? '`pop(0)` retire le PREMIER élément de la liste : c’est le fonctionnement d’une file.' : '`pop()` retire le DERNIER élément ajouté : c’est le fonctionnement d’une pile.' },
          { texte: T(x, s.concat([x])), feedback: '`pop` retire l’élément de la structure.' },
          { texte: T(s[s.length - 1] === undefined ? 0 : s[s.length - 1], s), feedback: 'x est le dernier élément retiré.' },
        ], rng),
        indice: file ? 'Une file : premier entré, premier sorti (comme une file d’attente).' : 'Une pile : dernier entré, premier sorti (comme une pile d’assiettes).',
        explication: (file ? 'File : on retire au début, on ajoute à la fin.' : 'Pile : on ajoute et on retire au sommet (la fin de la liste).') + ' À la fin, x = ' + py(x) + ' et ' + nom + ' = ' + py(s) + '.',
      };
    },
  });

  // ================= CODES À TROUS (Terminale) =================
  const MOD = {
    somme: { th: 'tnsi-rec', consigne: 'Complète la fonction récursive qui renvoie 0 + 1 + … + n.',
      modele: 'def somme(n):\n    if n {{cb}} 0:\n        return {{base}}\n    return {{op}} somme({{arg}})',
      cases: { cb: { val: '==', alt: ['<='], leurres: ['='] }, base: { val: '0', leurres: ['1', 'None'] }, op: { val: 'n +', alt: ['n+'], leurres: ['n *', '1 +'] }, arg: { val: 'n - 1', alt: ['n-1'], leurres: ['n', 'n + 1'], erreurs: { 'n': 'somme(n) appellerait somme(n) : la récursion ne s’arrêterait jamais.' } } },
      expl: 'Cas de base : somme(0) = 0. Sinon somme(n) = n + somme(n − 1).' },
    fact: { th: 'tnsi-rec', consigne: 'Complète la fonction récursive qui renvoie n! = 1 × 2 × … × n.',
      modele: 'def fact(n):\n    if n == 0:\n        return {{base}}\n    return {{rec}}',
      cases: { base: { val: '1', leurres: ['0'], erreurs: { '0': 'Avec 0, tous les produits vaudraient 0 : 0! = 1.' } }, rec: { val: 'n * fact(n - 1)', alt: ['n*fact(n-1)', 'fact(n - 1) * n'], leurres: ['n * fact(n)', 'fact(n - 1)'] } },
      expl: 'Cas de base : 0! = 1. Sinon n! = n × (n − 1)!.' },
    longueur: { th: 'tnsi-rec', consigne: 'Complète la fonction récursive qui renvoie le nombre d’éléments de la liste L (sans utiliser len).',
      modele: 'def longueur(L):\n    if L == {{vide}}:\n        return {{base}}\n    return 1 + longueur({{reste}})',
      cases: { vide: { val: '[]', leurres: ['0', 'None'] }, base: { val: '0', leurres: ['1'] }, reste: { val: 'L[1:]', leurres: ['L', 'L[0]'], erreurs: { 'L': 'Il faut appeler la fonction sur une liste plus courte, sinon la récursion ne s’arrête pas.' } } },
      expl: 'Une liste vide a 0 élément ; sinon, la longueur vaut 1 + la longueur de la liste privée de son premier élément, `L[1:]`.' },
    inverser: { th: 'tnsi-piles', consigne: 'Complète la fonction qui renvoie la liste L à l’envers, en utilisant une pile.',
      modele: 'def inverser(L):\n    pile = []\n    for x in L:\n        pile.{{emp}}(x)\n    res = []\n    while len(pile) {{op}} 0:\n        res.append(pile.{{dep}})\n    return res',
      cases: { emp: { val: 'append', leurres: ['pop', 'remove'] }, op: { val: '>', alt: ['!='], leurres: ['==', '<'] }, dep: { val: 'pop()', leurres: ['pop(0)', 'append()'], erreurs: { 'pop(0)': '`pop(0)` retire le premier élément : on aurait une file, et la liste ne serait pas inversée.' } } },
      expl: 'On empile tous les éléments, puis on les dépile : le dernier entré sort le premier, la liste est inversée.' },
    parentheses: { th: 'tnsi-piles', consigne: 'Complète la fonction qui renvoie True si les parenthèses de la chaîne s sont bien équilibrées.',
      modele: 'def bien_parenthesee(s):\n    pile = []\n    for c in s:\n        if c == "(":\n            pile.{{emp}}(c)\n        elif c == ")":\n            if len(pile) == 0:\n                return {{r1}}\n            pile.{{dep}}()\n    return len(pile) {{op}} 0',
      cases: { emp: { val: 'append', leurres: ['pop'] }, r1: { val: 'False', leurres: ['True'] }, dep: { val: 'pop', leurres: ['append'] }, op: { val: '==', leurres: ['>', '!='] } },
      expl: 'Chaque « ( » est empilée, chaque « ) » dépile ; une « ) » sans « ( » à dépiler, ou une pile non vide à la fin, signifie que c’est mal parenthésé.' },
  };
  const parTheme = {};
  for (const [k, M] of Object.entries(MOD)) (parTheme[M.th] = parTheme[M.th] || []).push(k);
  for (const [th, cles] of Object.entries(parTheme)) {
    E.push({
      id: 't-trous-' + th, theme: th, notion: th === 'tnsi-rec' ? 'Écrire une fonction récursive' : 'Utiliser une pile', niveaux: [1, 2, 3], types: ['trous'],
      gen(rng, niv) {
        const M = MOD[rng.pick(cles)];
        const noms = Object.keys(M.cases);
        const t = trouer(M.modele, M.cases, noms, rng, niv === 1 ? 1 : niv === 2 ? 2 : Math.min(4, noms.length));
        return { consigne: M.consigne, code: t.code, trous: t.trous, indice: th === 'tnsi-rec' ? 'Une fonction récursive a un cas de base, et un appel sur un problème plus petit.' : 'Pile : `append` pour empiler, `pop()` pour dépiler le dernier élément.', explication: M.expl };
      },
    });
  }
})();
