// Fils rouges : pour un thème, plusieurs exemples suivis (le cinéma, l’état de l’eau…).
// Chaque fil est une suite ordonnée de questions de difficulté croissante (niveau 1 à 3),
// en suivant les étapes Lire → Prédire → Compléter → Construire → Corriger.
// - En révision, le site alterne les fils (fil A, fil B, fil A, fil C…) en gardant l’ordre de chaque fil.
// - Avec un code de séance « pas à pas », on suit un seul fil du début à la fin.
// Le hasard ne change que les valeurs (âges, prix, températures…), jamais la structure.
(function () {
  const { py, qcm, trouer, Tuple, Flottant } = globalThis.Outils;
  const fl = (x) => py(new Flottant(x));
  const Q = (etape, niveau, notion, type, ex) => Object.assign(ex, { etape, niveau, notion, type });
  // code à trous : les trous sont choisis par l’auteur, dans l’ordre d’apparition
  const trous = (modele, cases, rng) => { const noms = Object.keys(cases); return trouer(modele, cases, noms, rng, noms.length, noms); };
  const C = (consigne, indice, explication, modele, cases, rng) => Object.assign({ consigne, indice, explication }, trous(modele, cases, rng));
  const parsons = (consigne, entete, lignes, leurres, expl) => ({
    consigne: 'Remets les lignes dans l’ordre pour que ' + consigne + '.' + (leurres.length ? ' Attention : une ligne est en trop.' : ''),
    entete: entete || '', base: entete ? 1 : 0, indentLibre: false,
    lignes: lignes.map(([n, t, g]) => ({ t, n, g: g || 0 })), leurres: leurres.map(([n, t, fb]) => ({ t, n, fb })),
    indice: 'Commence par les lignes qui préparent les variables, et termine par ce qui affiche ou renvoie le résultat.', explication: expl,
  });
  const lignes = (t) => t.join(' ');

  const F = {}; // F[theme] = liste des fils

  // =====================================================================
  //                              VARIABLES
  // =====================================================================
  F['snt-var'] = [
    { titre: 'Un achat', gen(rng) {
      const p = rng.int(3, 9), q = rng.int(2, 6), T = p * q;
      const base = 'prix = ' + p + '\nquantite = ' + q + '\ntotal = prix * quantite';
      const x = rng.int(1, 9); let y; do { y = rng.int(1, 9); } while (y === x);
      return [
        Q('Prédire', 1, 'Calculer avec des variables', 'qcm', {
          consigne: 'Un client achète ' + q + ' articles à ' + p + ' €. Quelle est la valeur de total ?', code: base,
          choix: qcm({ texte: String(T) }, [{ texte: String(p + q), feedback: 'L’opérateur `*` multiplie.' }, { texte: 'prix * quantite', feedback: 'Python calcule l’expression et range le résultat dans total.' }, { texte: String(q), feedback: 'C’est la valeur de quantite.' }], rng),
          indice: 'Remplace prix et quantite par leurs valeurs.', explication: 'total = ' + p + ' × ' + q + ' = ' + T + '.' }),
        Q('Prédire', 1, 'Une variable ne se met pas à jour toute seule', 'qcm', {
          consigne: 'Le client ajoute un article. Quelle est la valeur de total à la fin ?', code: base + '\nquantite = quantite + 1',
          choix: qcm({ texte: String(T) }, [{ texte: String(p * (q + 1)), feedback: 'total a été calculé AVANT que quantite change : une variable ne se recalcule pas toute seule.' }, { texte: String(q + 1), feedback: 'C’est la nouvelle valeur de quantite.' }, { texte: String(T + 1), feedback: 'La dernière ligne modifie quantite, pas total.' }], rng),
          indice: 'Quelle ligne modifie total ? A-t-elle été exécutée après le changement de quantite ?', explication: 'total vaut toujours ' + T + ' : il a été calculé avec l’ancienne quantité.' }),
        Q('Prédire', 2, 'Réaffecter une variable', 'qcm', {
          consigne: 'Cette fois, on refait le calcul. Quelle est la valeur de total à la fin ?', code: base + '\nquantite = quantite + 1\ntotal = prix * quantite',
          choix: qcm({ texte: String(p * (q + 1)) }, [{ texte: String(T), feedback: 'La dernière ligne recalcule total avec la nouvelle quantité.' }, { texte: String(T + 1), feedback: 'Le total augmente du prix d’un article.' }, { texte: String(q + 1), feedback: 'C’est la valeur de quantite.' }], rng),
          indice: 'Que vaut quantite au moment de la dernière ligne ?', explication: 'total = ' + p + ' × ' + (q + 1) + ' = ' + p * (q + 1) + '.' }),
        Q('Compléter', 2, 'Calculer avec des variables', 'trous', C('Complète pour calculer le montant à payer avec une remise de 10 %.', 'Le total est prix × quantité ; on retire ensuite la remise du total.', 'total = prix × quantite, la remise vaut 10 % du total, et on paie total − remise.',
          'prix = ' + p + '\nquantite = ' + q + '\ntotal = prix {{op}} quantite\nremise = total * 10 / 100\na_payer = {{v}} - remise', { op: { val: '*', leurres: ['+', '**'] }, v: { val: 'total', leurres: ['prix', 'remise'] } }, rng)),
        Q('Construire', 2, 'Échanger deux variables', 'parsons', parsons('le programme échange les valeurs de a et b', '',
          [[0, 'a = ' + x, 1], [0, 'b = ' + y, 1], [0, 'temp = a'], [0, 'a = b'], [0, 'b = temp']], [[0, 'b = a', 'a a déjà été remplacé : son ancienne valeur est sauvegardée dans temp.']],
          'On sauvegarde a dans temp avant de l’écraser, puis on met temp dans b.')),
        Q('Corriger', 3, 'Nombres et chaînes', 'qcm', {
          consigne: 'On veut afficher « Total : ' + T + ' € ». Quelle instruction fonctionne sans erreur ?', code: base,
          choix: qcm({ texte: 'message = "Total : " + str(total) + " €"' }, [{ texte: 'message = "Total : " + total + " €"', feedback: 'total est un nombre : il faut le convertir avec `str` pour le coller à une chaîne.' }, { texte: 'message = "Total : " + "total" + " €"', feedback: 'Entre guillemets, "total" est le mot total, pas la valeur.' }, { texte: 'message = "Total : " + int(total) + " €"', feedback: '`int` donne un nombre ; il faut `str`.' }], rng),
          indice: 'On ne peut coller (concaténer) que des chaînes de caractères.', explication: '`str(total)` transforme le nombre en chaîne.' }),
        Q('Corriger', 3, 'Échanger deux variables', 'qcm', {
          consigne: 'Un élève a écrit ce programme pour échanger a et b. Que vaut le couple `(a, b)` à la fin ?', code: 'a = ' + x + '\nb = ' + y + '\na = b\nb = a',
          choix: qcm({ texte: py(new Tuple([y, y])) }, [{ texte: py(new Tuple([y, x])), feedback: 'C’est ce qu’il voulait, mais après `a = b`, l’ancienne valeur de a est perdue.' }, { texte: py(new Tuple([x, y])), feedback: 'Les affectations modifient bien les variables.' }, { texte: py(new Tuple([x, x])), feedback: 'La première affectation est `a = b`.' }], rng),
          indice: 'Après `a = b`, que reste-t-il de l’ancienne valeur de a ?', explication: 'Les deux variables valent ' + y + ' : il manque une variable temporaire.' }),
      ];
    } },
    { titre: 'Une durée', gen(rng) {
      const d = rng.int(70, 400), h = Math.floor(d / 60), m = d % 60;
      const h2 = rng.int(1, 4), m2 = rng.int(5, 55);
      return [
        Q('Prédire', 1, 'Quotient et reste', 'qcm', {
          consigne: 'Un film dure ' + d + ' minutes. Quelle est la valeur de heures ?', code: 'duree = ' + d + '\nheures = duree // 60',
          choix: qcm({ texte: String(h) }, [{ texte: fl(d / 60), feedback: '`//` est la division entière : le résultat est un entier.' }, { texte: String(m), feedback: 'Ce serait le reste, obtenu avec `%`.' }, { texte: String(d - 60), feedback: '`//` divise.' }], rng),
          indice: 'Combien de fois 60 dans ' + d + ' ?', explication: d + ' = 60 × ' + h + ' + ' + m + ' : heures = ' + h + '.' }),
        Q('Prédire', 1, 'Quotient et reste', 'qcm', {
          consigne: 'Quelle est la valeur de minutes ?', code: 'duree = ' + d + '\nheures = duree // 60\nminutes = duree % 60',
          choix: qcm({ texte: String(m) }, [{ texte: String(h), feedback: '`%` donne le reste, pas le quotient.' }, { texte: String(d - 60), feedback: 'On retire toutes les heures complètes, pas une seule.' }, { texte: fl(d / 60), feedback: '`%` donne le reste de la division entière.' }], rng),
          indice: d + ' = 60 × ' + h + ' + ?', explication: 'Le reste de ' + d + ' par 60 est ' + m + ' : le film dure ' + h + ' h ' + m + ' min.' }),
        Q('Prédire', 1, 'Calculer avec des variables', 'qcm', {
          consigne: 'Combien de secondes dure le film ?', code: 'duree = ' + d + '\nsecondes = duree * 60',
          choix: qcm({ texte: String(d * 60) }, [{ texte: String(d + 60), feedback: '`*` multiplie.' }, { texte: String(Math.floor(d / 60)), feedback: 'Une minute fait 60 secondes : on multiplie.' }], rng),
          explication: d + ' × 60 = ' + d * 60 + ' secondes.' }),
        Q('Compléter', 2, 'Quotient et reste', 'trous', C('Complète pour convertir la durée en heures et minutes.', '`//` donne le quotient, `%` le reste.', 'heures = duree // 60 et minutes = duree % 60.',
          'duree = ' + d + '\nheures = duree {{op1}} 60\nminutes = duree {{op2}} 60', { op1: { val: '//', leurres: ['/', '*'], erreurs: { '/': '`/` donnerait un nombre décimal.' } }, op2: { val: '%', leurres: ['-'] } }, rng)),
        Q('Prédire', 2, 'Calculer avec des variables', 'qcm', {
          consigne: 'Dans l’autre sens : quelle est la valeur de duree ?', code: 'heures = ' + h2 + '\nminutes = ' + m2 + '\nduree = heures * 60 + minutes',
          choix: qcm({ texte: String(h2 * 60 + m2) }, [{ texte: String(h2 * (60 + m2)), feedback: 'La multiplication est prioritaire : on calcule heures × 60, puis on ajoute minutes.' }, { texte: String(h2 + m2), feedback: 'Une heure fait 60 minutes.' }, { texte: String(h2 * 100 + m2), feedback: 'Une heure fait 60 minutes, pas 100.' }], rng),
          explication: h2 + ' × 60 + ' + m2 + ' = ' + (h2 * 60 + m2) + ' minutes.' }),
        Q('Construire', 2, 'Quotient et reste', 'parsons', parsons('le programme affiche une durée en heures et minutes', '',
          [[0, 'duree = ' + d], [0, 'heures = duree // 60', 1], [0, 'minutes = duree % 60', 1], [0, 'print(heures, "h", minutes, "min")']], [[0, 'heures = duree / 60', '`/` donne un nombre décimal ; il faut `//`.']],
          'On définit la durée, on calcule quotient et reste, puis on affiche.')),
        Q('Corriger', 3, 'Division décimale ou entière', 'qcm', {
          consigne: 'Un élève a écrit `/` au lieu de `//`. Quelle est la valeur de heures ?', code: 'duree = ' + d + '\nheures = duree / 60',
          choix: qcm({ texte: fl(d / 60) }, [{ texte: String(h), feedback: 'C’est ce qu’il voulait ; mais `/` est la division décimale.' }, { texte: 'une erreur', code: false, feedback: 'Pas d’erreur : `/` donne un nombre décimal.' }], rng),
          explication: '`/` donne ' + fl(d / 60) + ' : un nombre décimal d’heures, pas « ' + h + ' h ' + m + ' min ».' }),
        Q('Prédire', 3, 'Nombres et chaînes', 'qcm', {
          consigne: 'Quelle est la valeur de texte ?', code: 'duree = ' + d + '\nheures = duree // 60\nminutes = duree % 60\ntexte = str(heures) + "h" + str(minutes)',
          choix: qcm({ texte: "'" + h + 'h' + m + "'" }, [{ texte: String(h + m), feedback: '`str` transforme les nombres en chaînes : le `+` les colle.' }, { texte: "'heureshminutes'", feedback: '`str(heures)` donne la valeur de heures, écrite en texte.' }, { texte: 'une erreur', code: false, feedback: 'Les nombres sont convertis avec `str` : pas d’erreur.' }], rng),
          explication: 'On colle les chaînes "' + h + '", "h" et "' + m + '".' }),
      ];
    } },
    { titre: 'Le score d’un jeu', gen(rng) {
      const a = rng.int(5, 20), b = rng.int(5, 20), v = rng.int(3, 5), k = rng.int(2, 3), p = rng.int(5, 30);
      return [
        Q('Prédire', 1, 'Réaffecter une variable', 'qcm', {
          consigne: 'Le joueur gagne des points deux fois. Quelle est la valeur de score à la fin ?', code: 'score = 0\nscore = score + ' + a + '\nscore = score + ' + b,
          choix: qcm({ texte: String(a + b) }, [{ texte: String(b), feedback: 'La deuxième ligne ajoute ' + b + ' à la valeur précédente, ' + a + '.' }, { texte: String(a), feedback: 'La troisième ligne ajoute encore ' + b + '.' }, { texte: '0', feedback: 'score est modifié deux fois.' }], rng),
          indice: 'Suis la valeur de score ligne par ligne.', explication: 'score : 0, puis ' + a + ', puis ' + (a + b) + '.' }),
        Q('Prédire', 1, 'Réaffecter une variable', 'qcm', {
          consigne: 'Le joueur perd deux vies. Quelle est la valeur de vies à la fin ?', code: 'vies = ' + v + '\nvies = vies - 1\nvies = vies - 1',
          choix: qcm({ texte: String(v - 2) }, [{ texte: String(v - 1), feedback: 'La ligne est exécutée deux fois.' }, { texte: String(v), feedback: 'Chaque ligne modifie vies.' }], rng),
          explication: v + ' − 1 − 1 = ' + (v - 2) + '.' }),
        Q('Prédire', 1, 'Réaffecter une variable', 'qcm', {
          consigne: 'Un bonus multiplie le score. Quelle est la valeur de score à la fin ?', code: 'score = ' + a + '\nscore = score * ' + k + '\nscore = score + ' + b,
          choix: qcm({ texte: String(a * k + b) }, [{ texte: String(a * (k + b)), feedback: 'Les lignes s’exécutent dans l’ordre : d’abord × ' + k + ', puis + ' + b + '.' }, { texte: String((a + b) * k), feedback: 'Le bonus est appliqué AVANT l’ajout de ' + b + '.' }], rng),
          explication: a + ' × ' + k + ' = ' + a * k + ', puis + ' + b + ' = ' + (a * k + b) + '.' }),
        Q('Prédire', 2, 'Une variable ne se met pas à jour toute seule', 'qcm', {
          consigne: 'On garde le record, puis le joueur marque encore. Que vaut le couple `(record, score)` ?', code: 'score = ' + a + '\nrecord = score\nscore = score + ' + p,
          choix: qcm({ texte: py(new Tuple([a, a + p])) }, [{ texte: py(new Tuple([a + p, a + p])), feedback: '`record = score` copie la VALEUR ' + a + ' : record ne suit pas les changements de score.' }, { texte: py(new Tuple([a, a])), feedback: 'score augmente de ' + p + '.' }, { texte: py(new Tuple([a + p, a])), feedback: 'C’est score qui change, pas record.' }], rng),
          explication: 'record reçoit la valeur ' + a + ' et la garde ; score devient ' + (a + p) + '.' }),
        Q('Compléter', 2, 'Réaffecter une variable', 'trous', C('Complète : le joueur gagne des points et perd une vie.', 'On ajoute les points au score, on retire 1 aux vies.', 'score = score + points et vies = vies − 1.',
          'score = ' + a + '\nvies = ' + v + '\npoints = ' + p + '\nscore = score {{op1}} points\nvies = {{v}} - 1', { op1: { val: '+', leurres: ['*', '='] }, v: { val: 'vies', leurres: ['score', '1'] } }, rng)),
        Q('Construire', 2, 'Calculer avec des variables', 'parsons', parsons('le programme calcule et affiche le score final (points × bonus)', '',
          [[0, 'points = ' + a, 1], [0, 'bonus = ' + k, 1], [0, 'total = points * bonus'], [0, 'print("Score :", total)']], [[0, 'print("Score :", "total")', 'Entre guillemets, "total" est un mot ; on veut afficher la valeur de la variable.']],
          'Les variables doivent être définies avant d’être utilisées, et le calcul fait avant l’affichage.')),
        Q('Corriger', 3, 'Réaffecter une variable', 'qcm', {
          consigne: 'Un élève a oublié quelque chose. Quelle est la valeur de score à la fin ?', code: 'score = ' + a + '\nscore + ' + p,
          choix: qcm({ texte: String(a) }, [{ texte: String(a + p), feedback: 'Python calcule ' + a + ' + ' + p + ' mais ne range le résultat nulle part : il manque `score = `.' }, { texte: 'une erreur', code: false, feedback: 'Pas d’erreur, mais le calcul est perdu.' }], rng),
          explication: 'Sans affectation, le résultat du calcul n’est pas conservé : il faut écrire `score = score + ' + p + '`.' }),
        Q('Prédire', 3, 'Raccourcis += et *=', 'qcm', {
          consigne: '`score += ' + p + '` est un raccourci pour `score = score + ' + p + '`. Quelle est la valeur de score à la fin ?', code: 'score = ' + a + '\nscore += ' + p + '\nscore *= ' + k,
          choix: qcm({ texte: String((a + p) * k) }, [{ texte: String(a + p * k), feedback: 'Les lignes s’exécutent dans l’ordre : d’abord + ' + p + ', puis × ' + k + '.' }, { texte: String(a * k + p), feedback: 'L’ajout de ' + p + ' a lieu avant la multiplication.' }, { texte: String(a), feedback: '`+=` et `*=` modifient bien score.' }], rng),
          explication: a + ' + ' + p + ' = ' + (a + p) + ', puis × ' + k + ' = ' + (a + p) * k + '.' }),
      ];
    } },
  ];

  // =====================================================================
  //                              CONDITIONS
  // =====================================================================
  F['snt-cond'] = [
    { titre: 'Le tarif au cinéma', gen(rng) {
      const a1 = rng.pick([rng.int(8, 16), rng.int(19, 45)]), v1 = a1 >= 18;
      const a3 = rng.int(5, 30), t3 = a3 < 12 ? 5 : a3 < 18 ? 6 : 10, a4 = rng.int(4, 11);
      const f2 = 'def tarif(age):\n    if age >= 18:\n        return 10\n    else:\n        return 6';
      const f3 = 'def tarif(age):\n    if age < 12:\n        return 5\n    elif age < 18:\n        return 6\n    else:\n        return 10';
      return [
        Q('Lire', 1, 'Comparaisons', 'qcm', {
          consigne: 'Quelle est la valeur de l’expression `age >= 18` ?', code: 'age = ' + a1,
          choix: qcm({ texte: v1 ? 'True' : 'False' }, [{ texte: v1 ? 'False' : 'True', feedback: a1 + (v1 ? ' est supérieur ou égal à 18.' : ' est inférieur à 18.') }, { texte: String(a1), feedback: 'Une comparaison donne True ou False.' }, { texte: 'une erreur', code: false, feedback: 'La comparaison est correcte.' }], rng),
          explication: a1 + ' >= 18 est ' + (v1 ? 'vrai.' : 'faux.') }),
        Q('Prédire', 1, 'Fonctions et conditions', 'qcm', {
          consigne: 'Que renvoie l’appel `tarif(' + a1 + ')` ?', code: f2,
          choix: qcm({ texte: v1 ? '10' : '6' }, [{ texte: v1 ? '6' : '10', feedback: 'La condition `age >= 18` est ' + (v1 ? 'vraie' : 'fausse') + ' pour age = ' + a1 + '.' }, { texte: '16', feedback: 'Un seul des deux return est exécuté.' }], rng),
          indice: 'Remplace age par ' + a1 + ' dans la condition.', explication: 'La condition est ' + (v1 ? 'vraie : la fonction renvoie 10.' : 'fausse : on exécute le else, la fonction renvoie 6.') }),
        Q('Prédire', 1, 'Fonctions et conditions', 'qcm', {
          consigne: 'Et que renvoie `tarif(18)` ?', code: f2,
          choix: qcm({ texte: '10' }, [{ texte: '6', feedback: '`>=` signifie « supérieur OU ÉGAL » : 18 >= 18 est vrai.' }, { texte: 'une erreur', code: false, feedback: 'La fonction est correcte.' }], rng),
          explication: '18 >= 18 est vrai : la fonction renvoie 10.' }),
        Q('Compléter', 1, 'Fonctions et conditions', 'trous', C('Complète la fonction : les moins de 18 ans paient 6 €, les autres 10 €.', '« Moins de 18 ans » : strictement inférieur à 18.', '`age < 18` : les moins de 18 ans paient 6 €.',
          'def tarif(age):\n    if age {{op}} 18:\n        return 6\n    else:\n        return 10', { op: { val: '<', leurres: ['<=', '>'], erreurs: { '<=': 'Avec `<=`, une personne de 18 ans paierait 6 €.' } } }, rng)),
        Q('Prédire', 2, 'if / elif / else', 'qcm', {
          consigne: 'Le cinéma ajoute un tarif enfant. Que renvoie `tarif(' + a3 + ')` ?', code: f3,
          choix: qcm({ texte: String(t3) }, [5, 6, 10].filter((v) => v !== t3).map((v) => ({ texte: String(v), feedback: 'Les conditions sont testées dans l’ordre ; la fonction s’arrête au premier return exécuté.' })), rng),
          indice: 'Teste les conditions de haut en bas.', explication: 'Avec age = ' + a3 + ', la fonction renvoie ' + t3 + '.' }),
        Q('Compléter', 2, 'if / elif / else', 'trous', C('Complète les trois tarifs : moins de 12 ans 5 €, moins de 18 ans 6 €, sinon 10 €.', '`if`, puis `elif` (avec une condition), puis `else` (sans condition).', 'On enchaîne `if`, `elif` et `else`.',
          'def tarif(age):\n    if age < 12:\n        return 5\n    {{kw}} age {{op}} 18:\n        return 6\n    {{kw2}}:\n        return 10', { kw: { val: 'elif', leurres: ['if', 'else'], erreurs: { 'else': '`else` ne prend pas de condition.' } }, op: { val: '<', leurres: ['>'] }, kw2: { val: 'else', leurres: ['elif'] } }, rng)),
        Q('Construire', 2, 'if / elif / else', 'parsons', parsons('la fonction renvoie le tarif selon l’âge', 'def tarif(age):',
          [[1, 'if age < 12:'], [2, 'return 5'], [1, 'elif age < 18:'], [2, 'return 6'], [1, 'else:'], [2, 'return 10']], [[1, 'else age < 18:', '`else` ne prend pas de condition : il faut `elif`.']],
          'if pour le premier cas, elif pour le deuxième, else pour tous les autres.')),
        Q('Corriger', 3, 'Ordre des conditions', 'qcm', {
          consigne: 'Un élève a inversé deux conditions. Que renvoie `tarif(' + a4 + ')` pour cet enfant ?', code: 'def tarif(age):\n    if age < 18:\n        return 6\n    elif age < 12:\n        return 5\n    else:\n        return 10',
          choix: qcm({ texte: '6' }, [{ texte: '5', feedback: 'C’est le bon tarif, mais `age < 18` est déjà vrai : la fonction renvoie 6 sans tester `age < 12`.' }, { texte: '10', feedback: 'La première condition est vraie.' }], rng),
          indice: 'La fonction s’arrête au premier return exécuté.', explication: 'Il faut tester `age < 12` AVANT `age < 18`, sinon le tarif enfant n’est jamais appliqué.' }),
      ];
    } },
    { titre: 'L’état de l’eau', gen(rng) {
      const t1 = rng.pick([rng.int(-20, -1), rng.int(1, 80)]), e1 = t1 <= 0 ? 'glace' : 'liquide';
      const t3 = rng.pick([rng.int(-15, -1), rng.int(1, 99), rng.int(101, 150), 100]), e3 = t3 <= 0 ? 'glace' : t3 < 100 ? 'liquide' : 'vapeur';
      const t5 = rng.int(-20, -1), t6 = rng.pick([rng.int(-10, 120), 0, 100]);
      const f2 = 'def etat(t):\n    if t <= 0:\n        return "glace"\n    else:\n        return "liquide"';
      const f3 = 'def etat(t):\n    if t <= 0:\n        return "glace"\n    elif t < 100:\n        return "liquide"\n    else:\n        return "vapeur"';
      const S = (s) => py(s);
      return [
        Q('Prédire', 1, 'Fonctions et conditions', 'qcm', {
          consigne: 'Que renvoie l’appel `etat(' + t1 + ')` ?', code: f2,
          choix: qcm({ texte: S(e1) }, [{ texte: S(e1 === 'glace' ? 'liquide' : 'glace'), feedback: 'Teste la condition `' + t1 + ' <= 0`.' }, { texte: S('vapeur'), feedback: 'Cette fonction ne renvoie que "glace" ou "liquide".' }], rng),
          explication: t1 + ' <= 0 est ' + (t1 <= 0 ? 'vrai : "glace".' : 'faux : "liquide".') }),
        Q('Prédire', 1, 'Fonctions et conditions', 'qcm', {
          consigne: 'Que renvoie `etat(0)` ?', code: f2,
          choix: qcm({ texte: S('glace') }, [{ texte: S('liquide'), feedback: '`<=` inclut l’égalité : 0 <= 0 est vrai.' }, { texte: 'None', feedback: 'Il y a un else : la fonction renvoie toujours quelque chose.' }], rng),
          explication: '0 <= 0 est vrai : la fonction renvoie "glace".' }),
        Q('Compléter', 1, 'Fonctions et conditions', 'trous', C('Complète : à 0 °C ou moins, l’eau est de la glace.', '« 0 °C ou moins » : inférieur ou égal.', '`t <= 0` inclut la température 0.',
          'def etat(t):\n    if t {{op}} 0:\n        return "glace"\n    else:\n        return "liquide"', { op: { val: '<=', leurres: ['<', '>='], erreurs: { '<': 'Avec `<`, l’eau à 0 °C serait liquide.' } } }, rng)),
        Q('Prédire', 2, 'if / elif / else', 'qcm', {
          consigne: 'On ajoute la vapeur. Que renvoie `etat(' + t3 + ')` ?', code: f3,
          choix: qcm({ texte: S(e3) }, ['glace', 'liquide', 'vapeur'].filter((x) => x !== e3).map((x) => ({ texte: S(x), feedback: 'Teste les conditions dans l’ordre' + (t3 === 100 ? ' : `100 < 100` est faux.' : '.') })), rng),
          explication: 'Avec t = ' + t3 + ', la fonction renvoie "' + e3 + '".' }),
        Q('Compléter', 2, 'if / elif / else', 'trous', C('Complète la fonction qui renvoie l’état de l’eau (glace, liquide ou vapeur).', 'Après le premier test, `elif` pour le liquide, `else` pour tout le reste.', '`elif t < 100` pour le liquide, `else` pour la vapeur.',
          'def etat(t):\n    if t <= 0:\n        return "glace"\n    {{kw}} t {{op}} 100:\n        return "liquide"\n    {{kw2}}:\n        return "vapeur"', { kw: { val: 'elif', leurres: ['else', 'if'] }, op: { val: '<', alt: ['<='], leurres: ['>'] }, kw2: { val: 'else', leurres: ['elif'] } }, rng)),
        Q('Construire', 2, 'if / elif / else', 'parsons', parsons('la fonction renvoie l’état de l’eau', 'def etat(t):',
          [[1, 'if t <= 0:'], [2, 'return "glace"'], [1, 'elif t < 100:'], [2, 'return "liquide"'], [1, 'else:'], [2, 'return "vapeur"']], [[1, 'if t < 100:', 'Avec un second `if`, ce ne serait plus une suite de cas : il faut `elif`.']],
          'On teste les cas dans l’ordre : if, elif, else.')),
        Q('Corriger', 3, 'Ordre des conditions', 'qcm', {
          consigne: 'Un élève a inversé les tests. Que renvoie `etat(' + t5 + ')` ?', code: 'def etat(t):\n    if t < 100:\n        return "liquide"\n    elif t <= 0:\n        return "glace"\n    else:\n        return "vapeur"',
          choix: qcm({ texte: S('liquide') }, [{ texte: S('glace'), feedback: 'C’est la bonne réponse physique, mais `' + t5 + ' < 100` est déjà vrai : la fonction renvoie "liquide".' }, { texte: S('vapeur'), feedback: 'La première condition est vraie.' }], rng),
          explication: 'Le test `t <= 0` n’est jamais atteint pour une température négative : il faut le placer en premier.' }),
        Q('Lire', 3, 'Conditions combinées', 'qcm', {
          consigne: 'On a `t = ' + t6 + '`. Quelle est la valeur de l’expression `t > 0 and t < 100` ?',
          choix: qcm({ texte: t6 > 0 && t6 < 100 ? 'True' : 'False' }, [{ texte: t6 > 0 && t6 < 100 ? 'False' : 'True', feedback: '`and` est vrai seulement si les DEUX conditions sont vraies.' }, { texte: 'une erreur', code: false, feedback: 'L’expression est correcte.' }], rng),
          explication: 't > 0 est ' + (t6 > 0) + ', t < 100 est ' + (t6 < 100) + ' : le résultat est ' + (t6 > 0 && t6 < 100 ? 'True' : 'False') + '.' }),
      ];
    } },
    { titre: 'La mention au bac', gen(rng) {
      const n1 = rng.pick([rng.int(4, 9), rng.int(11, 19)]), n2 = rng.int(8, 19);
      const M = (n) => (n >= 16 ? 'TB' : n >= 14 ? 'B' : n >= 12 ? 'AB' : 'aucune');
      const n4 = rng.int(15, 19);
      const f1 = 'def resultat(note):\n    if note >= 10:\n        return "admis"\n    else:\n        return "refusé"';
      const f2 = 'def mention(note):\n    if note >= 16:\n        return "TB"\n    elif note >= 14:\n        return "B"\n    elif note >= 12:\n        return "AB"\n    else:\n        return "aucune"';
      const S = (s) => py(s);
      return [
        Q('Prédire', 1, 'Fonctions et conditions', 'qcm', {
          consigne: 'Que renvoie l’appel `resultat(' + n1 + ')` ?', code: f1,
          choix: qcm({ texte: S(n1 >= 10 ? 'admis' : 'refusé') }, [{ texte: S(n1 >= 10 ? 'refusé' : 'admis'), feedback: 'Teste la condition `' + n1 + ' >= 10`.' }, { texte: 'True', feedback: 'La fonction renvoie un texte : "admis" ou "refusé".' }], rng),
          explication: n1 + ' >= 10 est ' + (n1 >= 10 ? 'vrai.' : 'faux.') }),
        Q('Prédire', 1, 'Fonctions et conditions', 'qcm', {
          consigne: 'Que renvoie `resultat(10)` ?', code: f1,
          choix: qcm({ texte: S('admis') }, [{ texte: S('refusé'), feedback: '`>=` inclut l’égalité : 10 >= 10 est vrai.' }, { texte: 'True', feedback: 'La fonction renvoie un texte : "admis" ou "refusé".' }, { texte: 'None', feedback: 'Il y a un else : la fonction renvoie toujours un texte.' }], rng),
          explication: '10 >= 10 est vrai : "admis".' }),
        Q('Compléter', 1, 'Fonctions et conditions', 'trous', C('Complète : on est admis avec une note de 10 ou plus.', '« 10 ou plus » : supérieur ou égal.', '`note >= 10`.',
          'def resultat(note):\n    if note {{op}} 10:\n        return "admis"\n    else:\n        return "refusé"', { op: { val: '>=', leurres: ['>', '<='], erreurs: { '>': 'Avec `>`, un élève qui a 10 serait refusé.' } } }, rng)),
        Q('Prédire', 2, 'if / elif / else', 'qcm', {
          consigne: 'Que renvoie l’appel `mention(' + n2 + ')` ?', code: f2,
          choix: qcm({ texte: S(M(n2)) }, ['TB', 'B', 'AB', 'aucune'].filter((x) => x !== M(n2)).map((x) => ({ texte: S(x), feedback: 'Teste les conditions de haut en bas ; la fonction renvoie la première qui est vraie.' })), rng),
          explication: 'Avec ' + n2 + ', la fonction renvoie "' + M(n2) + '".' }),
        Q('Prédire', 2, 'if / elif / else', 'qcm', {
          consigne: 'Que renvoie `mention(14)` ?', code: f2,
          choix: qcm({ texte: S('B') }, [{ texte: S('AB'), feedback: '14 >= 14 est vrai : on s’arrête au deuxième test.' }, { texte: S('TB'), feedback: '14 >= 16 est faux.' }], rng),
          explication: '14 >= 16 est faux, 14 >= 14 est vrai : "B".' }),
        Q('Compléter', 2, 'if / elif / else', 'trous', C('Complète la fonction mention.', 'Des `elif` pour les cas intermédiaires, `else` pour le dernier.', 'if, elif, elif, else : on teste de la mention la plus haute à la plus basse.',
          'def mention(note):\n    if note >= 16:\n        return "TB"\n    {{kw}} note >= 14:\n        return "B"\n    elif note >= {{s}}:\n        return "AB"\n    {{kw2}}:\n        return "aucune"', { kw: { val: 'elif', leurres: ['else'] }, s: { val: '12', leurres: ['10', '14'] }, kw2: { val: 'else', leurres: ['elif'] } }, rng)),
        Q('Construire', 3, 'if / elif / else', 'parsons', parsons('la fonction renvoie la mention', 'def mention(note):',
          [[1, 'if note >= 16:'], [2, 'return "TB"'], [1, 'elif note >= 14:'], [2, 'return "B"'], [1, 'elif note >= 12:'], [2, 'return "AB"'], [1, 'else:'], [2, 'return "aucune"']], [[1, 'else note >= 12:', '`else` ne prend pas de condition.']],
          'On teste de la mention la plus haute à la plus basse.')),
        Q('Corriger', 3, 'Ordre des conditions', 'qcm', {
          consigne: 'Un élève a écrit les tests dans le désordre. Que renvoie `mention(' + n4 + ')` ?', code: 'def mention(note):\n    if note >= 12:\n        return "AB"\n    elif note >= 14:\n        return "B"\n    elif note >= 16:\n        return "TB"\n    else:\n        return "aucune"',
          choix: qcm({ texte: S('AB') }, [{ texte: S(M(n4)), feedback: 'C’est la bonne mention, mais `' + n4 + ' >= 12` est déjà vrai : la fonction renvoie "AB".' }, { texte: S('aucune'), feedback: 'La première condition est vraie.' }], rng),
          explication: 'Avec cet ordre, toute note ≥ 12 donne "AB" : il faut tester de la plus haute à la plus basse.' }),
      ];
    } },
  ];

  // =====================================================================
  //                              BOUCLES
  // =====================================================================
  F['snt-boucles'] = [
    { titre: 'La tirelire', gen(rng) {
      const e = rng.pick([2, 5, 10]), n = rng.int(4, 7);
      const O = e * rng.int(5, 12) + (e > 2 ? rng.int(1, e - 1) : 1);
      let t = 0, s = 0; while (t < O) { t += e; s++; }
      const ep = 'def epargne(n):\n    tirelire = 0\n    for semaine in range(n):\n        tirelire = tirelire + ' + e + '\n    return tirelire';
      return [
        Q('Prédire', 1, 'La fonction range', 'qcm', {
          consigne: 'Qu’affiche ce programme ?', code: 'for semaine in range(1, ' + (n + 1) + '):\n    print(semaine)',
          choix: qcm({ texte: lignes(Array.from({ length: n }, (_, i) => i + 1)) }, [{ texte: lignes(Array.from({ length: n }, (_, i) => i)), feedback: 'On part de 1.' }, { texte: lignes(Array.from({ length: n + 1 }, (_, i) => i + 1)), feedback: 'La borne ' + (n + 1) + ' est exclue.' }, { texte: lignes(Array.from({ length: n - 1 }, (_, i) => i + 1)), feedback: 'range(1, ' + (n + 1) + ') va jusqu’à ' + n + '.' }], rng),
          explication: 'semaine prend les valeurs 1 à ' + n + '.' }),
        Q('Prédire', 1, 'Accumuler dans une boucle', 'qcm', {
          consigne: 'On met ' + e + ' € par semaine. Que renvoie l’appel `epargne(' + n + ')` ?', code: ep,
          choix: qcm({ texte: String(n * e) }, [{ texte: String((n - 1) * e), feedback: 'range(' + n + ') donne ' + n + ' tours.' }, { texte: String(e), feedback: 'tirelire accumule : on ajoute ' + e + ' à chaque tour.' }, { texte: String(n + e), feedback: 'On ajoute ' + e + ', ' + n + ' fois.' }], rng),
          indice: 'Fais un tableau : tour, valeur de tirelire.', explication: n + ' × ' + e + ' = ' + n * e + ' €.' }),
        Q('Compléter', 1, 'Accumuler dans une boucle', 'trous', C('Complète la fonction : on met ' + e + ' € chaque semaine pendant n semaines.', 'Combien de tours ? Que faut-il ajouter à tirelire ?', 'On ajoute ' + e + ' à tirelire, n fois.',
          'def epargne(n):\n    tirelire = {{init}}\n    for semaine in range({{n}}):\n        tirelire = tirelire + ' + e + '\n    return tirelire', { init: { val: '0', leurres: [String(e)] }, n: { val: 'n', leurres: ['n + 1', String(e)] } }, rng)),
        Q('Prédire', 2, 'Utiliser la variable de boucle', 'qcm', {
          consigne: 'Nouvelle règle : la semaine 1 on met 1 €, la semaine 2 on met 2 €… Que renvoie `epargne2(' + n + ')` ?', code: 'def epargne2(n):\n    tirelire = 0\n    for semaine in range(1, n + 1):\n        tirelire = tirelire + semaine\n    return tirelire',
          choix: qcm({ texte: String(n * (n + 1) / 2) }, [{ texte: String((n - 1) * n / 2), feedback: 'semaine va jusqu’à ' + n + '.' }, { texte: String(n), feedback: 'On additionne toutes les valeurs de semaine.' }, { texte: String(n * n), feedback: 'Fais la somme 1 + 2 + … + ' + n + '.' }], rng),
          explication: '1 + 2 + … + ' + n + ' = ' + n * (n + 1) / 2 + ' €.' }),
        Q('Prédire', 2, 'La boucle while', 'qcm', {
          consigne: 'Combien de semaines pour atteindre ' + O + ' € ? Que renvoie `nb_semaines(' + O + ')` ?', code: 'def nb_semaines(objectif):\n    tirelire = 0\n    semaines = 0\n    while tirelire < objectif:\n        tirelire = tirelire + ' + e + '\n        semaines = semaines + 1\n    return semaines',
          choix: qcm({ texte: String(s) }, [{ texte: String(s - 1), feedback: 'Après ' + (s - 1) + ' semaines, la tirelire contient ' + (s - 1) * e + ' € : pas encore ' + O + ' €.' }, { texte: String(s + 1), feedback: 'On s’arrête dès que l’objectif est atteint.' }, { texte: String(t), feedback: 'C’est le contenu de la tirelire ; la fonction renvoie semaines.' }], rng),
          explication: 'Après ' + s + ' semaines, la tirelire contient ' + t + ' € ≥ ' + O + ' €.' }),
        Q('Compléter', 2, 'La boucle while', 'trous', C('Complète la fonction qui compte les semaines nécessaires pour atteindre l’objectif.', 'Tant que l’objectif n’est pas atteint, on ajoute ' + e + ' € et une semaine.', 'La boucle tourne tant que `tirelire < objectif`.',
          'def nb_semaines(objectif):\n    tirelire = 0\n    semaines = 0\n    while tirelire {{op}} objectif:\n        tirelire = tirelire + ' + e + '\n        semaines = {{inc}}\n    return semaines', { op: { val: '<', leurres: ['>', '=='] }, inc: { val: 'semaines + 1', leurres: ['semaines + ' + e, 'tirelire'] } }, rng)),
        Q('Construire', 3, 'La boucle while', 'parsons', parsons('la fonction renvoie le nombre de semaines pour atteindre l’objectif', 'def nb_semaines(objectif, par_semaine):',
          [[1, 'tirelire = 0', 1], [1, 'semaines = 0', 1], [1, 'while tirelire < objectif:'], [2, 'tirelire = tirelire + par_semaine', 2], [2, 'semaines = semaines + 1', 2], [1, 'return semaines']], [[2, 'return semaines', 'Dans la boucle, la fonction s’arrêterait dès la première semaine.']],
          'On initialise, on boucle tant que l’objectif n’est pas atteint, puis on renvoie le nombre de semaines.')),
        Q('Corriger', 3, 'Accumuler dans une boucle', 'qcm', {
          consigne: 'Un élève a placé l’initialisation dans la boucle. Que renvoie `epargne(' + n + ')` ?', code: 'def epargne(n):\n    for semaine in range(n):\n        tirelire = 0\n        tirelire = tirelire + ' + e + '\n    return tirelire',
          choix: qcm({ texte: String(e) }, [{ texte: String(n * e), feedback: 'tirelire est remise à 0 à chaque tour : on perd ce qui a été accumulé.' }, { texte: '0', feedback: 'Après la remise à 0, on ajoute ' + e + '.' }], rng),
          explication: 'À chaque tour, tirelire repart de 0 : à la fin elle vaut ' + e + '. L’initialisation doit être AVANT la boucle.' }),
      ];
    } },
    { titre: 'Le compte à rebours', gen(rng) {
      const n = rng.int(3, 6);
      const r = 'def rebours(n):\n    while n > 0:\n        print(n)\n        n = n - 1';
      const desc = (a, b) => lignes(Array.from({ length: a - b + 1 }, (_, i) => a - i));
      return [
        Q('Prédire', 1, 'La boucle while', 'qcm', {
          consigne: 'Qu’affiche l’appel `rebours(' + n + ')` ?', code: r,
          choix: qcm({ texte: desc(n, 1) }, [{ texte: desc(n, 0), feedback: 'Quand n vaut 0, la condition `n > 0` est fausse : 0 n’est pas affiché.' }, { texte: lignes(Array.from({ length: n }, (_, i) => i + 1)), feedback: 'n diminue à chaque tour.' }, { texte: String(n), feedback: 'La boucle tourne tant que n > 0.' }], rng),
          explication: 'n prend les valeurs ' + desc(n, 1) + ' puis 0, qui arrête la boucle.' }),
        Q('Prédire', 1, 'Compter les tours', 'qcm', {
          consigne: 'Combien de nombres affiche `rebours(' + (n + 4) + ')` ?', code: r,
          choix: qcm({ texte: String(n + 4) }, [{ texte: String(n + 5), feedback: '0 n’est pas affiché.' }, { texte: String(n + 3), feedback: 'Le premier nombre affiché est ' + (n + 4) + '.' }], rng),
          explication: 'Les nombres de ' + (n + 4) + ' à 1 : ' + (n + 4) + ' nombres.' }),
        Q('Compléter', 1, 'La boucle while', 'trous', C('Complète pour que la fonction affiche n, n − 1, …, 1.', 'On continue tant que n est strictement positif.', '`while n > 0`.',
          'def rebours(n):\n    while n {{op}} 0:\n        print(n)\n        n = n - 1', { op: { val: '>', alt: ['!='], leurres: ['>=', '<'], erreurs: { '>=': 'Avec `>=`, 0 serait aussi affiché.' } } }, rng)),
        Q('Compléter', 2, 'La boucle while', 'trous', C('Complète la mise à jour de n.', 'n doit se rapprocher de 0.', 'n = n − 1 : sinon la boucle ne s’arrête jamais.',
          'def rebours(n):\n    while n > 0:\n        print(n)\n        n = {{maj}}', { maj: { val: 'n - 1', alt: ['n-1'], leurres: ['n + 1', 'n'], erreurs: { 'n+1': 'n augmenterait : boucle infinie.', 'n': 'n ne change jamais : boucle infinie.' } } }, rng)),
        Q('Corriger', 2, 'La boucle while', 'qcm', {
          consigne: 'Un élève a oublié une ligne. Que se passe-t-il lors de l’appel `rebours(' + n + ')` ?', code: 'def rebours(n):\n    while n > 0:\n        print(n)',
          choix: qcm({ texte: 'le programme affiche ' + n + ' sans jamais s’arrêter', code: false }, [{ texte: 'le programme affiche ' + desc(n, 1), code: false, feedback: 'n n’est jamais modifié : la condition reste toujours vraie.' }, { texte: 'le programme affiche ' + n + ' une seule fois', code: false, feedback: 'La boucle recommence tant que la condition est vraie.' }, { texte: 'Python affiche une erreur', code: false, feedback: 'Le code est correct, mais la boucle est infinie.' }], rng),
          explication: 'Sans `n = n - 1`, n vaut toujours ' + n + ' : c’est une boucle infinie.' }),
        Q('Prédire', 2, 'La boucle while', 'qcm', {
          consigne: 'L’ordre des deux lignes a changé. Qu’affiche `rebours2(' + n + ')` ?', code: 'def rebours2(n):\n    while n > 0:\n        n = n - 1\n        print(n)',
          choix: qcm({ texte: desc(n - 1, 0) }, [{ texte: desc(n, 1), feedback: 'n est diminué AVANT d’être affiché.' }, { texte: desc(n - 1, 1), feedback: 'Au dernier tour, n passe de 1 à 0, puis 0 est affiché.' }], rng),
          explication: 'On diminue puis on affiche : ' + desc(n - 1, 0) + '.' }),
        Q('Construire', 3, 'La boucle while', 'parsons', parsons('la fonction affiche le compte à rebours puis « Partez ! »', 'def depart(n):',
          [[1, 'while n > 0:'], [2, 'print(n)'], [2, 'n = n - 1'], [1, 'print("Partez !")']], [[2, 'print("Partez !")', 'Dans la boucle, « Partez ! » serait affiché à chaque tour.']],
          '« Partez ! » est affiché une seule fois, après la boucle.')),
        Q('Prédire', 3, 'La fonction range', 'qcm', {
          consigne: 'Même chose avec for. Qu’affiche ce programme ?', code: 'for i in range(' + n + ', 0, -1):\n    print(i)',
          choix: qcm({ texte: desc(n, 1) }, [{ texte: desc(n, 0), feedback: 'La borne 0 est exclue.' }, { texte: lignes(Array.from({ length: n }, (_, i) => i + 1)), feedback: 'Le pas -1 fait décroître i.' }, { texte: 'rien', code: false, feedback: 'Avec un pas négatif, range compte à rebours.' }], rng),
          explication: 'range(' + n + ', 0, -1) donne ' + desc(n, 1) + '.' }),
      ];
    } },
    { titre: 'La table de multiplication', gen(rng) {
      const k = rng.int(3, 9), m = rng.int(20, 50);
      const tab = 'def table(k):\n    for i in range(1, 11):\n        print(k * i)';
      const nbm = Math.floor(m / k);
      return [
        Q('Prédire', 1, 'Compter les tours', 'qcm', {
          consigne: 'Combien de lignes affiche l’appel `table(' + k + ')` ?', code: tab,
          choix: qcm({ texte: '10' }, [{ texte: '11', feedback: 'range(1, 11) s’arrête à 10.' }, { texte: '9', feedback: 'i va de 1 à 10.' }, { texte: String(k), feedback: 'Le nombre de tours dépend de range, pas de k.' }], rng),
          explication: 'i prend les valeurs 1 à 10 : 10 lignes.' }),
        Q('Prédire', 1, 'La fonction range', 'qcm', {
          consigne: 'Quel est le dernier nombre affiché par `table(' + k + ')` ?', code: tab,
          choix: qcm({ texte: String(10 * k) }, [{ texte: String(9 * k), feedback: 'La dernière valeur de i est 10.' }, { texte: String(11 * k), feedback: '11 est exclu.' }, { texte: '10', feedback: 'On affiche k × i.' }], rng),
          explication: 'Dernier tour : i = 10, on affiche ' + k + ' × 10 = ' + 10 * k + '.' }),
        Q('Compléter', 1, 'La fonction range', 'trous', C('Complète pour afficher la table de k, de k × 1 à k × 10.', 'La borne de fin de range est exclue.', '`range(1, 11)` donne 1, 2, …, 10.',
          'def table(k):\n    for i in range({{a}}, {{b}}):\n        print(k * i)', { a: { val: '1', leurres: ['0'] }, b: { val: '11', leurres: ['10'], erreurs: { '10': 'Avec 10, la ligne k × 10 ne serait pas affichée.' } } }, rng)),
        Q('Prédire', 2, 'Accumuler dans une boucle', 'qcm', {
          consigne: 'Que renvoie `somme_table(' + k + ')` ?', code: 'def somme_table(k):\n    s = 0\n    for i in range(1, 11):\n        s = s + k * i\n    return s',
          choix: qcm({ texte: String(55 * k) }, [{ texte: String(10 * k), feedback: 's additionne toutes les valeurs, pas seulement la dernière.' }, { texte: String(45 * k), feedback: 'i va jusqu’à 10.' }, { texte: '55', feedback: 'On ajoute k × i.' }], rng),
          explication: k + ' × (1 + 2 + … + 10) = ' + k + ' × 55 = ' + 55 * k + '.' }),
        Q('Compléter', 2, 'Accumuler dans une boucle', 'trous', C('Complète la fonction qui renvoie la somme des nombres de la table de k.', 'À chaque tour, on ajoute k × i à s.', 's part de 0 et accumule k × i.',
          'def somme_table(k):\n    s = {{init}}\n    for i in range(1, 11):\n        s = {{maj}}\n    return s', { init: { val: '0', leurres: ['1', 'k'] }, maj: { val: 's + k * i', alt: ['s + i * k', 's+k*i'], leurres: ['k * i', 's + i'], erreurs: { 'k*i': 'Sans `s +`, s ne garderait que la dernière valeur.' } } }, rng)),
        Q('Prédire', 2, 'Conditions dans une boucle', 'qcm', {
          consigne: 'Que renvoie l’appel `nb_multiples(' + k + ', ' + m + ')` ?', code: 'def nb_multiples(k, n):\n    c = 0\n    for i in range(1, n + 1):\n        if i % k == 0:\n            c = c + 1\n    return c',
          choix: qcm({ texte: String(nbm) }, [{ texte: String(nbm * k), feedback: 'c compte les multiples (+1), il ne les additionne pas.' }, { texte: String(m), feedback: 'On ne compte que les i divisibles par ' + k + '.' }, { texte: String(nbm + 1), feedback: 'Compte les multiples de ' + k + ' entre 1 et ' + m + '.' }], rng),
          explication: 'Les multiples de ' + k + ' entre 1 et ' + m + ' sont ' + k + ', ' + 2 * k + ', …, ' + nbm * k + ' : il y en a ' + nbm + '.' }),
        Q('Construire', 3, 'Accumuler dans une boucle', 'parsons', parsons('la fonction renvoie la somme de la table de k', 'def somme_table(k):',
          [[1, 's = 0'], [1, 'for i in range(1, 11):'], [2, 's = s + k * i'], [1, 'return s']], [[2, 'return s', 'Dans la boucle, la fonction s’arrêterait au premier tour.']],
          'On initialise s, on accumule dans la boucle, on renvoie après la boucle.')),
        Q('Corriger', 3, 'La fonction range', 'qcm', {
          consigne: 'Avec ce programme, la ligne ' + k + ' × 10 n’apparaît pas. Quelle correction faut-il faire ?', code: 'def table(k):\n    for i in range(1, 10):\n        print(k * i)',
          choix: qcm({ texte: 'remplacer range(1, 10) par range(1, 11)' }, [{ texte: 'remplacer range(1, 10) par range(0, 10)', feedback: 'On afficherait k × 0, mais toujours pas k × 10.' }, { texte: 'remplacer print(k * i) par print(k * (i + 1))', feedback: 'On afficherait k × 2 à k × 10 : la ligne k × 1 disparaîtrait.' }, { texte: 'remplacer range(1, 10) par range(1, 10, 1)', feedback: 'Le pas 1 ne change rien.' }], rng),
          explication: 'La borne de fin est exclue : pour aller jusqu’à 10, il faut `range(1, 11)`.' }),
      ];
    } },
  ];

  // =====================================================================
  //                              FONCTIONS
  // =====================================================================
  F['snt-fonctions'] = [
    { titre: 'Prix TTC et remises', gen(rng) {
      const h = rng.pick([10, 15, 20, 25, 40, 50, 80]), a = rng.pick([10, 20, 30]), b = rng.pick([5, 15, 25]);
      const ttc = (x) => x + x * 20 / 100;
      let P0, t; do { P0 = rng.pick([40, 60, 80, 120, 150, 200]); t = rng.pick([10, 15, 20, 25, 30, 50]); } while ((P0 * t) % 100 !== 0);
      const f = 'def prix_ttc(ht):\n    return ht + ht * 20 / 100', r = 'def prix_remise(prix, taux):\n    return prix - prix * taux / 100';
      return [
        Q('Lire', 1, 'Vocabulaire des fonctions', 'qcm', {
          consigne: 'Dans cette fonction, que représente `ht` ?', code: f,
          choix: qcm({ texte: 'le paramètre de la fonction', code: false }, [{ texte: 'la valeur renvoyée par la fonction', code: false, feedback: 'La valeur renvoyée est ce qui suit `return`.' }, { texte: 'le nom de la fonction', code: false, feedback: 'Le nom de la fonction est prix_ttc.' }, { texte: 'une variable qui vaut 20', code: false, feedback: 'ht prend la valeur donnée à l’appel, par exemple prix_ttc(50).' }], rng),
          explication: 'ht est le paramètre : il prend la valeur donnée entre parenthèses lors de l’appel.' }),
        Q('Prédire', 1, 'Appeler une fonction', 'qcm', {
          consigne: 'Que renvoie l’appel `prix_ttc(' + h + ')` ?', code: f,
          choix: qcm({ texte: fl(ttc(h)) }, [{ texte: fl(h * 20 / 100), feedback: 'C’est le montant de la TVA ; la fonction renvoie ht + TVA.' }, { texte: String(h + 20), feedback: 'On ajoute 20 % de ht, pas 20.' }, { texte: String(ttc(h)), feedback: 'Avec `/`, le résultat est un nombre décimal : il s’écrit avec .0.' }], rng),
          explication: h + ' + ' + h + ' × 20 / 100 = ' + fl(ttc(h)) + '.' }),
        Q('Compléter', 1, 'Renvoyer un résultat', 'trous', C('Complète pour que la fonction renvoie le prix TTC.', 'Quel mot-clé permet à une fonction de donner son résultat ?', '`return` renvoie le résultat à l’endroit de l’appel.',
          'def prix_ttc(ht):\n    {{ret}} ht + ht * 20 / 100', { ret: { val: 'return', leurres: ['print', 'renvoie'], erreurs: { 'print': '`print` affiche mais ne renvoie pas : on ne pourrait pas réutiliser le résultat.' } } }, rng)),
        Q('Prédire', 2, 'Appeler une fonction', 'qcm', {
          consigne: 'Deux articles à ' + a + ' € et ' + b + ' € HT. Quelle est la valeur de total ?', code: f + '\n\ntotal = prix_ttc(' + a + ') + prix_ttc(' + b + ')',
          choix: qcm({ texte: fl(ttc(a) + ttc(b)) }, [{ texte: String(a + b), feedback: 'Chaque appel renvoie un prix TTC.' }, { texte: fl(ttc(a)), feedback: 'On additionne les deux appels.' }, { texte: fl(ttc(a) + b), feedback: 'Le second prix passe aussi par la fonction.' }], rng),
          explication: fl(ttc(a)) + ' + ' + fl(ttc(b)) + ' = ' + fl(ttc(a) + ttc(b)) + '.' }),
        Q('Prédire', 2, 'Fonctions à plusieurs paramètres', 'qcm', {
          consigne: 'Que renvoie l’appel `prix_remise(' + P0 + ', ' + t + ')` ?', code: r,
          choix: qcm({ texte: fl(P0 - P0 * t / 100) }, [{ texte: fl(t - t * P0 / 100), feedback: 'Les valeurs sont données dans l’ordre des paramètres : prix = ' + P0 + ', taux = ' + t + '.' }, { texte: fl(P0 * t / 100), feedback: 'C’est le montant de la remise.' }, { texte: String(P0 - t), feedback: 'On retire ' + t + ' % du prix, pas ' + t + ' €.' }], rng),
          explication: P0 + ' − ' + P0 * t / 100 + ' = ' + fl(P0 - P0 * t / 100) + '.' }),
        Q('Compléter', 2, 'Définir une fonction', 'trous', C('Complète la définition de la fonction prix_remise.', '`def nom(paramètres):`', '`def`, le nom, les paramètres séparés par une virgule, puis `:`.',
          '{{kw}} prix_remise({{params}}):\n    return prix - prix * taux / 100', { kw: { val: 'def', leurres: ['function', 'fonction'] }, params: { val: 'prix, taux', alt: ['prix,taux'], leurres: ['prix', '100'] } }, rng)),
        Q('Construire', 3, 'Définir une fonction', 'parsons', parsons('la fonction renvoie le prix TTC en passant par des variables', 'def prix_ttc(ht):',
          [[1, 'tva = ht * 20 / 100'], [1, 'ttc = ht + tva'], [1, 'return ttc']], [[1, 'print(ttc)', 'La fonction doit RENVOYER le résultat avec `return`.']],
          'On calcule la TVA, puis le prix TTC, puis on le renvoie.')),
        Q('Corriger', 3, 'print ou return ?', 'qcm', {
          consigne: 'Un élève a remplacé return par print. Quelle est la valeur de y à la fin ?', code: 'def prix_ttc(ht):\n    print(ht + ht * 20 / 100)\n\ny = prix_ttc(' + h + ')',
          choix: qcm({ texte: 'None' }, [{ texte: fl(ttc(h)), feedback: 'La valeur est AFFICHÉE mais pas renvoyée : sans `return`, la fonction renvoie None.' }, { texte: String(h), feedback: 'y reçoit ce que renvoie la fonction.' }, { texte: 'une erreur', code: false, feedback: 'Pas d’erreur : une fonction sans return renvoie None.' }], rng),
          explication: 'La fonction affiche ' + fl(ttc(h)) + ' mais renvoie None.' }),
      ];
    } },
    { titre: 'La vitesse moyenne', gen(rng) {
      const t = rng.pick([2, 3, 4, 5]), v = rng.pick([20, 30, 40, 50, 60, 80, 90]), d = v * t;
      const d1 = rng.pick([30, 60, 90, 120]), d2 = rng.pick([45, 75, 150]), w = rng.pick([15, 30]);
      const f = 'def vitesse(distance, duree):\n    return distance / duree';
      const g = 'def temps(distance, v):\n    return distance / v';
      return [
        Q('Lire', 1, 'Vocabulaire des fonctions', 'qcm', {
          consigne: 'Combien de paramètres la fonction vitesse a-t-elle ?', code: f,
          choix: qcm({ texte: '2' }, [{ texte: '1', feedback: 'Les paramètres sont entre parenthèses, séparés par des virgules : distance et duree.' }, { texte: '0', feedback: 'distance et duree sont des paramètres.' }, { texte: '3', feedback: 'Il y a deux noms entre les parenthèses.' }], rng),
          explication: 'Deux paramètres : distance et duree.' }),
        Q('Prédire', 1, 'Appeler une fonction', 'qcm', {
          consigne: 'Un cycliste parcourt ' + d + ' km en ' + t + ' h. Que renvoie l’appel `vitesse(' + d + ', ' + t + ')` ?', code: f,
          choix: qcm({ texte: fl(v) }, [{ texte: String(v), feedback: '`/` donne un nombre décimal, écrit avec .0.' }, { texte: String(d * t), feedback: 'La fonction divise la distance par la durée.' }, { texte: fl(t / d), feedback: 'distance reçoit ' + d + ', duree reçoit ' + t + '.' }], rng),
          explication: d + ' / ' + t + ' = ' + fl(v) + ' km/h.' }),
        Q('Lire', 1, 'Appeler une fonction', 'qcm', {
          consigne: 'Quel appel calcule la vitesse pour ' + d + ' km parcourus en ' + t + ' h ?', code: f,
          choix: qcm({ texte: 'vitesse(' + d + ', ' + t + ')' }, [{ texte: 'vitesse(' + t + ', ' + d + ')', feedback: 'Les valeurs sont données dans l’ordre des paramètres : d’abord la distance, puis la durée.' }, { texte: 'vitesse(' + d + ' / ' + t + ')', feedback: 'La fonction attend deux valeurs, séparées par une virgule.' }, { texte: 'vitesse(distance, duree)', feedback: 'À l’appel, on donne des valeurs.' }], rng),
          explication: 'L’ordre des valeurs suit l’ordre des paramètres : vitesse(' + d + ', ' + t + ').' }),
        Q('Compléter', 1, 'Renvoyer un résultat', 'trous', C('Complète la fonction qui renvoie la vitesse moyenne.', 'vitesse = distance ÷ durée.', '`return distance / duree`.',
          'def vitesse(distance, duree):\n    {{ret}} distance {{op}} duree', { ret: { val: 'return', leurres: ['print'] }, op: { val: '/', leurres: ['*', '-'] } }, rng)),
        Q('Prédire', 2, 'Appeler une fonction', 'qcm', {
          consigne: 'Un trajet en deux étapes (' + d1 + ' km puis ' + d2 + ' km) à ' + w + ' km/h. Quelle est la valeur de total ?', code: g + '\n\ntotal = temps(' + d1 + ', ' + w + ') + temps(' + d2 + ', ' + w + ')',
          choix: qcm({ texte: fl(d1 / w + d2 / w) }, [{ texte: fl(d1 / w), feedback: 'On additionne les deux appels.' }, { texte: String(d1 + d2), feedback: 'Chaque appel renvoie un temps.' }, { texte: fl(w / d1 + w / d2), feedback: 'temps = distance / vitesse.' }], rng),
          explication: d1 + ' / ' + w + ' + ' + d2 + ' / ' + w + ' = ' + fl(d1 / w + d2 / w) + ' h.' }),
        Q('Compléter', 2, 'Définir une fonction', 'trous', C('Complète la définition de la fonction temps.', '`def nom(paramètres):`', '`def temps(distance, v):`.',
          '{{kw}} temps({{params}}){{dp}}\n    return distance / v', { kw: { val: 'def', leurres: ['function'] }, params: { val: 'distance, v', alt: ['distance,v'], leurres: ['distance'] }, dp: { val: ':', leurres: [';'] } }, rng)),
        Q('Construire', 2, 'Définir une fonction', 'parsons', parsons('la fonction renvoie la vitesse en km/h à partir d’une distance en mètres et d’une durée en secondes', 'def vitesse_kmh(distance_m, duree_s):',
          [[1, 'v = distance_m / duree_s'], [1, 'return v * 3.6']], [[1, 'print(v * 3.6)', 'La fonction doit renvoyer le résultat avec `return`.']],
          'On calcule la vitesse en m/s, puis on la convertit en km/h (× 3,6).')),
        Q('Corriger', 3, 'Appeler une fonction', 'qcm', {
          consigne: 'Que se passe-t-il lors de l’appel `vitesse(' + d + ')` ?', code: f,
          choix: qcm({ texte: 'Python affiche une erreur : il manque une valeur', code: false }, [{ texte: 'la fonction renvoie ' + d, code: false, feedback: 'La fonction a deux paramètres : il faut donner deux valeurs.' }, { texte: 'la fonction renvoie 0', code: false, feedback: 'Il manque la valeur de duree : Python ne peut pas exécuter la fonction.' }, { texte: 'duree vaut 1 par défaut', code: false, feedback: 'Il n’y a pas de valeur par défaut ici.' }], rng),
          explication: 'Il faut autant de valeurs que de paramètres : `vitesse(' + d + ')` provoque une `TypeError`.' }),
      ];
    } },
    { titre: 'Le rectangle', gen(rng) {
      const L = rng.int(3, 12), l = rng.int(2, 8), c = rng.int(2, 9), p = rng.int(2, 5);
      const aire = 'def aire(L, l):\n    return L * l';
      const per = 'def perimetre(L, l):\n    return 2 * (L + l)';
      const L2 = rng.int(2, 9), l2 = rng.pick([L2, rng.int(2, 9)]);
      return [
        Q('Prédire', 1, 'Appeler une fonction', 'qcm', {
          consigne: 'Que renvoie l’appel `aire(' + L + ', ' + l + ')` ?', code: aire,
          choix: qcm({ texte: String(L * l) }, [{ texte: String(L + l), feedback: 'La fonction multiplie.' }, { texte: String(2 * (L + l)), feedback: 'C’est le périmètre.' }], rng),
          explication: L + ' × ' + l + ' = ' + L * l + '.' }),
        Q('Prédire', 1, 'Appeler une fonction', 'qcm', {
          consigne: 'Que renvoie l’appel `perimetre(' + L + ', ' + l + ')` ?', code: per,
          choix: qcm({ texte: String(2 * (L + l)) }, [{ texte: String(2 * L + l), feedback: 'Les parenthèses sont calculées en premier : 2 × (' + L + ' + ' + l + ').' }, { texte: String(L * l), feedback: 'C’est l’aire.' }, { texte: String(L + l), feedback: 'On multiplie par 2.' }], rng),
          explication: '2 × (' + L + ' + ' + l + ') = ' + 2 * (L + l) + '.' }),
        Q('Compléter', 1, 'Renvoyer un résultat', 'trous', C('Complète la fonction qui renvoie l’aire du rectangle.', 'Aire = longueur × largeur.', '`return L * l`.',
          'def aire(L, l):\n    return {{e}}', { e: { val: 'L * l', alt: ['l * L', 'L*l'], leurres: ['L + l', '2 * (L + l)'] } }, rng)),
        Q('Prédire', 2, 'Une fonction qui en appelle une autre', 'qcm', {
          consigne: 'Que renvoie l’appel `aire_carre(' + c + ')` ?', code: aire + '\n\ndef aire_carre(c):\n    return aire(c, c)',
          choix: qcm({ texte: String(c * c) }, [{ texte: String(2 * c), feedback: 'aire(c, c) = c × c.' }, { texte: String(4 * c), feedback: 'C’est le périmètre d’un carré.' }, { texte: 'une erreur', code: false, feedback: 'Une fonction peut en appeler une autre.' }], rng),
          explication: 'aire_carre(' + c + ') appelle aire(' + c + ', ' + c + '), qui renvoie ' + c * c + '.' }),
        Q('Compléter', 2, 'Renvoyer un résultat', 'trous', C('Complète la fonction qui renvoie le périmètre.', 'Périmètre = 2 × (L + l), avec des parenthèses.', '`return 2 * (L + l)`.',
          'def perimetre(L, l):\n    return 2 {{op}} {{p1}}L + l{{p2}}', { op: { val: '*', leurres: ['+'] }, p1: { val: '(', leurres: ['['] }, p2: { val: ')', leurres: [']'] } }, rng)),
        Q('Prédire', 2, 'Fonctions et conditions', 'qcm', {
          consigne: 'Que renvoie l’appel `est_carre(' + L2 + ', ' + l2 + ')` ?', code: 'def est_carre(L, l):\n    return L == l',
          choix: qcm({ texte: L2 === l2 ? 'True' : 'False' }, [{ texte: L2 === l2 ? 'False' : 'True', feedback: '`L == l` compare les deux longueurs.' }, { texte: 'une erreur', code: false, feedback: 'Une fonction peut renvoyer le résultat d’une comparaison.' }], rng),
          explication: L2 + ' == ' + l2 + ' est ' + (L2 === l2 ? 'vrai.' : 'faux.') }),
        Q('Construire', 3, 'Définir une fonction', 'parsons', parsons('la fonction renvoie le coût de la peinture d’un mur (prix au m²)', 'def cout_peinture(L, l, prix_m2):',
          [[1, 'surface = L * l'], [1, 'cout = surface * prix_m2'], [1, 'return cout']], [[1, 'cout = L * prix_m2', 'Le coût dépend de la surface, L × l.']],
          'Surface, puis coût, puis return.')),
        Q('Corriger', 3, 'Priorités de calcul', 'qcm', {
          consigne: 'Un élève a oublié les parenthèses. Que renvoie `perimetre(' + L + ', ' + l + ')` ?', code: 'def perimetre(L, l):\n    return 2 * L + l',
          choix: qcm({ texte: String(2 * L + l) }, [{ texte: String(2 * (L + l)), feedback: 'C’est le bon périmètre, mais sans parenthèses, seule L est multipliée par 2.' }, { texte: String(L * l), feedback: 'Calcule 2 × ' + L + ' + ' + l + '.' }], rng),
          explication: 'Sans parenthèses : 2 × ' + L + ' + ' + l + ' = ' + (2 * L + l) + ' au lieu de ' + 2 * (L + l) + '.' }),
      ];
    } },
  ];

  globalThis.FILS = F;

  // ---------- Outils pour écrire des fils de façon compacte (utilisés par fils-*.js) ----------
  // kit(rng) donne trois fabriques de questions :
  //  P(etape, niveau, notion, consigne, code, bonne, leurres, explication, indice) : QCM.
  //     leurres : [[texte, feedback], …] ; un 3e élément false indique un texte qui n’est pas du code.
  //     bonne : texte, ou [texte, false] si ce n’est pas du code.
  //  T(niveau, notion, consigne, modele, cases, explication, indice) : code à trous (étape Compléter).
  //  R(niveau, notion, consigne, entete, lignes, leurres, explication) : remettre dans l’ordre (étape Construire).
  globalThis.kitFils = (rng) => ({
    P: (etape, niveau, notion, consigne, code, bonne, leurres, explication, indice) => {
      const [bt, bc] = Array.isArray(bonne) ? bonne : [bonne, true];
      return Q(etape, niveau, notion, 'qcm', { consigne, code: code || undefined, explication, indice,
        choix: qcm({ texte: String(bt), code: bc !== false }, leurres.map(([t, f, c]) => ({ texte: String(t), feedback: f, code: c !== false })), rng) });
    },
    T: (niveau, notion, consigne, modele, cases, explication, indice) => Q('Compléter', niveau, notion, 'trous', C(consigne, indice, explication, modele, cases, rng)),
    R: (niveau, notion, consigne, entete, lignes, leurres, explication) => Q('Construire', niveau, notion, 'parsons', parsons(consigne, entete, lignes, leurres, explication)),
  });
})();
