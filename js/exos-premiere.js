// Première : spécialité maths (suites, seuils, listes, fonctions, simulations) et ST2S (pourcentages, suites, statistiques).
(function () {
  const { py, pyRange, somme, qcm, trouer, Tuple, Flottant } = globalThis.Outils;
  const E = globalThis.EXOS;
  const fl = (x) => py(Number.isInteger(x) ? new Flottant(x) : new Flottant(x));

  // ================= SUITES (spécialité) =================
  function terme(u0, n, f) { let u = u0; for (let i = 0; i < n; i++) u = f(u, i); return u; }
  E.push({
    id: 'm-terme', theme: 'spe-suites', notion: 'Calculer un terme', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const u0 = rng.int(1, 6);
      let n = rng.int(3, 5);
      let maj, f, desc;
      if (niv === 1) { const r = rng.int(2, 7); maj = 'u = u + ' + r; f = (u) => u + r; desc = 'u(n+1) = u(n) + ' + r; }
      else if (niv === 2) { const a = rng.int(2, 3), b = rng.pick([-1, 1, 2, -3]); maj = 'u = ' + a + ' * u ' + (b < 0 ? '- ' + -b : '+ ' + b); f = (u) => a * u + b; desc = 'u(n+1) = ' + a + 'u(n) ' + (b < 0 ? '− ' + -b : '+ ' + b); }
      else if (rng.chance(0.5)) { maj = 'u = u + 2 * i + 1'; f = (u, i) => u + 2 * i + 1; desc = 'u(n+1) = u(n) + 2n + 1'; }
      else { maj = 'u = u * u - 2'; f = (u) => u * u - 2; desc = 'u(n+1) = u(n)² − 2'; n = 3; }
      const r = terme(u0, n, f);
      const code = 'def u(n):\n    u = ' + u0 + '\n    for i in range(n):\n        ' + maj + '\n    return u';
      return {
        consigne: 'Cette fonction calcule les termes de la suite définie par u(0) = ' + u0 + ' et ' + desc + '. Que renvoie `u(' + n + ')` ?', code,
        choix: qcm({ texte: String(r) }, [
          { texte: String(terme(u0, n - 1, f)), feedback: 'C’est u(' + (n - 1) + ') : la boucle fait ' + n + ' tours, donc on calcule ' + n + ' termes après u(0).' },
          { texte: String(terme(u0, n + 1, f)), feedback: '`range(' + n + ')` fait ' + n + ' tours, pas ' + (n + 1) + '.' },
          { texte: String(niv === 3 && maj.includes('i') ? (() => { let u = u0; for (let i = 1; i <= n; i++) u = f(u, i); return u; })() : u0 + n), feedback: niv === 3 && maj.includes('i') ? 'i commence à 0.' : 'Calcule les termes un par un.' },
        ], rng),
        indice: 'Fais un tableau : i, puis la valeur de u après chaque tour.',
        explication: 'Termes successifs : ' + pyRange(n + 1).map((k) => 'u(' + k + ') = ' + terme(u0, k, f)).join(', ') + '.',
      };
    },
  });

  E.push({
    id: 'm-terme-code', theme: 'spe-suites', notion: 'Programmer une suite', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const u0 = rng.int(1, 9), q = rng.int(2, 5);
      const code = (deb, maj) => 'def u(n):\n    u = ' + deb + '\n    for i in range(' + (maj === 'n+1' ? 'n + 1' : maj === '1n' ? '1, n' : 'n') + '):\n        u = ' + (maj === 'add' ? 'u + ' + q : q + ' * u') + '\n    return u';
      if (niv <= 2) {
        return {
          consigne: 'Quelle fonction renvoie u(n), pour la suite géométrique de premier terme u(0) = ' + u0 + ' et de raison ' + q + ' ?',
          choix: qcm({ texte: code(u0, 'n') }, [
            { texte: code(u0, 'n+1'), feedback: 'Pour obtenir u(n), on applique la relation n fois : `range(n)`.' },
            { texte: code(u0, '1n'), feedback: '`range(1, n)` ne fait que n − 1 tours.' },
            { texte: code(u0, 'add'), feedback: 'Une suite géométrique se multiplie par la raison ; ajouter correspond à une suite arithmétique.' },
            { texte: code(q, 'n'), feedback: 'La variable u doit commencer au premier terme, ' + u0 + '.' },
          ], rng),
          indice: 'u(1) s’obtient en 1 tour de boucle, u(2) en 2 tours…',
          explication: 'On part de u = ' + u0 + ' et on multiplie par ' + q + ', n fois : `for i in range(n)`.',
        };
      }
      const n = rng.int(4, 6);
      const r = pyRange(n).map((k) => u0 * q ** k);
      return {
        consigne: 'Quelle est la valeur de L à la fin de l’exécution ?', code: 'L = [' + u0 + ']\nfor i in range(' + (n - 1) + '):\n    L.append(L[-1] * ' + q + ')',
        choix: qcm({ texte: py(r) }, [
          { texte: py(r.slice(0, -1)), feedback: 'La liste contient déjà ' + u0 + ' au départ, puis ' + (n - 1) + ' termes sont ajoutés.' },
          { texte: py(pyRange(n).map((k) => u0 + q * k)), feedback: '`L[-1] * ' + q + '` multiplie le dernier terme : la suite est géométrique.' },
          { texte: py(pyRange(1, n + 1).map((k) => u0 * q ** k)), feedback: 'Le premier élément de L est ' + u0 + '.' },
        ], rng),
        indice: '`L[-1]` est le dernier élément de la liste, c’est-à-dire le dernier terme calculé.',
        explication: 'On ajoute à chaque tour le dernier terme multiplié par ' + q + ' : ' + py(r) + '.',
      };
    },
  });

  // ================= SEUILS ET SOMMES (spécialité) =================
  E.push({
    id: 'm-seuil', theme: 'spe-seuil', notion: 'Algorithme de seuil', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      let code, n = 0, consigne, expl, extra = [];
      if (niv === 1) {
        const u0 = rng.int(10, 50), r = rng.int(3, 9), S = u0 + rng.int(30, 90);
        let u = u0; while (u < S) { u += r; n++; }
        code = 'u = ' + u0 + '\nn = 0\nwhile u < ' + S + ':\n    u = u + ' + r + '\n    n = n + 1';
        consigne = 'Quelle est la valeur de n à la fin de l’exécution ?';
        extra.push({ texte: String(u), feedback: 'C’est la valeur finale de u ; n compte les tours.' });
        expl = 'u dépasse ou atteint ' + S + ' après ' + n + ' ajouts de ' + r + ' (u vaut alors ' + u + ').';
      } else if (niv === 2) {
        const C = rng.pick([500, 1000, 2000, 1500]), t = rng.pick([2, 3, 4, 5, 8, 10]), k = rng.pick([2, 3]);
        const coef = String(1 + t / 100); let u = C; while (u < k * C) { u = u * parseFloat(coef); n++; }
        code = 'capital = ' + C + '\nn = 0\nwhile capital < ' + k * C + ':\n    capital = capital * ' + coef + '\n    n = n + 1';
        consigne = 'Un capital de ' + C + ' € augmente de ' + t + ' % par an. Quelle est la valeur de n à la fin ?';
        extra.push({ texte: String(Math.round(100 * (k - 1) / t)), feedback: 'Les intérêts sont composés : chaque année on multiplie par ' + (1 + t / 100) + ', ce n’est pas une augmentation fixe.' });
        expl = 'Il faut ' + n + ' ans pour que le capital atteigne ' + k * C + ' € : c’est le seuil cherché.';
      } else {
        const S = rng.int(30, 120);
        let s = 0, k = 0; while (s <= S) { k++; s += k; }
        n = k;
        code = 's = 0\nk = 0\nwhile s <= ' + S + ':\n    k = k + 1\n    s = s + k';
        consigne = 'Quelle est la valeur de k à la fin de l’exécution ?';
        extra.push({ texte: String(s), feedback: 'C’est la valeur finale de s.' });
        expl = '1 + 2 + … + ' + k + ' = ' + s + ' est la première somme qui dépasse ' + S + '.';
      }
      return {
        consigne, code,
        choix: qcm({ texte: String(n) }, [{ texte: String(n - 1), feedback: 'La boucle continue tant que la condition est vraie ; compte aussi le dernier tour.' }, { texte: String(n + 1), feedback: 'On s’arrête dès que la condition devient fausse.' }].concat(extra), rng),
        indice: 'Note les valeurs à chaque tour et arrête-toi dès que la condition du while est fausse.',
        explication: expl,
      };
    },
  });

  E.push({
    id: 'm-somme', theme: 'spe-seuil', notion: 'Somme de termes', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const u0 = rng.int(1, 5), n = rng.int(3, 5), r = rng.int(2, 4);
      const geo = niv >= 2;
      const suivant = (u) => (geo ? u * r : u + r);
      const termes = []; let u = u0; for (let i = 0; i < n; i++) { termes.push(u); u = suivant(u); }
      const ordreInverse = niv === 3;
      const code = 's = 0\nu = ' + u0 + '\nfor i in range(' + n + '):\n' + (ordreInverse ? '    u = ' + (geo ? 'u * ' + r : 'u + ' + r) + '\n    s = s + u' : '    s = s + u\n    u = ' + (geo ? 'u * ' + r : 'u + ' + r));
      const bons = ordreInverse ? termes.map(suivant) : termes;
      const S = somme(bons);
      return {
        consigne: 'Quelle est la valeur de s à la fin de l’exécution ?', code,
        choix: qcm({ texte: String(S) }, [
          { texte: String(ordreInverse ? somme(termes) : somme(termes.map(suivant))), feedback: 'L’ordre des deux lignes dans la boucle compte : ' + (ordreInverse ? 'u est mis à jour AVANT d’être ajouté.' : 'u est ajouté AVANT d’être mis à jour.') },
          { texte: String(S + suivant(bons[n - 1])), feedback: 'La boucle fait ' + n + ' tours : ' + n + ' termes sont ajoutés.' },
          { texte: String(bons[n - 1]), feedback: 's additionne les termes ; ce n’est pas seulement le dernier.' },
        ], rng),
        indice: 'Fais un tableau avec u et s à chaque tour, en respectant l’ordre des lignes.',
        explication: 's = ' + bons.join(' + ') + ' = ' + S + '.',
      };
    },
  });

  // ================= LISTES (spécialité) =================
  E.push({
    id: 'm-liste-fct', theme: ['spe-listes', 'spe-fonctions'], notion: 'Tableau de valeurs', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const a = rng.int(-3, 0), b = a + rng.int(3, 4);
      const F = niv === 1 ? rng.pick([{ t: '2*x + 1', f: (x) => 2 * x + 1 }, { t: 'x**2', f: (x) => x * x }, { t: '3*x - 2', f: (x) => 3 * x - 2 }]) : rng.pick([{ t: 'x**2 - 2*x', f: (x) => x * x - 2 * x }, { t: '-x**2 + 4', f: (x) => -(x * x) + 4 }, { t: 'x**3 - x', f: (x) => x ** 3 - x }]);
      const xs = pyRange(a, b);
      const r = xs.map(F.f);
      const leurres = [
        { texte: py(pyRange(a, b + 1).map(F.f)), feedback: '`range(' + a + ', ' + b + ')` s’arrête à ' + (b - 1) + '.' },
        { texte: py(xs), feedback: 'On calcule les images f(x), pas les valeurs de x.' },
        { texte: py(pyRange(a + 1, b + 1).map(F.f)), feedback: 'x commence à ' + a + '.' },
      ];
      if (F.t.startsWith('-x**2')) leurres.unshift({ texte: py(xs.map((x) => x * x + 4)), feedback: 'La puissance est prioritaire sur le signe moins : `-x**2` vaut −(x²), toujours négatif ou nul.' });
      return {
        consigne: 'Quelle est la valeur de L à la fin de l’exécution ?', code: 'def f(x):\n    return ' + F.t + '\n\nL = [ f(x) for x in range(' + a + ', ' + b + ') ]',
        choix: qcm({ texte: py(r) }, leurres, rng),
        indice: 'x prend les valeurs ' + xs.join(', ') + ' ; calcule f(x) pour chacune.',
        explication: 'f(' + xs.join('), f(') + ') = ' + r.join(', ') + '.',
      };
    },
  });

  // ================= FONCTIONS (spécialité) =================
  E.push({
    id: 'm-taux', theme: 'spe-fonctions', notion: 'Taux de variation', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const c = rng.int(1, 3), d = rng.int(-4, 4);
      const f = (x) => c * x * x + d * x;
      const ft = c + '*x**2 ' + (d < 0 ? '- ' + -d : '+ ' + d) + '*x';
      if (niv === 1) {
        const v = rng.int(-3, 4);
        return {
          consigne: 'Que renvoie l’appel `f(' + v + ')` ?', code: 'def f(x):\n    return ' + ft,
          choix: qcm({ texte: String(f(v)) }, [
            { texte: String(c * 2 * v + d * v), feedback: '`x**2` est le carré de x, pas 2x.' },
            { texte: String(-(c * v * v) + d * v), feedback: 'x est remplacé par ' + v + ' : (' + v + ')² = ' + v * v + ', toujours positif.' },
            { texte: String(c * v * v), feedback: 'N’oublie pas le second terme.' },
          ], rng),
          indice: 'Remplace x par ' + v + ', en calculant d’abord la puissance.',
          explication: 'f(' + v + ') = ' + c + ' × ' + v * v + ' ' + (d < 0 ? '− ' : '+ ') + Math.abs(d) + ' × ' + v + ' = ' + f(v) + '.',
        };
      }
      let a, h; do { a = rng.int(-2, 2); h = niv === 2 ? rng.int(1, 3) : rng.pick([1, 2, 4]); } while (f(a + h) === f(a));
      const t = (f(a + h) - f(a)) / h;
      const code = 'def f(x):\n    return ' + ft + '\n\ndef taux(a, h):\n    return (f(a + h) - f(a)) / h';
      return {
        consigne: 'Que renvoie l’appel `taux(' + a + ', ' + h + ')` ?', code,
        choix: qcm({ texte: fl(t) }, [
          { texte: py(f(a + h) - f(a)), feedback: 'On divise ensuite par h = ' + h + '.' },
          { texte: fl((f(a) - f(a + h)) / h), feedback: 'C’est f(a + h) − f(a), et pas l’inverse.' },
          { texte: fl(f(a + h) / h), feedback: 'Le taux de variation est (f(a + h) − f(a)) / h.' },
          { texte: String(t), feedback: '`/` renvoie toujours un flottant : le résultat s’écrit avec un point décimal.' },
        ], rng),
        indice: 'Calcule f(' + (a + h) + ') et f(' + a + '), puis applique la formule.',
        explication: 'f(' + (a + h) + ') = ' + f(a + h) + ' et f(' + a + ') = ' + f(a) + ', donc (' + f(a + h) + ' − ' + f(a) + ') / ' + h + ' = ' + fl(t) + '.',
      };
    },
  });

  // ================= SIMULATIONS (spécialité) =================
  const QRAND = [
    { q: 'Après `from random import randint`, quelles valeurs peut renvoyer `randint(1, 6)` ?', r: 'les entiers de 1 à 6', l: [['les entiers de 1 à 5', 'Contrairement à range, randint inclut les deux bornes.'], ['un nombre décimal entre 1 et 6', 'randint renvoie un entier.'], ['les entiers de 0 à 6', 'La borne inférieure est 1.']] },
    { q: 'Après `from random import random`, que renvoie `random()` ?', r: 'un nombre décimal de [0 ; 1[', l: [['0 ou 1', 'random() renvoie un nombre décimal, pas un entier.'], ['un nombre décimal de [0 ; 1]', 'La valeur 1 n’est jamais atteinte.'], ['un entier de 0 à 100', 'random() renvoie un nombre décimal entre 0 et 1.']] },
    { q: 'Quelle condition est vraie avec une probabilité de 0,3 ?', r: '`random() < 0.3`', l: [['`random() > 0.3`', 'Cette condition est vraie avec une probabilité de 0,7.'], ['`random() == 0.3`', 'La probabilité d’obtenir exactement 0,3 est quasiment nulle.'], ['`randint(0, 1) < 0.3`', 'randint(0, 1) vaut 0 ou 1 : la condition est vraie avec une probabilité 0,5.']] },
    { q: 'Quelle instruction simule le lancer d’un dé équilibré à 6 faces ?', r: '`randint(1, 6)`', l: [['`randint(0, 6)`', 'Cela donne 7 valeurs possibles, de 0 à 6.'], ['`randint(1, 7)`', '7 serait possible.'], ['`random() * 6`', 'Le résultat serait un nombre décimal.']] },
    { q: 'Quelle instruction simule le lancer d’une pièce équilibrée (0 pour pile, 1 pour face) ?', r: '`randint(0, 1)`', l: [['`randint(1, 2) - 2`', 'Cela donne −1 ou 0.'], ['`random()`', 'Cela donne un nombre décimal, pas 0 ou 1.'], ['`randint(0, 2)`', 'Cela donne 3 valeurs possibles.']] },
  ];
  E.push({
    id: 'm-random', theme: 'spe-proba', notion: 'Le module random', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      if (niv <= 2) {
        const Q = rng.pick(niv === 1 ? QRAND.slice(0, 2).concat(QRAND.slice(3)) : QRAND.slice(1, 4));
        const code = (s) => s.startsWith('`');
        const clean = (s) => s.replace(/`/g, '');
        return {
          consigne: Q.q,
          choix: qcm({ texte: clean(Q.r), code: code(Q.r) }, Q.l.map(([t, f]) => ({ texte: clean(t), code: code(t), feedback: f })), rng),
          indice: 'randint(a, b) : entier de a à b inclus. random() : décimal de [0 ; 1[.',
          explication: 'La bonne réponse est ' + clean(Q.r) + '.',
        };
      }
      const k = rng.int(1, 6), n = rng.pick([100, 1000, 10000]);
      const code = 'from random import randint\n\ndef simulation(n):\n    c = 0\n    for i in range(n):\n        if randint(1, 6) == ' + k + ':\n            c = c + 1\n    return c / n';
      return {
        consigne: 'Que renvoie l’appel `simulation(' + n + ')` ?', code,
        choix: qcm({ texte: 'la fréquence d’apparition du ' + k + ' sur ' + n + ' lancers de dé', code: false }, [
          { texte: 'le nombre de ' + k + ' obtenus en ' + n + ' lancers', code: false, feedback: 'c compte les ' + k + ', mais on renvoie c / n : c’est une fréquence.' },
          { texte: 'exactement 1/6', code: false, feedback: 'C’est la probabilité théorique ; la simulation donne une fréquence proche, mais qui varie à chaque exécution.' },
          { texte: 'la somme des ' + n + ' lancers', code: false, feedback: 'On ajoute 1 à c seulement quand on obtient ' + k + '.' },
        ], rng),
        indice: 'Que compte c ? Par quoi est-il divisé ?',
        explication: 'c compte le nombre de ' + k + ' obtenus ; c / n est la fréquence, proche de 1/6 quand n est grand.',
      };
    },
  });

  // ================= POURCENTAGES (ST2S) =================
  E.push({
    id: 'm-pourcent', theme: 'st2s-evol', notion: 'Évolutions en pourcentage', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const t = rng.pick([5, 10, 15, 20, 25, 30, 40, 50]);
      if (niv === 1) {
        const hausse = rng.chance(0.5), cm = hausse ? 1 + t / 100 : 1 - t / 100;
        return {
          consigne: 'Le prix p ' + (hausse ? 'augmente' : 'baisse') + ' de ' + t + ' %. Quelle instruction calcule le nouveau prix ?',
          choix: qcm({ texte: 'p = p * ' + cm }, [
            { texte: 'p = p * ' + t / 100, feedback: 'p × ' + t / 100 + ' est le montant de ' + (hausse ? 'la hausse' : 'la baisse') + ', pas le nouveau prix.' },
            { texte: 'p = p ' + (hausse ? '+ ' : '- ') + t, feedback: 'On ' + (hausse ? 'ajoute' : 'retire') + ' ' + t + ' % du prix, pas ' + t + ' €.' },
            { texte: 'p = p * ' + (hausse ? 1 - t / 100 : 1 + t / 100), feedback: 'Une ' + (hausse ? 'hausse' : 'baisse') + ' de ' + t + ' % correspond au coefficient ' + cm + '.' },
            { texte: 'p = p * ' + t, feedback: 'Le coefficient multiplicateur est 1 ' + (hausse ? '+' : '−') + ' ' + t + '/100.' },
          ], rng),
          indice: (hausse ? 'Augmenter' : 'Baisser') + ' de t % revient à multiplier par 1 ' + (hausse ? '+' : '−') + ' t/100.',
          explication: 'Coefficient multiplicateur : 1 ' + (hausse ? '+' : '−') + ' ' + t + '/100 = ' + cm + '.',
        };
      }
      let P; do { P = rng.pick([40, 60, 80, 120, 150, 200, 240, 400, 500]); } while ((P * t) % 100 !== 0);
      if (niv === 2) {
        const r = P + P * t / 100;
        return {
          consigne: 'Quelle est la valeur de p à la fin de l’exécution ?', code: 'p = ' + P + '\np = p + p * ' + t + ' / 100',
          choix: qcm({ texte: fl(r) }, [
            { texte: fl(P * t / 100), feedback: 'C’est le montant de la hausse ; il faut l’ajouter à p.' },
            { texte: String(P + t), feedback: 'On ajoute ' + t + ' % de p, pas ' + t + '.' },
            { texte: String(r), feedback: 'Avec `/`, Python obtient un nombre décimal : le résultat s’écrit avec .0.' },
          ], rng),
          indice: 'Calcule d’abord p × ' + t + ' / 100.',
          explication: P + ' + ' + P + ' × ' + t + ' / 100 = ' + P + ' + ' + P * t / 100 + ' = ' + fl(r) + '.',
        };
      }
      let t2, p1, essais = 0;
      do { if (essais++ % 4 === 3) { do { P = rng.pick([40, 60, 80, 120, 150, 200, 240, 400, 500]); } while ((P * t) % 100 !== 0); } t2 = rng.pick([10, 20, 25, 50]); p1 = P + P * t / 100; } while (((p1 * t2) % 100 !== 0 || t2 === t) && essais < 200);
      const r = p1 - p1 * t2 / 100;
      return {
        consigne: 'Un prix augmente de ' + t + ' %, puis baisse de ' + t2 + ' %. Quelle est la valeur de p à la fin ?', code: 'p = ' + P + '\np = p + p * ' + t + ' / 100\np = p - p * ' + t2 + ' / 100',
        choix: qcm({ texte: fl(r) }, [
          { texte: fl(P + P * (t - t2) / 100), feedback: 'Les pourcentages ne s’additionnent pas : la baisse s’applique au prix déjà augmenté (' + fl(p1) + ').' },
          { texte: fl(p1), feedback: 'Il reste à appliquer la baisse de ' + t2 + ' %.' },
          { texte: fl(P - P * t2 / 100), feedback: 'La hausse a lieu d’abord.' },
        ], rng),
        indice: 'Calcule le prix après la hausse, puis applique la baisse à ce nouveau prix.',
        explication: 'Après la hausse : ' + fl(p1) + ' ; après la baisse : ' + fl(p1) + ' − ' + fl(p1 * t2 / 100) + ' = ' + fl(r) + '.',
      };
    },
  });

  // ================= SUITES (ST2S) =================
  E.push({
    id: 'm-st2s-suite', theme: 'st2s-suites', notion: 'Suites arithmétiques et géométriques', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      if (niv === 1) {
        const u0 = rng.int(50, 200), r = rng.int(5, 30), n = rng.int(3, 6);
        return {
          consigne: 'Un centre de santé reçoit ' + u0 + ' patients le premier mois, puis ' + r + ' de plus chaque mois. Que vaut u à la fin ?',
          code: 'u = ' + u0 + '\nfor i in range(' + n + '):\n    u = u + ' + r,
          choix: qcm({ texte: String(u0 + n * r) }, [
            { texte: String(u0 + (n - 1) * r), feedback: 'La boucle fait ' + n + ' tours : on ajoute ' + r + ', ' + n + ' fois.' },
            { texte: String(u0 + (n + 1) * r), feedback: '`range(' + n + ')` fait ' + n + ' tours.' },
            { texte: String(u0 * r * n), feedback: 'C’est une suite arithmétique : on ajoute ' + r + ' à chaque tour.' },
          ], rng),
          indice: 'À chaque tour, on ajoute ' + r + '.',
          explication: 'u = ' + u0 + ' + ' + n + ' × ' + r + ' = ' + (u0 + n * r) + '.',
        };
      }
      if (niv === 2) {
        const u0 = rng.pick([100, 200, 300, 500]), q = 2, S = u0 * rng.int(10, 60);
        let u = u0, n = 0; while (u < S) { u *= q; n++; }
        return {
          consigne: 'Une population de ' + u0 + ' bactéries double chaque heure. Quelle est la valeur de n à la fin ?',
          code: 'u = ' + u0 + '\nn = 0\nwhile u < ' + S + ':\n    u = u * 2\n    n = n + 1',
          choix: qcm({ texte: String(n) }, [
            { texte: String(n - 1), feedback: 'Compte bien le dernier tour : u vaut alors ' + u + '.' },
            { texte: String(n + 1), feedback: 'On s’arrête dès que u atteint ' + S + '.' },
            { texte: String(u), feedback: 'C’est le nombre de bactéries ; n compte les heures.' },
            { texte: String(Math.round(S / u0 / 2)), feedback: 'La population double : c’est une suite géométrique, pas arithmétique.' },
          ], rng),
          indice: 'Écris les valeurs de u : ' + u0 + ', ' + 2 * u0 + ', ' + 4 * u0 + '…',
          explication: 'Il faut ' + n + ' heures pour atteindre au moins ' + S + ' bactéries (u = ' + u + ').',
        };
      }
      const u0 = rng.int(100, 300), r = rng.int(10, 40), q = rng.pick([2, 3]);
      const geo = rng.chance(0.5);
      const cible = geo ? 'u0 * ' + q + '**n' : 'u0 + n * ' + r;
      return {
        consigne: 'La suite u est ' + (geo ? 'géométrique de raison ' + q : 'arithmétique de raison ' + r) + ', de premier terme u0 = ' + u0 + '. Quelle fonction renvoie u(n) ?',
        choix: qcm({ texte: 'def u(n):\n    return ' + cible }, [
          { texte: 'def u(n):\n    return ' + (geo ? 'u0 * ' + q + ' * n' : 'u0 * ' + r + '**n'), feedback: geo ? 'Géométrique : u(n) = u0 × q^n, avec une puissance.' : 'Arithmétique : u(n) = u0 + n × r.' },
          { texte: 'def u(n):\n    return ' + (geo ? 'u0 + n * ' + q : 'u0 * ' + r + ' * n'), feedback: geo ? 'C’est la formule d’une suite arithmétique.' : 'On ajoute n fois la raison.' },
          { texte: 'def u(n):\n    return ' + (geo ? 'u0 * ' + q + '**(n + 1)' : 'u0 + (n + 1) * ' + r), feedback: 'Vérifie avec n = 0 : on doit retrouver u0.' },
        ], rng).map((c) => Object.assign(c, { texte: c.texte.replace(/u0/g, String(u0)) })),
        indice: 'Vérifie ta réponse avec n = 0 et n = 1.',
        explication: (geo ? 'Suite géométrique : u(n) = ' + u0 + ' × ' + q + '^n.' : 'Suite arithmétique : u(n) = ' + u0 + ' + n × ' + r + '.'),
      };
    },
  });

  // ================= STATISTIQUES (ST2S) =================
  E.push({
    id: 'm-stats', theme: 'st2s-stats', notion: 'Statistiques sur une liste', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const n = rng.pick([4, 5, 6]);
      let L; do { L = rng.liste(n, 8, 30); } while (somme(L) % n !== 0);
      const code0 = 'patients = ' + py(L);
      if (niv === 1) {
        const quoi = rng.pick(['len', 'max', 'moy', 'idx']);
        if (quoi === 'len') return { consigne: 'La liste donne le nombre de patients reçus chaque jour. Que vaut `len(patients)` ?', code: code0, choix: qcm({ texte: String(n) }, [{ texte: String(somme(L)), feedback: '`len` compte les éléments, `sum` les additionne.' }, { texte: String(n - 1), feedback: 'C’est le dernier indice ; len donne le nombre d’éléments.' }, { texte: String(Math.max(...L)), feedback: 'C’est le maximum.' }], rng), explication: 'La liste contient ' + n + ' valeurs.' };
        if (quoi === 'max') return { consigne: 'Que vaut `max(patients)` ?', code: code0, choix: qcm({ texte: String(Math.max(...L)) }, [{ texte: String(Math.min(...L)), feedback: '`max` donne la plus grande valeur.' }, { texte: String(L.indexOf(Math.max(...L))), feedback: '`max` renvoie la valeur, pas sa position.' }, { texte: String(L[n - 1]), feedback: 'C’est la dernière valeur.' }], rng), explication: 'La plus grande valeur est ' + Math.max(...L) + '.' };
        if (quoi === 'idx') { const k = rng.int(1, n - 2); return { consigne: 'Que vaut `patients[' + k + ']` ?', code: code0, choix: qcm({ texte: String(L[k]) }, [{ texte: String(L[k - 1]), feedback: 'Les indices commencent à 0.' }, { texte: String(L[k + 1]), feedback: 'Compte à partir de l’indice 0.' }, { texte: String(k), feedback: 'C’est l’indice ; on demande la valeur.' }], rng), explication: 'patients[0] = ' + L[0] + ', patients[1] = ' + L[1] + '… donc patients[' + k + '] = ' + L[k] + '.' }; }
        return { consigne: 'Que vaut `sum(patients) / len(patients)` ?', code: code0, choix: qcm({ texte: fl(somme(L) / n) }, [{ texte: String(somme(L)), feedback: 'Il faut diviser la somme par le nombre de valeurs.' }, { texte: fl(somme(L) / (n - 1)), feedback: 'Il y a ' + n + ' valeurs.' }, { texte: String(somme(L) / n), feedback: '`/` renvoie un nombre décimal : le résultat s’écrit avec .0.' }], rng), explication: 'Moyenne : ' + somme(L) + ' / ' + n + ' = ' + fl(somme(L) / n) + '.' };
      }
      if (niv === 2) {
        const s = rng.int(12, 24);
        const c = L.filter((x) => x > s).length;
        return {
          consigne: 'Quelle est la valeur de c à la fin de l’exécution ?', code: code0 + '\nc = 0\nfor x in patients:\n    if x > ' + s + ':\n        c = c + 1',
          choix: qcm({ texte: String(c) }, [
            { texte: String(L.filter((x) => x >= s).length === c ? c + 1 : L.filter((x) => x >= s).length), feedback: 'La condition est stricte : `x > ' + s + '`.' },
            { texte: String(somme(L.filter((x) => x > s))), feedback: 'c compte les jours ; il n’additionne pas les patients.' },
            { texte: String(n - c), feedback: 'On compte les valeurs SUPÉRIEURES à ' + s + '.' },
          ], rng),
          indice: 'Pour chaque valeur, demande-toi si elle est strictement supérieure à ' + s + '.',
          explication: 'Les valeurs supérieures à ' + s + ' sont ' + (L.filter((x) => x > s).join(', ') || 'aucune') + ' : c = ' + c + '.',
        };
      }
      const s = rng.int(12, 24);
      const k = L.filter((x) => x >= s).length;
      return {
        consigne: 'Quelle est la valeur de f à la fin de l’exécution ?', code: code0 + '\nc = 0\nfor x in patients:\n    if x >= ' + s + ':\n        c = c + 1\nf = c / len(patients)',
        choix: qcm({ texte: fl(k / n) }, [
          { texte: String(k), feedback: 'f est une fréquence : c est divisé par le nombre de jours.' },
          { texte: fl((n - k) / n), feedback: 'On compte les jours où x ≥ ' + s + '.' },
          { texte: fl(k / somme(L)), feedback: 'On divise par le nombre de jours, `len(patients)`.' },
        ], rng),
        indice: 'Compte les jours avec au moins ' + s + ' patients, puis divise par le nombre de jours.',
        explication: k + ' jours sur ' + n + ' : f = ' + k + ' / ' + n + ' = ' + fl(k / n) + '.',
      };
    },
  });

  // ================= CODES À TROUS (Première) =================
  const MOD = {
    terme: { th: 'spe-suites', notion: 'Programmer une suite', consigne: 'Complète la fonction pour qu’elle renvoie u(n), avec u(0) = 3 et u(n+1) = 2u(n) − 1.',
      modele: 'def u(n):\n    u = {{init}}\n    for i in range({{fin}}):\n        u = {{maj}}\n    return {{ret}}',
      cases: { init: { val: '3', leurres: ['0', 'n'] }, fin: { val: 'n', leurres: ['n + 1', 'n - 1'], erreurs: { 'n+1': 'Pour obtenir u(n), on applique la relation n fois : `range(n)`.' } }, maj: { val: '2 * u - 1', alt: ['2*u-1'], leurres: ['2 * n - 1', 'u - 1'], erreurs: { '2*n-1': 'La relation de récurrence utilise le terme précédent u, pas n.' } }, ret: { val: 'u', leurres: ['n', 'i'] } },
      expl: 'On part de u(0) = 3 et on applique n fois u ← 2u − 1.' },
    seuil: { th: 'spe-seuil', notion: 'Algorithme de seuil', consigne: 'Complète la fonction pour qu’elle renvoie le premier rang n tel que u(n) > S, pour u(0) = 1 et u(n+1) = 1,5 u(n).',
      modele: 'def seuil(S):\n    u = {{init}}\n    n = 0\n    while u {{op}} S:\n        u = {{maj}}\n        n = {{inc}}\n    return n',
      cases: { init: { val: '1', leurres: ['0', 'S'] }, op: { val: '<=', leurres: ['>', '<'], erreurs: { '>': 'La boucle continue tant que le seuil N’EST PAS dépassé.', '<': 'On cherche u(n) > S : on continue tant que u <= S.' } }, maj: { val: '1.5 * u', alt: ['u * 1.5', '1.5*u'], leurres: ['u + 1.5', '1,5 * u'], erreurs: { '1,5*u': 'En Python, la virgule décimale s’écrit avec un point : 1.5.' } }, inc: { val: 'n + 1', alt: ['n+1'], leurres: ['n * 2', 'u'] } },
      expl: 'On multiplie u par 1,5 et on augmente n tant que u ≤ S ; à la sortie, u > S pour la première fois.' },
    somme: { th: 'spe-seuil', notion: 'Somme de termes', consigne: 'Complète la fonction pour qu’elle renvoie la somme 1 + 2 + 4 + … + 2^n.',
      modele: 'def somme(n):\n    s = {{init}}\n    for k in range({{fin}}):\n        s = s + {{terme}}\n    return s',
      cases: { init: { val: '0', leurres: ['1'] }, fin: { val: 'n + 1', alt: ['n+1'], leurres: ['n'], erreurs: { 'n': 'Il faut aller jusqu’à k = n inclus : `range(n + 1)`.' } }, terme: { val: '2**k', alt: ['2 ** k'], leurres: ['2*k', '2**n'], erreurs: { '2*k': '`2*k` est le double de k ; la puissance s’écrit `2**k`.' } } },
      expl: 'On ajoute 2^k pour k allant de 0 à n : `range(n + 1)`.' },
    liste: { th: 'spe-listes', notion: 'Générer une liste', consigne: 'Complète pour que L contienne les carrés des entiers de 0 à 9.',
      modele: 'L = {{o}} {{expr}} for {{v}} in range({{fin}}) {{f}}',
      cases: { o: { val: '[', leurres: ['('] }, expr: { val: 'x**2', alt: ['x*x', 'x ** 2'], leurres: ['x*2'] }, v: { val: 'x', leurres: ['L'] }, fin: { val: '10', leurres: ['9'], erreurs: { '9': '`range(9)` s’arrête à 8.' } }, f: { val: ']', leurres: [')'] } },
      expl: 'Liste en compréhension : `[x**2 for x in range(10)]`.' },
    taux: { th: 'spe-fonctions', notion: 'Taux de variation', consigne: 'Complète la fonction qui renvoie le taux de variation de f entre a et a + h.',
      modele: 'def taux(f, a, h):\n    return ({{num}}) {{op}} {{den}}',
      cases: { num: { val: 'f(a + h) - f(a)', alt: ['f(a+h)-f(a)'], leurres: ['f(a) - f(a + h)', 'f(h) - f(a)'] }, op: { val: '/', leurres: ['//', '*'] }, den: { val: 'h', leurres: ['a', 'a + h'] } },
      expl: 'Taux de variation entre a et a + h : (f(a + h) − f(a)) / h.' },
    frequence: { th: 'spe-proba', notion: 'Simuler une expérience', consigne: 'Complète la fonction qui renvoie la fréquence de succès sur n répétitions d’une expérience de probabilité p.',
      modele: 'from random import random\n\ndef frequence(n, p):\n    c = {{init}}\n    for i in range({{fin}}):\n        if {{alea}} < p:\n            c = {{inc}}\n    return c {{op}} n',
      cases: { init: { val: '0', leurres: ['1'] }, fin: { val: 'n', leurres: ['p', 'n + 1'] }, alea: { val: 'random()', leurres: ['randint(0, 1)', 'p'], erreurs: { 'randint(0,1)': 'randint(0, 1) vaut 0 ou 1 : la condition ne simule pas une probabilité p.' } }, inc: { val: 'c + 1', alt: ['c+1'], leurres: ['c + p'] }, op: { val: '/', leurres: ['//', '*'] } },
      expl: '`random() < p` est vrai avec une probabilité p ; on compte les succès puis on divise par n.' },
    evol: { th: 'st2s-evol', notion: 'Évolutions en pourcentage', consigne: 'Complète la fonction qui renvoie le prix p après une hausse de t %.',
      modele: 'def hausse(p, t):\n    cm = 1 {{op1}} t {{op2}} 100\n    return {{ret}}',
      cases: { op1: { val: '+', leurres: ['-', '*'] }, op2: { val: '/', leurres: ['*', '//'] }, ret: { val: 'p * cm', alt: ['cm * p', 'p*cm'], leurres: ['p + cm', 'cm'] } },
      expl: 'Le coefficient multiplicateur d’une hausse de t % est 1 + t/100 ; le nouveau prix est p × cm.' },
    evol2: { th: 'st2s-evol', notion: 'Évolutions en pourcentage', consigne: 'Complète la fonction qui renvoie le prix après n hausses successives de t %.',
      modele: 'def evolution(p, t, n):\n    for i in range({{fin}}):\n        p = {{maj}}\n    return {{ret}}',
      cases: { fin: { val: 'n', leurres: ['t', 'n + 1'] }, maj: { val: 'p * (1 + t / 100)', alt: ['p*(1+t/100)'], leurres: ['p + t', 'p * t / 100'] }, ret: { val: 'p', leurres: ['t', 'i'] } },
      expl: 'Chaque hausse multiplie le prix par 1 + t/100 ; on répète n fois.' },
    arith: { th: 'st2s-suites', notion: 'Suites arithmétiques et géométriques', consigne: 'Complète la fonction qui renvoie u(n) pour la suite arithmétique de premier terme 200 et de raison 15.',
      modele: 'def u(n):\n    u = {{init}}\n    for i in range({{fin}}):\n        u = {{maj}}\n    return u',
      cases: { init: { val: '200', leurres: ['15', '0'] }, fin: { val: 'n', leurres: ['n + 1', '15'] }, maj: { val: 'u + 15', alt: ['15 + u', 'u+15'], leurres: ['u * 15', 'u + n'], erreurs: { 'u*15': 'Multiplier correspond à une suite géométrique ; une suite arithmétique ajoute la raison.' } } },
      expl: 'Suite arithmétique : on part de 200 et on ajoute 15 à chaque tour, n fois.' },
    geo: { th: 'st2s-suites', notion: 'Suites arithmétiques et géométriques', consigne: 'Complète la fonction qui renvoie le nombre d’heures nécessaires pour que 100 bactéries, qui doublent chaque heure, dépassent S.',
      modele: 'def heures(S):\n    u = {{init}}\n    n = 0\n    while u {{op}} S:\n        u = {{maj}}\n        n = n + 1\n    return {{ret}}',
      cases: { init: { val: '100', leurres: ['0', '2'] }, op: { val: '<=', leurres: ['>', '<'], erreurs: { '<': 'Il faut dépasser S : tant que u vaut exactement S, on continue. D’où `<=`.' } }, maj: { val: 'u * 2', alt: ['2 * u', 'u*2'], leurres: ['u + 2', 'u ** 2'] }, ret: { val: 'n', leurres: ['u'] } },
      expl: 'La population est multipliée par 2 chaque heure ; n compte les heures jusqu’à dépasser S.' },
    moyenne: { th: 'st2s-stats', notion: 'Statistiques sur une liste', consigne: 'Complète la fonction qui renvoie la moyenne des valeurs de la liste L.',
      modele: 'def moyenne(L):\n    s = {{init}}\n    for x in {{seq}}:\n        s = {{maj}}\n    return s {{op}} {{den}}',
      cases: { init: { val: '0', leurres: ['1'] }, seq: { val: 'L', leurres: ['len(L)'] }, maj: { val: 's + x', alt: ['x + s'], leurres: ['s + 1', 'x'] }, op: { val: '/', leurres: ['//'] }, den: { val: 'len(L)', leurres: ['x', 's'] } },
      expl: 'On additionne toutes les valeurs, puis on divise par leur nombre `len(L)`.' },
    effectif: { th: 'st2s-stats', notion: 'Statistiques sur une liste', consigne: 'Complète la fonction qui renvoie le nombre de valeurs de L supérieures ou égales à s.',
      modele: 'def effectif(L, s):\n    c = {{init}}\n    for x in L:\n        if x {{op}} s:\n            c = {{inc}}\n    return c',
      cases: { init: { val: '0', leurres: ['1'] }, op: { val: '>=', leurres: ['>', '<='] }, inc: { val: 'c + 1', alt: ['c+1'], leurres: ['c + x'] } },
      expl: 'Le compteur c augmente de 1 pour chaque valeur supérieure ou égale à s.' },
  };
  const parTheme = {};
  for (const [k, M] of Object.entries(MOD)) (parTheme[M.th] = parTheme[M.th] || []).push(k);
  for (const [th, cles] of Object.entries(parTheme)) {
    E.push({
      id: 'm-trous-' + th, theme: th, notion: MOD[cles[0]].notion, niveaux: [1, 2, 3], types: ['trous'],
      gen(rng, niv) {
        const M = MOD[rng.pick(cles)];
        const noms = Object.keys(M.cases);
        const t = trouer(M.modele, M.cases, noms, rng, niv === 1 ? 1 : niv === 2 ? 2 : Math.min(4, noms.length));
        return { consigne: M.consigne, code: t.code, trous: t.trous, indice: 'Repère le rôle de chaque variable : valeur de départ, mise à jour, résultat.', explication: M.expl };
      },
    });
  }
})();
