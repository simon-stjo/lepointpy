// Terminale NSI : dictionnaires et programmation orientée objet.
(function () {
  const { py, qcm, trouer, Tuple, Dico } = globalThis.Outils;
  const E = globalThis.EXOS;
  const D = (o) => new Dico(o.map((p) => p.slice()));

  const STOCKS = [['pomme', 'poire', 'kiwi', 'banane', 'fraise'], ['lundi', 'mardi', 'jeudi', 'vendredi'], ['Alice', 'Bilal', 'Chloé', 'Dylan', 'Emma']];

  // ================= DICTIONNAIRES =================
  E.push({
    id: 't-dico', theme: 'tnsi-dict', notion: 'Dictionnaires', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const cles = rng.shuffle(rng.pick(STOCKS)).slice(0, 3);
      const vals = rng.distincts(3, 1, 20);
      const paires = cles.map((k, i) => [k, vals[i]]);
      const code0 = 'd = ' + py(D(paires));
      if (niv === 1) {
        const forme = rng.pick(['acces', 'len', 'inCle', 'inVal']);
        const i = rng.int(0, 2), k = cles[i];
        if (forme === 'acces') return {
          consigne: 'Quelle est la valeur de `d[' + py(k) + ']` ?', code: code0,
          choix: qcm({ texte: String(vals[i]) }, [
            { texte: py(k), feedback: 'd[clé] donne la VALEUR associée à la clé.' },
            { texte: String(vals[(i + 1) % 3]), feedback: 'C’est la valeur associée à ' + py(cles[(i + 1) % 3]) + '.' },
            { texte: String(i), feedback: 'Un dictionnaire n’utilise pas d’indices : on accède à une valeur par sa clé.' },
            { texte: 'une erreur', code: false, feedback: 'La clé ' + py(k) + ' existe bien dans d.' },
          ], rng),
          indice: 'Cherche la clé ' + py(k) + ' et lis la valeur écrite après les deux-points.',
          explication: 'La clé ' + py(k) + ' est associée à la valeur ' + vals[i] + '.',
        };
        if (forme === 'len') return {
          consigne: 'Quelle est la valeur de `len(d)` ?', code: code0,
          choix: qcm({ texte: '3' }, [
            { texte: '6', feedback: 'len compte les couples clé-valeur, pas les clés et les valeurs séparément.' },
            { texte: '2', feedback: 'len donne le nombre de clés.' },
            { texte: String(vals[0] + vals[1] + vals[2]), feedback: 'len ne fait pas la somme des valeurs.' },
          ], rng),
          explication: 'd contient 3 couples clé-valeur.',
        };
        const v = forme === 'inCle' ? k : vals[i];
        const r = forme === 'inCle';
        return {
          consigne: 'Quelle est la valeur de l’expression `' + py(v) + ' in d` ?', code: code0,
          choix: qcm({ texte: r ? 'True' : 'False' }, [
            { texte: r ? 'False' : 'True', feedback: r ? py(k) + ' est bien une clé de d.' : '`in` teste les CLÉS d’un dictionnaire, pas les valeurs : ' + vals[i] + ' n’est pas une clé.' },
            { texte: 'une erreur', code: false, feedback: '`in` fonctionne avec un dictionnaire : il teste la présence d’une clé.' },
          ], rng),
          indice: '`x in d` teste si x est une clé de d.',
          explication: '`in` teste les clés : ' + py(v) + (r ? ' est une clé de d.' : ' n’est pas une clé de d (c’est une valeur).'),
        };
      }
      if (niv === 2) {
        const forme = rng.pick(['ajout', 'maj', 'somme', 'erreur']);
        if (forme === 'ajout' || forme === 'maj') {
          const i = rng.int(0, 2), autre = rng.pick(STOCKS[0].concat(STOCKS[2]).filter((x) => !cles.includes(x))), v = rng.int(21, 40);
          const k = forme === 'ajout' ? autre : cles[i];
          const code = code0 + '\nd[' + py(k) + '] = ' + (forme === 'maj' ? 'd[' + py(k) + '] + ' + v : v);
          const res = forme === 'ajout' ? paires.concat([[k, v]]) : paires.map((p, j) => (j === i ? [p[0], p[1] + v] : p));
          return {
            consigne: 'Quelle est la valeur de d à la fin de l’exécution ?', code,
            choix: qcm({ texte: py(D(res)) }, forme === 'ajout' ? [
              { texte: 'une erreur', code: false, feedback: 'Affecter une valeur à une clé qui n’existe pas l’AJOUTE au dictionnaire.' },
              { texte: py(D(paires)), feedback: 'Le dictionnaire est modifié : une nouvelle clé est ajoutée.' },
              { texte: py(D([[k, v]].concat(paires))), feedback: 'Les nouvelles clés s’ajoutent à la fin.' },
            ] : [
              { texte: py(D(paires.map((p, j) => (j === i ? [p[0], v] : p)))), feedback: 'On ajoute ' + v + ' à l’ancienne valeur ' + vals[i] + '.' },
              { texte: py(D(paires.concat([[k, vals[i] + v]]))), feedback: 'La clé existe déjà : sa valeur est remplacée, il n’y a pas de doublon.' },
              { texte: py(D(paires)), feedback: 'L’affectation modifie bien le dictionnaire.' },
            ], rng),
            indice: forme === 'ajout' ? 'La clé ' + py(k) + ' existe-t-elle déjà ?' : 'Calcule la nouvelle valeur associée à ' + py(k) + '.',
            explication: forme === 'ajout' ? 'La clé ' + py(k) + ' n’existait pas : elle est ajoutée avec la valeur ' + v + '.' : 'La valeur associée à ' + py(k) + ' passe de ' + vals[i] + ' à ' + (vals[i] + v) + '.',
          };
        }
        if (forme === 'somme') {
          const s = vals[0] + vals[1] + vals[2];
          return {
            consigne: 'Quelle est la valeur de s à la fin de l’exécution ?', code: code0 + '\ns = 0\nfor cle in d:\n    s = s + d[cle]',
            choix: qcm({ texte: String(s) }, [
              { texte: 'une erreur', code: false, feedback: '`for cle in d` parcourt les clés ; `d[cle]` donne la valeur associée, que l’on peut additionner.' },
              { texte: String(vals[2]), feedback: 's accumule toutes les valeurs.' },
              { texte: '3', feedback: 'On additionne les valeurs, on ne compte pas les clés.' },
            ], rng),
            indice: '`for cle in d` : cle prend successivement chaque clé du dictionnaire.',
            explication: 's = ' + vals.join(' + ') + ' = ' + s + '.',
          };
        }
        const absent = rng.pick(STOCKS[0].filter((x) => !cles.includes(x)));
        return {
          consigne: 'Que se passe-t-il quand on évalue `d[' + py(absent) + ']` ?', code: code0,
          choix: qcm({ texte: 'Python déclenche une erreur (KeyError)', code: false }, [
            { texte: 'cela vaut None', code: false, feedback: 'Python ne renvoie pas None : il déclenche une erreur. Pour éviter l’erreur, on peut tester avec `in` ou utiliser `d.get(…)`.' },
            { texte: 'cela vaut 0', code: false, feedback: 'Une clé absente n’a pas de valeur par défaut.' },
            { texte: 'la clé est ajoutée avec la valeur 0', code: false, feedback: 'Lire une clé absente ne l’ajoute pas.' },
          ], rng),
          indice: 'La clé ' + py(absent) + ' est-elle dans d ?',
          explication: 'La clé ' + py(absent) + ' n’existe pas : Python déclenche une `KeyError`.',
        };
      }
      // niveau 3 : compter les occurrences
      const mot = rng.pick(['banane', 'ananas', 'abracadabra', 'cocorico', 'papaye', 'mississippi', 'barbara']);
      const comptes = [];
      for (const c of mot) { const p = comptes.find((x) => x[0] === c); if (p) p[1]++; else comptes.push([c, 1]); }
      if (rng.chance(0.5)) {
        const code = 'def compte(mot):\n    d = {}\n    for c in mot:\n        if c in d:\n            d[c] = d[c] + 1\n        else:\n            d[c] = 1\n    return d';
        return {
          consigne: 'Que renvoie l’appel `compte(' + py(mot) + ')` ?', code,
          choix: qcm({ texte: py(D(comptes)) }, [
            { texte: py(D(comptes.map(([c]) => [c, 1]))), feedback: 'Quand la lettre est déjà une clé, on augmente son compteur de 1.' },
            { texte: py(D(comptes.map(([c, n]) => [c, n - 1]))), feedback: 'La première occurrence d’une lettre crée la clé avec la valeur 1.' },
            { texte: py(D(mot.split('').map((c) => [c, 1]).filter((p, i, a) => a.findIndex((q) => q[0] === p[0]) === i).reverse())), feedback: 'Les clés sont rangées dans l’ordre où elles sont ajoutées.' },
          ], rng),
          indice: 'Parcours le mot lettre par lettre en mettant à jour le dictionnaire.',
          explication: 'Le dictionnaire associe à chaque lettre son nombre d’occurrences : ' + py(D(comptes)) + '.',
        };
      }
      const [km, vm] = comptes.reduce((a, b) => (b[1] > a[1] ? b : a));
      return {
        consigne: 'Quelle est la valeur de m à la fin de l’exécution ?', code: 'd = ' + py(D(comptes)) + '\nm = None\nfor c in d:\n    if m is None or d[c] > d[m]:\n        m = c',
        choix: qcm({ texte: py(km) }, [
          { texte: String(vm), feedback: 'm reçoit la clé c, pas la valeur d[c].' },
          { texte: py(comptes[comptes.length - 1][0]), feedback: 'm n’est modifié que si d[c] est plus grand que d[m].' },
          { texte: py(comptes[0][0] === km ? comptes[1][0] : comptes[0][0]), feedback: 'Compare les valeurs associées à chaque clé.' },
        ], rng),
        indice: 'm mémorise la clé dont la valeur est la plus grande.',
        explication: 'La plus grande valeur est ' + vm + ', associée à la clé ' + py(km) + '.',
      };
    },
  });

  // ================= PROGRAMMATION ORIENTÉE OBJET =================
  const COMPTE = 'class Compte:\n    def __init__(self, titulaire, solde):\n        self.titulaire = titulaire\n        self.solde = solde\n\n    def deposer(self, montant):\n        self.solde = self.solde + montant\n\n    def retirer(self, montant):\n        if montant <= self.solde:\n            self.solde = self.solde - montant';
  const POINT = 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def deplacer(self, dx, dy):\n        self.x = self.x + dx\n        self.y = self.y + dy\n\n    def norme2(self):\n        return self.x**2 + self.y**2';
  E.push({
    id: 't-poo', theme: 'tnsi-poo', notion: 'Classes et objets', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const x = rng.int(-5, 9), y = rng.int(-5, 9);
      if (niv === 1) {
        const forme = rng.pick(['attribut', 'deplacer', 'vocab']);
        if (forme === 'attribut') {
          const quoi = rng.pick(['x', 'y']), r = quoi === 'x' ? x : y;
          return {
            consigne: 'Quelle est la valeur de `p.' + quoi + '` à la fin de l’exécution ?', code: POINT + '\n\np = Point(' + x + ', ' + y + ')',
            choix: qcm({ texte: String(r) }, [
              { texte: String(quoi === 'x' ? y : x), feedback: 'Le premier paramètre de Point est x, le second y.' },
              { texte: py(quoi), feedback: '`p.' + quoi + '` est la valeur de l’attribut, pas son nom.' },
              { texte: 'une erreur', code: false, feedback: 'L’attribut ' + quoi + ' est créé dans `__init__`.' },
            ], rng),
            indice: 'À la création, `__init__` reçoit x = ' + x + ' et y = ' + y + '.',
            explication: '`Point(' + x + ', ' + y + ')` appelle `__init__`, qui crée les attributs x = ' + x + ' et y = ' + y + '.',
          };
        }
        if (forme === 'deplacer') {
          const dx = rng.int(1, 5), dy = rng.int(-4, 4);
          return {
            consigne: 'Que vaut le couple `(p.x, p.y)` à la fin de l’exécution ?', code: POINT + '\n\np = Point(' + x + ', ' + y + ')\np.deplacer(' + dx + ', ' + dy + ')',
            choix: qcm({ texte: py(new Tuple([x + dx, y + dy])) }, [
              { texte: py(new Tuple([x, y])), feedback: 'La méthode deplacer modifie les attributs de p.' },
              { texte: py(new Tuple([dx, dy])), feedback: 'On AJOUTE dx et dy aux coordonnées.' },
              { texte: py(new Tuple([x + dy, y + dx])), feedback: 'dx s’ajoute à x, dy à y.' },
            ], rng),
            indice: 'Dans deplacer, self désigne l’objet p.',
            explication: 'p.x devient ' + x + ' + ' + dx + ' = ' + (x + dx) + ' et p.y devient ' + y + ' + ' + dy + ' = ' + (y + dy) + '.',
          };
        }
        const Q = rng.pick([
          ['Dans ce code, que désigne `Point` ?', 'une classe', [['un objet', '`Point` est le modèle (la classe) ; `p` est un objet de cette classe.'], ['une méthode', 'Les méthodes sont les fonctions définies dans la classe (deplacer, norme2).'], ['un attribut', 'Les attributs sont x et y.']]],
          ['Dans ce code, que sont `x` et `y` pour l’objet p ?', 'des attributs', [['des méthodes', 'Les méthodes sont deplacer et norme2.'], ['des classes', 'La classe est Point.'], ['des objets', 'p est l’objet ; x et y sont ses attributs.']]],
          ['Quand la méthode `__init__` est-elle exécutée ?', 'à la création d’un objet, par exemple `Point(1, 2)`', [['à chaque appel de deplacer', '`__init__` n’est exécutée qu’une fois par objet, à sa création.'], ['jamais : il faut l’appeler à la main', 'Python l’appelle automatiquement à la création de l’objet.'], ['à la fin du programme', '`__init__` initialise l’objet au moment de sa création.']]],
        ]);
        return {
          consigne: Q[0], code: POINT + '\n\np = Point(' + x + ', ' + y + ')',
          choix: qcm({ texte: Q[1], code: false }, Q[2].map(([t, f]) => ({ texte: t, code: false, feedback: f })), rng),
          explication: 'Point est une classe, p un objet (une instance) de cette classe, x et y ses attributs, deplacer et norme2 ses méthodes.',
        };
      }
      if (niv === 2) {
        const forme = rng.pick(['compte', 'norme', 'alias']);
        if (forme === 'compte') {
          const s0 = rng.pick([50, 100, 200]), dep = rng.int(1, 9) * 10, ret = rng.int(1, 30) * 10;
          let s = s0 + dep; const ok = ret <= s; if (ok) s -= ret;
          return {
            consigne: 'Quelle est la valeur de `c.solde` à la fin de l’exécution ?', code: COMPTE + '\n\nc = Compte("Léa", ' + s0 + ')\nc.deposer(' + dep + ')\nc.retirer(' + ret + ')',
            choix: qcm({ texte: String(s) }, [
              { texte: String(s0 + dep - ret), feedback: ok ? 'Refais le calcul.' : 'Le retrait n’a lieu que si le montant ne dépasse pas le solde (' + (s0 + dep) + ').' },
              { texte: String(s0 + dep), feedback: ok ? 'Le retrait est possible car ' + ret + ' ≤ ' + (s0 + dep) + '.' : 'C’est bien la bonne valeur… vérifie l’ordre des appels.' },
              { texte: String(s0), feedback: 'Les méthodes modifient l’attribut solde de l’objet.' },
              { texte: String(s0 - ret), feedback: 'Le dépôt a lieu avant le retrait.' },
            ], rng),
            indice: 'Suis l’évolution de self.solde après chaque appel de méthode.',
            explication: 'Solde : ' + s0 + ', puis ' + (s0 + dep) + ' après le dépôt, ' + (ok ? 'puis ' + s + ' après le retrait.' : 'et le retrait de ' + ret + ' est refusé (solde insuffisant).'),
          };
        }
        if (forme === 'norme') {
          return {
            consigne: 'Que renvoie l’appel `p.norme2()` ?', code: POINT + '\n\np = Point(' + x + ', ' + y + ')',
            choix: qcm({ texte: String(x * x + y * y) }, [
              { texte: String(2 * x + 2 * y), feedback: '`**2` est le carré.' },
              { texte: String(x + y), feedback: 'La méthode renvoie x² + y².' },
              { texte: 'une erreur', code: false, feedback: 'norme2 n’a pas besoin d’autre paramètre que self : `p.norme2()` est correct.' },
            ], rng),
            indice: 'Dans la méthode, self est p : self.x vaut ' + x + ' et self.y vaut ' + y + '.',
            explication: x + '² + ' + (y < 0 ? '(' + y + ')' : y) + '² = ' + (x * x + y * y) + '.',
          };
        }
        const nx = rng.int(10, 20);
        return {
          consigne: 'Quelle est la valeur de `p1.x` à la fin de l’exécution ?', code: POINT + '\n\np1 = Point(' + x + ', ' + y + ')\np2 = p1\np2.x = ' + nx,
          choix: qcm({ texte: String(nx) }, [
            { texte: String(x), feedback: '`p2 = p1` ne copie pas l’objet : p1 et p2 désignent le même objet. Modifier p2 modifie donc p1.' },
            { texte: 'une erreur', code: false, feedback: 'On peut modifier un attribut directement.' },
          ], rng),
          indice: 'Combien d’objets Point ont été créés ?',
          explication: 'Un seul objet a été créé ; p1 et p2 sont deux noms pour cet objet. p1.x vaut donc ' + nx + '.',
        };
      }
      const pts = [[rng.int(-5, 5), rng.int(-5, 5)], [rng.int(-5, 5), rng.int(-5, 5)], [rng.int(-5, 5), rng.int(-5, 5)]];
      if (rng.chance(0.5)) {
        const sx = pts.reduce((a, p) => a + p[0], 0);
        return {
          consigne: 'Quelle est la valeur de s à la fin de l’exécution ?', code: POINT + '\n\nL = [Point(' + pts.map((p) => p.join(', ')).join('), Point(') + ')]\ns = 0\nfor p in L:\n    s = s + p.x',
          choix: qcm({ texte: String(sx) }, [
            { texte: String(pts.reduce((a, p) => a + p[1], 0)), feedback: 'On additionne l’attribut x de chaque point.' },
            { texte: String(pts.reduce((a, p) => a + p[0] + p[1], 0)), feedback: 'Seul l’attribut x est ajouté.' },
            { texte: 'une erreur', code: false, feedback: 'Une liste peut contenir des objets ; p prend successivement chacun d’eux.' },
          ], rng),
          indice: 'p prend successivement chaque objet Point de la liste.',
          explication: 's = ' + pts.map((p) => p[0]).join(' + ') + ' = ' + sx + '.',
        };
      }
      return {
        consigne: 'On exécute ce code. Que se passe-t-il ?', code: 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def norme2():\n        return self.x**2 + self.y**2\n\np = Point(' + x + ', ' + y + ')\nn = p.norme2()',
        choix: qcm({ texte: 'Python déclenche une erreur à l’appel de norme2', code: false }, [
          { texte: 'n vaut ' + (x * x + y * y), code: false, feedback: 'Une méthode reçoit toujours l’objet comme premier paramètre : il manque `self` dans `def norme2():`.' },
          { texte: 'Python déclenche une erreur dès la création de p', code: false, feedback: '`__init__` est correcte : l’erreur arrive à l’appel de norme2.' },
          { texte: 'n vaut None', code: false, feedback: 'L’appel provoque une erreur (TypeError).' },
        ], rng),
        indice: 'Compare la définition de norme2 avec celle de `__init__`.',
        explication: 'Il manque le paramètre `self` : `p.norme2()` passe p en argument, mais la méthode n’en attend aucun, d’où une `TypeError`.',
      };
    },
  });

  // ================= CODES À TROUS =================
  const MOD = {
    occ: { th: 'tnsi-dict', consigne: 'Complète la fonction qui renvoie un dictionnaire associant à chaque lettre du mot son nombre d’occurrences.',
      modele: 'def compte(mot):\n    d = {{vide}}\n    for c in mot:\n        if c {{test}} d:\n            d[c] = {{inc}}\n        else:\n            d[c] = {{init}}\n    return d',
      cases: { vide: { val: '{}', leurres: ['[]', '0'], erreurs: { '[]': '`[]` est une liste vide ; un dictionnaire vide s’écrit `{}`.' } }, test: { val: 'in', leurres: ['==', 'not in'] }, inc: { val: 'd[c] + 1', alt: ['d[c]+1', '1 + d[c]'], leurres: ['c + 1', 'd + 1'] }, init: { val: '1', leurres: ['0', 'c'], erreurs: { '0': 'La lettre vient d’apparaître une fois : son compteur démarre à 1.' } } },
      expl: 'Si la lettre est déjà une clé, on augmente son compteur ; sinon, on crée la clé avec la valeur 1.' },
    somme: { th: 'tnsi-dict', consigne: 'Complète la fonction qui renvoie la somme des valeurs du dictionnaire d.',
      modele: 'def somme_valeurs(d):\n    s = {{init}}\n    for {{var}} in d:\n        s = s + {{val}}\n    return s',
      cases: { init: { val: '0', leurres: ['{}'] }, var: { val: 'cle', leurres: ['d[cle]'] }, val: { val: 'd[cle]', leurres: ['cle', 'd'], erreurs: { 'cle': '`for cle in d` parcourt les clés : la valeur est `d[cle]`.' } } },
      expl: 'On parcourt les clés et on ajoute la valeur associée `d[cle]`.' },
    inverse: { th: 'tnsi-dict', consigne: 'Complète la fonction qui renvoie le dictionnaire « inversé » (les valeurs deviennent les clés).',
      modele: 'def inverser(d):\n    res = {}\n    for k, v in d.{{meth}}:\n        res[{{cle}}] = {{valeur}}\n    return res',
      cases: { meth: { val: 'items()', leurres: ['keys()', 'values()'], erreurs: { 'keys()': '`keys()` ne donne que les clés ; pour obtenir les couples (clé, valeur), on utilise `items()`.' } }, cle: { val: 'v', leurres: ['k'] }, valeur: { val: 'k', leurres: ['v'] } },
      expl: '`d.items()` donne les couples (clé, valeur) ; dans res, v devient la clé et k la valeur.' },
    point: { th: 'tnsi-poo', consigne: 'Complète la définition de la classe Point.',
      modele: '{{kw}} Point:\n    def {{init}}(self, x, y):\n        {{a1}} = x\n        self.y = y\n\n    def norme2({{s}}):\n        return self.x**2 + self.y**2',
      cases: { kw: { val: 'class', leurres: ['def'] }, init: { val: '__init__', leurres: ['init', 'Point'], erreurs: { 'init': 'Le constructeur s’appelle `__init__`, avec deux tirets bas de chaque côté.' } }, a1: { val: 'self.x', leurres: ['x', 'Point.x'], erreurs: { 'x': 'Sans `self.`, x serait une simple variable locale, pas un attribut de l’objet.' } }, s: { val: 'self', leurres: ['x, y', 'Point'] } },
      expl: 'Une classe se définit avec `class`, son constructeur s’appelle `__init__`, et les attributs s’écrivent `self.nom`.' },
    compte: { th: 'tnsi-poo', consigne: 'Complète les méthodes de la classe Compte.',
      modele: 'class Compte:\n    def __init__(self, solde):\n        self.solde = solde\n\n    def deposer({{p}}, montant):\n        self.solde = {{dep}}\n\n    def retirer(self, montant):\n        if montant {{op}} self.solde:\n            self.solde = {{ret}}',
      cases: { p: { val: 'self', leurres: ['solde'] }, dep: { val: 'self.solde + montant', alt: ['self.solde+montant', 'montant + self.solde'], leurres: ['solde + montant', 'montant'] }, op: { val: '<=', leurres: ['>', '>='] }, ret: { val: 'self.solde - montant', alt: ['self.solde-montant'], leurres: ['montant - self.solde', 'solde - montant'] } },
      expl: 'Chaque méthode reçoit `self` en premier paramètre et modifie l’attribut `self.solde`.' },
    utilisation: { th: 'tnsi-poo', consigne: 'Complète pour créer un point A(3, 4), le déplacer de (1, -2), puis afficher sa nouvelle abscisse.',
      modele: 'A = {{cree}}\nA.{{meth}}(1, -2)\nprint({{attr}})',
      cases: { cree: { val: 'Point(3, 4)', alt: ['Point(3,4)'], leurres: ['Point()', 'Point'] }, meth: { val: 'deplacer', leurres: ['Point', 'self'] }, attr: { val: 'A.x', leurres: ['x', 'Point.x'] } },
      expl: 'On crée l’objet en appelant la classe, on appelle une méthode avec `objet.methode(…)`, et on lit un attribut avec `objet.attribut`.' },
  };
  const parTheme = {};
  for (const [k, M] of Object.entries(MOD)) (parTheme[M.th] = parTheme[M.th] || []).push(k);
  for (const [th, cles] of Object.entries(parTheme)) {
    E.push({
      id: 't-trous-' + th, theme: th, notion: th === 'tnsi-dict' ? 'Utiliser un dictionnaire' : 'Écrire une classe', niveaux: [1, 2, 3], types: ['trous'],
      gen(rng, niv) {
        const M = MOD[rng.pick(cles)];
        const noms = Object.keys(M.cases);
        const t = trouer(M.modele, M.cases, noms, rng, niv === 1 ? 1 : niv === 2 ? 2 : Math.min(4, noms.length));
        return { consigne: M.consigne, code: (M === MOD.utilisation ? POINT + '\n\n' : '') + t.code, trous: t.trous, indice: th === 'tnsi-dict' ? '`d[cle]` donne la valeur associée à cle ; `cle in d` teste si la clé existe.' : 'Dans une classe, chaque méthode a `self` comme premier paramètre, et les attributs s’écrivent `self.nom`.', explication: M.expl };
      },
    });
  }

  // ================= PARSONS =================
  globalThis.ajouterParsons('p-tnsi-dict', 'tnsi-dict', [
    { consigne: 'renvoie le nombre d’occurrences de chaque lettre du mot', entete: 'def compte(mot):',
      lignes: [[1, 'd = {}'], [1, 'for c in mot:'], [2, 'if c in d:'], [3, 'd[c] = d[c] + 1'], [2, 'else:'], [3, 'd[c] = 1'], [1, 'return d']],
      leurres: [[1, 'd = []', 'Un dictionnaire vide s’écrit `{}`.'], [3, 'd[c] = 0', 'À sa première apparition, la lettre a déjà 1 occurrence.']],
      expl: 'On crée la clé avec 1 à la première rencontre, puis on augmente le compteur.' },
    { consigne: 'renvoie la clé associée à la plus grande valeur', entete: 'def cle_max(d):',
      lignes: [[1, 'm = None'], [1, 'for c in d:'], [2, 'if m is None or d[c] > d[m]:'], [3, 'm = c'], [1, 'return m']],
      leurres: [[3, 'm = d[c]', 'On garde la clé c, pas la valeur.']],
      expl: 'm mémorise la clé dont la valeur est la plus grande rencontrée.' },
    { consigne: 'renvoie la somme des valeurs du dictionnaire', entete: 'def somme(d):',
      lignes: [[1, 's = 0'], [1, 'for cle in d:'], [2, 's = s + d[cle]'], [1, 'return s']],
      leurres: [[2, 's = s + cle', '`for cle in d` parcourt les clés ; la valeur est `d[cle]`.']],
      expl: 'On parcourt les clés et on additionne les valeurs associées.' },
  ]);
  globalThis.ajouterParsons('p-tnsi-poo', 'tnsi-poo', [
    { consigne: 'définisse une classe Rectangle avec une méthode aire', entete: 'class Rectangle:',
      lignes: [[1, 'def __init__(self, longueur, largeur):'], [2, 'self.longueur = longueur', 1], [2, 'self.largeur = largeur', 1], [1, 'def aire(self):'], [2, 'return self.longueur * self.largeur']],
      leurres: [[2, 'return longueur * largeur', 'Dans une méthode, les attributs s’écrivent `self.longueur` et `self.largeur`.'], [1, 'def aire():', 'Une méthode a toujours `self` comme premier paramètre.']],
      expl: 'Le constructeur crée les attributs, la méthode aire les utilise via self.' },
    { consigne: 'définisse une classe Compte avec une méthode deposer', entete: 'class Compte:',
      lignes: [[1, 'def __init__(self, titulaire):'], [2, 'self.titulaire = titulaire', 1], [2, 'self.solde = 0', 1], [1, 'def deposer(self, montant):'], [2, 'self.solde = self.solde + montant']],
      leurres: [[2, 'solde = solde + montant', 'Sans `self.`, on modifierait une variable locale, pas l’attribut de l’objet.']],
      expl: 'Chaque compte a un titulaire et un solde initial de 0 ; deposer modifie self.solde.' },
    { consigne: 'définisse une classe Eleve avec une méthode moyenne', entete: 'class Eleve:',
      lignes: [[1, 'def __init__(self, nom, notes):'], [2, 'self.nom = nom', 1], [2, 'self.notes = notes', 1], [1, 'def moyenne(self):'], [2, 'return sum(self.notes) / len(self.notes)']],
      leurres: [[2, 'return sum(notes) / len(notes)', 'notes n’existe pas dans la méthode : il faut `self.notes`.']],
      expl: 'Les attributs sont créés dans `__init__` et utilisés dans les méthodes via self.' },
  ]);
})();
