// Thème : boucles (for, range, while)
(function () {
  const { py, pyRange, somme, qcm, trouer, Tuple } = globalThis.Outils;
  const E = globalThis.EXOS;

  function rangeTexte(a, b, c) {
    if (c !== undefined && c !== 1) return 'range(' + a + ', ' + b + ', ' + c + ')';
    if (a === 0 && c === undefined) return 'range(' + b + ')';
    return 'range(' + a + ', ' + b + ')';
  }

  // ---------- 1. Valeurs parcourues par range ----------
  E.push({
    id: 'b-range', theme: ['boucles', 'snt-boucles'], notion: 'La fonction range', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      let a, b, c, r, leurres;
      if (niv === 1) {
        if (rng.chance(0.5)) { a = 0; b = rng.int(4, 7); c = undefined; }
        else { a = rng.int(1, 5); b = a + rng.int(3, 6); c = undefined; }
        r = pyRange(a, b);
        leurres = [
          { texte: py(pyRange(a, b + 1)), feedback: 'La borne de fin est exclue : `' + rangeTexte(a, b, c) + '` s’arrête à ' + (b - 1) + '.' },
          { texte: py(pyRange(a + 1, b + 1)), feedback: 'On commence bien à ' + a + ' : la première valeur est incluse.' },
          { texte: py(pyRange(a === 0 ? 1 : 0, b)), feedback: a === 0 ? '`range(n)` commence à 0, pas à 1.' : 'Avec deux paramètres, on commence à la première valeur donnée, pas à 0.' },
          { texte: py(pyRange(a + 1, b)), feedback: 'La première valeur est incluse.' },
        ];
      } else if (niv === 2) {
        c = rng.int(2, 4); a = rng.int(0, 5);
        b = a + c * rng.int(3, 5) + (rng.chance(0.5) ? 0 : rng.int(1, c - 1));
        r = pyRange(a, b, c);
        const fin = r[r.length - 1] + c;
        leurres = [
          { texte: py(r.concat([fin])), feedback: 'La borne de fin ' + b + ' n’est jamais atteinte : on s’arrête avant.' },
          { texte: py(pyRange(c, b + 1, c)), feedback: 'On part de ' + a + ' (premier paramètre), pas du pas ' + c + '.' },
          { texte: py(pyRange(a + c, b, c)), feedback: 'La valeur de départ ' + a + ' fait partie de la liste.' },
          { texte: py(pyRange(a, a + c)), feedback: 'Le troisième paramètre est le pas : on avance de ' + c + ' en ' + c + '.' },
        ];
      } else {
        c = -rng.int(1, 3); a = rng.int(8, 15); b = rng.int(0, 3);
        r = pyRange(a, b, c);
        leurres = [
          { texte: '[]', feedback: 'Avec un pas négatif, `range` compte à rebours : la liste n’est pas vide quand le départ est plus grand que l’arrivée.' },
          { texte: py(pyRange(a, b - 1, c)), feedback: 'La borne d’arrivée ' + b + ' est exclue, même en comptant à rebours.' },
          { texte: py(pyRange(b, a, -c)), feedback: 'On part de ' + a + ' et on descend : l’ordre est décroissant.' },
          { texte: py(pyRange(a + c, b, c)), feedback: 'La valeur de départ ' + a + ' est incluse.' },
        ];
      }
      const rt = rangeTexte(a, b, c);
      return {
        consigne: 'Quelle est la valeur de l’expression suivante ?',
        code: 'list(' + rt + ')',
        choix: qcm({ texte: py(r) }, leurres, rng),
        indice: '`range(debut, fin, pas)` commence à `debut`, avance de `pas` et s’arrête avant `fin`.',
        explication: '`' + rt + '` donne les valeurs ' + r.join(', ') + '.',
      };
    },
  });

  // ---------- 2. Nombre de tours de boucle ----------
  E.push({
    id: 'b-tours', theme: ['boucles', 'snt-boucles'], notion: 'Compter les tours de boucle', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      let code, n, leurres, expl;
      if (niv === 1) {
        const a = rng.int(1, 6), b = a + rng.int(3, 8);
        code = 'for i in range(' + a + ', ' + b + '):\n    print("NSI")';
        n = b - a;
        leurres = [
          { texte: String(n + 1), feedback: 'i prend les valeurs de ' + a + ' à ' + (b - 1) + ' : la borne ' + b + ' est exclue.' },
          { texte: String(b), feedback: 'On ne part pas de 0 : i commence à ' + a + '.' },
          { texte: String(n - 1), feedback: 'Compte bien : de ' + a + ' à ' + (b - 1) + ' inclus.' },
        ];
        expl = 'i prend les valeurs ' + a + ', …, ' + (b - 1) + ' : ' + b + ' − ' + a + ' = ' + n + ' tours.';
      } else if (niv === 2) {
        if (rng.chance(0.5)) {
          const c = rng.int(2, 4), a = rng.int(0, 3), b = a + rng.int(8, 16);
          code = 'for i in range(' + a + ', ' + b + ', ' + c + '):\n    print("NSI")';
          n = pyRange(a, b, c).length;
          leurres = [
            { texte: String(b - a), feedback: 'Le pas vaut ' + c + ' : on ne passe pas par toutes les valeurs.' },
            { texte: String(n + 1), feedback: 'La borne ' + b + ' est exclue.' },
            { texte: String(n - 1), feedback: 'N’oublie pas la valeur de départ ' + a + '.' },
            { texte: String(Math.floor((b - a) / c) - 1), feedback: 'Écris la liste des valeurs de i pour vérifier.' },
          ];
          expl = 'i prend les valeurs ' + pyRange(a, b, c).join(', ') + ' : ' + n + ' tours.';
        } else {
          const d = rng.int(1, 4), lim = rng.int(12, 25), p = rng.pick([2, 3]);
          code = 'x = ' + d + '\nwhile x < ' + lim + ':\n    print("NSI")\n    x = x + ' + p;
          n = 0; for (let x = d; x < lim; x += p) n++;
          let n2 = 0; for (let x = d; x <= lim; x += p) n2++;
          leurres = [
            { texte: String(n + 1), feedback: 'Vérifie la dernière valeur de x : la condition `x < ' + lim + '` est stricte.' },
            { texte: String(n - 1), feedback: 'Le premier tour a lieu avec x = ' + d + '.' },
            { texte: String(lim - d), feedback: 'x augmente de ' + p + ' à chaque tour, pas de 1.' },
            { texte: String(n2 === n ? n + 2 : n2), feedback: 'Fais un tableau des valeurs de x.' },
          ];
          expl = 'x prend les valeurs ' + pyRange(d, lim, p).join(', ') + ' : ' + n + ' tours.';
        }
      } else {
        const N = rng.int(4, 7);
        const v = rng.pick(['i', 'N', 'i+1']);
        const borne = v === 'i' ? 'i' : v === 'N' ? String(N) : 'i + 1';
        code = 'for i in range(' + N + '):\n    for j in range(' + borne + '):\n        print("NSI")';
        n = 0; for (let i = 0; i < N; i++) n += v === 'i' ? i : v === 'N' ? N : i + 1;
        leurres = [
          { texte: String(N * N), feedback: 'La boucle intérieure ne fait pas toujours ' + N + ' tours : elle dépend de i.' },
          { texte: String(N * (N + 1) / 2), feedback: 'Compte les tours de la boucle intérieure pour chaque valeur de i.' },
          { texte: String(N * (N - 1) / 2), feedback: 'Pour i = 0, la boucle intérieure fait ' + (v === 'i' ? 0 : v === 'N' ? N : 1) + ' tour(s).' },
          { texte: String(2 * N), feedback: 'Les boucles sont imbriquées : les nombres de tours se multiplient ou s’additionnent pour chaque i.' },
          { texte: String(N), feedback: 'Il y a deux boucles imbriquées.' },
        ];
        expl = 'Pour i allant de 0 à ' + (N - 1) + ', la boucle intérieure fait ' + Array.from({ length: N }, (_, i) => (v === 'i' ? i : v === 'N' ? N : i + 1)).join(' + ') + ' = ' + n + ' tours.';
      }
      return {
        consigne: 'Combien de fois le mot NSI est-il affiché ?',
        code, choix: qcm({ texte: String(n) }, leurres, rng),
        indice: 'Écris la liste des valeurs prises par la variable de boucle.',
        explication: expl,
      };
    },
  });

  // ---------- 3. Accumulateur dans une boucle for ----------
  E.push({
    id: 'b-accu', theme: ['boucles', 'snt-boucles'], notion: 'Accumuler dans une boucle', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      let code, r, leurres, expl;
      if (niv === 1) {
        const a = rng.int(0, 4), b = a + rng.int(3, 5);
        code = 's = 0\nfor i in range(' + a + ', ' + b + '):\n    s = s + i';
        const vals = pyRange(a, b);
        r = somme(vals);
        leurres = [
          { texte: String(r + b), feedback: 'i ne prend pas la valeur ' + b + ' : la borne de fin est exclue.' },
          { texte: String(b - 1), feedback: 'C’est la dernière valeur de i, mais s accumule toutes les valeurs.' },
          { texte: String(r - a > 0 && a > 0 ? r - a : r + b + 1), feedback: 'La première valeur ' + a + ' est bien ajoutée.' },
          { texte: String(vals.length), feedback: 'C’est le nombre de tours ; s additionne les valeurs de i.' },
        ];
        expl = 's = ' + vals.join(' + ') + ' = ' + r + '.';
      } else if (niv === 2) {
        const n = rng.int(7, 12), k = rng.pick([2, 3]);
        code = 's = 0\nfor i in range(' + n + '):\n    if i % ' + k + ' == 0:\n        s = s + i';
        const vals = pyRange(n).filter((i) => i % k === 0);
        r = somme(vals);
        leurres = [
          { texte: String(somme(pyRange(n))), feedback: 'Seules les valeurs de i multiples de ' + k + ' sont ajoutées.' },
          { texte: String(vals.length), feedback: 'On ajoute i, pas 1 : s n’est pas un compteur.' },
          { texte: String(somme(pyRange(n + 1).filter((i) => i % k === 0))), feedback: 'i ne prend pas la valeur ' + n + '.' },
          { texte: String(somme(pyRange(n).filter((i) => i % k !== 0))), feedback: '`i % ' + k + ' == 0` signifie « i est un multiple de ' + k + ' ».' },
        ];
        expl = 'Les multiples de ' + k + ' entre 0 et ' + (n - 1) + ' sont ' + vals.join(', ') + ', donc s = ' + r + '.';
      } else {
        const d = rng.int(1, 3), n = rng.int(3, 5), m = rng.pick([2, 3]);
        code = 'x = ' + d + '\nfor i in range(' + n + '):\n    x = ' + m + ' * x + i';
        const etapes = [d]; let x = d;
        for (let i = 0; i < n; i++) { x = m * x + i; etapes.push(x); }
        r = x;
        let y = d; for (let i = 1; i <= n; i++) y = m * y + i;
        let z = d; for (let i = 0; i < n - 1; i++) z = m * z + i;
        let w = d; for (let i = 0; i < n; i++) w = m * w;
        leurres = [
          { texte: String(y), feedback: 'i commence à 0, pas à 1.' },
          { texte: String(z), feedback: 'La boucle fait ' + n + ' tours, pas ' + (n - 1) + '.' },
          { texte: String(w), feedback: 'N’oublie pas d’ajouter i à chaque tour.' },
          { texte: String(r + n), feedback: 'Fais un tableau avec les valeurs de i et de x à chaque tour.' },
        ];
        expl = 'Valeurs successives de x : ' + etapes.join(' → ') + '.';
      }
      return {
        consigne: (niv === 3 ? 'Quelle est la valeur de x' : 'Quelle est la valeur de s') + ' à la fin de l’exécution ?',
        code, choix: qcm({ texte: String(r) }, leurres, rng),
        indice: 'Fais un tableau : une ligne par tour de boucle, une colonne par variable.',
        explication: expl,
      };
    },
  });

  // ---------- 4. Boucle while ----------
  E.push({
    id: 'b-while', theme: ['boucles', 'snt-boucles'], notion: 'La boucle while', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      let code, r, leurres, expl, consigne;
      if (niv === 1) {
        const a = rng.int(0, 2), n = a + rng.int(3, 5);
        code = 's = 0\ni = ' + a + '\nwhile i < ' + n + ':\n    s = s + i\n    i = i + 1';
        const s = somme(pyRange(a, n));
        r = py(new Tuple([s, n]));
        consigne = 'Quelle est la valeur du couple `(s, i)` à la fin de l’exécution ?';
        leurres = [
          { texte: py(new Tuple([s, n - 1])), feedback: 'La boucle s’arrête quand la condition `i < ' + n + '` devient fausse, donc quand i vaut ' + n + '.' },
          { texte: py(new Tuple([s + n, n + 1])), feedback: 'Le tour avec i = ' + n + ' n’a pas lieu : la condition est stricte.' },
          { texte: py(new Tuple([s + n, n])), feedback: 'Quand i vaut ' + n + ', on sort de la boucle sans ajouter i à s.' },
          { texte: py(new Tuple([s - (n - 1), n - 1])), feedback: 'Le dernier tour se fait avec i = ' + (n - 1) + '.' },
        ];
        expl = 's = ' + pyRange(a, n).join(' + ') + ' = ' + s + ', et la boucle s’arrête quand i vaut ' + n + '.';
      } else if (niv === 2) {
        const k = rng.pick([2, 3]), N = rng.int(20, 200);
        code = 'u = 1\nn = 0\nwhile u < ' + N + ':\n    u = u * ' + k + '\n    n = n + 1';
        let u = 1, n = 0; while (u < N) { u *= k; n++; }
        r = String(n);
        consigne = 'Quelle est la valeur de n à la fin de l’exécution ?';
        leurres = [
          { texte: String(n - 1), feedback: 'À la sortie, u vaut ' + u + ' : il a fallu ' + n + ' multiplications.' },
          { texte: String(n + 1), feedback: 'On s’arrête dès que u atteint ou dépasse ' + N + '.' },
          { texte: String(u), feedback: 'C’est la valeur finale de u ; n compte les tours.' },
          { texte: String(Math.floor(N / k)), feedback: 'u est multiplié par ' + k + ' à chaque tour, il ne s’agit pas d’une division.' },
        ];
        const vals = []; let v = 1; while (v < N) { vals.push(v); v *= k; } vals.push(v);
        expl = 'u prend les valeurs ' + vals.join(', ') + ' : ' + n + ' tours.';
      } else {
        const x0 = rng.int(40, 300);
        code = 'x = ' + x0 + '\nc = 0\nwhile x > 1:\n    x = x // 2\n    c = c + 1';
        let x = x0, c = 0; const vals = [x];
        while (x > 1) { x = Math.floor(x / 2); c++; vals.push(x); }
        r = py(new Tuple([x, c]));
        consigne = 'Quelle est la valeur du couple `(x, c)` à la fin de l’exécution ?';
        leurres = [
          { texte: py(new Tuple([0, c + 1])), feedback: 'Quand x vaut 1, la condition `x > 1` est fausse : on sort de la boucle.' },
          { texte: py(new Tuple([1, c - 1])), feedback: 'Compte bien chaque division : ' + vals.join(' → ') + '.' },
          { texte: py(new Tuple([1, c + 1])), feedback: 'Le dernier tour fait passer x à 1, pas plus.' },
          { texte: py(new Tuple([x0 / 2 ** c, c])), feedback: '`//` est la division entière : le résultat est toujours un entier.' },
        ];
        expl = 'x prend les valeurs ' + vals.join(' → ') + ' (division entière par 2) : ' + c + ' tours.';
      }
      return {
        consigne, code, choix: qcm({ texte: r }, leurres, rng),
        indice: 'Avant chaque tour, Python teste la condition. On sort dès qu’elle est fausse.',
        explication: expl,
      };
    },
  });

  // ---------- 5. Compléter une boucle for (somme, produit, comptage) ----------
  E.push({
    id: 'b-trous-for', theme: ['boucles', 'snt-boucles'], notion: 'Écrire une boucle for', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      const variante = rng.pick(['somme', 'produit', 'carres', 'multiples']);
      let modele, cases, consigne, expl;
      const n = rng.int(5, 20);
      const finCase = {
        val: 'n + 1', alt: ['n+1'], leurres: ['n', 'n - 1'],
        erreurs: { 'n': '`range(1, n)` s’arrête à n − 1 : il faut aller jusqu’à `n + 1` pour inclure n.', 'n-1': 'La borne de fin est exclue : il faut `n + 1` pour inclure n.' },
        aide: 'La borne de fin de range est exclue.',
      };
      if (variante === 'somme') {
        consigne = 'Complète la fonction pour qu’elle renvoie la somme des entiers de 1 à n.';
        modele = 'def somme(n):\n    s = {{init}}\n    for i in range({{debut}}, {{fin}}):\n        s = {{maj}}\n    return {{ret}}';
        cases = {
          init: { val: '0', leurres: ['1', 'n'], erreurs: { '1': 'On ajoute des nombres : on part de 0, sinon on compte 1 de trop.' } },
          debut: { val: '1', alt: ['0'], leurres: ['2'] },
          fin: finCase,
          maj: { val: 's + i', alt: ['i + s'], leurres: ['s + 1', 'i'], erreurs: { 's+1': 's + 1 compte les tours ; on veut ajouter la valeur de i.' } },
          ret: { val: 's', leurres: ['i'] },
        };
        expl = 'On part de s = 0 et on ajoute chaque i de 1 à n : `range(1, n + 1)`.';
      } else if (variante === 'produit') {
        consigne = 'Complète la fonction pour qu’elle renvoie le produit 1 × 2 × … × n (factorielle de n).';
        modele = 'def factorielle(n):\n    p = {{init}}\n    for i in range({{debut}}, {{fin}}):\n        p = p {{op}} i\n    return {{ret}}';
        cases = {
          init: { val: '1', leurres: ['0'], erreurs: { '0': 'Si p vaut 0 au départ, tous les produits valent 0. Pour un produit, on part de 1.' } },
          debut: { val: '1', alt: ['2'], leurres: ['0'], erreurs: { '0': 'Si i vaut 0 au premier tour, p devient 0.' } },
          fin: finCase,
          op: { val: '*', leurres: ['+', '**'] },
          ret: { val: 'p', leurres: ['i'] },
        };
        expl = 'Pour un produit, on part de 1 (élément neutre de la multiplication) et on multiplie par chaque i de 1 à n.';
      } else if (variante === 'carres') {
        consigne = 'Complète la fonction pour qu’elle renvoie 1² + 2² + … + n².';
        modele = 'def somme_carres(n):\n    s = {{init}}\n    for i in range({{debut}}, {{fin}}):\n        s = s + {{terme}}\n    return {{ret}}';
        cases = {
          init: { val: '0', leurres: ['1'] },
          debut: { val: '1', alt: ['0'], leurres: ['2'] },
          fin: finCase,
          terme: { val: 'i**2', alt: ['i*i', 'i ** 2'], leurres: ['i*2', 'i^2'], erreurs: { 'i*2': '`i*2` est le double de i. Le carré s’écrit `i**2` ou `i*i`.', 'i^2': 'En Python, la puissance s’écrit `**`, pas `^`.' } },
          ret: { val: 's', leurres: ['i'] },
        };
        expl = 'Le carré de i s’écrit `i**2` (ou `i*i`) ; on additionne pour i de 1 à n.';
      } else {
        const k = rng.pick([3, 5, 7]);
        consigne = 'Complète la fonction pour qu’elle renvoie le nombre de multiples de ' + k + ' entre 1 et n (inclus).';
        modele = 'def nb_multiples(n):\n    c = {{init}}\n    for i in range(1, {{fin}}):\n        if i {{op}} ' + k + ' == 0:\n            c = {{maj}}\n    return {{ret}}';
        cases = {
          init: { val: '0', leurres: ['1'] },
          fin: finCase,
          op: { val: '%', leurres: ['//', '/'], erreurs: { '//': '`//` donne le quotient. Pour tester si i est un multiple, on regarde le reste : `i % ' + k + '`.', '/': 'Le reste de la division s’obtient avec `%`.' } },
          maj: { val: 'c + 1', alt: ['1 + c'], leurres: ['c + i'], erreurs: { 'c+i': 'On compte : c augmente de 1, pas de i.' } },
          ret: { val: 'c', leurres: ['i'] },
        };
        expl = 'i est un multiple de ' + k + ' quand le reste `i % ' + k + '` vaut 0 ; on augmente alors le compteur c de 1.';
      }
      const noms = Object.keys(cases);
      const nb = niv === 1 ? 2 : niv === 2 ? 3 : noms.length;
      const t = trouer(modele, cases, noms, rng, nb, niv >= 2 ? ['fin'] : []);
      return { consigne, code: t.code, trous: t.trous, indice: 'Pense à la valeur de départ et à la borne de fin de range (exclue).', explication: expl };
    },
  });

  // ---------- 6. Compléter un range pour obtenir des valeurs ----------
  E.push({
    id: 'b-trous-range', theme: ['boucles', 'snt-boucles'], notion: 'La fonction range', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      let cible, modele, nb, consigne;
      if (niv === 1) {
        const a = rng.int(1, 5), b = a + rng.int(4, 8);
        cible = pyRange(a, b + 1);
        consigne = 'Complète pour que le programme affiche les entiers de ' + a + ' à ' + b + ' (inclus).';
        modele = 'for i in range(⟦0⟧, ⟦1⟧):\n    print(i)';
        nb = 2;
      } else if (niv === 2) {
        const c = rng.pick([2, 3, 5]), a = c * rng.int(0, 2), b = a + c * rng.int(4, 7);
        cible = pyRange(a, b + 1, c);
        consigne = 'Complète pour que le programme affiche ' + cible.join(', ') + '.';
        modele = 'for i in range(⟦0⟧, ⟦1⟧, ⟦2⟧):\n    print(i)';
        nb = 3;
      } else {
        const c = rng.pick([1, 2, 3]), b = rng.int(0, 3), a = b + c * rng.int(4, 6);
        cible = pyRange(a, b - 1, -c);
        consigne = 'Complète pour que le programme affiche ' + cible.join(', ') + ' (dans cet ordre).';
        modele = 'for i in range(⟦0⟧, ⟦1⟧, ⟦2⟧):\n    print(i)';
        nb = 3;
      }
      const pas = cible.length > 1 ? cible[1] - cible[0] : 1;
      const canon = [cible[0], cible[cible.length - 1] + pas, pas].slice(0, nb).map(String);
      const leurresPar = [
        [String(cible[0] + pas), String(cible[0] - 1)],
        [String(cible[cible.length - 1]), String(cible[cible.length - 1] + 2 * pas)],
        [String(-pas), String(pas + 1)],
      ];
      const trous = canon.map((v, i) => ({ attendu: [v], leurres: leurresPar[i], erreurs: {}, aide: '' }));
      trous[1].erreurs[String(cible[cible.length - 1])] = 'La borne de fin est exclue : avec ' + cible[cible.length - 1] + ', la dernière valeur ne serait pas affichée.';
      // Vérification « intelligente » : toute combinaison qui produit les bonnes valeurs est acceptée.
      const verifier = (rep) => {
        const nums = rep.map((s) => (/^-?\d+$/.test(String(s).trim()) ? parseInt(s, 10) : NaN));
        if (nums.every((x) => !isNaN(x)) && (nb < 3 || nums[2] !== 0)) {
          const obtenu = nb === 2 ? pyRange(nums[0], nums[1]) : pyRange(nums[0], nums[1], nums[2]);
          if (py(obtenu) === py(cible)) return rep.map(() => true);
        }
        return null; // sinon : correction case par case
      };
      return {
        consigne, code: modele, trous, verifier,
        indice: '`range(debut, fin, pas)` : la valeur `fin` n’est jamais atteinte.' + (niv === 3 ? ' Pour compter à rebours, le pas est négatif.' : ''),
        explication: 'Une solution : `range(' + canon.join(', ') + ')`. La borne de fin doit dépasser la dernière valeur voulue' + (niv === 3 ? ' (ici, être en dessous, puisqu’on descend).' : '.'),
      };
    },
  });

  // ---------- 7. Compléter une boucle while ----------
  E.push({
    id: 'b-trous-while', theme: ['boucles', 'snt-boucles'], notion: 'La boucle while', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      if (niv === 1) {
        const d = rng.int(5, 12);
        const modele = 'n = {{init}}\nwhile n {{op}} 0:\n    print(n)\n    n = {{maj}}';
        const cases = {
          init: { val: String(d), leurres: [String(d + 1), '0'] },
          op: { val: '>', alt: ['!='], leurres: ['<', '>='], erreurs: { '>=': 'Avec `>=`, le programme afficherait aussi 0.', '<': 'Au départ n vaut ' + d + ' : la condition `n < 0` est fausse, la boucle ne s’exécuterait jamais.' } },
          maj: { val: 'n - 1', alt: ['n-1'], leurres: ['n + 1', 'n'], erreurs: { 'n+1': 'n augmenterait sans fin : la boucle ne s’arrêterait jamais.', 'n': 'n ne change jamais : boucle infinie !' } },
        };
        const t = trouer(modele, cases, ['init', 'op', 'maj'], rng, 2);
        return {
          consigne: 'Complète pour que le programme affiche ' + d + ', ' + (d - 1) + ', …, 1 (un compte à rebours).',
          code: t.code, trous: t.trous,
          indice: 'Que doit valoir n au départ ? Quand faut-il s’arrêter ?',
          explication: 'On part de n = ' + d + ', on affiche tant que n > 0, et on enlève 1 à chaque tour (sinon la boucle ne s’arrête jamais).',
        };
      }
      const k = rng.pick([2, 3]), p = rng.int(4, 8), N = rng.chance(0.5) ? k ** p : rng.int(50, 900);
      let s = 0; while (k ** s <= N) s++;
      const modele = 'n = {{init}}\nwhile ' + k + '**n {{op}} ' + N + ':\n    n = {{maj}}\nprint(n)';
      const cases = {
        init: { val: '0', leurres: ['1'] },
        op: { val: '<=', leurres: ['<', '>', '>='], erreurs: { '<': (k ** (s - 1) === N ? 'Ici ' + k + '**' + (s - 1) + ' vaut exactement ' + N + ' : avec `<`, on s’arrêterait à n = ' + (s - 1) + ', alors que ' + k + '**' + (s - 1) + ' n’est pas strictement supérieur à ' + N + '.' : 'Attention : on cherche ' + k + '**n > ' + N + ', donc on continue tant que ' + k + '**n <= ' + N + '.'), '>': 'La boucle doit continuer tant que l’on n’a PAS dépassé ' + N + '.' } },
        maj: { val: 'n + 1', alt: ['n+1', '1 + n'], leurres: ['n * ' + k, 'n - 1'] },
      };
      const t = trouer(modele, cases, ['init', 'op', 'maj'], rng, niv === 2 ? 2 : 3, ['op']);
      return {
        consigne: 'Complète pour que le programme affiche le plus petit entier n tel que ' + k + '**n > ' + N + '.',
        code: t.code, trous: t.trous,
        indice: 'La boucle tourne tant que la condition est vraie : elle doit donc décrire ce qui n’est pas encore atteint.',
        explication: 'On continue tant que `' + k + '**n <= ' + N + '` (contraire de `' + k + '**n > ' + N + '`). Résultat : n = ' + s + ' car ' + k + '**' + s + ' = ' + k ** s + '.',
      };
    },
  });
})();
