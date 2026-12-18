// Thème : algorithmes (parcours, tris, dichotomie, glouton)
(function () {
  const { py, pyRange, somme, qcm, trouer, Tuple } = globalThis.Outils;
  const E = globalThis.EXOS;

  // ---------- Catalogue de fonctions « mystère » ----------
  const MYST = [
    { id: 'max', code: 'def mystere(L):\n    m = L[0]\n    for x in L:\n        if x > m:\n            m = x\n    return m', desc: 'la plus grande valeur de L', f: (L) => Math.max(...L) },
    { id: 'min', code: 'def mystere(L):\n    m = L[0]\n    for x in L:\n        if x < m:\n            m = x\n    return m', desc: 'la plus petite valeur de L', f: (L) => Math.min(...L) },
    { id: 'imax', code: 'def mystere(L):\n    k = 0\n    for i in range(len(L)):\n        if L[i] > L[k]:\n            k = i\n    return k', desc: 'l’indice de la plus grande valeur de L', f: (L) => L.indexOf(Math.max(...L)) },
    { id: 'imin', code: 'def mystere(L):\n    k = 0\n    for i in range(len(L)):\n        if L[i] < L[k]:\n            k = i\n    return k', desc: 'l’indice de la plus petite valeur de L', f: (L) => L.indexOf(Math.min(...L)) },
    { id: 'montees', code: 'def mystere(L):\n    c = 0\n    for i in range(1, len(L)):\n        if L[i] > L[i-1]:\n            c = c + 1\n    return c', desc: 'le nombre de fois où un élément est plus grand que celui qui le précède', f: (L) => pyRange(1, L.length).filter((i) => L[i] > L[i - 1]).length },
    { id: 'triee', code: 'def mystere(L):\n    for i in range(1, len(L)):\n        if L[i] < L[i-1]:\n            return False\n    return True', desc: 'True si L est triée dans l’ordre croissant, False sinon', f: (L) => pyRange(1, L.length).every((i) => L[i] >= L[i - 1]) },
    { id: 'negatif', code: 'def mystere(L):\n    for i in range(len(L)):\n        if L[i] < 0:\n            return i\n    return None', desc: 'l’indice du premier élément négatif de L, ou None s’il n’y en a pas', f: (L) => { const i = L.findIndex((x) => x < 0); return i < 0 ? null : i; } },
    { id: 'pairs', code: 'def mystere(L):\n    s = 0\n    for i in range(len(L)):\n        if i % 2 == 0:\n            s = s + L[i]\n    return s', desc: 'la somme des éléments d’indice pair de L', f: (L) => somme(L.filter((_, i) => i % 2 === 0)) },
  ];
  // descriptions trompeuses, proches de la bonne
  const PIEGES = {
    max: ['la plus petite valeur de L', 'l’indice de la plus grande valeur de L', 'le dernier élément de L'],
    min: ['la plus grande valeur de L', 'l’indice de la plus petite valeur de L', 'le premier élément de L'],
    imax: ['la plus grande valeur de L', 'l’indice de la plus petite valeur de L', 'la longueur de L'],
    imin: ['la plus petite valeur de L', 'l’indice de la plus grande valeur de L', 'l’indice du dernier élément de L'],
    montees: ['True si L est triée dans l’ordre croissant, False sinon', 'le nombre d’éléments de L plus grands que le premier', 'l’indice du plus grand élément de L'],
    triee: ['True si L contient au moins deux éléments dans l’ordre croissant', 'True si L est triée dans l’ordre décroissant, False sinon', 'True si les éléments de L sont tous égaux'],
    negatif: ['le premier élément négatif de L, ou None s’il n’y en a pas', 'le nombre d’éléments négatifs de L', 'l’indice du dernier élément négatif de L, ou None s’il n’y en a pas'],
    pairs: ['la somme des éléments pairs de L', 'la somme de tous les éléments de L', 'le nombre d’éléments d’indice pair de L'],
  };
  const FB_PIEGE = {
    'l’indice': 'Regarde ce qui est renvoyé : une valeur de la liste ou un indice ?',
  };

  function listePour(M, rng) {
    if (M.id === 'negatif') { const L = rng.distincts(6, 1, 30); if (rng.chance(0.8)) L[rng.int(1, 5)] *= -1; if (rng.chance(0.4)) L[rng.int(1, 5)] = -Math.abs(L[rng.int(1, 5)]) - 1; return L; }
    if (M.id === 'triee') { const L = rng.distincts(5, 1, 40).sort((a, b) => a - b); if (rng.chance(0.6)) { const i = rng.int(1, 4); [L[i], L[i - 1]] = [L[i - 1], L[i]]; } return L; }
    return rng.distincts(6, 1, 40);
  }

  E.push({
    id: 'a-mystere', theme: 'parcours', notion: 'Comprendre une fonction', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const M = rng.pick(MYST);
      if (niv === 2 || (niv === 3 && rng.chance(0.5))) {
        const leurres = PIEGES[M.id].map((d) => ({ texte: d, code: false, feedback: d.startsWith('l’indice') !== M.desc.startsWith('l’indice') ? FB_PIEGE['l’indice'] : 'Teste la fonction à la main sur une petite liste, par exemple [3, 7, 2].' }));
        return {
          consigne: 'L est une liste non vide de nombres. Que renvoie la fonction suivante ?', code: M.code,
          choix: qcm({ texte: M.desc, code: false }, leurres, rng),
          indice: 'Exécute la fonction à la main avec une petite liste, par exemple [3, 7, 2].',
          explication: 'Cette fonction renvoie ' + M.desc + '.',
        };
      }
      const L = listePour(M, rng);
      const r = M.f(L);
      const autres = MYST.filter((m) => m.id !== M.id).map((m) => m.f(L));
      const leurres = [];
      // valeur ↔ indice : l’erreur la plus fréquente
      if (typeof r === 'number' && L.includes(r) && M.id.length <= 3) leurres.push({ texte: String(L.indexOf(r)), feedback: 'La fonction renvoie une valeur de la liste, pas son indice.' });
      if (typeof r === 'number' && r >= 0 && r < L.length && M.id[0] === 'i') leurres.push({ texte: String(L[r]), feedback: 'La fonction renvoie un indice (k ou i), pas la valeur.' });
      if (typeof r === 'number' && M.id[0] === 'i') leurres.push({ texte: String(r + 1), feedback: 'Les indices commencent à 0.' });
      if (typeof r === 'number') leurres.push({ texte: String(r - 1), feedback: 'Reprends le parcours pas à pas.' });
      if (typeof r === 'boolean') leurres.push({ texte: py(!r), feedback: 'Compare chaque élément à son voisin de gauche.' }, { texte: 'None', feedback: 'La fonction renvoie toujours True ou False.' }, { texte: '0', feedback: 'La fonction renvoie un booléen.' });
      if (r === null) leurres.push({ texte: '-1', feedback: 'Regarde la dernière ligne : on renvoie None.' }, { texte: 'False', feedback: 'Regarde la dernière ligne : on renvoie None.' });
      autres.forEach((v) => leurres.push({ texte: py(v), feedback: 'Exécute la fonction pas à pas en notant les variables.' }));
      return {
        consigne: 'On considère la fonction ci-dessous. Que renvoie l’appel `mystere(' + py(L) + ')` ?', code: M.code,
        choix: qcm({ texte: py(r) }, leurres, rng),
        indice: 'Fais un tableau avec les valeurs des variables à chaque tour.',
        explication: 'La fonction renvoie ' + M.desc + ' : ici ' + py(r) + '.',
      };
    },
  });

  // ---------- Chasse aux bugs ----------
  const GEN_BUGS = {
    gen(rng, niv) {
      const quoi = rng.pick(this.variantes);
      if (quoi === 'max0') {
        const L = rng.distincts(3, 1, 15).map((x) => -x);
        return {
          consigne: 'Cette fonction doit renvoyer le maximum d’une liste. Que renvoie l’appel `maximum(' + py(L) + ')` ?',
          code: 'def maximum(T):\n    m = 0\n    for i in range(len(T)):\n        if T[i] > m:\n            m = T[i]\n    return m',
          choix: qcm({ texte: '0' }, [
            { texte: String(Math.max(...L)), feedback: 'C’est le résultat attendu, mais aucune valeur négative ne dépasse 0 : m n’est jamais modifié.' },
            { texte: String(Math.min(...L)), feedback: 'La condition `T[i] > m` n’est jamais vraie ici.' },
            { texte: String(L[0]), feedback: 'm vaut 0 au départ, pas T[0].' },
          ], rng),
          indice: 'Quelle est la valeur de départ de m ? Une valeur de la liste la dépasse-t-elle ?',
          explication: 'Bug : m est initialisé à 0. Si toutes les valeurs sont négatives, la fonction renvoie 0, qui n’est même pas dans la liste. Correction : `m = T[0]`.',
        };
      }
      if (quoi === 'else') {
        const L = rng.distincts(4, 1, 40), k = rng.int(1, 3);
        return {
          consigne: 'Cette fonction doit renvoyer l’indice de val dans L (ou -1). Que renvoie l’appel `recherche(' + py(L) + ', ' + L[k] + ')` ?',
          code: 'def recherche(L, val):\n    for i in range(len(L)):\n        if L[i] == val:\n            return i\n        else:\n            return -1',
          choix: qcm({ texte: '-1' }, [
            { texte: String(k), feedback: 'C’est le résultat attendu, mais au premier tour L[0] ≠ ' + L[k] + ' : le `else` renvoie -1 immédiatement.' },
            { texte: String(k + 1), feedback: 'La fonction s’arrête dès le premier tour.' },
            { texte: 'None', feedback: 'Le `else` exécute `return -1` dès le premier tour.' },
          ], rng),
          indice: 'Que se passe-t-il au tout premier tour de boucle ?',
          explication: 'Bug : le `return -1` est dans la boucle, la fonction s’arrête au premier élément différent de val. Correction : supprimer le `else` et placer `return -1` après la boucle.',
        };
      }
      if (quoi === 'triee') {
        let L; do { L = rng.distincts(4, 1, 20); } while (L[1] < L[0] || pyRange(1, 4).every((i) => L[i] >= L[i - 1]));
        return {
          consigne: 'Cette fonction doit dire si une liste est triée. Que renvoie l’appel `est_triee(' + py(L) + ')` ?',
          code: 'def est_triee(T):\n    for i in range(1, len(T)):\n        if T[i] < T[i-1]:\n            return False\n        else:\n            return True',
          choix: qcm({ texte: 'True' }, [
            { texte: 'False', feedback: 'C’est le résultat attendu, mais la fonction renvoie True dès la première comparaison (' + L[0] + ' < ' + L[1] + ').' },
            { texte: 'None', feedback: 'La fonction renvoie toujours au premier tour.' },
            { texte: 'une erreur', code: false, feedback: 'Il n’y a pas d’erreur d’exécution, seulement une erreur de logique.' },
          ], rng),
          indice: 'Combien de comparaisons la fonction fait-elle vraiment ?',
          explication: 'Bug : `else: return True` dans la boucle arrête la fonction après la première comparaison. Le `return True` doit être placé après la boucle.',
        };
      }
      // tri par sélection bogué (compare à L[i] au lieu de L[indice_mini])
      let L, faux, vrai;
      do {
        L = rng.distincts(rng.int(3, 4), 1, 9);
        faux = L.slice();
        for (let i = 0; i < faux.length - 1; i++) { let m = i; for (let j = i + 1; j < faux.length; j++) if (faux[j] < faux[i]) m = j; [faux[i], faux[m]] = [faux[m], faux[i]]; }
        vrai = L.slice().sort((a, b) => a - b);
      } while (py(faux) === py(vrai));
      return {
        consigne: 'Ce tri par sélection contient une erreur. Que devient la liste L après l’appel `tri_selection(L)` avec `L = ' + py(L) + '` ?',
        code: 'def tri_selection(L):\n    for i in range(len(L) - 1):\n        indice_mini = i\n        for j in range(i + 1, len(L)):\n            if L[j] < L[i]:\n                indice_mini = j\n        L[i], L[indice_mini] = L[indice_mini], L[i]',
        choix: qcm({ texte: py(faux) }, [
          { texte: py(vrai), feedback: 'C’est ce qu’on attend d’un tri, mais la comparaison `L[j] < L[i]` ne cherche pas le plus petit élément.' },
          { texte: py(L), feedback: 'Des échanges ont bien lieu.' },
          { texte: py(vrai.slice().reverse()), feedback: 'Exécute la fonction pas à pas.' },
        ], rng),
        indice: 'À quoi est comparé L[j] ? Est-ce le plus petit élément trouvé jusqu’ici ?',
        explication: 'Bug : on compare L[j] à L[i] au lieu de L[indice_mini] ; la fonction trouve le dernier élément plus petit que L[i], pas le plus petit. Correction : `if L[j] < L[indice_mini]:`.',
      };
    },
  };
  E.push(Object.assign({ id: 'a-bugs-parcours', theme: 'parcours', notion: 'Chasse aux bugs', niveaux: [2, 3], types: ['qcm'], variantes: ['max0', 'else', 'triee'] }, GEN_BUGS));
  E.push(Object.assign({ id: 'a-bugs-tris', theme: 'tris', notion: 'Chasse aux bugs', niveaux: [2, 3], types: ['qcm'], variantes: ['selection'] }, GEN_BUGS));

  // ---------- Tris à la main ----------
  function etatsSelection(L) {
    const c = L.slice(), et = [];
    for (let i = 0; i < c.length - 1; i++) { let m = i; for (let j = i + 1; j < c.length; j++) if (c[j] < c[m]) m = j; [c[i], c[m]] = [c[m], c[i]]; et.push(c.slice()); }
    return et;
  }
  function etatsInsertion(L) {
    const c = L.slice(), et = []; let dec = 0;
    for (let i = 1; i < c.length; i++) { const t = c[i]; let j = i; while (j > 0 && c[j - 1] > t) { c[j] = c[j - 1]; j--; dec++; } c[j] = t; et.push(c.slice()); }
    et.decalages = dec; return et;
  }
  E.push({
    id: 'a-tris', theme: 'tris', notion: 'Tris par sélection et par insertion', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      let L, S, I, essais = 0;
      do { L = rng.distincts(5, 1, 20); S = etatsSelection(L); I = etatsInsertion(L); essais++; }
      while (essais < 50 && (py(S[0]) === py(L) || py(I[0]) === py(L) || py(S[0]) === py(I[0]) || py(S[1]) === py(I[1])));
      const nomOrd = ['premier', 'deuxième', 'troisième', 'quatrième'];
      if (niv === 1) {
        const tri = rng.pick(['sélection', 'insertion']);
        const k = rng.int(1, 3);
        const A = tri === 'sélection' ? S : I, B = tri === 'sélection' ? I : S;
        const leurres = [
          { texte: py(B[k - 1]), feedback: 'C’est l’état obtenu avec le tri par ' + (tri === 'sélection' ? 'insertion' : 'sélection') + '.' },
          { texte: py(A[k]), feedback: 'C’est l’état après le passage suivant.' },
          { texte: py(k >= 2 ? A[k - 2] : L), feedback: 'C’est l’état avant ce passage.' },
          { texte: py(L.slice().sort((a, b) => a - b)), feedback: 'La liste n’est pas encore entièrement triée.' },
          { texte: py((() => { const c = A[k - 1].slice(); [c[k - 1], c[k]] = [c[k], c[k - 1]]; return c; })()), feedback: 'Refais ce passage en suivant exactement l’algorithme.' },
          { texte: py((() => { const c = A[k - 1].slice(); [c[0], c[1]] = [c[1], c[0]]; return c; })()), feedback: 'Les premiers éléments sont déjà rangés : vérifie l’ordre.' },
        ];
        return {
          consigne: 'On trie la liste `' + py(L) + '` avec le tri par ' + tri + '. Quel est l’état de la liste après le ' + nomOrd[k - 1] + ' passage dans la boucle principale ?',
          choix: qcm({ texte: py(A[k - 1]) }, leurres, rng),
          indice: tri === 'sélection' ? 'À chaque passage, on cherche le plus petit élément de la partie non triée et on l’échange avec le premier élément de cette partie.' : 'À chaque passage, on prend l’élément suivant et on l’insère à sa place parmi les éléments déjà triés (à gauche).',
          explication: 'États successifs (tri par ' + tri + ') : ' + A.map(py).join(' → ') + '.',
        };
      }
      if (niv === 2) {
        const k = rng.int(1, 2);
        const vraiTri = rng.pick(['sélection', 'insertion']);
        const etat = (vraiTri === 'sélection' ? S : I)[k - 1];
        const s = py(S[k - 1]) === py(etat), i = py(I[k - 1]) === py(etat);
        const bonne = s && i ? 'Les deux tris sont possibles' : s ? 'Le tri par sélection' : 'Le tri par insertion';
        return {
          consigne: 'Un élève trie la liste `' + py(L) + '`. Après le ' + nomOrd[k - 1] + ' passage, il obtient `' + py(etat) + '`. Quel tri a-t-il utilisé ?',
          choix: qcm({ texte: bonne, code: false }, [
            { texte: 'Le tri par sélection', code: false, feedback: 'Avec le tri par sélection, après ' + k + ' passage(s), on obtiendrait ' + py(S[k - 1]) + '.' },
            { texte: 'Le tri par insertion', code: false, feedback: 'Avec le tri par insertion, après ' + k + ' passage(s), on obtiendrait ' + py(I[k - 1]) + '.' },
            { texte: 'Les deux tris sont possibles', code: false, feedback: 'Compare l’état obtenu avec chacun des deux tris : ils diffèrent.' },
            { texte: 'Aucun des deux', code: false, feedback: 'L’un des deux tris donne exactement cet état.' },
          ], rng),
          indice: 'Après le passage k du tri par sélection, les k premiers éléments sont les k plus petits de toute la liste.',
          explication: 'Sélection : ' + S.slice(0, k).map(py).join(' → ') + '. Insertion : ' + I.slice(0, k).map(py).join(' → ') + '.',
        };
      }
      if (rng.chance(0.5)) {
        const d = I.decalages;
        return {
          consigne: 'Combien de décalages (instructions `L[j] = L[j-1]`) le tri par insertion effectue-t-il pour trier la liste `' + py(L) + '` ?',
          code: 'def tri_insertion(L):\n    for i in range(1, len(L)):\n        tmp = L[i]\n        j = i\n        while j > 0 and L[j-1] > tmp:\n            L[j] = L[j-1]\n            j = j - 1\n        L[j] = tmp',
          choix: qcm({ texte: String(d) }, [
            { texte: String(d + 1), feedback: 'Compte les décalages passage par passage.' },
            { texte: String(d - 1 >= 0 ? d - 1 : d + 2), feedback: 'Compte les décalages passage par passage.' },
            { texte: '10', feedback: '10 = 4 + 3 + 2 + 1 est le maximum, atteint pour une liste triée à l’envers.' },
            { texte: '4', feedback: 'Il y a 4 passages, mais chacun peut faire plusieurs décalages (ou aucun).' },
          ], rng),
          indice: 'À chaque passage, on décale vers la droite les éléments plus grands que tmp.',
          explication: 'États successifs : ' + I.map(py).join(' → ') + ', avec ' + d + ' décalages au total.',
        };
      }
      const N = rng.pick([5, 6, 8, 10, 20, 100]);
      const r = N * (N - 1) / 2;
      return {
        consigne: 'Combien de comparaisons le tri par sélection effectue-t-il pour trier une liste de ' + N + ' éléments ?',
        choix: qcm({ texte: String(r) }, [
          { texte: String(N * N), feedback: 'La boucle intérieure raccourcit à chaque passage : ' + (N - 1) + ' + ' + (N - 2) + ' + … + 1.' },
          { texte: String(N - 1), feedback: 'C’est le nombre de passages ; chaque passage fait plusieurs comparaisons.' },
          { texte: String(N * (N + 1) / 2), feedback: 'Le premier passage fait ' + (N - 1) + ' comparaisons, pas ' + N + '.' },
          { texte: String(N), feedback: 'Il faut plusieurs comparaisons par passage.' },
        ], rng),
        indice: 'Premier passage : ' + (N - 1) + ' comparaisons pour trouver le minimum, puis ' + (N - 2) + '…',
        explication: (N - 1) + ' + ' + (N - 2) + ' + … + 1 = ' + N + ' × ' + (N - 1) + ' / 2 = ' + r + ' comparaisons. Le coût est quadratique.',
      };
    },
  });

  // ---------- Recherche par dichotomie ----------
  function dicho(L, val, variante) {
    let d = 0, f = variante === 'finLen' ? L.length : L.length - 1, tours = 0;
    const milieux = [];
    while (d <= f && tours < 20) {
      tours++;
      const m = variante === 'haut' ? Math.ceil((d + f) / 2) : Math.floor((d + f) / 2);
      if (m >= L.length) break;
      milieux.push(m);
      if (L[m] === val) return { milieux, tours, res: m };
      if (val < L[m]) f = variante === 'sansUn' ? m : m - 1; else d = variante === 'sansUn' ? m : m + 1;
      if (variante === 'sansUn' && d === f && L[d] !== val) { milieux.push(d); tours++; break; }
    }
    return { milieux, tours, res: -1 };
  }
  E.push({
    id: 'a-dicho', theme: 'dicho', notion: 'Recherche par dichotomie', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const n = rng.int(9, 13);
      const L = rng.distincts(n, 1, 99).sort((a, b) => a - b);
      const present = rng.chance(0.7);
      let val = present ? rng.pick(L) : rng.int(1, 99);
      while (!present && L.includes(val)) val++;
      const R = dicho(L, val, 'ok');
      const code = 'def recherche_dichotomique(L, val):\n    debut = 0\n    fin = len(L) - 1\n    while debut <= fin:\n        milieu = (debut + fin) // 2\n        if L[milieu] == val:\n            return milieu\n        elif val < L[milieu]:\n            fin = milieu - 1\n        else:\n            debut = milieu + 1\n    return -1';
      const appel = 'recherche_dichotomique(L, ' + val + ')';
      if (niv === 1) {
        const leurres = ['haut', 'finLen', 'sansUn'].map((v) => ({ texte: py(dicho(L, val, v).milieux), feedback: v === 'haut' ? '`//` arrondit à l’entier inférieur : (0 + ' + (n - 1) + ') // 2 = ' + Math.floor((n - 1) / 2) + '.' : v === 'finLen' ? 'fin vaut `len(L) - 1` = ' + (n - 1) + ' au départ.' : 'On met à jour avec `milieu - 1` ou `milieu + 1` : le milieu déjà testé est exclu.' }));
        leurres.push({ texte: py(R.milieux.slice(0, -1).length ? R.milieux.slice(0, -1) : [0]), feedback: 'Va jusqu’au bout : la boucle continue tant que debut <= fin.' });
        leurres.push({ texte: py(R.milieux.map((m) => m + 1)), feedback: 'Les indices commencent à 0 : milieu est un indice.' });
        leurres.push({ texte: py(R.milieux.map((m) => L[m])), feedback: 'On demande les valeurs de milieu (des indices), pas les valeurs L[milieu].' });
        return {
          consigne: 'On exécute `' + appel + '` avec `L = ' + py(L) + '`. Quelles sont les valeurs successives de la variable milieu ?', code,
          choix: qcm({ texte: py(R.milieux) }, leurres, rng),
          indice: 'Au départ debut = 0 et fin = ' + (n - 1) + '. Note debut, fin et milieu à chaque tour.',
          explication: 'milieu prend les valeurs ' + R.milieux.join(', ') + (R.res >= 0 ? ' : on trouve ' + val + ' à l’indice ' + R.res + '.' : ' : la zone de recherche devient vide, la fonction renvoie -1.'),
        };
      }
      if (niv === 2) {
        const q = rng.pick(['tours', 'res']);
        if (q === 'tours') {
          return {
            consigne: 'On exécute `' + appel + '` avec `L = ' + py(L) + '`. Combien de tours de boucle sont effectués ?', code,
            choix: qcm({ texte: String(R.tours) }, [
              { texte: String(R.tours + 1), feedback: 'Compte précisément : milieu prend les valeurs ' + R.milieux.join(', ') + '.' },
              { texte: String(R.tours - 1 > 0 ? R.tours - 1 : R.tours + 2), feedback: 'Le tour où l’on trouve (ou non) la valeur compte aussi.' },
              { texte: String(present ? L.indexOf(val) + 1 : n), feedback: 'C’est ce que ferait une recherche séquentielle ; la dichotomie élimine la moitié à chaque tour.' },
            ], rng),
            indice: 'Note debut, fin et milieu à chaque tour.',
            explication: 'milieu prend les valeurs ' + R.milieux.join(', ') + ' : ' + R.tours + ' tour(s).',
          };
        }
        return {
          consigne: 'Que renvoie `' + appel + '` avec `L = ' + py(L) + '` ?', code,
          choix: qcm({ texte: String(R.res) }, [
            { texte: present ? String(R.res + 1) : String(n), feedback: present ? 'La fonction renvoie un indice, et les indices commencent à 0.' : 'Si la valeur est absente, la fonction renvoie -1.' },
            { texte: String(val), feedback: 'La fonction renvoie un indice, pas la valeur.' },
            { texte: present ? '-1' : 'None', feedback: present ? val + ' est bien dans la liste.' : 'Regarde la dernière ligne : `return -1`.' },
            { texte: String(R.milieux[0]), feedback: 'C’est le premier milieu testé.' },
          ], rng),
          indice: 'La valeur ' + val + ' est-elle dans la liste ?',
          explication: present ? val + ' est à l’indice ' + R.res + '.' : val + ' n’est pas dans L : la fonction renvoie -1.',
        };
      }
      const N = rng.pick([10, 50, 100, 200, 500, 1000, 4000, 1000000]);
      const t = Math.floor(Math.log2(N)) + 1;
      return {
        consigne: 'Une liste triée contient ' + N.toLocaleString('fr-FR') + ' valeurs. Combien de tours de boucle la recherche dichotomique fait-elle au maximum ?',
        choix: qcm({ texte: String(t) }, [
          { texte: String(t - 1), feedback: '2^' + (t - 1) + ' = ' + 2 ** (t - 1) + ' ≤ ' + N + ' : il faut un tour de plus.' },
          { texte: String(Math.ceil(N / 2)), feedback: 'La zone de recherche est divisée par 2 à chaque tour, pas réduite de 2.' },
          { texte: String(N), feedback: 'C’est le pire cas de la recherche séquentielle.' },
          { texte: String(t + 2), feedback: 'Compte le nombre de divisions par 2 nécessaires pour arriver à 1.' },
        ], rng),
        indice: 'Combien de fois peut-on diviser ' + N + ' par 2 avant d’arriver à 1 ?',
        explication: '2^' + (t - 1) + ' = ' + 2 ** (t - 1) + ' ≤ ' + N + ' < ' + 2 ** t + ' = 2^' + t + ' : au pire ' + t + ' tours. Le coût est logarithmique.',
      };
    },
  });

  // ---------- Algorithme glouton : rendu de monnaie ----------
  function glouton(pieces, m) {
    const res = [];
    for (const p of pieces) while (m >= p) { res.push(p); m -= p; }
    return res;
  }
  function optimal(pieces, m) {
    const best = [[]];
    for (let s = 1; s <= m; s++) {
      best[s] = null;
      for (const p of pieces) if (p <= s && best[s - p] && (!best[s] || best[s - p].length + 1 < best[s].length)) best[s] = best[s - p].concat([p]);
    }
    return best[m] ? best[m].sort((a, b) => b - a) : null;
  }
  const EUROS = [200, 100, 50, 20, 10, 5, 2, 1];
  const CODE_RENDU = 'def rendu_monnaie(pieces, montant):\n    res = []\n    for p in pieces:\n        while montant >= p:\n            res.append(p)\n            montant = montant - p\n    return res';
  E.push({
    id: 'a-glouton', theme: 'dicho', notion: 'Algorithme glouton', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      if (niv === 1) {
        const m = rng.int(11, 399);
        const r = glouton(EUROS, m);
        const sansDernier = r.slice(0, -1);
        const croissant = r.slice().reverse();
        // une décomposition correcte mais non gloutonne
        const DECOUPE = { 200: [100, 100], 100: [50, 50], 50: [20, 20, 10], 20: [10, 10], 10: [5, 5], 5: [2, 2, 1], 2: [1, 1] };
        const alt = r.slice(); const i = rng.int(0, alt.length - 1);
        if (DECOUPE[alt[i]]) alt.splice(i, 1, ...DECOUPE[alt[i]]);
        return {
          consigne: 'Avec les pièces et billets d’euros, que renvoie l’appel `rendu_monnaie(' + py(EUROS) + ', ' + m + ')` ?', code: CODE_RENDU,
          choix: qcm({ texte: py(r) }, [
            { texte: py(alt), feedback: 'Cette décomposition fait bien ' + m + ' €, mais l’algorithme prend toujours la plus grande valeur possible.' },
            { texte: py(croissant), feedback: 'Les pièces sont parcourues de la plus grande à la plus petite.' },
            { texte: py(sansDernier), feedback: 'Il faut rendre exactement ' + m + ' € : vérifie la somme.' },
            { texte: String(r.length), feedback: 'La fonction renvoie la liste des pièces, pas leur nombre.' },
          ], rng),
          indice: 'À chaque étape, prends la plus grande valeur qui ne dépasse pas la somme restante.',
          explication: m + ' = ' + r.join(' + ') + '.',
        };
      }
      if (niv === 2) {
        if (rng.chance(0.5)) {
          const sys = rng.pick([[1, 2, 5, 10], [1, 2, 5], [1, 5, 10, 20]]);
          const m = rng.int(6, 14);
          const r = glouton(sys, m);
          return {
            consigne: 'Attention, la liste des pièces est donnée dans l’ordre croissant. Que renvoie l’appel `rendu_monnaie(' + py(sys) + ', ' + m + ')` ?', code: CODE_RENDU,
            choix: qcm({ texte: py(r) }, [
              { texte: py(glouton(sys.slice().reverse(), m)), feedback: 'C’est le résultat avec la liste triée par ordre décroissant. Ici, on commence par la pièce de 1 !' },
              { texte: py([1]), feedback: 'Le `while` continue tant que le montant restant est supérieur ou égal à la pièce.' },
              { texte: '[]', feedback: 'La première pièce (1) peut être rendue : ' + m + ' >= 1.' },
            ], rng),
            indice: 'Quelle est la première pièce p de la boucle ? Combien de fois la boucle while tourne-t-elle avec elle ?',
            explication: 'Avec p = 1 en premier, la boucle while rend ' + m + ' pièces de 1 : le montant tombe à 0 avant d’arriver aux grosses pièces. Il faut trier les pièces par ordre décroissant.',
          };
        }
        const m = rng.int(11, 399);
        const n = glouton(EUROS, m).length;
        return {
          consigne: 'Combien de pièces et billets l’algorithme glouton rend-il pour ' + m + ' € avec le système `' + py(EUROS) + '` ?', code: CODE_RENDU,
          choix: qcm({ texte: String(n) }, [
            { texte: String(n + 1), feedback: 'Décompose ' + m + ' en prenant toujours la plus grande valeur possible.' },
            { texte: String(n - 1), feedback: 'Vérifie que la somme fait exactement ' + m + '.' },
            { texte: String(m), feedback: 'Ce serait avec uniquement des pièces de 1 €.' },
          ], rng),
          indice: 'Décompose la somme pas à pas.',
          explication: m + ' = ' + glouton(EUROS, m).join(' + ') + ' : ' + n + ' pièces et billets.',
        };
      }
      // niveau 3 : systèmes où le glouton n’est pas optimal
      const SYS = [[4, 3, 1], [30, 24, 12, 6, 3, 1], [6, 4, 1], [10, 7, 1], [5, 4, 1], [9, 6, 1]];
      let sys, m, g, o, essais = 0;
      do { sys = rng.pick(SYS); m = rng.int(6, 60); g = glouton(sys, m); o = optimal(sys, m); essais++; } while (o.length >= g.length && essais < 200);
      if (rng.chance(0.5)) {
        return {
          consigne: 'Que renvoie l’appel `rendu_monnaie(' + py(sys) + ', ' + m + ')` ?', code: CODE_RENDU,
          choix: qcm({ texte: py(g) }, [
            { texte: py(o), feedback: 'C’est la meilleure solution (' + o.length + ' pièces), mais l’algorithme glouton prend d’abord la plus grande pièce possible et ne revient jamais en arrière.' },
            { texte: py(g.slice(0, -1)), feedback: 'Vérifie que la somme fait exactement ' + m + '.' },
            { texte: py(g.slice().reverse()), feedback: 'Les pièces sont parcourues dans l’ordre de la liste.' },
          ], rng),
          indice: 'Applique la méthode : la plus grande pièce possible à chaque étape.',
          explication: 'Le glouton rend ' + py(g) + ' (' + g.length + ' pièces), alors que ' + py(o) + ' n’en utilise que ' + o.length + ' : ici, l’algorithme glouton n’est pas optimal.',
        };
      }
      return {
        consigne: 'Avec le système de pièces `' + py(sys) + '`, quel est le nombre MINIMAL de pièces pour rendre ' + m + ' ?',
        choix: qcm({ texte: String(o.length) }, [
          { texte: String(g.length), feedback: 'C’est ce que donne l’algorithme glouton (' + py(g) + '), mais on peut faire mieux.' },
          { texte: String(o.length + 1), feedback: 'Cherche une combinaison avec moins de pièces.' },
          { texte: String(o.length - 1 > 0 ? o.length - 1 : o.length + 2), feedback: 'Vérifie que ta combinaison fait bien ' + m + '.' },
        ], rng),
        indice: 'Le glouton donne ' + py(g) + '. Peux-tu faire mieux sans prendre la plus grande pièce d’abord ?',
        explication: py(o) + ' utilise ' + o.length + ' pièces, contre ' + g.length + ' pour le glouton ' + py(g) + '. Un algorithme glouton ne donne pas toujours la meilleure solution.',
      };
    },
  });

  // ---------- Compléter les algorithmes du cours ----------
  const MODELES = {
    minimum: {
      consigne: 'Complète la fonction pour qu’elle renvoie la plus petite valeur de T.', niv: 1,
      modele: 'def minimum(T):\n    mini = {{init}}\n    for i in range({{debut}}, {{fin}}):\n        if T[i] {{op}} mini:\n            mini = {{maj}}\n    return mini',
      cases: {
        init: { val: 'T[0]', leurres: ['0', 'T'], erreurs: { '0': 'Si toutes les valeurs sont positives, mini resterait à 0 : on part du premier élément `T[0]`.' } },
        debut: { val: '1', alt: ['0'], leurres: ['2'] },
        fin: { val: 'len(T)', leurres: ['len(T) - 1', 'len(T) + 1'], erreurs: { 'len(T)-1': 'Le dernier élément ne serait jamais examiné.', 'len(T)+1': 'L’indice len(T) n’existe pas : erreur.' } },
        op: { val: '<', alt: ['<='], leurres: ['>'] },
        maj: { val: 'T[i]', leurres: ['i'], erreurs: { 'i': 'mini mémorise une valeur, pas un indice.' } },
      },
      expl: 'On part de `T[0]` et on parcourt les indices 1 à len(T) − 1 ; dès qu’un élément est plus petit, il devient le nouveau mini.',
    },
    moyenne: {
      consigne: 'Complète la fonction pour qu’elle renvoie la moyenne des valeurs de T.', niv: 1,
      modele: 'def moyenne(T):\n    somme = {{init}}\n    for i in range({{fin}}):\n        somme = somme + {{elt}}\n    return somme {{op}} {{div}}',
      cases: {
        init: { val: '0', leurres: ['1', 'T[0]'] },
        fin: { val: 'len(T)', leurres: ['len(T) - 1'] },
        elt: { val: 'T[i]', leurres: ['i'], erreurs: { 'i': 'On additionne les valeurs `T[i]`, pas les indices.' } },
        op: { val: '/', leurres: ['//', '%'], erreurs: { '//': '`//` est la division entière : la moyenne serait arrondie.' } },
        div: { val: 'len(T)', leurres: ['i', 'len(T) + 1'] },
      },
      expl: 'On additionne toutes les valeurs puis on divise par le nombre de valeurs `len(T)`, avec `/`.',
    },
    recherche: {
      consigne: 'Complète la fonction pour qu’elle renvoie l’indice de val dans L, ou -1 si val est absente.', niv: 1,
      modele: 'def recherche(L, val):\n    for i in range({{fin}}):\n        if L[i] {{op}} val:\n            return {{ret}}\n    return {{abs}}',
      cases: {
        fin: { val: 'len(L)', leurres: ['len(L) - 1', 'L'] },
        op: { val: '==', leurres: ['=', '!='], erreurs: { '=': '`=` est l’affectation ; pour comparer on utilise `==`.' } },
        ret: { val: 'i', leurres: ['L[i]', 'True'], erreurs: { 'L[i]': 'On veut l’indice, pas la valeur (qui est val).' } },
        abs: { val: '-1', leurres: ['False', 'i', '0'], erreurs: { '0': '0 est un indice valide : on ne saurait pas distinguer « absent » de « trouvé au début ».' } },
      },
      expl: 'On renvoie i dès que `L[i] == val`. Le `return -1` est après la boucle : il n’est exécuté que si on a tout parcouru sans trouver.',
    },
    echange: {
      consigne: 'Complète la fonction pour qu’elle échange les éléments d’indices a et b de la liste L.', niv: 1,
      modele: 'def echange(L, a, b):\n    temp = {{t1}}\n    L[a] = {{t2}}\n    L[b] = {{t3}}',
      cases: {
        t1: { val: 'L[a]', leurres: ['a', 'L[b]'] },
        t2: { val: 'L[b]', leurres: ['b', 'temp'] },
        t3: { val: 'temp', leurres: ['L[a]'], erreurs: { 'L[a]': 'L[a] a déjà été remplacé par L[b] : sa valeur d’origine est sauvegardée dans temp.' } },
      },
      expl: 'On sauvegarde L[a] dans temp, on copie L[b] dans L[a], puis on met l’ancienne valeur (temp) dans L[b].',
    },
    selection: {
      consigne: 'Complète le tri par sélection.', niv: 2,
      modele: 'def tri_selection(L):\n    for i in range(len(L) - 1):\n        indice_mini = {{init}}\n        for j in range({{debut}}, len(L)):\n            if L[j] < {{comp}}:\n                indice_mini = {{maj}}\n        L[i], L[indice_mini] = L[indice_mini], L[i]',
      cases: {
        init: { val: 'i', leurres: ['0', 'L[i]'], erreurs: { '0': 'On cherche le minimum dans la partie non triée, qui commence à l’indice i.' } },
        debut: { val: 'i + 1', alt: ['i+1', 'i'], leurres: ['0', '1'], erreurs: { '0': 'Les éléments avant i sont déjà triés : on cherche à partir de i + 1.' } },
        comp: { val: 'L[indice_mini]', leurres: ['L[i]', 'indice_mini'], erreurs: { 'L[i]': 'C’est le bug classique : il faut comparer au plus petit trouvé jusqu’ici, `L[indice_mini]`.' } },
        maj: { val: 'j', leurres: ['L[j]', 'i'] },
      },
      expl: 'Pour chaque i, on cherche l’indice du plus petit élément entre i et la fin (en comparant à `L[indice_mini]`), puis on l’échange avec L[i].',
    },
    insertion: {
      consigne: 'Complète le tri par insertion.', niv: 2,
      modele: 'def tri_insertion(L):\n    for i in range({{debut}}, len(L)):\n        tmp = {{tmp}}\n        j = i\n        while j > {{zero}} and L[j-1] {{op}} tmp:\n            L[j] = {{dec}}\n            j = {{maj}}\n        L[j] = {{fin}}',
      cases: {
        debut: { val: '1', leurres: ['2', 'len(L)'], erreurs: { '2': 'En partant de 2, l’élément L[1] ne serait jamais inséré.' } },
        tmp: { val: 'L[i]', leurres: ['i', 'L[j]'] },
        zero: { val: '0', leurres: ['1', '-1'], erreurs: { '-1': 'Avec j > -1, on lirait L[-1] quand j vaut 0.' } },
        op: { val: '>', alt: ['>='], leurres: ['<', '=='], erreurs: { '<': 'On décale les éléments PLUS GRANDS que tmp vers la droite.', '==': 'On décale tous les éléments plus grands que tmp, pas seulement ceux qui lui sont égaux.' } },
        dec: { val: 'L[j-1]', alt: ['L[j - 1]'], leurres: ['L[j+1]', 'tmp'] },
        maj: { val: 'j - 1', alt: ['j-1'], leurres: ['j + 1', 'i - 1'] },
        fin: { val: 'tmp', leurres: ['L[i]', 'L[j-1]'], erreurs: { 'L[i]': 'L[i] a pu être écrasé par un décalage : la valeur à placer est sauvegardée dans tmp.' } },
      },
      expl: 'On sauvegarde L[i] dans tmp, on décale vers la droite les éléments plus grands que tmp, puis on place tmp dans le trou.',
    },
    dichotomie: {
      consigne: 'Complète la recherche par dichotomie (L est triée).', niv: 2,
      modele: 'def recherche_dichotomique(L, val):\n    debut = 0\n    fin = {{fin}}\n    while debut {{op}} fin:\n        milieu = (debut + fin) {{div}} 2\n        if L[milieu] == val:\n            return milieu\n        elif val < L[milieu]:\n            fin = {{maj1}}\n        else:\n            debut = {{maj2}}\n    return -1',
      cases: {
        fin: { val: 'len(L) - 1', alt: ['len(L)-1'], leurres: ['len(L)', '-1'], erreurs: { 'len(L)': 'Le dernier indice est len(L) − 1.' } },
        op: { val: '<=', leurres: ['<', '!='], erreurs: { '<': 'Quand debut == fin, il reste encore un élément à tester.' } },
        div: { val: '//', leurres: ['/', '%'], erreurs: { '/': '`/` donne un flottant, qui ne peut pas servir d’indice.' } },
        maj1: { val: 'milieu - 1', alt: ['milieu-1'], leurres: ['milieu', 'milieu + 1'], erreurs: { 'milieu': 'L[milieu] a déjà été testé : on peut l’exclure. Sans le −1, la boucle peut ne jamais s’arrêter.' } },
        maj2: { val: 'milieu + 1', alt: ['milieu+1'], leurres: ['milieu', 'milieu - 1'], erreurs: { 'milieu': 'Sans le +1, la boucle peut ne jamais s’arrêter.' } },
      },
      expl: 'On teste l’élément du milieu (division entière `//`), puis on garde la moitié utile en excluant le milieu déjà testé.',
    },
    glouton: {
      consigne: 'Complète l’algorithme glouton de rendu de monnaie (pieces est triée par ordre décroissant).', niv: 2,
      modele: 'def rendu_monnaie(pieces, montant):\n    res = {{init}}\n    for p in pieces:\n        while montant {{op}} p:\n            res.{{meth}}(p)\n            montant = {{maj}}\n    return res',
      cases: {
        init: { val: '[]', leurres: ['0', 'pieces'] },
        op: { val: '>=', leurres: ['>', '<='], erreurs: { '>': 'Si le montant restant est égal à p, on peut encore rendre p.' } },
        meth: { val: 'append', leurres: ['pop', 'remove'] },
        maj: { val: 'montant - p', alt: ['montant-p'], leurres: ['montant - 1', 'p - montant'] },
      },
      expl: 'Tant que la pièce p ne dépasse pas le montant restant, on la rend (append) et on la retire du montant.',
    },
  };
  function gabaritTrous(id, theme, notion, cles) {
    E.push({
      id, theme, notion, niveaux: [1, 2, 3], types: ['trous'],
      gen(rng, niv) {
        const M = MODELES[rng.pick(cles)];
        const noms = Object.keys(M.cases);
        const nb = niv === 1 ? (M.niv === 1 ? 2 : 1) : niv === 2 ? (M.niv === 1 ? 3 : 2) : Math.min(4, noms.length);
        const t = trouer(M.modele, M.cases, noms, rng, nb);
        return { consigne: M.consigne, code: t.code, trous: t.trous, indice: 'Relis l’algorithme du cours et repère le rôle de chaque variable.', explication: M.expl };
      },
    });
  }
  gabaritTrous('a-trous-parcours', 'parcours', 'Programmer les parcours du cours', ['minimum', 'moyenne', 'recherche']);
  gabaritTrous('a-trous-tris', 'tris', 'Programmer les tris', ['echange', 'selection', 'insertion']);
  gabaritTrous('a-trous-dicho', 'dicho', 'Recherche par dichotomie', ['dichotomie']);
  gabaritTrous('a-trous-glouton', 'dicho', 'Algorithme glouton', ['glouton']);

  // ---------- Compléter : variantes de parcours ----------
  const GEN_VARIANTES = {
    gen(rng, niv) {
      const quoi = rng.pick(this.variantes);
      let modele, cases, consigne, expl;
      if (quoi === 'occurrences') {
        consigne = 'Complète la fonction pour qu’elle renvoie le nombre de fois où val apparaît dans T.';
        modele = 'def nb_occurrences(T, val):\n    c = {{init}}\n    for i in range(len(T)):\n        if {{cond}}:\n            c = {{maj}}\n    return {{ret}}';
        cases = { init: { val: '0', leurres: ['1'] }, cond: { val: 'T[i] == val', alt: ['val == T[i]'], leurres: ['T[i] = val', 'i == val'], erreurs: { 'i==val': 'On compare la valeur T[i] à val, pas l’indice.' } }, maj: { val: 'c + 1', alt: ['1 + c'], leurres: ['c + val', 'i'] }, ret: { val: 'c', leurres: ['i', 'val'] } };
        expl = 'Le compteur c augmente de 1 à chaque fois que `T[i] == val`.';
      } else if (quoi === 'estTriee') {
        consigne = 'Complète la fonction pour qu’elle renvoie True si T est triée par ordre croissant, et s’arrête dès que deux éléments sont mal rangés.';
        modele = 'def est_triee(T):\n    for i in range({{debut}}, len(T)):\n        if T[i] {{op}} T[i-1]:\n            return {{r1}}\n    return {{r2}}';
        cases = { debut: { val: '1', leurres: ['0'], erreurs: { '0': 'Pour i = 0, on comparerait T[0] à T[-1], le dernier élément.' } }, op: { val: '<', leurres: ['>', '<='] }, r1: { val: 'False', leurres: ['True'] }, r2: { val: 'True', leurres: ['False'] } };
        expl = 'Dès qu’un élément est plus petit que son voisin de gauche, on renvoie False. Le `return True` est après la boucle.';
      } else {
        consigne = 'Complète ce tri par insertion pour qu’il trie la liste par ordre DÉCROISSANT.';
        modele = 'def tri_decroissant(L):\n    for i in range(1, len(L)):\n        tmp = L[i]\n        j = i\n        while j > 0 and L[j-1] {{op}} tmp:\n            L[j] = {{dec}}\n            j = j - 1\n        L[j] = {{fin}}';
        cases = { op: { val: '<', alt: ['<='], leurres: ['>', '>='], erreurs: { '>': 'Avec `>`, on obtient l’ordre croissant. Pour le décroissant, on décale les éléments plus petits.' } }, dec: { val: 'L[j-1]', alt: ['L[j - 1]'], leurres: ['L[j+1]', 'tmp'] }, fin: { val: 'tmp', leurres: ['L[i]'] } };
        expl = 'Une seule modification suffit : on décale les éléments plus PETITS que tmp (`L[j-1] < tmp`).';
      }
      const t = trouer(modele, cases, Object.keys(cases), rng, niv, quoi === 'decroissant' ? ['op'] : []);
      return { consigne, code: t.code, trous: t.trous, indice: 'Pars de l’algorithme du cours et repère ce qui doit changer.', explication: expl };
    },
  };
  E.push(Object.assign({ id: 'a-var-parcours', theme: 'parcours', notion: 'Adapter un parcours', niveaux: [1, 2, 3], types: ['trous'], variantes: ['occurrences', 'estTriee'] }, GEN_VARIANTES));
  E.push(Object.assign({ id: 'a-var-tris', theme: 'tris', notion: 'Adapter un tri', niveaux: [1, 2, 3], types: ['trous'], variantes: ['decroissant'] }, GEN_VARIANTES));
})();
