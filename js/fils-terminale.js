// Fils rouges de Terminale NSI : récursivité, dictionnaires, programmation objet, piles et files.
(function () {
  const { py, Tuple, Dico } = globalThis.Outils;
  const F = globalThis.FILS;
  const T2 = (a, b) => py(new Tuple([a, b]));
  const D = (p) => py(new Dico(p));
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));

  // =====================================================================
  //                             RÉCURSIVITÉ
  // =====================================================================
  F['tnsi-rec'] = [
    { titre: 'Somme et factorielle', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const n = rng.int(3, 6), m = rng.int(3, 5);
      const S = 'def somme(n):\n    if n == 0:\n        return 0\n    return n + somme(n - 1)';
      const Fa = 'def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)';
      return [
        P('Lire', 1, 'Cas de base', 'Dans la fonction somme, quel est le cas de base ?', S, ['n == 0, où la fonction renvoie 0', false], [['n + somme(n - 1)', 'C’est l’appel récursif.', false], ['il n’y en a pas', 'Le if n == 0 arrête les appels.', false], ['n == 1', 'Regarde la condition du if.', false]], 'Le cas de base arrête la récursion : n == 0.'),
        P('Prédire', 1, 'Fonctions récursives', 'Que renvoie `somme(' + n + ')` ?', S, n * (n + 1) / 2, [[(n - 1) * n / 2, 'Déroule jusqu’à somme(0).'], [n, 'Chaque appel ajoute n.'], [fact(n), 'On additionne, on ne multiplie pas.']], 'somme(' + n + ') = ' + n + ' + … + 1 + 0 = ' + n * (n + 1) / 2 + '.'),
        T(1, 'Fonctions récursives', 'Complète la fonction somme.', 'def somme(n):\n    if n == 0:\n        return {{base}}\n    return n + somme({{arg}})', { base: { val: '0', leurres: ['1', 'n'] }, arg: { val: 'n - 1', alt: ['n-1'], leurres: ['n', 'n + 1'], erreurs: { 'n': 'somme(n) se rappellerait elle-même sans fin.' } } }, 'Cas de base somme(0) = 0, puis appel sur n − 1.'),
        P('Prédire', 2, 'Fonctions récursives', 'Que renvoie `fact(' + m + ')` ?', Fa, fact(m), [[fact(m - 1), 'C’est fact(' + (m - 1) + ').'], [0, 'fact(0) vaut 1, pas 0.'], [m * (m + 1) / 2, 'On multiplie.']], m + '! = ' + fact(m) + '.'),
        T(2, 'Fonctions récursives', 'Complète la fonction factorielle.', 'def fact(n):\n    if n {{cb}} 0:\n        return {{base}}\n    return {{rec}}', { cb: { val: '==', alt: ['<='], leurres: ['='] }, base: { val: '1', leurres: ['0'], erreurs: { '0': 'Avec 0, tous les produits vaudraient 0.' } }, rec: { val: 'n * fact(n - 1)', alt: ['n*fact(n-1)'], leurres: ['n * fact(n)', 'fact(n - 1)'] } }, '0! = 1 et n! = n × (n − 1)!.'),
        R(2, 'Fonctions récursives', 'la fonction renvoie n! de façon récursive', 'def fact(n):', [[1, 'if n == 0:'], [2, 'return 1'], [1, 'return n * fact(n - 1)']], [[1, 'return n * fact(n)', 'L’appel doit porter sur un problème plus petit.']], 'Cas de base, puis appel récursif.'),
        P('Corriger', 3, 'Cas de base', 'Que se passe-t-il lors de l’appel `somme2(' + n + ')` ?', 'def somme2(n):\n    return n + somme2(n - 1)', ['Python s’arrête avec une erreur (trop d’appels récursifs)', false], [['la fonction renvoie ' + n * (n + 1) / 2, 'Sans cas de base, les appels ne s’arrêtent jamais.', false], ['la fonction renvoie 0', 'Aucune ligne ne renvoie 0.', false]], 'Sans cas de base : RecursionError.'),
      ];
    } },
    { titre: 'La puissance', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const x = rng.int(2, 3), n = rng.int(3, 5);
      const Pw = 'def puissance(x, n):\n    if n == 0:\n        return 1\n    return x * puissance(x, n - 1)';
      return [
        P('Prédire', 1, 'Fonctions récursives', 'Que renvoie `puissance(' + x + ', ' + n + ')` ?', Pw, x ** n, [[x * n, 'Chaque appel multiplie par x.'], [x ** (n - 1), 'Le cas de base renvoie 1, pas x.'], [0, 'x⁰ = 1.']], x + '^' + n + ' = ' + x ** n + '.'),
        P('Prédire', 1, 'Pile d’appels', 'Combien d’appels à puissance (en comptant le premier) pour `puissance(' + x + ', ' + n + ')` ?', Pw, n + 1, [[n, 'N’oublie pas l’appel puissance(x, 0).'], [x ** n, 'Compte les appels, pas le résultat.']], 'n = ' + n + ', ' + (n - 1) + ', …, 0 : ' + (n + 1) + ' appels.'),
        T(1, 'Fonctions récursives', 'Complète la fonction puissance.', 'def puissance(x, n):\n    if n == 0:\n        return {{base}}\n    return x * puissance(x, {{arg}})', { base: { val: '1', leurres: ['0', 'x'] }, arg: { val: 'n - 1', alt: ['n-1'], leurres: ['n', 'x - 1'] } }, 'x⁰ = 1 et xⁿ = x × xⁿ⁻¹.'),
        P('Prédire', 2, 'Pile d’appels', 'Qu’affiche l’appel `f(' + n + ')` ?', 'def f(n):\n    if n > 0:\n        f(n - 1)\n        print(n)', Array.from({ length: n }, (_, i) => i + 1).join(' '), [[Array.from({ length: n }, (_, i) => n - i).join(' '), 'Le print a lieu APRÈS l’appel récursif : on affiche en remontant.'], [String(n), 'Chaque appel affiche son n.']], 'Les affichages se font en remontant la pile : 1, 2, …, ' + n + '.'),
        T(2, 'Fonctions récursives', 'Complète pour afficher n, n − 1, …, 1.', 'def compte(n):\n    if n {{op}} 0:\n        print({{v}})\n        compte({{arg}})', { op: { val: '>', leurres: ['=='] }, v: { val: 'n', leurres: ['n - 1'] }, arg: { val: 'n - 1', alt: ['n-1'], leurres: ['n'] } }, 'On affiche AVANT l’appel pour obtenir l’ordre décroissant.'),
        R(3, 'Fonctions récursives', 'la fonction renvoie x puissance n', 'def puissance(x, n):', [[1, 'if n == 0:'], [2, 'return 1'], [1, 'return x * puissance(x, n - 1)']], [[2, 'return 0', 'x⁰ = 1.']], 'Cas de base, puis appel récursif.'),
        P('Corriger', 3, 'Cas de base', 'Que renvoie `puissance2(' + x + ', ' + n + ')` ?', 'def puissance2(x, n):\n    if n == 0:\n        return 0\n    return x * puissance2(x, n - 1)', 0, [[x ** n, 'Le cas de base renvoie 0 : tous les produits valent 0.']], 'Le cas de base doit renvoyer 1.'),
      ];
    } },
    { titre: 'Récursivité sur les listes', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.liste(rng.int(3, 5), 1, 9);
      const Lg = 'def longueur(L):\n    if L == []:\n        return 0\n    return 1 + longueur(L[1:])';
      const Sm = 'def somme(L):\n    if L == []:\n        return 0\n    return L[0] + somme(L[1:])';
      return [
        P('Lire', 1, 'Listes et tranches', 'Que vaut `L[1:]` pour `L = ' + py(L) + '` ?', 'L = ' + py(L), py(L.slice(1)), [[py(L.slice(0, -1)), '`L[1:]` va de l’indice 1 à la fin.'], [py(L[1]), 'C’est une tranche : une liste.']], 'La liste privée de son premier élément.'),
        P('Prédire', 1, 'Fonctions récursives', 'Que renvoie `longueur(' + py(L) + ')` ?', Lg, L.length, [[L.length - 1, 'La liste vide compte pour 0, chaque élément pour 1.'], [L.reduce((a, b) => a + b, 0), 'On compte les éléments.']], 'longueur = ' + L.length + '.'),
        T(1, 'Fonctions récursives', 'Complète la fonction longueur.', 'def longueur(L):\n    if L == {{vide}}:\n        return 0\n    return 1 + longueur({{reste}})', { vide: { val: '[]', leurres: ['0'] }, reste: { val: 'L[1:]', leurres: ['L', 'L[0]'] } }, 'Cas de base : la liste vide ; appel sur L[1:].'),
        P('Prédire', 2, 'Fonctions récursives', 'Que renvoie `somme(' + py(L) + ')` ?', Sm, L.reduce((a, b) => a + b, 0), [[L[0], 'Chaque appel ajoute L[0] au reste.'], [L.length, 'On additionne les valeurs.']], 'somme = ' + L.join(' + ') + '.'),
        T(2, 'Fonctions récursives', 'Complète la fonction somme.', 'def somme(L):\n    if L == []:\n        return {{base}}\n    return {{rec}}', { base: { val: '0', leurres: ['1'] }, rec: { val: 'L[0] + somme(L[1:])', alt: ['L[0]+somme(L[1:])'], leurres: ['L[0] + somme(L)', 'somme(L[1:])'] } }, 'Premier élément + somme du reste.'),
        R(2, 'Fonctions récursives', 'la fonction renvoie le maximum de L (non vide) récursivement', 'def maxi(L):', [[1, 'if len(L) == 1:'], [2, 'return L[0]'], [1, 'm = maxi(L[1:])'], [1, 'if L[0] > m:'], [2, 'return L[0]'], [1, 'return m']], [[1, 'm = maxi(L)', 'L’appel doit porter sur une liste plus courte.']], 'Cas de base : un seul élément.'),
        P('Corriger', 3, 'Cas de base', 'Que se passe-t-il avec `somme2(' + py(L) + ')` ?', 'def somme2(L):\n    return L[0] + somme2(L[1:])', ['Python affiche une erreur quand la liste devient vide', false], [['la fonction renvoie ' + L.reduce((a, b) => a + b, 0), 'Sans cas de base, on finit par évaluer [][0].', false], ['la boucle est infinie', 'Il n’y a pas de boucle : la liste devient vide puis IndexError.', false]], 'Quand L est vide, L[0] provoque une IndexError : il manque le cas de base.'),
      ];
    } },
  ];

  // =====================================================================
  //                             DICTIONNAIRES
  // =====================================================================
  F['tnsi-dict'] = [
    { titre: 'Le stock d’une épicerie', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const cles = rng.shuffle(['pommes', 'poires', 'kiwis', 'bananes', 'citrons']).slice(0, 3), v = rng.distincts(3, 2, 30);
      const pr = cles.map((k, i) => [k, v[i]]), code = 'stock = ' + D(pr), i = rng.int(0, 2), a = rng.int(5, 20);
      return [
        P('Lire', 1, 'Dictionnaires', 'Que vaut `stock[' + py(cles[i]) + ']` ?', code, v[i], [[py(cles[i]), 'On obtient la valeur associée à la clé.'], [i, 'On accède par la clé, pas par un indice.'], [v[(i + 1) % 3], 'C’est la valeur d’une autre clé.']], cles[i] + ' → ' + v[i] + '.'),
        P('Lire', 1, 'Dictionnaires', 'Que vaut `' + v[i] + ' in stock` ?', code, 'False', [['True', '`in` teste les CLÉS, pas les valeurs.'], ['une erreur', '`in` fonctionne avec un dictionnaire.', false]], v[i] + ' n’est pas une clé.'),
        T(1, 'Dictionnaires', 'Complète pour ajouter ' + a + ' ' + cles[i] + ' au stock.', code + '\nstock[{{k}}] = {{e}}', { k: { val: py(cles[i]), leurres: [String(i)] }, e: { val: 'stock[' + py(cles[i]) + '] + ' + a, leurres: [String(a)] } }, 'On met à jour la valeur associée à la clé.'),
        P('Prédire', 2, 'Dictionnaires', 'Quelle est la valeur de stock à la fin ?', code + '\nstock[' + py(cles[i]) + '] = stock[' + py(cles[i]) + '] + ' + a + '\nstock["fraises"] = ' + a, D(pr.map((p, j) => (j === i ? [p[0], p[1] + a] : p)).concat([['fraises', a]])), [['une erreur', 'Affecter une clé absente l’ajoute.', false], [D(pr.map((p, j) => (j === i ? [p[0], a] : p)).concat([['fraises', a]])), 'On ajoute ' + a + ' à l’ancienne valeur.']], 'Mise à jour puis ajout d’une nouvelle clé.'),
        T(2, 'Parcourir un dictionnaire', 'Complète pour calculer le nombre total de fruits.', code + '\ntotal = 0\nfor {{v}} in stock:\n    total = total + {{e}}', { v: { val: 'fruit', leurres: ['stock[fruit]'] }, e: { val: 'stock[fruit]', leurres: ['fruit'] } }, 'On parcourt les clés et on additionne les valeurs.'),
        R(2, 'Parcourir un dictionnaire', 'la fonction renvoie la liste des fruits dont le stock est inférieur à seuil', 'def a_commander(stock, seuil):', [[1, 'res = []'], [1, 'for fruit in stock:'], [2, 'if stock[fruit] < seuil:'], [3, 'res.append(fruit)'], [1, 'return res']], [[3, 'res.append(stock[fruit])', 'On veut le nom du fruit (la clé).']], 'Parcours des clés, test sur la valeur.'),
        P('Corriger', 3, 'Dictionnaires', 'Que se passe-t-il avec `stock["mangues"]` ?', code, ['Python affiche une erreur (KeyError)', false], [['cela vaut 0', 'Une clé absente n’a pas de valeur par défaut.', false], ['cela vaut None', 'Python déclenche une erreur.', false]], 'Clé absente : KeyError. On peut tester avec `in` ou utiliser `stock.get("mangues", 0)`.'),
      ];
    } },
    { titre: 'Compter les lettres', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const mot = rng.pick(['banane', 'ananas', 'cocorico', 'papaye', 'barbara', 'mississippi']);
      const c = []; for (const l of mot) { const p = c.find((x) => x[0] === l); if (p) p[1]++; else c.push([l, 1]); }
      const best = c.reduce((a, b) => (b[1] > a[1] ? b : a));
      const f = 'def compte(mot):\n    d = {}\n    for c in mot:\n        if c in d:\n            d[c] = d[c] + 1\n        else:\n            d[c] = 1\n    return d';
      return [
        P('Lire', 1, 'Dictionnaires', 'Que vaut `d` après `d = {}` puis `d["a"] = 1` ?', 'd = {}\nd["a"] = 1', D([['a', 1]]), [['[1]', 'Un dictionnaire associe des clés à des valeurs.'], ['une erreur', 'Affecter une nouvelle clé l’ajoute.', false]], 'La clé "a" est ajoutée avec la valeur 1.'),
        P('Prédire', 2, 'Compter avec un dictionnaire', 'Que renvoie `compte(' + py(mot) + ')` ?', f, D(c), [[D(c.map(([l]) => [l, 1])), 'Quand la lettre est déjà une clé, on augmente son compteur.'], [D(c.map(([l, n]) => [l, n - 1])), 'La première occurrence crée la clé avec 1.']], 'Chaque lettre est associée à son nombre d’occurrences.'),
        T(1, 'Compter avec un dictionnaire', 'Complète la fonction compte.', 'def compte(mot):\n    d = {{vide}}\n    for c in mot:\n        if c {{test}} d:\n            d[c] = d[c] + 1\n        else:\n            d[c] = {{init}}\n    return d', { vide: { val: '{}', leurres: ['[]'] }, test: { val: 'in', leurres: ['=='] }, init: { val: '1', leurres: ['0'] } }, 'Dictionnaire vide, test d’appartenance, première occurrence à 1.'),
        P('Prédire', 2, 'Parcourir un dictionnaire', 'Quelle est la valeur de m à la fin ?', 'd = ' + D(c) + '\nm = None\nfor k in d:\n    if m is None or d[k] > d[m]:\n        m = k', py(best[0]), [[best[1], 'm reçoit la clé, pas la valeur.'], [py(c[c.length - 1][0]), 'm change seulement si la valeur est plus grande.']], 'La lettre la plus fréquente est ' + py(best[0]) + '.'),
        T(2, 'Parcourir un dictionnaire', 'Complète pour parcourir les couples (clé, valeur).', 'd = ' + D(c) + '\nfor lettre, n in d.{{m}}:\n    print(lettre, {{v}})', { m: { val: 'items()', leurres: ['keys()', 'values()'] }, v: { val: 'n', leurres: ['d', 'lettre'] } }, '`items()` donne les couples (clé, valeur).'),
        R(2, 'Compter avec un dictionnaire', 'la fonction compte les occurrences de chaque lettre', 'def compte(mot):', [[1, 'd = {}'], [1, 'for c in mot:'], [2, 'if c in d:'], [3, 'd[c] = d[c] + 1'], [2, 'else:'], [3, 'd[c] = 1'], [1, 'return d']], [[3, 'd[c] = 0', 'La première occurrence compte pour 1.']], 'Création ou mise à jour de la clé.'),
        P('Corriger', 3, 'Compter avec un dictionnaire', 'Que se passe-t-il si on retire le test `if c in d` et qu’on écrit seulement `d[c] = d[c] + 1` ?', '', ['erreur KeyError dès la première lettre', false], [['le résultat est le même', 'La clé n’existe pas encore : d[c] provoque une erreur.', false], ['toutes les lettres valent 1', 'La lecture de d[c] échoue avant.', false]], 'On ne peut pas lire une clé absente.'),
      ];
    } },
    { titre: 'Un annuaire', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const noms = rng.shuffle(['Ali', 'Léa', 'Tom', 'Inès', 'Hugo']).slice(0, 3);
      let ages; do { ages = rng.distincts(3, 14, 22); } while (!ages.some((x) => x >= 18) || !ages.some((x) => x < 18));
      const pr = noms.map((n, i) => [n, ages[i]]), code = 'ages = ' + D(pr);
      const majeurs = noms.filter((n, i) => ages[i] >= 18);
      return [
        P('Lire', 1, 'Dictionnaires', 'Que vaut `len(ages)` ?', code, 3, [[6, 'len compte les couples clé-valeur.'], [ages.reduce((a, b) => a + b, 0), 'len ne fait pas la somme.']], '3 clés.'),
        P('Lire', 1, 'Dictionnaires', 'Que vaut `list(ages.keys())` ?', code, py(noms), [[py(ages), '`keys()` donne les clés.'], [py(pr.map((p) => new Tuple(p))), 'Ce serait `items()`.']], 'Les clés : ' + py(noms) + '.'),
        T(1, 'Dictionnaires', 'Complète pour ajouter Zoé, 16 ans.', code + '\n{{d}}["Zoé"] = {{v}}', { d: { val: 'ages', leurres: ['Zoé'] }, v: { val: '16', leurres: ['"16"'] } }, 'ages["Zoé"] = 16 ajoute la clé.'),
        P('Prédire', 2, 'Parcourir un dictionnaire', 'Quelle est la valeur de L ?', code + '\nL = [nom for nom in ages if ages[nom] >= 18]', py(majeurs), [[py(noms), 'Le if filtre les noms.'], [py(ages.filter((x) => x >= 18)), 'On garde les noms (les clés).']], 'Les personnes majeures.'),
        T(2, 'Parcourir un dictionnaire', 'Complète pour vieillir tout le monde d’un an.', code + '\nfor nom in {{seq}}:\n    ages[nom] = {{e}}', { seq: { val: 'ages', leurres: ['nom'] }, e: { val: 'ages[nom] + 1', alt: ['ages[nom]+1'], leurres: ['nom + 1'] } }, 'On met à jour chaque valeur.'),
        R(2, 'Parcourir un dictionnaire', 'la fonction renvoie le nom de la personne la plus âgée', 'def plus_age(ages):', [[1, 'res = None'], [1, 'for nom in ages:'], [2, 'if res is None or ages[nom] > ages[res]:'], [3, 'res = nom'], [1, 'return res']], [[3, 'res = ages[nom]', 'On garde le nom (la clé).']], 'On mémorise la clé dont la valeur est la plus grande.'),
        P('Corriger', 3, 'Dictionnaires', 'Que vaut ages après `ages["Ali"] = 20` si "Ali" était déjà une clé ?', '', ['la valeur associée à "Ali" est remplacée par 20', false], [['une deuxième clé "Ali" est ajoutée', 'Les clés sont uniques.', false], ['erreur', 'On peut modifier une valeur.', false]], 'Une clé est unique : la valeur est remplacée.'),
      ];
    } },
  ];

  // =====================================================================
  //                         PROGRAMMATION OBJET
  // =====================================================================
  const POINT = 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def deplacer(self, dx, dy):\n        self.x = self.x + dx\n        self.y = self.y + dy';
  F['tnsi-poo'] = [
    { titre: 'Des points du plan', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const x = rng.int(-5, 9), y = rng.int(-5, 9), dx = rng.int(1, 5), dy = rng.int(-4, 4), nx = rng.int(10, 20);
      return [
        P('Lire', 1, 'Classes et objets', 'Que vaut `p.y` ?', POINT + '\n\np = Point(' + x + ', ' + y + ')', y, [[x, 'Le second paramètre est y.'], [py('y'), 'On obtient la valeur de l’attribut.'], ['une erreur', 'L’attribut y est créé dans `__init__`.', false]], '__init__ crée y = ' + y + '.'),
        P('Prédire', 1, 'Méthodes', 'Que vaut le couple `(p.x, p.y)` à la fin ?', POINT + '\n\np = Point(' + x + ', ' + y + ')\np.deplacer(' + dx + ', ' + dy + ')', T2(x + dx, y + dy), [[T2(x, y), 'deplacer modifie les attributs.'], [T2(dx, dy), 'On ajoute dx et dy.']], 'p.x = ' + (x + dx) + ', p.y = ' + (y + dy) + '.'),
        T(1, 'Classes et objets', 'Complète le constructeur.', 'class Point:\n    def {{init}}(self, x, y):\n        {{a}} = x\n        self.y = y', { init: { val: '__init__', leurres: ['init', 'Point'] }, a: { val: 'self.x', leurres: ['x', 'Point.x'] } }, 'Le constructeur s’appelle `__init__` ; les attributs s’écrivent self.nom.'),
        P('Prédire', 2, 'Objets et références', 'Que vaut `p1.x` à la fin ?', POINT + '\n\np1 = Point(' + x + ', ' + y + ')\np2 = p1\np2.x = ' + nx, nx, [[x, 'p1 et p2 désignent le même objet.'], ['une erreur', 'On peut modifier un attribut.', false]], 'Un seul objet, deux noms.'),
        T(2, 'Méthodes', 'Complète la méthode deplacer.', 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def deplacer({{s}}, dx, dy):\n        self.x = {{e}}\n        self.y = self.y + dy', { s: { val: 'self', leurres: ['x'] }, e: { val: 'self.x + dx', alt: ['self.x+dx'], leurres: ['x + dx', 'dx'] } }, 'Les méthodes reçoivent self ; on modifie self.x.'),
        R(2, 'Méthodes', 'la classe Point ait une méthode qui renvoie x² + y²', 'class Point:', [[1, 'def __init__(self, x, y):'], [2, 'self.x = x', 1], [2, 'self.y = y', 1], [1, 'def norme2(self):'], [2, 'return self.x**2 + self.y**2']], [[2, 'return x**2 + y**2', 'Dans une méthode, on écrit self.x et self.y.']], 'Constructeur, puis méthode.'),
        P('Corriger', 3, 'Méthodes', 'Que se passe-t-il à l’appel `p.norme2()` ?', 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def norme2():\n        return self.x**2 + self.y**2\n\np = Point(' + x + ', ' + y + ')', ['Python affiche une erreur : il manque self', false], [['la méthode renvoie ' + (x * x + y * y), 'La méthode n’a pas de paramètre self.', false], ['erreur dès la création de p', '`__init__` est correcte.', false]], 'Il manque `self` dans la définition de norme2 : TypeError.'),
      ];
    } },
    { titre: 'Un compte bancaire', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const s0 = rng.pick([50, 100, 200]), d = rng.int(1, 9) * 10, r = rng.int(1, 30) * 10;
      let s = s0 + d; const ok = r <= s; if (ok) s -= r;
      const C = 'class Compte:\n    def __init__(self, titulaire, solde):\n        self.titulaire = titulaire\n        self.solde = solde\n\n    def deposer(self, montant):\n        self.solde = self.solde + montant\n\n    def retirer(self, montant):\n        if montant <= self.solde:\n            self.solde = self.solde - montant';
      return [
        P('Lire', 1, 'Classes et objets', 'Que vaut `c.titulaire` ?', C + '\n\nc = Compte("Léa", ' + s0 + ')', py('Léa'), [[s0, 'C’est le solde.'], ['titulaire', 'On obtient la valeur de l’attribut.']], 'L’attribut titulaire vaut "Léa".'),
        P('Prédire', 1, 'Méthodes', 'Que vaut `c.solde` à la fin ?', C + '\n\nc = Compte("Léa", ' + s0 + ')\nc.deposer(' + d + ')', s0 + d, [[s0, 'deposer modifie le solde.'], [d, 'On ajoute au solde existant.']], s0 + ' + ' + d + ' = ' + (s0 + d) + '.'),
        T(1, 'Méthodes', 'Complète la méthode deposer.', 'class Compte:\n    def __init__(self, titulaire, solde):\n        self.titulaire = titulaire\n        self.solde = solde\n\n    def deposer(self, montant):\n        {{a}} = {{e}}', { a: { val: 'self.solde', leurres: ['solde'] }, e: { val: 'self.solde + montant', alt: ['self.solde+montant'], leurres: ['montant'] } }, 'On modifie l’attribut self.solde.'),
        P('Prédire', 2, 'Méthodes', 'Que vaut `c.solde` à la fin ?', C + '\n\nc = Compte("Léa", ' + s0 + ')\nc.deposer(' + d + ')\nc.retirer(' + r + ')', s, [[s0 + d - r, ok ? 'Refais le calcul.' : 'Le retrait est refusé : solde insuffisant.'], [s0, 'Les deux méthodes modifient le solde.'], [s0 + d, ok ? 'Le retrait est possible.' : 'C’est bien la valeur… vérifie.']], ok ? 'Retrait accepté : ' + s + '.' : 'Retrait de ' + r + ' refusé : le solde reste ' + s + '.'),
        T(2, 'Méthodes', 'Complète la méthode retirer : on ne retire que si le solde est suffisant.', 'class Compte:\n    def __init__(self, titulaire, solde):\n        self.titulaire = titulaire\n        self.solde = solde\n\n    def retirer({{s}}, montant):\n        if montant {{op}} self.solde:\n            self.solde = self.solde - montant', { s: { val: 'self', leurres: ['solde'] }, op: { val: '<=', leurres: ['>', '>='] } }, 'On retire si montant ≤ solde.'),
        R(2, 'Méthodes', 'la classe Compte ait un constructeur et une méthode deposer', 'class Compte:', [[1, 'def __init__(self, titulaire):'], [2, 'self.titulaire = titulaire', 1], [2, 'self.solde = 0', 1], [1, 'def deposer(self, montant):'], [2, 'self.solde = self.solde + montant']], [[2, 'solde = solde + montant', 'Sans self., on modifierait une variable locale.']], 'Attributs créés dans __init__, modifiés dans deposer.'),
        P('Corriger', 3, 'Méthodes', 'Un élève a écrit `solde = solde + montant` dans deposer. Que se passe-t-il ?', '', ['Python affiche une erreur : la variable locale solde n’a pas de valeur', false], [['le solde est bien modifié', 'Sans self., solde est une variable locale.', false], ['rien ne change, sans erreur', 'Lire une variable locale non définie provoque une erreur.', false]], 'Il faut écrire `self.solde = self.solde + montant`.'),
      ];
    } },
    { titre: 'Un élève et ses notes', gen(rng) {
      const { P, T, R } = kitFils(rng);
      let N; do { N = rng.liste(4, 6, 19); } while (N.reduce((a, b) => a + b, 0) % 4);
      const nv = rng.int(8, 20), moy = N.reduce((a, b) => a + b, 0) / 4;
      const E = 'class Eleve:\n    def __init__(self, nom):\n        self.nom = nom\n        self.notes = []\n\n    def ajouter(self, note):\n        self.notes.append(note)\n\n    def moyenne(self):\n        return sum(self.notes) / len(self.notes)';
      const cr = 'e = Eleve("Zoé")\n' + N.map((n) => 'e.ajouter(' + n + ')').join('\n');
      return [
        P('Lire', 1, 'Classes et objets', 'Que vaut `e.notes` juste après `e = Eleve("Zoé")` ?', E + '\n\ne = Eleve("Zoé")', '[]', [['None', 'notes est initialisé à une liste vide.'], [py('Zoé'), 'C’est l’attribut nom.']], 'La liste des notes est vide au départ.'),
        P('Prédire', 1, 'Méthodes', 'Que vaut `len(e.notes)` à la fin ?', E + '\n\n' + cr, 4, [[0, 'ajouter remplit la liste.'], [N.reduce((a, b) => a + b, 0), 'len compte les notes.']], '4 notes ajoutées.'),
        T(1, 'Méthodes', 'Complète la méthode ajouter.', 'class Eleve:\n    def __init__(self, nom):\n        self.nom = nom\n        self.notes = []\n\n    def ajouter(self, note):\n        {{l}}.{{m}}(note)', { l: { val: 'self.notes', leurres: ['notes', 'self'] }, m: { val: 'append', leurres: ['pop'] } }, 'On ajoute à l’attribut self.notes.'),
        P('Prédire', 2, 'Méthodes', 'Que renvoie `e.moyenne()` ?', E + '\n\n' + cr, py(new globalThis.Outils.Flottant(moy)), [[String(moy), '`/` donne un nombre décimal.'], [N.reduce((a, b) => a + b, 0), 'On divise par le nombre de notes.']], 'Moyenne = ' + moy + '.'),
        T(2, 'Méthodes', 'Complète la méthode moyenne.', 'class Eleve:\n    def __init__(self, nom):\n        self.nom = nom\n        self.notes = []\n\n    def moyenne({{s}}):\n        return sum({{l}}) / len(self.notes)', { s: { val: 'self', leurres: ['notes', 'Eleve'] }, l: { val: 'self.notes', leurres: ['notes'] } }, 'self en paramètre, self.notes dans le corps.'),
        R(3, 'Classes et objets', 'la classe Eleve ait un nom, une liste de notes et une méthode meilleure_note', 'class Eleve:', [[1, 'def __init__(self, nom):'], [2, 'self.nom = nom', 1], [2, 'self.notes = []', 1], [1, 'def meilleure_note(self):'], [2, 'return max(self.notes)']], [[2, 'return max(notes)', 'L’attribut s’écrit self.notes.']], 'Attributs dans __init__, puis méthode.'),
        P('Corriger', 3, 'Méthodes', 'Que se passe-t-il si on appelle `Eleve("Tom").moyenne()` sans avoir ajouté de note ?', E, ['Python affiche une erreur (division par zéro)', false], [['la moyenne vaut 0', 'len(self.notes) vaut 0 : on divise par 0.', false], ['la moyenne vaut None', 'Python déclenche une ZeroDivisionError.', false]], 'Il faudrait tester si la liste est vide avant de diviser.'),
      ];
    } },
  ];

  // =====================================================================
  //                            PILES ET FILES
  // =====================================================================
  F['tnsi-piles'] = [
    { titre: 'Une pile d’assiettes', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const [a, b, c] = rng.distincts(3, 1, 30);
      return [
        P('Lire', 1, 'Piles', 'Dans une pile, quel élément est retiré en premier ?', '', ['le dernier ajouté', false], [['le premier ajouté', 'C’est une file.', false], ['le plus petit', 'L’ordre dépend des ajouts, pas des valeurs.', false]], 'Pile : dernier entré, premier sorti (LIFO).'),
        P('Prédire', 1, 'Piles', 'Que vaut le couple `(x, p)` ?', 'p = []\np.append(' + a + ')\np.append(' + b + ')\np.append(' + c + ')\nx = p.pop()', T2(c, [a, b]), [[T2(a, [b, c]), '`pop()` retire le dernier élément.'], [T2(c, [a, b, c]), '`pop` retire l’élément.']], 'On dépile ' + c + ', le sommet.'),
        T(1, 'Piles', 'Complète pour empiler puis dépiler.', 'p = []\np.{{e}}(' + a + ')\nx = p.{{d}}()', { e: { val: 'append', leurres: ['pop'] }, d: { val: 'pop', leurres: ['append'] } }, 'append empile, pop() dépile.'),
        P('Prédire', 2, 'Piles', 'Quelle est la valeur de res ?', 'p = [' + a + ', ' + b + ', ' + c + ']\nres = []\nwhile len(p) > 0:\n    res.append(p.pop())', py([c, b, a]), [[py([a, b, c]), 'On dépile depuis le sommet : l’ordre s’inverse.'], ['[]', 'res reçoit les éléments dépilés.']], 'La pile inverse l’ordre.'),
        T(2, 'Piles', 'Complète pour inverser une liste avec une pile.', 'def inverser(L):\n    p = []\n    for x in L:\n        p.{{e}}(x)\n    res = []\n    while len(p) {{op}} 0:\n        res.append(p.{{d}})\n    return res', { e: { val: 'append', leurres: ['pop'] }, op: { val: '>', alt: ['!='], leurres: ['=='] }, d: { val: 'pop()', leurres: ['pop(0)'] } }, 'Empiler tout, puis dépiler tout.'),
        R(2, 'Piles', 'la fonction renvoie L à l’envers grâce à une pile', 'def inverser(L):', [[1, 'p = []'], [1, 'for x in L:'], [2, 'p.append(x)'], [1, 'res = []'], [1, 'while len(p) > 0:'], [2, 'res.append(p.pop())'], [1, 'return res']], [[2, 'res.append(p.pop(0))', 'pop(0) retire le premier : on aurait une file.']], 'Empiler, puis dépiler.'),
        P('Corriger', 3, 'Piles', 'Que se passe-t-il avec `[].pop()` ?', '', ['Python affiche une erreur (pile vide)', false], [['cela vaut None', 'On ne peut pas dépiler une pile vide : IndexError.', false], ['cela vaut 0', 'Pas de valeur par défaut.', false]], 'Il faut tester que la pile n’est pas vide avant de dépiler.'),
      ];
    } },
    { titre: 'Une file d’attente', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const [a, b, c] = rng.distincts(3, 1, 30);
      return [
        P('Lire', 1, 'Files', 'Dans une file, quel élément est retiré en premier ?', '', ['le premier ajouté', false], [['le dernier ajouté', 'C’est une pile.', false], ['le plus grand', 'L’ordre dépend des arrivées.', false]], 'File : premier entré, premier sorti (FIFO).'),
        P('Prédire', 1, 'Files', 'Que vaut le couple `(x, f)` ?', 'f = []\nf.append(' + a + ')\nf.append(' + b + ')\nf.append(' + c + ')\nx = f.pop(0)', T2(a, [b, c]), [[T2(c, [a, b]), '`pop(0)` retire le premier élément.'], [T2(a, [a, b, c]), '`pop` retire l’élément.']], 'On défile ' + a + ', le premier arrivé.'),
        T(1, 'Files', 'Complète pour défiler le premier arrivé.', 'f = [' + a + ', ' + b + ']\nx = f.pop({{i}})', { i: { val: '0', leurres: ['-1', '1'] } }, 'pop(0) retire le premier élément.'),
        P('Prédire', 2, 'Files', 'Quelle est la valeur de res ?', 'f = [' + a + ', ' + b + ', ' + c + ']\nres = []\nwhile len(f) > 0:\n    res.append(f.pop(0))', py([a, b, c]), [[py([c, b, a]), 'Une file garde l’ordre d’arrivée.'], ['[]', 'res reçoit les éléments.']], 'La file conserve l’ordre.'),
        T(2, 'Files', 'Complète la simulation : un client arrive, puis le premier de la file est servi.', 'f = [' + a + ', ' + b + ']\nf.{{e}}(' + c + ')\nservi = f.{{d}}', { e: { val: 'append', leurres: ['pop'] }, d: { val: 'pop(0)', leurres: ['pop()'] } }, 'On enfile à la fin, on défile au début.'),
        R(2, 'Files', 'la fonction sert les clients dans l’ordre d’arrivée et renvoie la liste des clients servis', 'def servir(file):', [[1, 'servis = []'], [1, 'while len(file) > 0:'], [2, 'servis.append(file.pop(0))'], [1, 'return servis']], [[2, 'servis.append(file.pop())', 'pop() sert le dernier arrivé.']], 'On défile jusqu’à ce que la file soit vide.'),
        P('Lire', 3, 'Files', 'Pourquoi `pop(0)` est-il coûteux sur une très grande liste Python ?', '', ['tous les autres éléments sont décalés d’une case', false], [['la liste est triée à chaque fois', 'Rien n’est trié.', false], ['ce n’est pas coûteux', 'Retirer au début décale tous les éléments.', false]], 'C’est pourquoi on utilise souvent `collections.deque` pour les files.'),
      ];
    } },
    { titre: 'Les parenthèses', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const ok = rng.pick(['(()())', '((()))', '()()()']), ko = rng.pick(['(()', '())(', ')(()']);
      const eq = (s) => { let p = 0; for (const c of s) { if (c === '(') p++; else { if (!p) return false; p--; } } return p === 0; };
      const f = 'def equilibre(s):\n    p = []\n    for c in s:\n        if c == "(":\n            p.append(c)\n        else:\n            if len(p) == 0:\n                return False\n            p.pop()\n    return len(p) == 0';
      return [
        P('Lire', 1, 'Piles', 'La chaîne ' + py(ok) + ' est-elle bien parenthésée ?', '', ['oui', false], [['non', 'Chaque « ( » a sa « ) ».', false], ['on ne peut pas savoir sans exécuter un programme', 'Il suffit d’associer chaque « ( » à une « ) ».', false]], 'Chaque parenthèse ouvrante est refermée.'),
        P('Prédire', 1, 'Piles', 'Que renvoie `equilibre(' + py(ok) + ')` ?', f, 'True', [['False', 'La pile est vide à la fin.'], ['None', 'La fonction renvoie un booléen.']], 'Toutes les « ( » sont dépilées.'),
        T(1, 'Piles', 'Complète : on empile chaque « ( ».', f.replace('p.append(c)', 'p.{{e}}(c)'), { e: { val: 'append', leurres: ['pop'] } }, 'Empiler les ouvrantes.'),
        P('Prédire', 2, 'Piles', 'Que renvoie `equilibre(' + py(ko) + ')` ?', f, eq(ko) ? 'True' : 'False', [[eq(ko) ? 'False' : 'True', 'Suis l’état de la pile caractère par caractère.'], ['une erreur', 'Le test len(p) == 0 évite de dépiler une pile vide.', false]], py(ko) + ' n’est pas équilibrée.'),
        T(2, 'Piles', 'Complète les tests.', f.replace('if len(p) == 0:', 'if len(p) {{op}} 0:').replace('return len(p) == 0', 'return len(p) {{op2}} 0'), { op: { val: '==', leurres: ['>'] }, op2: { val: '==', leurres: ['>', '!='] } }, 'Une « ) » sans « ( » : faux ; à la fin la pile doit être vide.'),
        R(3, 'Piles', 'la fonction renvoie True si s est bien parenthésée', 'def equilibre(s):', [[1, 'p = []'], [1, 'for c in s:'], [2, 'if c == "(":'], [3, 'p.append(c)'], [2, 'elif len(p) == 0:'], [3, 'return False'], [2, 'else:'], [3, 'p.pop()'], [1, 'return len(p) == 0']], [[1, 'return True', 'Il peut rester des « ( » dans la pile.']], 'Empiler, dépiler, vérifier la pile vide.'),
        P('Corriger', 3, 'Piles', 'Sans le test `if len(p) == 0`, que se passe-t-il avec `equilibre("())")` ?', '', ['Python affiche une erreur en dépilant une pile vide', false], [['la fonction renvoie False', 'Sans le test, on appelle pop() sur une pile vide.', false], ['la fonction renvoie True', 'Il y a une « ) » de trop.', false]], 'Le test protège contre le dépilement d’une pile vide.'),
      ];
    } },
  ];
})();
