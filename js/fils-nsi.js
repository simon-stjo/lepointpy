// Fils rouges de Première NSI : boucles, listes, parcours, tris, dichotomie et glouton.
(function () {
  const { py, Tuple, Flottant } = globalThis.Outils;
  const F = globalThis.FILS;
  const fl = (x) => py(new Flottant(x));
  const T2 = (a, b) => py(new Tuple([a, b]));
  const somme = (L) => L.reduce((a, b) => a + b, 0);

  // =====================================================================
  //                               BOUCLES
  // =====================================================================
  F['boucles'] = [
    F['snt-boucles'][2], // la table de multiplication
    { titre: 'Les diviseurs d’un nombre', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const n = rng.pick([12, 18, 20, 24, 28, 30, 36]), p = rng.pick([13, 17, 19, 23, 29]), q = rng.pick([15, 21, 25, 27, 33]);
      const D = (x) => Array.from({ length: x }, (_, i) => i + 1).filter((d) => x % d === 0);
      const f = 'def diviseurs(n):\n    L = []\n    for d in range(1, n + 1):\n        if n % d == 0:\n            L.append(d)\n    return L';
      return [
        P('Lire', 1, 'Conditions dans une boucle', 'Que vaut l’expression `' + n + ' % 4 == 0` ?', '', n % 4 === 0 ? 'True' : 'False', [[n % 4 === 0 ? 'False' : 'True', n + ' % 4 vaut ' + (n % 4) + '.'], [String(n % 4), '`==` compare : le résultat est un booléen.']], n + ' % 4 = ' + (n % 4) + '.'),
        P('Prédire', 1, 'Conditions dans une boucle', 'Que renvoie l’appel `diviseurs(' + n + ')` ?', f, py(D(n)), [[py(D(n).slice(0, -1)), 'range(1, n + 1) va jusqu’à n : n est un diviseur de lui-même.'], [py(D(n).slice(1)), '1 divise tous les nombres.'], [String(D(n).length), 'La fonction renvoie la liste des diviseurs.']], 'Les diviseurs de ' + n + ' : ' + py(D(n)) + '.'),
        T(1, 'Conditions dans une boucle', 'Complète : d est un diviseur de n quand le reste de la division est nul.', f.replace('if n % d == 0', 'if n {{op}} d {{cmp}} 0'), { op: { val: '%', leurres: ['//', '/'] }, cmp: { val: '==', leurres: ['=', '!='] } }, 'd divise n quand `n % d == 0`.'),
        P('Prédire', 2, 'Compter dans une boucle', 'Que renvoie `nb_diviseurs(' + q + ')` ?', 'def nb_diviseurs(n):\n    c = 0\n    for d in range(1, n + 1):\n        if n % d == 0:\n            c = c + 1\n    return c', D(q).length, [[somme(D(q)), 'c compte les diviseurs, il ne les additionne pas.'], [D(q).length - 1, 'n est aussi un diviseur de lui-même.']], 'Diviseurs de ' + q + ' : ' + D(q).join(', ') + '.'),
        T(2, 'Compter dans une boucle', 'Complète la fonction qui renvoie True si n est premier (exactement deux diviseurs).', 'def est_premier(n):\n    c = 0\n    for d in range(1, {{fin}}):\n        if n % d == 0:\n            c = {{inc}}\n    return c {{cmp}} 2', { fin: { val: 'n + 1', alt: ['n+1'], leurres: ['n'] }, inc: { val: 'c + 1', alt: ['c+1'], leurres: ['c + d'] }, cmp: { val: '==', leurres: ['>=', '='] } }, 'Un nombre premier a exactement deux diviseurs : 1 et lui-même.'),
        P('Prédire', 2, 'Compter dans une boucle', 'Que renvoie `est_premier(' + p + ')` ?', 'def est_premier(n):\n    c = 0\n    for d in range(1, n + 1):\n        if n % d == 0:\n            c = c + 1\n    return c == 2', 'True', [['False', p + ' n’a que deux diviseurs : 1 et ' + p + '.'], ['2', 'La fonction renvoie le résultat de `c == 2`.']], p + ' est premier.'),
        R(3, 'Conditions dans une boucle', 'la fonction renvoie la liste des diviseurs de n', 'def diviseurs(n):', [[1, 'L = []'], [1, 'for d in range(1, n + 1):'], [2, 'if n % d == 0:'], [3, 'L.append(d)'], [1, 'return L']], [[2, 'if d % n == 0:', 'On cherche si d divise n : `n % d`.']], 'On teste chaque d de 1 à n.'),
        P('Corriger', 3, 'La fonction range', 'Un élève a écrit `range(1, n)`. Que renvoie `diviseurs(' + n + ')` ?', f.replace('range(1, n + 1)', 'range(1, n)'), py(D(n).slice(0, -1)), [[py(D(n)), 'range(1, n) s’arrête à n − 1 : n n’est pas testé.'], [py(D(n).slice(1)), '1 est bien testé.']], 'Il manque ' + n + ' : il faut `range(1, n + 1)`.'),
      ];
    } },
    { titre: 'Les puissances de 2', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const n = rng.int(4, 8), N = rng.int(50, 1000);
      let k = 0; while (2 ** k <= N) k++;
      return [
        P('Prédire', 1, 'Accumuler dans une boucle', 'Quelle est la valeur de p à la fin ?', 'p = 1\nfor i in range(' + n + '):\n    p = p * 2', 2 ** n, [[2 * n, 'On multiplie par 2 à chaque tour.'], [2 ** (n - 1), 'range(' + n + ') fait ' + n + ' tours.'], [2 ** (n + 1), 'La boucle fait ' + n + ' tours.']], '2^' + n + ' = ' + 2 ** n + '.'),
        P('Prédire', 1, 'Listes et boucles', 'Quelle est la valeur de L ?', 'L = []\np = 1\nfor i in range(5):\n    L.append(p)\n    p = p * 2', py([1, 2, 4, 8, 16]), [[py([2, 4, 8, 16, 32]), 'p est ajouté AVANT d’être doublé.'], [py([1, 2, 4, 8]), 'La boucle fait 5 tours.']], 'On ajoute 1, 2, 4, 8, 16.'),
        T(1, 'Accumuler dans une boucle', 'Complète pour calculer 2 puissance n.', 'def puissance2(n):\n    p = {{init}}\n    for i in range(n):\n        p = {{maj}}\n    return p', { init: { val: '1', leurres: ['0', '2'] }, maj: { val: 'p * 2', alt: ['2 * p', 'p*2'], leurres: ['p + 2', 'p ** 2'] } }, 'On part de 1 et on multiplie n fois par 2.'),
        P('Prédire', 2, 'La boucle while', 'Que renvoie `plus_petit(' + N + ')` ?', 'def plus_petit(N):\n    k = 0\n    while 2**k <= N:\n        k = k + 1\n    return k', k, [[k - 1, '2^' + (k - 1) + ' = ' + 2 ** (k - 1) + ' ne dépasse pas ' + N + '.'], [2 ** k, 'La fonction renvoie l’exposant k.']], 'Le plus petit k tel que 2^k > ' + N + ' est ' + k + ' (2^' + k + ' = ' + 2 ** k + ').'),
        T(2, 'La boucle while', 'Complète la condition : on cherche le plus petit k tel que 2^k > N.', 'def plus_petit(N):\n    k = 0\n    while 2**k {{op}} N:\n        k = {{inc}}\n    return k', { op: { val: '<=', leurres: ['>', '<'] }, inc: { val: 'k + 1', alt: ['k+1'], leurres: ['k * 2'] } }, 'On continue tant que 2^k ≤ N.'),
        R(2, 'La boucle while', 'la fonction renvoie le nombre de bits pour écrire N en binaire', 'def nb_bits(N):', [[1, 'k = 0'], [1, 'while 2**k <= N:'], [2, 'k = k + 1'], [1, 'return k']], [[2, 'return k', 'Le return doit être après la boucle.']], 'Le nombre de bits est le plus petit k tel que 2^k > N.'),
        P('Corriger', 3, 'La boucle while', 'Un élève a écrit `while 2**k < N`. Que renvoie son appel `plus_petit(' + 2 ** (k - 1) + ')` ?', 'def plus_petit(N):\n    k = 0\n    while 2**k < N:\n        k = k + 1\n    return k', k - 1, [[k, 'Avec `<`, la boucle s’arrête quand 2^k = N : il manque un tour.'], [2 ** (k - 1), 'La fonction renvoie l’exposant.']], 'Pour N = 2^' + (k - 1) + ', `<` s’arrête trop tôt : il faut `<=`.'),
      ];
    } },
  ];

  // =====================================================================
  //                               LISTES
  // =====================================================================
  F['listes'] = [
    { titre: 'Une playlist', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.shuffle(['rap', 'jazz', 'rock', 'pop', 'électro', 'reggae', 'funk']).slice(0, 5);
      const k = rng.int(1, 3), nv = rng.pick(['soul', 'blues', 'disco']);
      const code = 'playlist = ' + py(L);
      const L2 = L.concat([nv]); const L3 = L2.slice(); const x = L3.splice(1, 1)[0];
      return [
        P('Lire', 1, 'Indices', 'Que vaut `playlist[' + k + ']` ?', code, py(L[k]), [[py(L[k - 1]), 'Les indices commencent à 0.'], [py(L[k + 1]), 'Compte à partir de 0.'], [k, 'On demande l’élément.']], 'playlist[' + k + '] = ' + py(L[k]) + '.'),
        P('Lire', 1, 'Indices', 'Que vaut `playlist[-1]` ?', code, py(L[4]), [[py(L[0]), '-1 désigne le dernier élément.'], ['une erreur', 'Les indices négatifs sont autorisés.', false]], 'playlist[-1] est le dernier élément : ' + py(L[4]) + '.'),
        T(1, 'Méthodes des listes', 'Complète pour ajouter ' + py(nv) + ' à la fin de la playlist.', code + '\nplaylist.{{m}}(' + py(nv) + ')', { m: { val: 'append', leurres: ['pop', 'remove'] } }, '`append` ajoute à la fin.'),
        P('Prédire', 2, 'Méthodes des listes', 'Que vaut le couple `(x, playlist)` à la fin ?', code + '\nplaylist.append(' + py(nv) + ')\nx = playlist.pop(1)', T2(x, L3), [[T2(L2[L2.length - 1], L2.slice(0, -1)), '`pop(1)` retire l’élément d’indice 1, pas le dernier.'], [T2(1, L3), '`pop` renvoie l’élément retiré.'], [T2(x, L2), '`pop` retire l’élément de la liste.']], 'pop(1) retire et renvoie ' + py(x) + '.'),
        T(2, 'Parcourir une liste', 'Complète pour afficher chaque morceau avec son numéro (1, 2, 3…).', code + '\nfor i in range({{fin}}):\n    print(i {{op}} 1, playlist[{{idx}}])', { fin: { val: 'len(playlist)', leurres: ['len(playlist) - 1', 'playlist'] }, op: { val: '+', leurres: ['-'] }, idx: { val: 'i', leurres: ['i + 1'] } }, 'i parcourt les indices ; le numéro affiché est i + 1.'),
        R(2, 'Parcourir une liste', 'la fonction renvoie True si le genre g est dans la playlist', 'def contient(playlist, g):', [[1, 'for x in playlist:'], [2, 'if x == g:'], [3, 'return True'], [1, 'return False']], [[2, 'return False', 'Dans la boucle, la fonction s’arrêterait au premier élément.']], 'On parcourt ; on renvoie True dès qu’on trouve, False après la boucle.'),
        P('Corriger', 3, 'Indices', 'Que se passe-t-il avec `playlist[len(playlist)]` ?', code, ['Python affiche une erreur (IndexError)', false], [[py(L[4]), 'Le dernier indice est len(playlist) − 1 = 4.'], ['None', 'Python déclenche une erreur.']], 'Les indices vont de 0 à 4 : l’indice 5 n’existe pas.'),
      ];
    } },
    { titre: 'Une grille de jeu', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const v = rng.distincts(9, 1, 30); const M = [v.slice(0, 3), v.slice(3, 6), v.slice(6, 9)];
      const i = rng.int(1, 2), j = rng.int(0, 2), c = rng.int(0, 2);
      const code = 'M = [ ' + M.map(py).join(',\n      ') + ' ]';
      return [
        P('Lire', 1, 'Listes de listes', 'Que vaut `M[' + i + ']` ?', code, py(M[i]), [[py(M.map((l) => l[i])), 'M[' + i + '] est une ligne, pas une colonne.'], [py(M[i - 1]), 'Les indices commencent à 0.']], 'M[' + i + '] est la ligne d’indice ' + i + '.'),
        P('Lire', 1, 'Listes de listes', 'Que vaut `M[' + i + '][' + j + ']` ?', code, M[i][j], [[M[j][i], 'Ligne d’abord, colonne ensuite.'], [M[i - 1][j], 'M[0] est la première ligne.']], 'Ligne ' + i + ', colonne ' + j + ' : ' + M[i][j] + '.'),
        T(1, 'Listes de listes', 'Complète pour remplacer par 0 l’élément ligne ' + i + ', colonne ' + j + '.', code + '\nM[{{l}}][{{c}}] = 0', { l: { val: String(i), leurres: [String(j === i ? (i + 1) % 3 : j)] }, c: { val: String(j), leurres: [String(i === j ? (j + 1) % 3 : i)] } }, 'M[ligne][colonne].'),
        P('Prédire', 2, 'Parcourir une liste de listes', 'Quelle est la valeur de s ?', code + '\ns = 0\nfor ligne in M:\n    s = s + ligne[' + c + ']', somme(M.map((l) => l[c])), [[somme(M[c]), 'ligne[' + c + '] prend l’élément d’indice ' + c + ' de chaque ligne : c’est une colonne.'], [somme(v), 'On n’additionne qu’un élément par ligne.']], 'Somme de la colonne ' + c + ' : ' + M.map((l) => l[c]).join(' + ') + '.'),
        T(2, 'Parcourir une liste de listes', 'Complète pour calculer la somme de tous les éléments.', code + '\ns = 0\nfor i in range({{a}}):\n    for j in range({{b}}):\n        s = s + {{e}}', { a: { val: 'len(M)', leurres: ['len(M[i])'] }, b: { val: 'len(M[i])', alt: ['len(M[0])'], leurres: ['len(M)'] }, e: { val: 'M[i][j]', leurres: ['M[j][i]', 'M[i]'] } }, 'Deux boucles : lignes puis colonnes.'),
        R(3, 'Parcourir une liste de listes', 'la fonction renvoie le maximum d’un tableau', 'def maximum(M):', [[1, 'm = M[0][0]'], [1, 'for ligne in M:'], [2, 'for x in ligne:'], [3, 'if x > m:'], [4, 'm = x'], [1, 'return m']], [[1, 'm = M[0]', 'M[0] est une ligne entière.']], 'Deux boucles imbriquées, en gardant la plus grande valeur.'),
        P('Corriger', 3, 'Listes de listes', 'Que vaut `len(M)` pour ce tableau de 3 lignes et 3 colonnes ?', code, 3, [[9, 'len compte les lignes (les éléments de M).'], [2, 'C’est le dernier indice.']], 'M contient 3 lignes.'),
      ];
    } },
    { titre: 'Des notes en compréhension', gen(rng) {
      const { P, T, R } = kitFils(rng);
      let N, s; do { N = rng.liste(6, 5, 19); s = rng.int(10, 14); } while (N.filter((x) => x >= s).length < 2 || N.filter((x) => x < s).length < 2 || !N.some((x) => x === s));
      const code = 'notes = ' + py(N);
      const sup = N.filter((x) => x >= s);
      return [
        P('Prédire', 1, 'Listes en compréhension', 'Quelle est la valeur de L ?', code + '\nL = [n + 1 for n in notes]', py(N.map((x) => x + 1)), [[py(N), 'Chaque note est augmentée de 1.'], [py(N.map((x) => x + 1).slice(1)), 'Toutes les notes sont transformées.']], 'Chaque note + 1.'),
        P('Prédire', 1, 'Listes en compréhension', 'Quelle est la valeur de bonnes ?', code + '\nbonnes = [n for n in notes if n >= ' + s + ']', py(sup), [[py(N.filter((x) => x < s)), 'On garde celles qui vérifient la condition.'], [py(N.filter((x) => x > s)), '`>=` inclut ' + s + '.'], [py(N), 'Le `if` filtre.']], 'Notes ≥ ' + s + '.'),
        T(1, 'Listes en compréhension', 'Complète pour doubler chaque note.', code + '\nL = [{{e}} for n in {{seq}}]', { e: { val: '2 * n', alt: ['n * 2', '2*n'], leurres: ['n ** 2', 'notes * 2'] }, seq: { val: 'notes', leurres: ['n', 'L'] } }, '[2 * n for n in notes].'),
        P('Prédire', 2, 'Listes en compréhension', 'Que vaut `len(bonnes)` ?', code + '\nbonnes = [n for n in notes if n >= ' + s + ']', sup.length, [[N.length, 'bonnes ne contient que les notes ≥ ' + s + '.'], [somme(sup), 'len compte, il n’additionne pas.']], 'bonnes contient ' + sup.length + ' notes.'),
        T(2, 'Listes en compréhension', 'Complète pour garder les notes inférieures à 10.', code + '\nfaibles = [n for n in notes {{kw}} n {{op}} 10]', { kw: { val: 'if', leurres: ['for', 'while'] }, op: { val: '<', leurres: ['<=', '>'] } }, '[n for n in notes if n < 10].'),
        R(2, 'Construire une liste', 'la fonction renvoie la liste des notes supérieures ou égales à s (sans compréhension)', 'def filtre(notes, s):', [[1, 'res = []'], [1, 'for n in notes:'], [2, 'if n >= s:'], [3, 'res.append(n)'], [1, 'return res']], [[3, 'res = res + n', 'On ajoute un élément avec `append`.']], 'Version avec boucle de la liste en compréhension.'),
        P('Corriger', 3, 'Listes en compréhension', 'Quelle est la valeur de L ?', code + '\nL = [i for i in range(len(notes)) if notes[i] >= ' + s + ']', py(N.map((x, i) => (x >= s ? i : -1)).filter((i) => i >= 0)), [[py(sup), 'On garde les INDICES i, pas les notes.'], [py(N.map((x, i) => i)), 'Seuls les indices des notes ≥ ' + s + ' sont gardés.'], [py(N.map((x, i) => (x >= s ? i + 1 : -1)).filter((i) => i >= 0)), 'Les indices commencent à 0.']], 'L contient les positions des notes ≥ ' + s + '.'),
      ];
    } },
  ];

  // =====================================================================
  //                               PARCOURS
  // =====================================================================
  F['parcours'] = [
    { titre: 'Le relevé de températures', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.distincts(6, 1, 30).map((x) => x - 8), mx = Math.max(...L), im = L.indexOf(mx);
      const neg = rng.distincts(3, 2, 15).map((x) => -x);
      const code = 'T = ' + py(L);
      const fm = 'def maximum(T):\n    m = T[0]\n    for i in range(1, len(T)):\n        if T[i] > m:\n            m = T[i]\n    return m';
      return [
        P('Prédire', 1, 'Recherche du maximum', 'Que renvoie `maximum(T)` ?', code + '\n\n' + fm, mx, [[im, 'La fonction renvoie la valeur, pas l’indice.'], [Math.min(...L), '`T[i] > m` garde la plus grande valeur.'], [L[5], 'm n’est modifié que pour une valeur plus grande.']], 'Le maximum est ' + mx + '.'),
        P('Prédire', 2, 'Recherche du maximum', 'Que renvoie `indice_max(T)` ?', code + '\n\ndef indice_max(T):\n    k = 0\n    for i in range(len(T)):\n        if T[i] > T[k]:\n            k = i\n    return k', im, [[mx, 'La fonction renvoie l’indice k.'], [im + 1, 'Les indices commencent à 0.']], 'Le maximum ' + mx + ' est à l’indice ' + im + '.'),
        T(1, 'Recherche du maximum', 'Complète la fonction maximum.', 'def maximum(T):\n    m = {{init}}\n    for i in range(1, len(T)):\n        if T[i] {{op}} m:\n            m = {{maj}}\n    return m', { init: { val: 'T[0]', leurres: ['0'] }, op: { val: '>', leurres: ['<'] }, maj: { val: 'T[i]', leurres: ['i'] } }, 'On part de T[0] et on garde la plus grande valeur.'),
        T(2, 'Recherche du maximum', 'Complète la fonction qui renvoie l’indice du maximum.', 'def indice_max(T):\n    k = {{init}}\n    for i in range(len(T)):\n        if T[i] > {{cmp}}:\n            k = {{maj}}\n    return k', { init: { val: '0', leurres: ['T[0]'] }, cmp: { val: 'T[k]', leurres: ['k'] }, maj: { val: 'i', leurres: ['T[i]'] } }, 'k est un indice ; on compare T[i] à T[k].'),
        R(2, 'Recherche du maximum', 'la fonction renvoie le maximum de T', 'def maximum(T):', [[1, 'm = T[0]'], [1, 'for x in T:'], [2, 'if x > m:'], [3, 'm = x'], [1, 'return m']], [[3, 'm = m + x', 'On remplace m par x.']], 'Initialisation à T[0], puis comparaison.'),
        P('Corriger', 3, 'Recherche du maximum', 'Un élève a écrit `m = 0`. Que renvoie son `maximum(' + py(neg) + ')` ?', fm.replace('m = T[0]', 'm = 0'), 0, [[Math.max(...neg), 'C’est le bon maximum, mais aucune valeur ne dépasse 0.'], [neg[0], 'm part de 0.']], 'Avec des valeurs négatives, la fonction renvoie 0 : il faut m = T[0].'),
      ];
    } },
    { titre: 'Chercher un nom', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.shuffle(['Ali', 'Léa', 'Tom', 'Inès', 'Hugo', 'Zoé', 'Noah']).slice(0, 5);
      const k = rng.int(1, 4), abs = 'Sami';
      const f = 'def recherche(L, nom):\n    for i in range(len(L)):\n        if L[i] == nom:\n            return i\n    return -1';
      const code = 'eleves = ' + py(L);
      return [
        P('Prédire', 1, 'Recherche séquentielle', 'Que renvoie `recherche(eleves, ' + py(L[k]) + ')` ?', code + '\n\n' + f, k, [[k + 1, 'Les indices commencent à 0.'], [py(L[k]), 'La fonction renvoie l’indice.'], [-1, L[k] + ' est dans la liste.']], py(L[k]) + ' est à l’indice ' + k + '.'),
        P('Prédire', 1, 'Recherche séquentielle', 'Que renvoie `recherche(eleves, ' + py(abs) + ')` ?', code + '\n\n' + f, -1, [['None', 'La dernière ligne renvoie -1.'], [5, 'Quand le nom est absent, la fonction renvoie -1.']], abs + ' est absent : -1.'),
        T(1, 'Recherche séquentielle', 'Complète la fonction.', 'def recherche(L, nom):\n    for i in range(len(L)):\n        if L[i] {{op}} nom:\n            return {{r}}\n    return {{abs}}', { op: { val: '==', leurres: ['='] }, r: { val: 'i', leurres: ['L[i]'] }, abs: { val: '-1', leurres: ['0', 'False'] } }, 'On renvoie l’indice dès qu’on trouve ; -1 sinon.'),
        P('Prédire', 2, 'Recherche séquentielle', 'Combien de comparaisons `L[i] == nom` sont faites pour chercher ' + py(L[k]) + ' ?', code + '\n\n' + f, k + 1, [[k, 'L’élément d’indice ' + k + ' est aussi comparé.'], [5, 'On s’arrête dès qu’on trouve.']], 'Comparaisons aux indices 0 à ' + k + ' : ' + (k + 1) + '.'),
        T(2, 'Recherche séquentielle', 'Complète : la fonction renvoie True si le nom est présent.', 'def est_present(L, nom):\n    for x in {{seq}}:\n        if x == nom:\n            return {{r1}}\n    return {{r2}}', { seq: { val: 'L', leurres: ['len(L)'] }, r1: { val: 'True', leurres: ['False'] }, r2: { val: 'False', leurres: ['True'] } }, 'True dès qu’on trouve, False après la boucle.'),
        R(2, 'Recherche séquentielle', 'la fonction renvoie l’indice du nom, ou -1', 'def recherche(L, nom):', [[1, 'for i in range(len(L)):'], [2, 'if L[i] == nom:'], [3, 'return i'], [1, 'return -1']], [[2, 'return -1', 'Dans la boucle, la recherche s’arrêterait au premier élément.']], 'Le return -1 est après la boucle.'),
        P('Corriger', 3, 'Recherche séquentielle', 'Un élève a ajouté un else. Que renvoie `recherche(eleves, ' + py(L[k]) + ')` ?', code + '\n\ndef recherche(L, nom):\n    for i in range(len(L)):\n        if L[i] == nom:\n            return i\n        else:\n            return -1', -1, [[k, 'Au premier tour, L[0] ≠ ' + py(L[k]) + ' : le else renvoie -1 aussitôt.'], ['None', 'Le else renvoie -1.']], 'Le return -1 doit être après la boucle, sans else.'),
      ];
    } },
    { titre: 'Moyenne et comptages', gen(rng) {
      const { P, T, R } = kitFils(rng);
      let L; do { L = rng.liste(6, 2, 9); } while (somme(L) % 6);
      const v = rng.pick(L), occ = L.filter((x) => x === v).length;
      const tri = L.slice().sort((a, b) => a - b), pasTri = L.slice();
      const code = 'L = ' + py(L);
      const et = 'def est_triee(T):\n    for i in range(1, len(T)):\n        if T[i] < T[i-1]:\n            return False\n    return True';
      return [
        P('Prédire', 1, 'Moyenne', 'Que renvoie `moyenne(L)` ?', code + '\n\ndef moyenne(T):\n    s = 0\n    for x in T:\n        s = s + x\n    return s / len(T)', fl(somme(L) / 6), [[String(somme(L)), 'On divise par le nombre de valeurs.'], [String(somme(L) / 6), '`/` donne un flottant.']], somme(L) + ' / 6 = ' + fl(somme(L) / 6) + '.'),
        P('Prédire', 1, 'Compter des occurrences', 'Que renvoie `nb_occ(L, ' + v + ')` ?', code + '\n\ndef nb_occ(T, v):\n    c = 0\n    for x in T:\n        if x == v:\n            c = c + 1\n    return c', occ, [[occ * v, 'c compte, il n’additionne pas.'], [L.indexOf(v), 'La fonction compte les occurrences.']], v + ' apparaît ' + occ + ' fois.'),
        T(1, 'Compter des occurrences', 'Complète la fonction.', 'def nb_occ(T, v):\n    c = {{init}}\n    for x in T:\n        if x {{op}} v:\n            c = {{inc}}\n    return c', { init: { val: '0', leurres: ['1'] }, op: { val: '==', leurres: ['='] }, inc: { val: 'c + 1', alt: ['c+1'], leurres: ['c + x'] } }, 'Compteur qui augmente de 1 quand x == v.'),
        P('Prédire', 2, 'Vérifier un tri', 'Que renvoie `est_triee(' + py(tri) + ')` ?', et, 'True', [['False', 'Chaque élément est supérieur ou égal au précédent.'], ['None', 'La fonction renvoie toujours un booléen.']], 'La liste est dans l’ordre croissant.'),
        T(2, 'Vérifier un tri', 'Complète la fonction est_triee.', 'def est_triee(T):\n    for i in range({{deb}}, len(T)):\n        if T[i] {{op}} T[i-1]:\n            return {{r}}\n    return True', { deb: { val: '1', leurres: ['0'] }, op: { val: '<', leurres: ['>'] }, r: { val: 'False', leurres: ['True'] } }, 'Dès qu’un élément est plus petit que le précédent, ce n’est pas trié.'),
        R(2, 'Vérifier un tri', 'la fonction renvoie True si T est triée', 'def est_triee(T):', [[1, 'for i in range(1, len(T)):'], [2, 'if T[i] < T[i-1]:'], [3, 'return False'], [1, 'return True']], [[2, 'return True', 'Dans la boucle, la fonction s’arrêterait après une comparaison.']], 'Le return True est après la boucle.'),
        P('Corriger', 3, 'Vérifier un tri', 'Un élève a mis `return True` dans un else. Que renvoie `est_triee([1, 5, 3])` ?', 'def est_triee(T):\n    for i in range(1, len(T)):\n        if T[i] < T[i-1]:\n            return False\n        else:\n            return True', 'True', [['False', 'Au premier tour, 5 ≥ 1 : le else renvoie True tout de suite.'], ['None', 'La fonction renvoie au premier tour.'], ['une erreur', 'Le code s’exécute sans erreur.', false]], 'Une seule comparaison est faite : il faut placer return True après la boucle.'),
      ];
    } },
  ];

  // =====================================================================
  //                                 TRIS
  // =====================================================================
  const etatsSel = (L) => { const c = L.slice(), e = []; for (let i = 0; i < c.length - 1; i++) { let m = i; for (let j = i + 1; j < c.length; j++) if (c[j] < c[m]) m = j; [c[i], c[m]] = [c[m], c[i]]; e.push(c.slice()); } return e; };
  const etatsIns = (L) => { const c = L.slice(), e = []; for (let i = 1; i < c.length; i++) { const t = c[i]; let j = i; while (j > 0 && c[j - 1] > t) { c[j] = c[j - 1]; j--; } c[j] = t; e.push(c.slice()); } return e; };
  const listeTri = (rng) => { let L; do { L = rng.distincts(5, 1, 20); } while (py(etatsSel(L)[0]) === py(L) || py(etatsIns(L)[0]) === py(L) || py(etatsSel(L)[1]) === py(etatsIns(L)[1]) || py(etatsSel(L)[0]) === py(etatsIns(L)[0]) || py(etatsIns(L)[0]) === py(etatsIns(L)[1])); return L; };
  const SEL = 'def tri_selection(L):\n    for i in range(len(L) - 1):\n        indice_mini = i\n        for j in range(i + 1, len(L)):\n            if L[j] < L[indice_mini]:\n                indice_mini = j\n        L[i], L[indice_mini] = L[indice_mini], L[i]';
  const INS = 'def tri_insertion(L):\n    for i in range(1, len(L)):\n        tmp = L[i]\n        j = i\n        while j > 0 and L[j-1] > tmp:\n            L[j] = L[j-1]\n            j = j - 1\n        L[j] = tmp';
  F['tris'] = [
    { titre: 'Le tri par sélection', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = listeTri(rng), S = etatsSel(L), m = L.indexOf(Math.min(...L));
      let faux; { const c = L.slice(); for (let i = 0; i < c.length - 1; i++) { let k = i; for (let j = i + 1; j < c.length; j++) if (c[j] < c[i]) k = j; [c[i], c[k]] = [c[k], c[i]]; } faux = c; }
      return [
        P('Lire', 1, 'Tri par sélection', 'Au premier passage, le tri par sélection cherche le plus petit élément de `' + py(L) + '`. À quel indice est-il ?', '', m, [[Math.min(...L), 'On demande l’indice, pas la valeur.'], [0, 'L’élément d’indice 0 vaut ' + L[0] + '.']], 'Le minimum ' + Math.min(...L) + ' est à l’indice ' + m + '.'),
        P('Prédire', 1, 'Tri par sélection', 'Quel est l’état de la liste `' + py(L) + '` après le premier passage ?', SEL, py(S[0]), [[py(etatsIns(L)[0]), 'C’est le tri par insertion.'], [py(S[1]), 'C’est après le deuxième passage.'], [py(L.slice().sort((a, b) => a - b)), 'Un seul passage a eu lieu.'], [py(L), 'Le premier passage fait un échange.'], [py(S[2]), 'Un seul passage a eu lieu.']], 'On échange ' + L[0] + ' et le minimum ' + Math.min(...L) + ' : ' + py(S[0]) + '.'),
        T(1, 'Tri par sélection', 'Complète la recherche de l’indice du minimum.', SEL.replace('indice_mini = i\n', 'indice_mini = {{init}}\n').replace('range(i + 1, len(L))', 'range({{deb}}, len(L))'), { init: { val: 'i', leurres: ['0'] }, deb: { val: 'i + 1', alt: ['i+1', 'i'], leurres: ['0'] } }, 'On cherche le minimum entre i et la fin.'),
        P('Prédire', 2, 'Tri par sélection', 'Quel est l’état après le deuxième passage ?', SEL, py(S[1]), [[py(S[0]), 'C’est après le premier passage.'], [py(etatsIns(L)[1]), 'C’est le tri par insertion.'], [py(S[2]), 'C’est après le troisième passage.'], [py(L), 'Deux passages ont eu lieu.']], 'États : ' + S.slice(0, 2).map(py).join(' → ') + '.'),
        T(2, 'Tri par sélection', 'Complète la comparaison et l’échange.', SEL.replace('if L[j] < L[indice_mini]:', 'if L[j] < {{cmp}}:').replace('indice_mini = j', 'indice_mini = {{maj}}'), { cmp: { val: 'L[indice_mini]', leurres: ['L[i]', 'indice_mini'] }, maj: { val: 'j', leurres: ['L[j]'] } }, 'On compare au plus petit trouvé : L[indice_mini].'),
        R(3, 'Tri par sélection', 'la fonction trie L par sélection', 'def tri_selection(L):', [[1, 'for i in range(len(L) - 1):'], [2, 'indice_mini = i'], [2, 'for j in range(i + 1, len(L)):'], [3, 'if L[j] < L[indice_mini]:'], [4, 'indice_mini = j'], [2, 'L[i], L[indice_mini] = L[indice_mini], L[i]']], [[3, 'if L[j] < L[i]:', 'Il faut comparer à L[indice_mini].']], 'Chercher le minimum, puis échanger.'),
        P('Corriger', 3, 'Tri par sélection', 'Ce tri compare à `L[i]` au lieu de `L[indice_mini]`. Que devient `' + py(L) + '` ?', SEL.replace('if L[j] < L[indice_mini]:', 'if L[j] < L[i]:'), py(faux), [[py(L.slice().sort((a, b) => a - b)), py(faux) === py(L.slice().sort((a, b) => a - b)) ? 'Ici le résultat tombe juste par chance.' : 'C’est le résultat attendu, mais la comparaison ne cherche pas le minimum.'], [py(L), 'Des échanges ont lieu.'], [py(L.slice().sort((a, b) => b - a)), 'Exécute le code pas à pas.'], [py(S[0]), 'Tous les passages sont faits.']], 'Le bug donne ' + py(faux) + '.'),
      ];
    } },
    { titre: 'Le tri par insertion', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = listeTri(rng), I = etatsIns(L);
      let d = 0; { const c = L.slice(); for (let i = 1; i < c.length; i++) { const t = c[i]; let j = i; while (j > 0 && c[j - 1] > t) { c[j] = c[j - 1]; j--; d++; } c[j] = t; } }
      return [
        P('Prédire', 1, 'Tri par insertion', 'Quel est l’état de la liste `' + py(L) + '` après le premier passage du tri par insertion ?', INS, py(I[0]), [[py(etatsSel(L)[0]), 'C’est le tri par sélection.'], [py(I[1]), 'C’est après le deuxième passage.'], [py(L), 'Le premier passage insère L[1] à sa place.'], [py(I[2]), 'Un seul passage a eu lieu.'], [py([I[0][1], I[0][0]].concat(I[0].slice(2))), 'Après le premier passage, les deux premiers éléments sont rangés dans l’ordre croissant.']], 'On insère ' + L[1] + ' parmi les éléments déjà triés : ' + py(I[0]) + '.'),
        P('Prédire', 2, 'Tri par insertion', 'Et après le deuxième passage ?', INS, py(I[1]), [[py(I[0]), 'C’est après le premier.'], [py(etatsSel(L)[1]), 'C’est le tri par sélection.'], [py(I[2]), 'C’est après le troisième passage.'], [py(L), 'Deux passages ont eu lieu.']], 'États : ' + I.slice(0, 2).map(py).join(' → ') + '.'),
        T(1, 'Tri par insertion', 'Complète la sauvegarde et la condition de décalage.', INS.replace('tmp = L[i]', 'tmp = {{tmp}}').replace('L[j-1] > tmp', 'L[j-1] {{op}} tmp'), { tmp: { val: 'L[i]', leurres: ['i'] }, op: { val: '>', leurres: ['<'] } }, 'On décale les éléments plus grands que tmp.'),
        P('Prédire', 2, 'Tri par insertion', 'Combien de décalages (`L[j] = L[j-1]`) pour trier `' + py(L) + '` ?', INS, d, [[d + 1, 'Compte passage par passage.'], [10, '10 est le maximum (liste triée à l’envers).'], [4, 'Il y a 4 passages, mais chacun peut faire plusieurs décalages.']], 'États : ' + I.map(py).join(' → ') + ', ' + d + ' décalages.'),
        T(2, 'Tri par insertion', 'Complète le décalage et l’insertion.', INS.replace('L[j] = L[j-1]', 'L[j] = {{dec}}').replace('j = j - 1', 'j = {{maj}}').replace('        L[j] = tmp', '        L[j] = {{fin}}'), { dec: { val: 'L[j-1]', alt: ['L[j - 1]'], leurres: ['tmp'] }, maj: { val: 'j - 1', alt: ['j-1'], leurres: ['j + 1'] }, fin: { val: 'tmp', leurres: ['L[i]'] } }, 'On décale vers la droite, puis on place tmp.'),
        R(3, 'Tri par insertion', 'la fonction trie L par insertion', 'def tri_insertion(L):', [[1, 'for i in range(1, len(L)):'], [2, 'tmp = L[i]', 1], [2, 'j = i', 1], [2, 'while j > 0 and L[j-1] > tmp:'], [3, 'L[j] = L[j-1]'], [3, 'j = j - 1'], [2, 'L[j] = tmp']], [[2, 'L[i] = tmp', 'tmp est placé dans le trou d’indice j.']], 'Sauvegarde, décalages, insertion.'),
        P('Corriger', 3, 'Tri par insertion', 'Sans `j > 0`, que se passe-t-il quand on insère le plus petit élément ?', '', ['on compare avec L[-1], le dernier élément : le résultat peut être faux', false], [['rien, le tri fonctionne pareil', 'Quand j vaut 0, L[j-1] est L[-1].', false], ['Python affiche une erreur', 'L[-1] existe : pas d’erreur, mais un comportement faux.', false]], '`j > 0` empêche de lire L[-1].'),
      ];
    } },
    { titre: 'Échanger et compter', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.distincts(5, 1, 30), a = rng.int(0, 1), b = rng.int(3, 4), N = rng.pick([5, 8, 10, 20, 100]);
      const E = L.slice(); [E[a], E[b]] = [E[b], E[a]];
      return [
        P('Prédire', 1, 'Échanger deux éléments', 'Quelle est la valeur de L ?', 'L = ' + py(L) + '\nL[' + a + '], L[' + b + '] = L[' + b + '], L[' + a + ']', py(E), [[py(L), 'Les deux éléments sont échangés.'], [py(L.map((x, i) => (i === a || i === b ? L[b] : x))), 'L’affectation multiple échange bien les deux valeurs.']], 'On échange les éléments d’indices ' + a + ' et ' + b + '.'),
        P('Prédire', 1, 'Échanger deux éléments', 'Cette version utilise une variable temporaire. Quelle est la valeur de L ?', 'L = ' + py(L) + '\ntemp = L[' + a + ']\nL[' + a + '] = L[' + b + ']\nL[' + b + '] = temp', py(E), [[py(L.map((x, i) => (i === a || i === b ? L[b] : x))), 'temp a sauvegardé L[' + a + '].'], [py(L), 'Les deux éléments sont échangés.'], [py(L.map((x, i) => (i === a || i === b ? L[a] : x))), 'L[' + a + '] reçoit L[' + b + '] : regarde l’ordre des lignes.']], 'Échange avec variable temporaire.'),
        T(1, 'Échanger deux éléments', 'Complète l’échange.', 'def echange(L, a, b):\n    temp = {{t1}}\n    L[a] = {{t2}}\n    L[b] = {{t3}}', { t1: { val: 'L[a]', leurres: ['a'] }, t2: { val: 'L[b]', leurres: ['temp'] }, t3: { val: 'temp', leurres: ['L[a]'] } }, 'Sauvegarde, copie, restitution.'),
        P('Lire', 2, 'Coût des tris', 'Combien de comparaisons le tri par sélection fait-il pour ' + N + ' éléments ?', '', N * (N - 1) / 2, [[N * N, 'La boucle intérieure raccourcit à chaque passage.'], [N - 1, 'C’est le nombre de passages.']], (N - 1) + ' + … + 1 = ' + N * (N - 1) / 2 + '.'),
        T(2, 'Coût des tris', 'Complète pour compter les comparaisons du tri par sélection.', 'def nb_comparaisons(n):\n    c = 0\n    for i in range(n - 1):\n        for j in range({{deb}}, n):\n            c = {{inc}}\n    return c', { deb: { val: 'i + 1', alt: ['i+1'], leurres: ['0', 'i'] }, inc: { val: 'c + 1', alt: ['c+1'], leurres: ['c + j'] } }, 'Une comparaison par tour de la boucle intérieure.'),
        R(2, 'Échanger deux éléments', 'la fonction échange L[a] et L[b]', 'def echange(L, a, b):', [[1, 'temp = L[a]'], [1, 'L[a] = L[b]'], [1, 'L[b] = temp']], [[1, 'L[b] = L[a]', 'L[a] a déjà été écrasé.']], 'Sauvegarde, copie, restitution.'),
        P('Lire', 3, 'Coût des tris', 'Si la liste est 10 fois plus longue, le temps du tri par sélection est multiplié par environ :', '', 100, [[10, 'Le coût est quadratique : (10n)² = 100 n².'], [20, 'Le nombre de comparaisons est proportionnel à n².']], 'Coût quadratique : × 10² = × 100.'),
      ];
    } },
  ];

  // =====================================================================
  //                       DICHOTOMIE ET GLOUTON
  // =====================================================================
  const dicho = (L, v) => { let d = 0, f = L.length - 1; const m = []; while (d <= f) { const k = Math.floor((d + f) / 2); m.push(k); if (L[k] === v) return { m, r: k }; if (v < L[k]) f = k - 1; else d = k + 1; } return { m, r: -1 }; };
  const DI = 'def dicho(L, val):\n    debut = 0\n    fin = len(L) - 1\n    while debut <= fin:\n        milieu = (debut + fin) // 2\n        if L[milieu] == val:\n            return milieu\n        elif val < L[milieu]:\n            fin = milieu - 1\n        else:\n            debut = milieu + 1\n    return -1';
  const glouton = (P, m) => { const r = []; for (const p of P) while (m >= p) { r.push(p); m -= p; } return r; };
  const EU = [200, 100, 50, 20, 10, 5, 2, 1];
  F['dicho'] = [
    { titre: 'Chercher dans une liste triée', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.distincts(11, 1, 60).sort((a, b) => a - b), v = rng.pick(L), D = dicho(L, v);
      const code = 'L = ' + py(L);
      return [
        P('Prédire', 1, 'Recherche par dichotomie', 'Quelle est la première valeur de milieu ?', code + '\n\n' + DI, 5, [[6, '`//` arrondit à l’entier inférieur : (0 + 10) // 2 = 5.'], [L[5], 'milieu est un indice.']], '(0 + 10) // 2 = 5.'),
        P('Prédire', 2, 'Recherche par dichotomie', 'Quelles sont les valeurs successives de milieu pour `dicho(L, ' + v + ')` ?', code + '\n\n' + DI, py(D.m), [[py(D.m.map((x) => L[x])), 'On demande les indices.'], [py(D.m.slice(0, -1).length ? D.m.slice(0, -1) : [0]), 'Va jusqu’à trouver la valeur.']], 'milieu : ' + D.m.join(', ') + '.'),
        T(1, 'Recherche par dichotomie', 'Complète le calcul de milieu et la condition de boucle.', DI.replace('while debut <= fin', 'while debut {{op}} fin').replace('(debut + fin) // 2', '(debut + fin) {{div}} 2'), { op: { val: '<=', leurres: ['<'] }, div: { val: '//', leurres: ['/'] } }, 'Division entière ; on continue tant que debut ≤ fin.'),
        P('Prédire', 2, 'Recherche par dichotomie', 'Que renvoie `dicho(L, ' + v + ')` ?', code + '\n\n' + DI, D.r, [[v, 'La fonction renvoie un indice.'], [D.r + 1, 'Les indices commencent à 0.']], v + ' est à l’indice ' + D.r + '.'),
        T(2, 'Recherche par dichotomie', 'Complète les mises à jour de debut et fin.', DI.replace('fin = milieu - 1', 'fin = {{f}}').replace('debut = milieu + 1', 'debut = {{d}}'), { f: { val: 'milieu - 1', alt: ['milieu-1'], leurres: ['milieu', 'milieu + 1'] }, d: { val: 'milieu + 1', alt: ['milieu+1'], leurres: ['milieu', 'milieu - 1'] } }, 'Le milieu testé est exclu.'),
        R(3, 'Recherche par dichotomie', 'la fonction cherche val par dichotomie', 'def dicho(L, val):', [[1, 'debut = 0', 1], [1, 'fin = len(L) - 1', 1], [1, 'while debut <= fin:'], [2, 'milieu = (debut + fin) // 2'], [2, 'if L[milieu] == val:'], [3, 'return milieu'], [2, 'elif val < L[milieu]:'], [3, 'fin = milieu - 1'], [2, 'else:'], [3, 'debut = milieu + 1'], [1, 'return -1']], [[3, 'fin = milieu', 'Sans −1, la boucle peut ne jamais s’arrêter.']], 'Initialisation, boucle, trois cas, -1.'),
        P('Lire', 3, 'Coût de la dichotomie', 'Une liste triée contient 1000 valeurs. Combien de tours au maximum ?', '', 10, [[500, 'On divise la zone par 2 à chaque tour.'], [9, '2^9 = 512 ≤ 1000 : il faut un tour de plus.'], [1000, 'C’est la recherche séquentielle.']], '2^9 = 512 ≤ 1000 < 1024 = 2^10 : 10 tours au plus.'),
      ];
    } },
    { titre: 'Le rendu de monnaie', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const m = rng.int(11, 399), g = glouton(EU, m);
      const G = 'def rendu(pieces, montant):\n    res = []\n    for p in pieces:\n        while montant >= p:\n            res.append(p)\n            montant = montant - p\n    return res';
      const sys = [4, 3, 1];
      return [
        P('Lire', 1, 'Algorithme glouton', 'Pour rendre ' + m + ' €, quelle pièce ou quel billet l’algorithme glouton choisit-il en premier ?', '', EU.find((p) => p <= m), [[EU[EU.indexOf(EU.find((p) => p <= m)) + 1], 'Il prend la plus grande valeur possible.'], [1, 'Il commence par les grosses valeurs.']], 'La plus grande valeur ≤ ' + m + '.'),
        P('Prédire', 1, 'Algorithme glouton', 'Que renvoie `rendu(' + py(EU) + ', ' + m + ')` ?', G, py(g), [[py(g.slice().reverse()), 'Les pièces sont parcourues de la plus grande à la plus petite.'], [py(g.slice(0, -1)), 'Vérifie la somme.'], [g.length, 'La fonction renvoie la liste.']], m + ' = ' + g.join(' + ') + '.'),
        T(1, 'Algorithme glouton', 'Complète la condition et la mise à jour.', G.replace('while montant >= p', 'while montant {{op}} p').replace('montant = montant - p', 'montant = {{maj}}'), { op: { val: '>=', leurres: ['>', '<='] }, maj: { val: 'montant - p', alt: ['montant-p'], leurres: ['montant - 1'] } }, 'Tant que p ne dépasse pas le reste, on le rend.'),
        P('Prédire', 2, 'Algorithme glouton', 'Combien de pièces et billets pour ' + m + ' € ?', G, g.length, [[g.length + 1, 'Décompose pas à pas.'], [m, 'On ne rend pas en pièces de 1 €.']], m + ' = ' + g.join(' + ') + '.'),
        T(2, 'Algorithme glouton', 'Complète la fonction.', 'def rendu(pieces, montant):\n    res = {{init}}\n    for p in pieces:\n        while montant >= p:\n            res.{{m}}(p)\n            montant = montant - p\n    return {{r}}', { init: { val: '[]', leurres: ['0'] }, m: { val: 'append', leurres: ['pop'] }, r: { val: 'res', leurres: ['montant'] } }, 'On remplit la liste res.'),
        R(2, 'Algorithme glouton', 'la fonction rend la monnaie', 'def rendu(pieces, montant):', [[1, 'res = []'], [1, 'for p in pieces:'], [2, 'while montant >= p:'], [3, 'res.append(p)', 1], [3, 'montant = montant - p', 1], [1, 'return res']], [[2, 'if montant >= p:', 'Avec if, chaque pièce ne serait rendue qu’une fois.']], 'Pour chaque pièce, tant qu’elle passe, on la rend.'),
        P('Corriger', 3, 'Algorithme glouton', 'Avec les pièces `[4, 3, 1]`, que renvoie `rendu([4, 3, 1], 6)` ?', G, py(glouton(sys, 6)), [[py([3, 3]), 'C’est la solution optimale (2 pièces), mais le glouton prend 4 d’abord.'], [py([4, 2]), 'Il n’y a pas de pièce de 2.']], 'Le glouton donne [4, 1, 1] (3 pièces) alors que [3, 3] suffit : il n’est pas toujours optimal.'),
      ];
    } },
    { titre: 'Le jeu du plus ou moins', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const s = rng.int(1, 100);
      const essais = []; let a = 1, b = 100; while (true) { const m = Math.floor((a + b) / 2); essais.push(m); if (m === s) break; if (m < s) a = m + 1; else b = m - 1; }
      const f = 'def devine(secret):\n    a = 1\n    b = 100\n    n = 0\n    while True:\n        m = (a + b) // 2\n        n = n + 1\n        if m == secret:\n            return n\n        elif m < secret:\n            a = m + 1\n        else:\n            b = m - 1';
      return [
        P('Lire', 1, 'Recherche par dichotomie', 'Pour deviner un nombre entre 1 et 100, quelle est la meilleure première proposition ?', '', 50, [[1, 'On veut éliminer la moitié des possibilités.'], [100, 'Proposer le milieu élimine la moitié.']], 'Le milieu (1 + 100) // 2 = 50.'),
        P('Prédire', 2, 'Recherche par dichotomie', 'Quelles propositions sont faites pour le nombre secret ' + s + ' ?', f, py(essais), [[py(essais.slice(1)), 'La première proposition est 50.'], [py(essais.map((x) => x + 1)), '`//` arrondit à l’entier inférieur.']], 'Propositions : ' + essais.join(', ') + '.'),
        T(1, 'Recherche par dichotomie', 'Complète la proposition au milieu de l’intervalle.', f.replace('m = (a + b) // 2', 'm = ({{e}}) {{div}} 2'), { e: { val: 'a + b', alt: ['a+b'], leurres: ['b - a'] }, div: { val: '//', leurres: ['/'] } }, 'Milieu entier : (a + b) // 2.'),
        P('Prédire', 2, 'Recherche par dichotomie', 'Que renvoie `devine(' + s + ')` ?', f, essais.length, [[essais.length + 1, 'Compte les propositions.'], [s, 'La fonction renvoie le nombre d’essais.']], essais.length + ' essais.'),
        T(2, 'Recherche par dichotomie', 'Complète les mises à jour de l’intervalle.', f.replace('a = m + 1', 'a = {{ma}}').replace('b = m - 1', 'b = {{mb}}'), { ma: { val: 'm + 1', alt: ['m+1'], leurres: ['m'] }, mb: { val: 'm - 1', alt: ['m-1'], leurres: ['m'] } }, 'm a été testé : on l’exclut.'),
        R(3, 'Recherche par dichotomie', 'la fonction renvoie le nombre d’essais pour trouver le secret', 'def devine(secret):', [[1, 'a = 1', 1], [1, 'b = 100', 1], [1, 'n = 0', 1], [1, 'while True:'], [2, 'm = (a + b) // 2'], [2, 'n = n + 1'], [2, 'if m == secret:'], [3, 'return n'], [2, 'elif m < secret:'], [3, 'a = m + 1'], [2, 'else:'], [3, 'b = m - 1']], [[3, 'a = m - 1', 'Si m est trop petit, le secret est après m.']], 'Dichotomie sur un intervalle.'),
        P('Lire', 3, 'Coût de la dichotomie', 'Combien d’essais au maximum pour un nombre entre 1 et 100 ?', '', 7, [[50, 'On élimine la moitié à chaque essai.'], [6, '2^6 = 64 < 100.'], [10, '2^7 = 128 ≥ 100 suffit.']], '2^7 = 128 ≥ 100 : 7 essais au plus.'),
      ];
    } },
  ];
})();
