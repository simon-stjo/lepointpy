// Seconde SNT : variables, conditions, fonctions, photo numérique (les boucles réutilisent celles de NSI).
// Certains modèles servent aussi en Première ST2S (thème « Bases de Python »).
(function () {
  const { py, qcm, trouer, Tuple, Flottant, ERREUR } = globalThis.Outils;
  const E = globalThis.EXOS;

  // ================= VARIABLES =================
  E.push({
    id: 's-trace', theme: ['snt-var', 'st2s-bases'], notion: 'Affectations', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      if (niv === 1) {
        const x = rng.int(2, 9), y = rng.int(1, 9), k = rng.int(2, 4);
        const b = x + y, a = b * k;
        const quoi = rng.pick(['a', 'b']);
        const code = 'a = ' + x + '\nb = a + ' + y + '\na = b * ' + k;
        const r = quoi === 'a' ? a : b;
        const leurres = quoi === 'a' ? [
          { texte: String(x), feedback: 'La dernière ligne modifie a : c’est la dernière affectation qui compte.' },
          { texte: String(x * k), feedback: 'Au moment de la dernière ligne, b vaut ' + b + ' : a reçoit ' + b + ' × ' + k + '.' },
          { texte: String(b), feedback: 'C’est la valeur de b.' },
        ] : [
          { texte: String(x), feedback: 'b reçoit a + ' + y + ', soit ' + x + ' + ' + y + '.' },
          { texte: String(a + y), feedback: 'Quand on calcule b, a vaut encore ' + x + '. Modifier a ensuite ne change pas b.' },
          { texte: String(a), feedback: 'C’est la valeur finale de a.' },
        ];
        return {
          consigne: 'Quelle est la valeur de ' + quoi + ' à la fin de l’exécution ?', code,
          choix: qcm({ texte: String(r) }, leurres, rng),
          indice: 'Exécute les lignes une par une en notant la valeur de chaque variable.',
          explication: 'a = ' + x + ', puis b = ' + x + ' + ' + y + ' = ' + b + ', puis a = ' + b + ' × ' + k + ' = ' + a + '.',
        };
      }
      if (niv === 2) {
        if (rng.chance(0.5)) {
          const x = rng.int(1, 9); let y; do { y = rng.int(1, 9); } while (y === x);
          return {
            consigne: 'Ce programme veut échanger les valeurs de a et b. Que vaut le couple `(a, b)` à la fin ?',
            code: 'a = ' + x + '\nb = ' + y + '\na = b\nb = a',
            choix: qcm({ texte: py(new Tuple([y, y])) }, [
              { texte: py(new Tuple([y, x])), feedback: 'C’est ce qu’on voudrait, mais après `a = b`, l’ancienne valeur de a (' + x + ') est perdue.' },
              { texte: py(new Tuple([x, y])), feedback: 'Les affectations modifient bien les variables.' },
              { texte: py(new Tuple([x, x])), feedback: 'La première affectation est `a = b` : a prend la valeur de b.' },
            ], rng),
            indice: 'Après la ligne `a = b`, que vaut a ? Que reste-t-il de l’ancienne valeur de a ?',
            explication: 'Après `a = b`, a vaut ' + y + ' et l’ancienne valeur ' + x + ' est perdue ; `b = a` remet ' + y + ' dans b. Pour échanger, il faut une variable temporaire.',
          };
        }
        const n = rng.int(20, 99), d = rng.int(3, 9);
        return {
          consigne: 'Que vaut le couple `(q, r)` à la fin de l’exécution ?', code: 'n = ' + n + '\nq = n // ' + d + '\nr = n % ' + d,
          choix: qcm({ texte: py(new Tuple([Math.floor(n / d), n % d])) }, [
            { texte: py(new Tuple([new Flottant(n / d), n % d])), feedback: '`//` est la division entière : le résultat est un entier.' },
            { texte: py(new Tuple([n % d, Math.floor(n / d)])), feedback: '`//` donne le quotient et `%` le reste.' },
            { texte: py(new Tuple([Math.floor(n / d), n - d])), feedback: '`%` donne le reste de la division euclidienne.' },
          ], rng),
          indice: 'Écris la division euclidienne : ' + n + ' = ' + d + ' × q + r.',
          explication: n + ' = ' + d + ' × ' + Math.floor(n / d) + ' + ' + (n % d) + ' : q = ' + Math.floor(n / d) + ' et r = ' + (n % d) + '.',
        };
      }
      const x = rng.int(1, 9), y = rng.int(1, 9);
      return {
        consigne: 'Que vaut le couple `(a, b)` à la fin de l’exécution ?', code: 'a = ' + x + '\nb = ' + y + '\na, b = b, a + b',
        choix: qcm({ texte: py(new Tuple([y, x + y])) }, [
          { texte: py(new Tuple([y, 2 * y])), feedback: 'Dans `a, b = b, a + b`, les deux valeurs à droite sont calculées AVANT de modifier a et b : a + b vaut ' + (x + y) + '.' },
          { texte: py(new Tuple([x + y, y])), feedback: 'a reçoit la première valeur (b), b reçoit la seconde (a + b).' },
          { texte: py(new Tuple([x, y])), feedback: 'L’affectation multiple modifie bien a et b.' },
        ], rng),
        indice: 'Calcule d’abord les deux valeurs à droite du signe =, avec les anciennes valeurs.',
        explication: 'À droite : b = ' + y + ' et a + b = ' + (x + y) + ' ; puis a reçoit ' + y + ' et b reçoit ' + (x + y) + '.',
      };
    },
  });

  E.push({
    id: 's-types', theme: ['snt-var', 'st2s-bases'], notion: 'Types et opérations', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const a = rng.int(2, 9), b = rng.int(2, 9), c = rng.int(11, 30);
      const cas1 = [
        { e: '"' + a + '" + "' + b + '"', r: "'" + a + b + "'", l: [[String(a + b), 'Entre guillemets, ce sont des chaînes : + les met bout à bout (concaténation).'], ["'" + (a + b) + "'", 'Le + entre deux chaînes ne fait pas d’addition.'], ['une erreur', 'On peut concaténer deux chaînes.']] },
        { e: 'int("' + c + '") + ' + a, r: String(c + a), l: [["'" + c + a + "'", '`int` transforme la chaîne en nombre : on fait une vraie addition.'], ['une erreur', 'Après `int(…)`, on additionne deux nombres.'], [String(c), 'On ajoute bien ' + a + '.']] },
        { e: c + ' / ' + a, r: py(new Flottant(c / a)), l: [[String(Math.floor(c / a)), '`/` est la division décimale ; `//` serait la division entière.'], [String(c % a), '`%` donnerait le reste.'], [py(new Flottant(a / c)), 'On divise ' + c + ' par ' + a + '.']] },
        { e: c + ' // ' + a, r: String(Math.floor(c / a)), l: [[py(new Flottant(c / a)), '`//` est la division entière.'], [String(c % a), '`%` donne le reste, `//` le quotient.'], [String(Math.ceil(c / a)), '`//` arrondit à l’entier inférieur.']] },
      ];
      const cas2 = [
        { e: '"ab" * ' + a, r: "'" + 'ab'.repeat(a) + "'", l: [['une erreur', 'Multiplier une chaîne par un entier la répète.'], ["'ab" + a + "'", 'La chaîne est répétée ' + a + ' fois.'], ["'" + 'ab'.repeat(a - 1) + "'", 'Compte bien : ' + a + ' fois.']] },
        { e: 'str(' + a + ') + "' + b + '"', r: "'" + a + b + "'", l: [[String(a + b), '`str` transforme le nombre en chaîne : + concatène.'], ['une erreur', 'Après `str(…)`, on a deux chaînes, on peut les concaténer.'], ["'" + (a + b) + "'", 'Le + entre chaînes met bout à bout.']] },
        { e: '"' + a + '" + ' + b, r: 'une erreur', l: [["'" + a + b + "'", 'On ne peut pas additionner une chaîne et un nombre : Python déclenche une `TypeError`.'], [String(a + b), '"' + a + '" est une chaîne, pas un nombre.'], ['None', 'Python déclenche une erreur.']] },
        { e: 'type(' + a + ' / ' + a + ')', r: "<class 'float'>", l: [["<class 'int'>", '`/` renvoie toujours un flottant, même si la division « tombe juste » : ' + a + ' / ' + a + ' vaut 1.0.'], ["<class 'str'>", 'Le résultat d’une division est un nombre.'], ['1', '`type` renvoie le type de la valeur.']] },
      ];
      const cas3 = [
        { e: a + ' + ' + b + ' * ' + c, r: String(a + b * c), l: [[String((a + b) * c), 'La multiplication est prioritaire sur l’addition.'], [String(a * b + c), 'Lis bien l’ordre des opérations.']] },
        { e: '-' + a + '**2', r: String(-(a * a)), l: [[String(a * a), 'La puissance est prioritaire sur le signe moins : `-' + a + '**2` vaut -(' + a + '**2).'], [String(-2 * a), '`**` est la puissance.']] },
        { e: c + ' % ' + a + ' == ' + (c % a), r: 'True', l: [['False', c + ' % ' + a + ' vaut bien ' + (c % a) + '.'], [String(c % a), '`==` compare : le résultat est un booléen.']] },
        { e: '2**' + a, r: String(2 ** a), l: [[String(2 * a), '`**` est la puissance, pas la multiplication.'], [String(a * a), 'C’est 2 puissance ' + a + '.']] },
      ];
      const C = rng.pick(niv === 1 ? cas1 : niv === 2 ? cas2 : cas3);
      return {
        consigne: 'Quelle est la valeur de l’expression `' + C.e + '` ?',
        choix: qcm({ texte: C.r, code: C.r !== 'une erreur' }, C.l.map(([t, f]) => ({ texte: t, code: t !== 'une erreur', feedback: f })), rng),
        indice: 'Repère le type de chaque valeur : nombre entier, nombre décimal ou chaîne de caractères ?',
        explication: '`' + C.e + '` vaut ' + C.r + '.',
      };
    },
  });

  E.push({
    id: 's-trous-var', theme: ['snt-var', 'st2s-bases'], notion: 'Affectations', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      const V = rng.pick(['ttc', 'heures', 'moyenne', 'rectangle']);
      let modele, cases, consigne, expl;
      if (V === 'ttc') {
        consigne = 'Complète pour calculer le prix TTC (TVA de 20 %) à partir du prix hors taxes.';
        modele = 'prix_ht = ' + rng.pick([50, 80, 120, 250]) + '\ntva = prix_ht {{op1}} 20 / 100\nprix_ttc = {{v1}} {{op2}} {{v2}}';
        cases = { op1: { val: '*', leurres: ['+', '/'] }, v1: { val: 'prix_ht', alt: ['tva'], leurres: ['20'] }, op2: { val: '+', leurres: ['*', '-'] }, v2: { val: 'tva', alt: ['prix_ht'], leurres: ['20'] } };
        expl = 'La TVA vaut 20 % du prix HT (`prix_ht * 20 / 100`), et le prix TTC est la somme des deux.';
      } else if (V === 'heures') {
        consigne = 'Complète pour convertir une durée en minutes en heures et minutes (ex. 135 min = 2 h 15 min).';
        modele = 'duree = ' + rng.int(70, 400) + '\nheures = duree {{op1}} {{d1}}\nminutes = duree {{op2}} {{d2}}';
        cases = { op1: { val: '//', leurres: ['/', '%'], erreurs: { '/': '`/` donnerait un nombre décimal : il faut la division entière `//`.' } }, d1: { val: '60', leurres: ['100', '24'] }, op2: { val: '%', leurres: ['//', '-'] }, d2: { val: '60', leurres: ['100'] } };
        expl = 'Le nombre d’heures est le quotient `duree // 60`, les minutes restantes le reste `duree % 60`.';
      } else if (V === 'moyenne') {
        consigne = 'Complète pour calculer la moyenne des trois notes.';
        modele = 'n1 = ' + rng.int(5, 20) + '\nn2 = ' + rng.int(5, 20) + '\nn3 = ' + rng.int(5, 20) + '\nmoy = {{p1}}n1 + n2 + n3{{p2}} {{op}} {{d}}';
        cases = { p1: { val: '(', leurres: ['['] }, p2: { val: ')', leurres: [']'] }, op: { val: '/', leurres: ['//', '*'] }, d: { val: '3', leurres: ['n3', '2'] } };
        expl = 'Il faut des parenthèses : sans elles, seule n3 serait divisée par 3.';
      } else {
        consigne = 'Complète pour calculer le périmètre et l’aire d’un rectangle.';
        modele = 'L = ' + rng.int(4, 12) + '\nl = ' + rng.int(2, 6) + '\nperimetre = 2 {{op1}} {{p1}}L + l{{p2}}\naire = L {{op2}} l';
        cases = { op1: { val: '*', leurres: ['+'] }, p1: { val: '(', leurres: ['['] }, p2: { val: ')', leurres: [']'] }, op2: { val: '*', leurres: ['+', '**'] } };
        expl = 'Périmètre = 2 × (L + l), avec des parenthèses ; aire = L × l.';
      }
      const t = trouer(modele, cases, Object.keys(cases), rng, niv === 1 ? 1 : niv === 2 ? 2 : 4);
      let verifier;
      if (V === 'ttc') {
        // prix_ht + tva ou tva + prix_ht, mais pas deux fois la même variable
        verifier = (rep) => {
          const n = (s) => String(s).replace(/\s+/g, '');
          const res = rep.map((r, i) => t.trous[i].attendu.some((a) => n(a) === n(r)));
          const i1 = t.trous.findIndex((x) => x.nom === 'v1'), i2 = t.trous.findIndex((x) => x.nom === 'v2');
          const v1 = i1 >= 0 ? n(rep[i1]) : 'prix_ht', v2 = i2 >= 0 ? n(rep[i2]) : 'tva';
          const ok = v1 !== v2 && [v1, v2].includes('prix_ht') && [v1, v2].includes('tva');
          if (i1 >= 0) res[i1] = ok; if (i2 >= 0) res[i2] = ok;
          return res;
        };
      }
      return { consigne, code: t.code, trous: t.trous, verifier, indice: 'Pense aux opérateurs : + - * / // % et aux parenthèses.', explication: expl };
    },
  });

  // ================= CONDITIONS =================
  const MENTIONS = [[16, 'TB'], [14, 'B'], [12, 'AB'], [0, 'P']];
  E.push({
    id: 's-si', theme: ['snt-cond', 'st2s-bases'], notion: 'Instructions conditionnelles', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      if (niv === 1) {
        const s = rng.int(10, 20), x = rng.pick([s - rng.int(1, 5), s, s + rng.int(1, 5)]);
        const op = rng.pick(['>', '>=', '<']);
        const vrai = op === '>' ? x > s : op === '>=' ? x >= s : x < s;
        const A = rng.pick([['admis', 'refusé'], ['chaud', 'froid'], ['oui', 'non']]);
        return {
          consigne: 'Qu’affiche ce programme ?', code: 'x = ' + x + '\nif x ' + op + ' ' + s + ':\n    print("' + A[0] + '")\nelse:\n    print("' + A[1] + '")',
          choix: qcm({ texte: vrai ? A[0] : A[1] }, [
            { texte: vrai ? A[1] : A[0], feedback: 'Teste la condition : `' + x + ' ' + op + ' ' + s + '` est ' + (vrai ? 'vraie' : 'fausse') + '.' + (x === s ? ' Attention au cas d’égalité.' : '') },
            { texte: A[0] + ' puis ' + A[1], feedback: 'Un seul des deux blocs est exécuté.' },
            { texte: 'rien', code: false, feedback: 'Il y a un `else` : l’un des deux messages s’affiche forcément.' },
          ], rng),
          indice: 'Remplace x par ' + x + ' dans la condition.',
          explication: '`' + x + ' ' + op + ' ' + s + '` est ' + (vrai ? 'vraie' : 'fausse') + ', donc le programme affiche ' + (vrai ? A[0] : A[1]) + '.',
        };
      }
      if (niv === 2) {
        const note = rng.pick([rng.int(8, 19), 16, 14, 12]);
        const m = MENTIONS.find(([s]) => note >= s)[1];
        const code = 'note = ' + note + '\nif note >= 16:\n    m = "TB"\nelif note >= 14:\n    m = "B"\nelif note >= 12:\n    m = "AB"\nelse:\n    m = "P"';
        const autres = ['TB', 'B', 'AB', 'P'].filter((x) => x !== m);
        return {
          consigne: 'Quelle est la valeur de m à la fin de l’exécution ?', code,
          choix: qcm({ texte: py(m) }, autres.map((x) => ({ texte: py(x), feedback: 'Les conditions sont testées dans l’ordre ; on s’arrête à la première qui est vraie' + (note === 16 || note === 14 || note === 12 ? ' (attention, `>=` inclut l’égalité).' : '.') }))
            .concat([{ texte: py(m + 'P'), feedback: 'Un seul bloc est exécuté dans un if / elif / else.' }]), rng),
          indice: 'Teste les conditions de haut en bas.',
          explication: 'Avec note = ' + note + ', la première condition vraie donne m = ' + py(m) + '.',
        };
      }
      const x0 = rng.int(4, 15), s1 = rng.int(6, 10), d = rng.int(2, 5), s2 = rng.int(3, 8), k = rng.int(2, 3);
      let x = x0; if (x > s1) x = x - d; if (x > s2) x = x * k;
      let y = x0; if (y > s1) y = y - d; else if (y > s2) y = y * k; // si on croit que c'est un elif
      let z = x0; const c1 = z > s1, c2 = z > s2; if (c1) z = z - d; if (c2) z = z * k; // conditions évaluées au début
      return {
        consigne: 'Quelle est la valeur de x à la fin de l’exécution ?', code: 'x = ' + x0 + '\nif x > ' + s1 + ':\n    x = x - ' + d + '\nif x > ' + s2 + ':\n    x = x * ' + k,
        choix: qcm({ texte: String(x) }, [
          { texte: String(y), feedback: 'Ce sont deux `if` indépendants (pas un `elif`) : le second est toujours testé.' },
          { texte: String(z), feedback: 'Le second test se fait avec la valeur de x APRÈS le premier bloc.' },
          { texte: String(x0), feedback: 'Teste chaque condition avec la valeur actuelle de x.' },
          { texte: String(x0 * k), feedback: 'Teste aussi la première condition.' },
        ], rng),
        indice: 'Deux `if` successifs : le second est testé avec la nouvelle valeur de x.',
        explication: 'x vaut ' + x0 + (x0 > s1 ? ' ; ' + x0 + ' > ' + s1 + ' donc x devient ' + (x0 - d) : ' ; la première condition est fausse') + ' ; puis le second test donne x = ' + x + '.',
      };
    },
  });

  E.push({
    id: 's-bool', theme: ['snt-cond', 'st2s-bases'], notion: 'Conditions et booléens', niveaux: [2, 3], types: ['qcm'],
    gen(rng, niv) {
      const x = rng.int(1, 20), a = rng.int(1, 10), b = a + rng.int(3, 10);
      const exprs = niv === 2 ? [
        [a + ' < x and x <= ' + b, a < x && x <= b], ['x == ' + x + ' or x > 100', true], ['not (x > ' + a + ')', !(x > a)], ['x % 2 == 0', x % 2 === 0], ['x != ' + x, false],
      ] : [
        ['x > ' + a + ' and x % 2 == 1', x > a && x % 2 === 1], ['x < ' + a + ' or x > ' + b, x < a || x > b], ['not (x < ' + a + ' or x > ' + b + ')', !(x < a || x > b)], [a + ' <= x <= ' + b, a <= x && x <= b],
      ];
      const [e, v] = rng.pick(exprs);
      return {
        consigne: 'On a `x = ' + x + '`. Quelle est la valeur de l’expression `' + e + '` ?',
        choix: qcm({ texte: v ? 'True' : 'False' }, [
          { texte: v ? 'False' : 'True', feedback: 'Évalue chaque morceau : `and` est vrai si les deux le sont, `or` si au moins un l’est, `not` inverse.' },
          { texte: 'une erreur', code: false, feedback: 'L’expression est correcte : elle vaut True ou False.' },
          { texte: String(x), feedback: 'Une comparaison renvoie un booléen : True ou False.' },
        ], rng),
        indice: 'Remplace x par ' + x + ' et évalue chaque comparaison séparément.',
        explication: 'Avec x = ' + x + ', `' + e + '` vaut ' + (v ? 'True' : 'False') + '.',
      };
    },
  });

  E.push({
    id: 's-trous-si', theme: ['snt-cond', 'st2s-bases'], notion: 'Instructions conditionnelles', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      const V = rng.pick(['tarif', 'parite', 'eau']);
      let modele, cases, consigne, expl;
      if (V === 'tarif') {
        consigne = 'Complète : moins de 18 ans paient 6 €, 65 ans et plus 7 €, les autres 10 €.';
        modele = 'def tarif(age):\n    if age {{op1}} 18:\n        prix = 6\n    {{kw1}} age {{op2}} 65:\n        prix = 7\n    {{kw2}}:\n        prix = 10\n    return prix';
        cases = { op1: { val: '<', leurres: ['<=', '>'], erreurs: { '<=': 'Un jeune de 18 ans exactement n’a plus droit au tarif réduit : `<`.' } }, kw1: { val: 'elif', leurres: ['else', 'if'], erreurs: { 'else': '`else` ne prend pas de condition : il faut `elif`.' } }, op2: { val: '>=', leurres: ['>', '=='], erreurs: { '>': '65 ans et plus : `>=`.' } }, kw2: { val: 'else', leurres: ['elif'] } };
        expl = 'On teste « moins de 18 ans » (`<`), puis « 65 ans et plus » (`>=`) avec `elif`, et tous les autres cas avec `else`.';
      } else if (V === 'parite') {
        consigne = 'Complète pour que la fonction renvoie "pair" ou "impair".';
        modele = 'def parite(n):\n    if n {{op}} 2 {{cmp}} 0:\n        return "pair"\n    {{kw}}:\n        return "impair"';
        cases = { op: { val: '%', leurres: ['//', '/'] }, cmp: { val: '==', leurres: ['=', '!='], erreurs: { '=': '`=` est l’affectation ; pour comparer on écrit `==`.' } }, kw: { val: 'else', leurres: ['elif', 'if'] } };
        expl = 'n est pair quand le reste de sa division par 2 vaut 0 : `n % 2 == 0`.';
      } else {
        consigne = 'Complète pour que la fonction renvoie l’état de l’eau à la température t (en °C) : glace jusqu’à 0 °C compris, vapeur à partir de 100 °C.';
        modele = 'def etat(t):\n    if t {{op1}} 0:\n        return "glace"\n    elif t {{op2}} 100:\n        return "liquide"\n    {{kw}}:\n        return "vapeur"';
        cases = { op1: { val: '<=', leurres: ['>=', '<'], erreurs: { '<': 'À 0 °C, c’est de la glace : 0 compris, donc `<=`.' } }, op2: { val: '<', leurres: ['>', '<='], erreurs: { '<=': 'À 100 °C, c’est déjà de la vapeur : `<`.' } }, kw: { val: 'else', leurres: ['elif'] } };
        expl = 'On teste les cas dans l’ordre : jusqu’à 0 °C compris (`<=`), puis strictement en dessous de 100 (`<`), puis tous les autres.';
      }
      const t = trouer(modele, cases, Object.keys(cases), rng, niv === 1 ? 1 : niv === 2 ? 2 : Object.keys(cases).length);
      return { consigne, code: t.code, trous: t.trous, indice: '`if` pour le premier test, `elif` pour les suivants, `else` pour tous les autres cas.', explication: expl };
    },
  });

  // ================= FONCTIONS =================
  E.push({
    id: 's-appel', theme: ['snt-fonctions', 'st2s-bases'], notion: 'Fonctions', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const a = rng.int(2, 5), b = rng.int(1, 9), v = rng.int(2, 6);
      if (niv === 1) {
        if (rng.chance(0.5)) {
          return {
            consigne: 'Quelle est la valeur de y à la fin de l’exécution ?', code: 'def f(x):\n    return ' + a + ' * x + ' + b + '\n\ny = f(' + v + ')',
            choix: qcm({ texte: String(a * v + b) }, [
              { texte: String(a * (v + b)), feedback: 'La multiplication est prioritaire : ' + a + ' × ' + v + ' + ' + b + '.' },
              { texte: String(a * v), feedback: 'N’oublie pas le + ' + b + '.' },
              { texte: String(v), feedback: 'y reçoit la valeur renvoyée par f, pas le paramètre.' },
            ], rng),
            indice: 'Remplace x par ' + v + ' dans l’expression renvoyée.',
            explication: 'f(' + v + ') = ' + a + ' × ' + v + ' + ' + b + ' = ' + (a * v + b) + '.',
          };
        }
        const L = rng.int(3, 9), l = rng.int(2, 6);
        return {
          consigne: 'Que renvoie l’appel `aire(' + L + ', ' + l + ')` ?', code: 'def aire(longueur, largeur):\n    return longueur * largeur',
          choix: qcm({ texte: String(L * l) }, [
            { texte: String(L + l), feedback: 'La fonction multiplie les deux paramètres.' },
            { texte: String(2 * (L + l)), feedback: 'C’est le périmètre ; la fonction calcule longueur × largeur.' },
            { texte: 'une erreur', code: false, feedback: 'La fonction a bien deux paramètres, l’appel en donne deux.' },
          ], rng),
          indice: 'longueur prend la valeur ' + L + ' et largeur la valeur ' + l + '.',
          explication: 'aire(' + L + ', ' + l + ') = ' + L + ' × ' + l + ' = ' + L * l + '.',
        };
      }
      if (niv === 2) {
        if (rng.chance(0.5)) {
          return {
            consigne: 'Quelle est la valeur de y à la fin de l’exécution ?', code: 'def double(x):\n    print(2 * x)\n\ny = double(' + v + ')',
            choix: qcm({ texte: 'None' }, [
              { texte: String(2 * v), feedback: 'La fonction AFFICHE ' + 2 * v + ' mais ne le renvoie pas : sans `return`, elle renvoie None.' },
              { texte: String(v), feedback: 'y reçoit ce que renvoie la fonction.' },
              { texte: 'une erreur', code: false, feedback: 'Pas d’erreur : une fonction sans return renvoie None.' },
            ], rng),
            indice: 'Quelle est la différence entre `print` et `return` ?',
            explication: '`print` affiche une valeur à l’écran, `return` la renvoie. Ici il n’y a pas de return : y vaut None.',
          };
        }
        const r = a * (a * v + b) + b;
        return {
          consigne: 'Que vaut `f(f(' + v + '))` ?', code: 'def f(x):\n    return ' + a + ' * x + ' + b,
          choix: qcm({ texte: String(r) }, [
            { texte: String(a * v + b), feedback: 'C’est f(' + v + ') : il faut encore appliquer f à ce résultat.' },
            { texte: String(2 * (a * v + b)), feedback: 'f(f(x)) n’est pas 2 × f(x).' },
            { texte: String((a * v + b) ** 2), feedback: 'On applique f une deuxième fois.' },
          ], rng),
          indice: 'Calcule d’abord f(' + v + '), puis applique f au résultat.',
          explication: 'f(' + v + ') = ' + (a * v + b) + ', puis f(' + (a * v + b) + ') = ' + r + '.',
        };
      }
      const x0 = rng.int(3, 9), k = rng.int(1, 5);
      return {
        consigne: 'Que vaut le couple `(x, y)` à la fin de l’exécution ?', code: 'def ajoute(x):\n    x = x + ' + k + '\n    return x\n\nx = ' + x0 + '\ny = ajoute(x)',
        choix: qcm({ texte: py(new Tuple([x0, x0 + k])) }, [
          { texte: py(new Tuple([x0 + k, x0 + k])), feedback: 'Le x de la fonction est une variable locale : modifier ce x ne change pas le x du programme principal.' },
          { texte: py(new Tuple([x0, x0])), feedback: 'La fonction renvoie bien x + ' + k + '.' },
          { texte: py(new Tuple([x0 + k, x0])), feedback: 'y reçoit la valeur renvoyée par la fonction.' },
        ], rng),
        indice: 'Le paramètre x de la fonction est-il la même variable que le x du programme principal ?',
        explication: 'Dans la fonction, x est une variable locale (une copie de la valeur) : le x du programme reste à ' + x0 + ', et y vaut ' + (x0 + k) + '.',
      };
    },
  });

  E.push({
    id: 's-trous-fct', theme: ['snt-fonctions', 'st2s-bases'], notion: 'Fonctions', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      const V = rng.pick(['fahrenheit', 'perimetre', 'maximum']);
      let modele, cases, consigne, expl;
      if (V === 'fahrenheit') {
        consigne = 'Complète la fonction qui convertit une température de degrés Celsius en degrés Fahrenheit (F = C × 9 / 5 + 32).';
        modele = '{{kw}} fahrenheit({{p}}){{dp}}\n    {{ret}} c * 9 / 5 + 32';
        cases = { kw: { val: 'def', leurres: ['function', 'fonction'] }, p: { val: 'c', leurres: ['F', '32'] }, dp: { val: ':', leurres: [';'] }, ret: { val: 'return', leurres: ['print', 'renvoie'], erreurs: { 'print': '`print` affiche la valeur mais ne la renvoie pas.' } } };
        expl = 'Une fonction commence par `def nom(paramètres):` et renvoie son résultat avec `return`.';
      } else if (V === 'perimetre') {
        consigne = 'Complète la fonction qui renvoie le périmètre d’un rectangle.';
        modele = 'def perimetre({{p1}}, {{p2}}):\n    {{ret}} 2 * ({{e}})';
        cases = { p1: { val: 'L', leurres: ['2'] }, p2: { val: 'l', leurres: ['L * l'] }, ret: { val: 'return', leurres: ['print'] }, e: { val: 'L + l', alt: ['l + L'], leurres: ['L * l'] } };
        expl = 'Le périmètre d’un rectangle de côtés L et l vaut 2 × (L + l).';
      } else {
        consigne = 'Complète la fonction qui renvoie le plus grand des deux nombres a et b.';
        modele = 'def maximum(a, b):\n    if a {{op}} b:\n        return {{r1}}\n    {{kw}}:\n        return {{r2}}';
        cases = { op: { val: '>', alt: ['>='], leurres: ['<'] }, r1: { val: 'a', leurres: ['b'] }, kw: { val: 'else', leurres: ['elif'] }, r2: { val: 'b', leurres: ['a'] } };
        expl = 'Si a est plus grand que b, on renvoie a ; sinon on renvoie b.';
      }
      const t = trouer(modele, cases, Object.keys(cases), rng, niv === 1 ? 1 : niv === 2 ? 2 : 4);
      let verifier;
      if (V === 'perimetre') {
        // Les deux paramètres L et l peuvent être écrits dans n’importe quel ordre, mais pas deux fois le même.
        verifier = (rep) => {
          const n = (s) => String(s).replace(/\s+/g, '');
          const res = rep.map((r, i) => t.trous[i].attendu.some((a) => n(a) === n(r)));
          const i1 = t.trous.findIndex((x) => x.nom === 'p1'), i2 = t.trous.findIndex((x) => x.nom === 'p2');
          const v1 = i1 >= 0 ? n(rep[i1]) : 'L', v2 = i2 >= 0 ? n(rep[i2]) : 'l';
          const params = new Set([v1, v2]);
          const ok = v1 !== v2 && params.has('L') && params.has('l');
          if (i1 >= 0) res[i1] = ok;
          if (i2 >= 0) res[i2] = ok;
          return res;
        };
      }
      return { consigne, code: t.code, trous: t.trous, verifier, indice: '`def nom(paramètres):` puis, dans le corps, `return` suivi de la valeur à renvoyer.', explication: expl };
    },
  });

})();
