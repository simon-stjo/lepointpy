// Fils rouges de Première : spécialité maths et ST2S.
(function () {
  const { py, Tuple, Flottant } = globalThis.Outils;
  const F = globalThis.FILS;
  const fl = (x) => py(new Flottant(x));
  const S = (s) => py(s);
  const suite = (n) => Array.from({ length: n }, (_, i) => i);

  // =====================================================================
  //                  PREMIÈRE SPÉCIALITÉ : SUITES
  // =====================================================================
  F['spe-suites'] = [
    { titre: 'Une suite arithmétique', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const u0 = rng.int(1, 9), r = rng.int(2, 9), n = rng.int(4, 7);
      const f = 'def u(n):\n    u = ' + u0 + '\n    for i in range(n):\n        u = u + ' + r + '\n    return u';
      return [
        P('Prédire', 1, 'Calculer un terme', 'Cette fonction calcule les termes de la suite u(0) = ' + u0 + ', u(n+1) = u(n) + ' + r + '. Que renvoie l’appel `u(1)` ?', f, u0 + r,
          [[u0, 'u(0) vaut ' + u0 + ' ; la boucle fait 1 tour pour u(1).'], [r, 'On ajoute ' + r + ' au premier terme.'], [u0 + 2 * r, 'range(1) ne fait qu’un tour.']], 'u(1) = ' + u0 + ' + ' + r + ' = ' + (u0 + r) + '.', 'Combien de tours fait `range(1)` ?'),
        P('Prédire', 1, 'Calculer un terme', 'Que renvoie l’appel `u(' + n + ')` ?', f, u0 + n * r,
          [[u0 + (n - 1) * r, 'C’est u(' + (n - 1) + ') : range(' + n + ') fait ' + n + ' tours.'], [u0 + (n + 1) * r, 'range(' + n + ') fait ' + n + ' tours, pas ' + (n + 1) + '.'], [u0 * r * n, 'On ajoute ' + r + ' à chaque tour.']], 'u(' + n + ') = ' + u0 + ' + ' + n + ' × ' + r + ' = ' + (u0 + n * r) + '.', 'Une suite arithmétique : u(n) = u(0) + n × r.'),
        T(1, 'Programmer une suite', 'Complète la fonction pour la suite u(0) = ' + u0 + ', u(n+1) = u(n) + ' + r + '.', 'def u(n):\n    u = {{init}}\n    for i in range(n):\n        u = u {{op}} ' + r + '\n    return u',
          { init: { val: String(u0), leurres: ['0', String(r)] }, op: { val: '+', leurres: ['*', '-'] } }, 'On part du premier terme et on ajoute la raison, n fois.', 'Quelle est la valeur de départ ? Quelle opération pour passer d’un terme au suivant ?'),
        P('Prédire', 2, 'Liste des termes', 'Quelle est la valeur de L ?', f + '\n\nL = [u(k) for k in range(4)]', py(suite(4).map((k) => u0 + k * r)),
          [[py(suite(4).map((k) => u0 + (k + 1) * r)), 'k commence à 0 : le premier élément est u(0) = ' + u0 + '.'], [py(suite(5).map((k) => u0 + k * r)), 'range(4) donne 4 valeurs de k.'], [py([0, 1, 2, 3]), 'On calcule u(k), pas k.']], 'L contient u(0), u(1), u(2), u(3).', 'k prend les valeurs 0, 1, 2, 3.'),
        T(2, 'Programmer une suite', 'Complète pour que la fonction renvoie u(n).', 'def u(n):\n    u = ' + u0 + '\n    for i in range({{fin}}):\n        u = u + ' + r + '\n    {{ret}} u',
          { fin: { val: 'n', leurres: ['n + 1', 'n - 1'], erreurs: { 'n+1': 'Pour obtenir u(n), on applique la relation n fois.' } }, ret: { val: 'return', leurres: ['print'] } }, 'On applique la relation n fois : `range(n)`.', 'Combien de fois faut-il ajouter la raison pour obtenir u(n) ?'),
        R(2, 'Programmer une suite', 'la fonction renvoie u(n) pour u(0) = ' + u0 + ' et u(n+1) = u(n) + ' + r, 'def u(n):', [[1, 'u = ' + u0], [1, 'for i in range(n):'], [2, 'u = u + ' + r], [1, 'return u']], [[2, 'return u', 'Dans la boucle, la fonction s’arrêterait au premier tour.']], 'Initialisation, boucle, puis return après la boucle.'),
        P('Corriger', 3, 'Programmer une suite', 'Un élève a écrit `range(n + 1)`. Que renvoie son appel `u(' + n + ')` ?', f.replace('range(n)', 'range(n + 1)'), u0 + (n + 1) * r,
          [[u0 + n * r, 'C’est la bonne valeur de u(' + n + '), mais la boucle fait un tour de trop.'], [u0 + (n - 1) * r, 'range(n + 1) fait n + 1 tours.']], 'La fonction renvoie u(' + (n + 1) + ') au lieu de u(' + n + ') : un tour de trop.', 'Combien de tours fait `range(' + n + ' + 1)` ?'),
      ];
    } },
    { titre: 'Une population qui double', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const p0 = rng.pick([100, 200, 300, 500]), q = rng.pick([2, 3]), n = rng.int(3, 5);
      const f = 'def pop(n):\n    p = ' + p0 + '\n    for i in range(n):\n        p = p * ' + q + '\n    return p';
      return [
        P('Prédire', 1, 'Calculer un terme', 'Une population de ' + p0 + ' individus est multipliée par ' + q + ' chaque année. Que renvoie `pop(1)` ?', f, p0 * q,
          [[p0 + q, 'On multiplie par ' + q + '.'], [p0, 'La boucle fait un tour.']], 'pop(1) = ' + p0 + ' × ' + q + ' = ' + p0 * q + '.'),
        P('Prédire', 1, 'Calculer un terme', 'Que renvoie l’appel `pop(' + n + ')` ?', f, p0 * q ** n,
          [[p0 * q * n, 'On multiplie ' + n + ' fois par ' + q + ' : c’est une puissance.'], [p0 * q ** (n - 1), 'C’est pop(' + (n - 1) + ').'], [p0 + n * q, 'C’est une suite géométrique.']], 'pop(' + n + ') = ' + p0 + ' × ' + q + '^' + n + ' = ' + p0 * q ** n + '.'),
        T(1, 'Programmer une suite', 'Complète : la population est multipliée par ' + q + ' chaque année.', 'def pop(n):\n    p = ' + p0 + '\n    for i in range(n):\n        p = p {{op}} ' + q + '\n    return p', { op: { val: '*', leurres: ['+', '**'], erreurs: { '+': 'Ajouter correspond à une suite arithmétique.' } } }, 'Une suite géométrique se multiplie par la raison.'),
        P('Lire', 2, 'Formule explicite', 'Quelle expression est égale à `pop(n)` pour tout entier n ?', f, p0 + ' * ' + q + '**n',
          [[p0 + ' * ' + q + ' * n', 'On multiplie n fois par ' + q + ' : c’est ' + q + '^n.'], [p0 + ' + ' + q + ' * n', 'Ce serait une suite arithmétique.'], [p0 + ' * ' + q + '**(n + 1)', 'Vérifie avec n = 0 : on doit retrouver ' + p0 + '.']], 'Suite géométrique : pop(n) = ' + p0 + ' × ' + q + '^n.', 'Vérifie avec n = 0 et n = 1.'),
        T(2, 'Programmer une suite', 'Complète la fonction.', 'def pop(n):\n    p = {{init}}\n    for i in range({{fin}}):\n        p = p * ' + q + '\n    return {{ret}}', { init: { val: String(p0), leurres: ['0', String(q)] }, fin: { val: 'n', leurres: ['n + 1'] }, ret: { val: 'p', leurres: ['n', 'i'] } }, 'Départ à ' + p0 + ', n multiplications, on renvoie p.'),
        R(2, 'Programmer une suite', 'la fonction renvoie la population après n années', 'def pop(n):', [[1, 'p = ' + p0], [1, 'for i in range(n):'], [2, 'p = p * ' + q], [1, 'return p']], [[1, 'p = 0', 'En partant de 0, la population resterait nulle.']], 'Initialisation, n multiplications, return.'),
        P('Corriger', 3, 'Programmer une suite', 'Un élève a écrit cette version. Que renvoie son appel `pop(' + n + ')` ?', 'def pop(n):\n    for i in range(n):\n        p = ' + p0 + ' * ' + q + '\n    return p', p0 * q,
          [[p0 * q ** n, 'p est recalculé à partir de ' + p0 + ' à chaque tour : les multiplications ne s’accumulent pas.'], [p0, 'Chaque tour calcule ' + p0 + ' × ' + q + '.']], 'Il faut partir de p = ' + p0 + ' avant la boucle et écrire `p = p * ' + q + '`.'),
      ];
    } },
    { titre: 'Une suite récurrente', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const u0 = rng.int(1, 4), a = rng.int(2, 3), b = rng.pick([-1, 1, 2, 3]), n = 3;
      const bs = b < 0 ? '- ' + -b : '+ ' + b;
      const f = 'def u(n):\n    u = ' + u0 + '\n    for i in range(n):\n        u = ' + a + ' * u ' + bs + '\n    return u';
      const t = (k) => { let u = u0; for (let i = 0; i < k; i++) u = a * u + b; return u; };
      const m = rng.int(3, 6);
      return [
        P('Prédire', 1, 'Calculer un terme', 'La suite vérifie u(0) = ' + u0 + ' et u(n+1) = ' + a + 'u(n) ' + bs.replace('-', '−') + '. Que renvoie `u(1)` ?', f, t(1),
          [[a * (u0 + b), 'On multiplie d’abord, puis on ajoute : ' + a + ' × ' + u0 + ' ' + bs + '.'], [u0, 'La boucle fait un tour.'], [t(2), 'C’est u(2).']], 'u(1) = ' + a + ' × ' + u0 + ' ' + bs + ' = ' + t(1) + '.'),
        P('Prédire', 2, 'Calculer un terme', 'Que renvoie `u(' + n + ')` ?', f, t(n),
          [[t(n - 1), 'C’est u(' + (n - 1) + ').'], [t(n + 1), 'range(' + n + ') fait ' + n + ' tours.'], [u0 * a ** n, 'N’oublie pas le terme ' + bs + ' à chaque étape.']], 'Termes successifs : ' + [0, 1, 2, 3].map(t).join(', ') + '.', 'Calcule les termes un par un.'),
        T(2, 'Programmer une suite', 'Complète la relation de récurrence u(n+1) = ' + a + 'u(n) ' + bs.replace('-', '−') + '.', 'def u(n):\n    u = ' + u0 + '\n    for i in range(n):\n        u = {{maj}}\n    return u', { maj: { val: a + ' * u ' + bs, alt: [a + '*u' + bs.replace(' ', '')], leurres: [a + ' * n ' + bs, 'u ' + bs] } }, 'La relation utilise le terme précédent u.'),
        P('Prédire', 2, 'Suites et variable de boucle', 'Que renvoie `v(' + m + ')` ?', 'def v(n):\n    v = 0\n    for i in range(n):\n        v = v + 2 * i + 1\n    return v', m * m,
          [[(m - 1) * (m - 1), 'i va de 0 à ' + (m - 1) + ' : ' + m + ' termes sont ajoutés.'], [2 * m + 1, 'v accumule à chaque tour.'], [m * (m + 1), 'Calcule 1 + 3 + 5 + …']], 'On ajoute 1 + 3 + 5 + … (' + m + ' nombres impairs) = ' + m * m + '.', 'Fais un tableau avec i et v.'),
        R(3, 'Programmer une suite', 'la fonction renvoie u(n)', 'def u(n):', [[1, 'u = ' + u0], [1, 'for i in range(n):'], [2, 'u = ' + a + ' * u ' + bs], [1, 'return u']], [[2, 'u = ' + a + ' * n ' + bs, 'La relation porte sur le terme précédent u, pas sur n.']], 'Initialisation, boucle, return.'),
        P('Corriger', 3, 'Programmer une suite', 'Le return a été mal indenté. Que renvoie `u(' + n + ')` ?', 'def u(n):\n    u = ' + u0 + '\n    for i in range(n):\n        u = ' + a + ' * u ' + bs + '\n        return u', t(1),
          [[t(n), 'Le return est DANS la boucle : la fonction s’arrête au premier tour.'], ['None', 'Le return est exécuté au premier tour.']], 'Avec le return dans la boucle, la fonction renvoie u(1).'),
      ];
    } },
  ];

  // =====================================================================
  //                  PREMIÈRE SPÉCIALITÉ : SEUILS ET SOMMES
  // =====================================================================
  F['spe-seuil'] = [
    { titre: 'Le capital placé', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const C0 = rng.pick([1000, 2000, 5000]), t = rng.pick([2, 4, 5, 8, 10]), k = rng.pick([2, 3]);
      const coef = String(1 + t / 100), c = parseFloat(coef);
      let cap = C0, n = 0; while (cap < k * C0) { cap = cap * c; n++; }
      const f = 'def annees(objectif):\n    capital = ' + C0 + '\n    n = 0\n    while capital < objectif:\n        capital = capital * ' + coef + '\n        n = n + 1\n    return n';
      return [
        P('Prédire', 1, 'Évolution en pourcentage', 'Un capital de ' + C0 + ' € rapporte ' + t + ' % par an. Quelle est la valeur de capital après une année ?', 'capital = ' + C0 + '\ncapital = capital * ' + coef, fl(C0 * c),
          [[fl(C0 + t), 'On ajoute ' + t + ' % du capital, pas ' + t + ' €.'], [fl(C0 * t / 100), 'C’est le montant des intérêts.'], [String(C0 * c), 'Le coefficient est décimal : le résultat s’écrit avec un point.']], C0 + ' × ' + coef + ' = ' + fl(C0 * c) + '.'),
        P('Prédire', 2, 'Algorithme de seuil', 'Que renvoie l’appel `annees(' + k * C0 + ')` ?', f, n,
          [[n - 1, 'Compte le dernier tour : il faut atteindre ' + k * C0 + ' €.'], [n + 1, 'On s’arrête dès que le capital atteint l’objectif.'], [Math.round(100 * (k - 1) / t), 'Les intérêts sont composés : chaque année on multiplie par ' + coef + '.']], 'Il faut ' + n + ' ans pour que le capital atteigne ' + k * C0 + ' €.', 'La boucle continue tant que capital < objectif.'),
        T(1, 'Algorithme de seuil', 'Complète la condition : on continue tant que l’objectif n’est pas atteint.', f.replace('while capital < objectif:', 'while capital {{op}} objectif:'), { op: { val: '<', leurres: ['>', '=='], erreurs: { '>': 'Au départ, capital < objectif : avec `>`, la boucle ne tournerait jamais.' } } }, 'La boucle tourne tant que le capital est inférieur à l’objectif.'),
        T(2, 'Algorithme de seuil', 'Complète les mises à jour dans la boucle.', 'def annees(objectif):\n    capital = ' + C0 + '\n    n = 0\n    while capital < objectif:\n        capital = {{maj}}\n        n = {{inc}}\n    return n',
          { maj: { val: 'capital * ' + coef, alt: [coef + ' * capital'], leurres: ['capital + ' + t, 'capital * ' + t] }, inc: { val: 'n + 1', alt: ['n+1'], leurres: ['n * 2', 'capital'] } }, 'Chaque année : capital × ' + coef + ' et une année de plus.'),
        R(2, 'Algorithme de seuil', 'la fonction renvoie le nombre d’années pour atteindre l’objectif', 'def annees(objectif):', [[1, 'capital = ' + C0, 1], [1, 'n = 0', 1], [1, 'while capital < objectif:'], [2, 'capital = capital * ' + coef, 2], [2, 'n = n + 1', 2], [1, 'return n']], [[2, 'return n', 'Dans la boucle, la fonction s’arrêterait après un an.']], 'Initialisation, boucle de seuil, return.'),
        P('Corriger', 3, 'Algorithme de seuil', 'Un élève a oublié une ligne dans la boucle. Que se passe-t-il lors de l’appel `annees(' + k * C0 + ')` ?', 'def annees(objectif):\n    capital = ' + C0 + '\n    n = 0\n    while capital < objectif:\n        n = n + 1\n    return n', ['la boucle ne s’arrête jamais', false],
          [['la fonction renvoie ' + n, 'capital ne change jamais : la condition reste toujours vraie.', false], ['la fonction renvoie 0', 'La boucle tourne, mais sans fin.', false], ['Python affiche une erreur immédiatement', 'Le code est correct, mais la boucle est infinie.', false]], 'Sans `capital = capital * ' + coef + '`, la condition ne devient jamais fausse.'),
      ];
    } },
    { titre: 'Somme des premiers entiers', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const n = rng.int(4, 9), m = rng.int(3, 5), S = rng.int(20, 120);
      let s = 0, k = 0; while (s <= S) { k++; s += k; }
      const f = 'def somme(n):\n    s = 0\n    for k in range(1, n + 1):\n        s = s + k\n    return s';
      return [
        P('Prédire', 1, 'Somme de termes', 'Que renvoie l’appel `somme(' + n + ')` ?', f, n * (n + 1) / 2,
          [[(n - 1) * n / 2, 'k va jusqu’à ' + n + ' inclus.'], [n, 's accumule toutes les valeurs de k.'], [n * n, 'Calcule 1 + 2 + … + ' + n + '.']], '1 + 2 + … + ' + n + ' = ' + n * (n + 1) / 2 + '.'),
        P('Prédire', 1, 'Somme de termes', 'Que renvoie l’appel `somme_carres(' + m + ')` ?', 'def somme_carres(n):\n    s = 0\n    for k in range(1, n + 1):\n        s = s + k**2\n    return s', m * (m + 1) * (2 * m + 1) / 6,
          [[(m * (m + 1) / 2) * 2, '`k**2` est le carré de k.'], [m * m, 's additionne tous les carrés.']], suite(m).map((i) => (i + 1) + '²').join(' + ') + ' = ' + m * (m + 1) * (2 * m + 1) / 6 + '.'),
        T(1, 'Somme de termes', 'Complète la fonction qui renvoie 1 + 2 + … + n.', 'def somme(n):\n    s = {{init}}\n    for k in range(1, n + 1):\n        s = {{maj}}\n    return s', { init: { val: '0', leurres: ['1'] }, maj: { val: 's + k', alt: ['k + s'], leurres: ['k', 's + 1'] } }, 's part de 0 et accumule k.'),
        P('Prédire', 2, 'Algorithme de seuil', 'Que renvoie l’appel `seuil(' + S + ')` ?', 'def seuil(S):\n    s = 0\n    k = 0\n    while s <= S:\n        k = k + 1\n        s = s + k\n    return k', k,
          [[k - 1, 'Compte le dernier tour.'], [s, 'C’est la somme ; la fonction renvoie k.'], [k + 1, 'On s’arrête dès que s dépasse ' + S + '.']], '1 + … + ' + k + ' = ' + s + ' est la première somme qui dépasse ' + S + '.', 'Note k et s à chaque tour.'),
        T(2, 'Algorithme de seuil', 'Complète : on cherche le premier k tel que 1 + 2 + … + k > S.', 'def seuil(S):\n    s = 0\n    k = 0\n    while s {{op}} S:\n        k = {{inc}}\n        s = s + k\n    return k', { op: { val: '<=', leurres: ['>', '<'], erreurs: { '<': 'On cherche s > S : on continue tant que s <= S.' } }, inc: { val: 'k + 1', alt: ['k+1'], leurres: ['s + 1', 'k'] } }, 'On continue tant que la somme ne dépasse pas S.'),
        R(2, 'Somme de termes', 'la fonction renvoie 1 + 2 + … + n', 'def somme(n):', [[1, 's = 0'], [1, 'for k in range(1, n + 1):'], [2, 's = s + k'], [1, 'return s']], [[1, 'for k in range(1, n):', 'k n’atteindrait pas n.']], 'Initialisation, accumulation, return.'),
        P('Corriger', 3, 'Somme de termes', 'Un élève a écrit `range(1, n)`. Que renvoie son appel `somme(' + n + ')` ?', f.replace('range(1, n + 1)', 'range(1, n)'), (n - 1) * n / 2,
          [[n * (n + 1) / 2, 'C’est la bonne somme, mais k s’arrête à ' + (n - 1) + '.'], [n * (n - 1), 'Calcule 1 + … + ' + (n - 1) + '.']], 'range(1, n) s’arrête à n − 1 : le dernier terme manque.'),
      ];
    } },
    { titre: 'La balle qui rebondit', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const h0 = rng.pick([80, 160, 200, 320]), sv = rng.pick([1, 2, 5, 10]);
      let h = h0, n = 0; while (h > sv) { h = h * 0.5; n++; }
      const f = 'def rebonds(seuil):\n    h = ' + h0 + '\n    n = 0\n    while h > seuil:\n        h = h * 0.5\n        n = n + 1\n    return n';
      return [
        P('Prédire', 1, 'Suite géométrique', 'Une balle lâchée de ' + h0 + ' cm remonte à la moitié de sa hauteur à chaque rebond. Que vaut h ?', 'h = ' + h0 + '\nh = h * 0.5', fl(h0 / 2),
          [[String(h0 / 2), 'Multiplier par 0.5 donne un nombre décimal.'], [fl(h0 - 0.5), 'On multiplie par 0,5, on ne retire pas 0,5.']], h0 + ' × 0,5 = ' + fl(h0 / 2) + '.'),
        P('Prédire', 1, 'Suite géométrique', 'Quelle est la hauteur après 3 rebonds ?', 'h = ' + h0 + '\nfor i in range(3):\n    h = h * 0.5', fl(h0 / 8),
          [[fl(h0 / 4), 'La boucle fait 3 tours.'], [fl(h0 - 1.5), 'On divise par 2 à chaque rebond.'], [fl(h0 / 6), 'On divise par 2 trois fois : par 8.']], h0 + ' × 0,5³ = ' + fl(h0 / 8) + '.'),
        T(1, 'Suite géométrique', 'Complète : la balle remonte à la moitié de sa hauteur.', 'h = ' + h0 + '\nfor i in range(3):\n    h = h {{op}} 0.5', { op: { val: '*', leurres: ['-', '+'] } }, 'On multiplie par 0,5.'),
        P('Prédire', 2, 'Algorithme de seuil', 'Que renvoie l’appel `rebonds(' + sv + ')` ?', f, n,
          [[n - 1, 'Après ' + (n - 1) + ' rebonds, la hauteur dépasse encore ' + sv + ' cm.'], [n + 1, 'On s’arrête dès que h ≤ ' + sv + '.'], [fl(h), 'C’est la hauteur finale ; la fonction renvoie n.']], 'Après ' + n + ' rebonds, h = ' + fl(h) + ' ≤ ' + sv + '.', 'Écris les hauteurs successives.'),
        T(2, 'Algorithme de seuil', 'Complète la fonction qui compte les rebonds jusqu’à ce que la hauteur ne dépasse plus le seuil.', 'def rebonds(seuil):\n    h = ' + h0 + '\n    n = 0\n    while h {{op}} seuil:\n        h = {{maj}}\n        n = n + 1\n    return {{ret}}', { op: { val: '>', leurres: ['<', '=='] }, maj: { val: 'h * 0.5', alt: ['0.5 * h', 'h/2', 'h / 2'], leurres: ['h - 0.5', '0.5'] }, ret: { val: 'n', leurres: ['h'] } }, 'Tant que h > seuil, on divise h par 2 et on compte un rebond.'),
        R(2, 'Algorithme de seuil', 'la fonction renvoie le nombre de rebonds', 'def rebonds(seuil):', [[1, 'h = ' + h0, 1], [1, 'n = 0', 1], [1, 'while h > seuil:'], [2, 'h = h * 0.5', 2], [2, 'n = n + 1', 2], [1, 'return n']], [[2, 'h = 0.5', 'La hauteur se calcule à partir de la précédente : h * 0.5.']], 'Initialisation, boucle de seuil, return.'),
        P('Corriger', 3, 'Algorithme de seuil', 'Un élève a écrit `while h < seuil`. Que renvoie son appel `rebonds(' + sv + ')` ?', f.replace('while h > seuil', 'while h < seuil'), 0,
          [[n, 'Au départ h = ' + h0 + ' n’est pas inférieur à ' + sv + ' : la boucle ne tourne pas.'], ['la boucle ne s’arrête jamais', 'La condition est fausse dès le début.', false]], 'La condition est fausse dès le départ : la fonction renvoie 0.'),
      ];
    } },
  ];

  // =====================================================================
  //                  PREMIÈRE SPÉCIALITÉ : LISTES
  // =====================================================================
  F['spe-listes'] = [
    { titre: 'Les termes d’une suite', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const u0 = rng.int(1, 6), r = rng.int(2, 5), n = 4;
      const L = suite(n + 1).map((k) => u0 + k * r);
      const code = 'L = [' + u0 + ']\nfor i in range(' + n + '):\n    L.append(L[-1] + ' + r + ')';
      return [
        P('Prédire', 1, 'Construire une liste', 'Quelle est la valeur de L à la fin ?', code, py(L),
          [[py(L.slice(0, n)), 'L contient déjà ' + u0 + ' au départ, puis ' + n + ' termes sont ajoutés.'], [py(L.slice(1)), 'Le premier élément de L est ' + u0 + '.'], [py(suite(n + 1).map((k) => u0 * r ** k)), '`L[-1] + ' + r + '` ajoute ' + r + ' au dernier terme.']], 'On ajoute à chaque tour le dernier terme + ' + r + ' : ' + py(L) + '.', '`L[-1]` est le dernier élément de la liste.'),
        P('Lire', 1, 'Indices', 'Avec la liste précédente, que vaut `L[2]` ?', code, L[2],
          [[L[1], 'Les indices commencent à 0.'], [L[3], 'L[0] est le premier élément.'], [2, 'On demande la valeur, pas l’indice.']], 'L[0] = ' + L[0] + ', L[1] = ' + L[1] + ', L[2] = ' + L[2] + '.'),
        T(1, 'Construire une liste', 'Complète pour ajouter un terme à la fin de la liste.', 'L = [' + u0 + ']\nfor i in range(' + n + '):\n    L.{{m}}(L[{{idx}}] + ' + r + ')', { m: { val: 'append', leurres: ['pop', 'add'] }, idx: { val: '-1', leurres: ['0', 'i + 1'] } }, '`L.append(…)` ajoute à la fin ; `L[-1]` est le dernier terme.'),
        P('Prédire', 2, 'Listes en compréhension', 'Quelle est la valeur de M ?', 'M = [' + r + ' * k + ' + u0 + ' for k in range(5)]', py(suite(5).map((k) => r * k + u0)),
          [[py(suite(6).map((k) => r * k + u0)), 'range(5) donne 5 valeurs.'], [py(suite(5).map((k) => r * (k + 1) + u0)), 'k commence à 0.'], [py(suite(5)), 'On calcule ' + r + 'k + ' + u0 + ' pour chaque k.']], 'Pour k = 0 à 4 : ' + py(suite(5).map((k) => r * k + u0)) + '.'),
        T(2, 'Listes en compréhension', 'Complète pour que M contienne les 5 premiers termes u(k) = ' + r + 'k + ' + u0 + '.', 'M = [{{e}} for {{v}} in range({{n}})]', { e: { val: r + ' * k + ' + u0, alt: [r + '*k+' + u0], leurres: [r + ' * M + ' + u0] }, v: { val: 'k', leurres: ['M'] }, n: { val: '5', leurres: ['4', '6'] } }, 'Liste en compréhension : [expression for k in range(5)].'),
        R(2, 'Construire une liste', 'la fonction renvoie la liste des termes u(0), …, u(n)', 'def termes(n):', [[1, 'L = [' + u0 + ']'], [1, 'for i in range(n):'], [2, 'L.append(L[-1] + ' + r + ')'], [1, 'return L']], [[1, 'L = []', 'L[-1] n’existerait pas dans une liste vide.']], 'On part du premier terme et on ajoute les suivants.'),
        P('Corriger', 3, 'Construire une liste', 'Un élève a commencé par une liste vide. Que se passe-t-il ?', 'L = []\nfor i in range(' + n + '):\n    L.append(L[-1] + ' + r + ')', ['Python affiche une erreur (IndexError)', false],
          [[py(L.slice(1)), 'Au premier tour, L est vide : L[-1] n’existe pas.'], ['[]', 'Python s’arrête avec une erreur au premier tour.']], 'Une liste vide n’a pas de dernier élément : `L[-1]` provoque une IndexError.'),
      ];
    } },
    { titre: 'Un tableau de valeurs', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const a = rng.int(1, 4), b = rng.int(-6, 6);
      const ft = 'x**2 - ' + a + '*x' + (b < 0 ? ' - ' + -b : ' + ' + b);
      const f = (x) => x * x - a * x + b;
      const xs = [-2, -1, 0, 1, 2, 3, 4];
      const Y = xs.map(f), mx = Math.min(...Y), imx = Y.indexOf(mx);
      const def = 'def f(x):\n    return ' + ft;
      return [
        P('Prédire', 1, 'Images par une fonction', 'Que renvoie `f(-2)` ?', def, f(-2),
          [[f(2), 'x vaut −2, pas 2.'], [-4 + 2 * a + b, '(−2)² = 4, pas −4.']], 'f(−2) = 4 + ' + 2 * a + ' ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' = ' + f(-2) + '.'),
        P('Prédire', 1, 'Tableau de valeurs', 'Quelle est la valeur de Y ?', def + '\n\nY = [f(x) for x in range(-2, 5)]', py(Y),
          [[py(xs.slice(0, 6).map(f)), 'range(-2, 5) va jusqu’à 4.'], [py(xs), 'On calcule les images f(x).'], [py(xs.map((x) => -x * x - a * x + b)), '(−2)² = 4 : un carré est positif.']], 'Images de −2 à 4 : ' + py(Y) + '.'),
        T(1, 'Tableau de valeurs', 'Complète pour obtenir les images des entiers de −2 à 4.', 'Y = [f(x) for x in range({{a}}, {{b}})]', { a: { val: '-2', leurres: ['2'] }, b: { val: '5', leurres: ['4'], erreurs: { '4': 'La borne de fin est exclue : pour inclure 4, il faut 5.' } } }, 'range(-2, 5) donne −2, −1, …, 4.'),
        P('Prédire', 2, 'Minimum d’une liste', 'Quelle est la valeur de m ?', def + '\n\nY = [f(x) for x in range(-2, 5)]\nm = Y[0]\nfor y in Y:\n    if y < m:\n        m = y', mx,
          [[Math.max(...Y), 'La condition `y < m` garde la plus petite valeur.'], [imx, 'm est une valeur de Y, pas un indice.'], [Y[0], 'm est mis à jour quand on trouve plus petit.']], 'Le minimum de Y est ' + mx + '.'),
        T(2, 'Minimum d’une liste', 'Complète pour obtenir le minimum de la liste Y.', 'm = {{init}}\nfor y in Y:\n    if y {{op}} m:\n        m = {{maj}}', { init: { val: 'Y[0]', leurres: ['0', 'Y'] }, op: { val: '<', leurres: ['>'] }, maj: { val: 'y', leurres: ['m', 'Y[y]'] } }, 'On part du premier élément et on garde le plus petit rencontré.'),
        R(3, 'Tableau de valeurs', 'la fonction renvoie la valeur de x (entre a et b) où f est minimale', 'def x_min(a, b):', [[1, 'xm = a'], [1, 'for x in range(a, b + 1):'], [2, 'if f(x) < f(xm):'], [3, 'xm = x'], [1, 'return xm']], [[3, 'xm = f(x)', 'On garde l’abscisse x, pas l’image.']], 'On garde l’abscisse dont l’image est la plus petite.'),
        P('Corriger', 3, 'Images par une fonction', 'Que vaut `-3**2` en Python ?', '', -9,
          [[9, 'La puissance est prioritaire sur le signe moins : −3**2 = −(3²).'], [-6, '`**` est la puissance.']], 'Pour calculer (−3)², il faut des parenthèses : `(-3)**2` vaut 9.'),
      ];
    } },
    { titre: 'Des résultats d’élèves', gen(rng) {
      const { P, T, R } = kitFils(rng);
      let N; do { N = rng.liste(5, 4, 19); } while (N.reduce((x, y) => x + y, 0) % 5 !== 0 || N.filter((x) => x >= 10).length < 2 || N.filter((x) => x < 10).length < 2);
      const s = N.reduce((x, y) => x + y, 0), m = s / 5, ad = N.filter((x) => x >= 10);
      const code = 'notes = ' + py(N);
      return [
        P('Lire', 1, 'Indices', 'Que vaut `len(notes)` ?', code, 5, [[s, '`len` compte les éléments.'], [4, 'C’est le dernier indice.']], 'La liste contient 5 notes.'),
        P('Prédire', 1, 'Parcourir une liste', 'Quelle est la valeur de s à la fin ?', code + '\ns = 0\nfor x in notes:\n    s = s + x', s, [[N[4], 's accumule toutes les notes.'], [5, 'On additionne les notes, on ne les compte pas.']], 's = ' + N.join(' + ') + ' = ' + s + '.'),
        T(1, 'Parcourir une liste', 'Complète pour calculer la moyenne des notes.', code + '\ns = 0\nfor x in notes:\n    s = {{maj}}\nmoyenne = s {{op}} len(notes)', { maj: { val: 's + x', alt: ['x + s'], leurres: ['x', 's + 1'] }, op: { val: '/', leurres: ['//', '*'] } }, 'Somme des notes divisée par leur nombre.'),
        P('Prédire', 2, 'Listes en compréhension', 'Quelle est la valeur de admis ?', code + '\nadmis = [x for x in notes if x >= 10]', py(ad),
          [[py(N.filter((x) => x < 10)), 'On garde les notes qui vérifient `x >= 10`.'], [py(N), 'Le `if` filtre les notes.'], [py(N.filter((x) => x > 10)), '`>=` inclut 10.']], 'On garde, dans l’ordre, les notes supérieures ou égales à 10.'),
        T(2, 'Listes en compréhension', 'Complète pour garder les notes d’au moins 10.', code + '\nadmis = [x for x in {{seq}} {{kw}} x {{op}} 10]', { seq: { val: 'notes', leurres: ['admis'] }, kw: { val: 'if', leurres: ['for', 'while'] }, op: { val: '>=', leurres: ['>', '<='] } }, '[x for x in notes if x >= 10].'),
        R(2, 'Parcourir une liste', 'la fonction renvoie la moyenne de la liste', 'def moyenne(L):', [[1, 's = 0'], [1, 'for x in L:'], [2, 's = s + x'], [1, 'return s / len(L)']], [[2, 'return s / len(L)', 'Le return doit être après la boucle.']], 'On additionne tout, puis on divise.'),
        P('Corriger', 3, 'Parcourir une liste', 'Quelle est la valeur de moy ?', code + '\nmoy = sum(notes) / len(notes)', fl(m), [[String(m), '`/` donne un nombre décimal : il s’écrit avec .0.'], [s, 'On divise la somme par le nombre de notes.']], 'Moyenne : ' + s + ' / 5 = ' + fl(m) + '.'),
      ];
    } },
  ];

  // =====================================================================
  //                  PREMIÈRE SPÉCIALITÉ : FONCTIONS
  // =====================================================================
  F['spe-fonctions'] = [
    { titre: 'Un polynôme', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const a = rng.int(1, 3), b = rng.int(-5, 5), c = rng.int(-6, 6), v = rng.int(2, 4);
      const bs = (b < 0 ? ' - ' + -b : ' + ' + b) + '*x', cs = c < 0 ? ' - ' + -c : ' + ' + c;
      const def = 'def f(x):\n    return ' + a + '*x**2' + bs + cs;
      const f = (x) => a * x * x + b * x + c;
      return [
        P('Prédire', 1, 'Images par une fonction', 'Que renvoie `f(' + v + ')` ?', def, f(v), [[a * 2 * v + b * v + c, '`x**2` est le carré, pas 2x.'], [a * v * v + c, 'N’oublie pas le terme en x.']], 'f(' + v + ') = ' + f(v) + '.'),
        P('Prédire', 1, 'Images par une fonction', 'Que renvoie `f(-' + v + ')` ?', def, f(-v), [[-a * v * v - b * v + c, '(−' + v + ')² = ' + v * v + ' : un carré est positif.'], [f(v), 'Le terme en x change de signe.']], 'f(−' + v + ') = ' + f(-v) + '.'),
        T(1, 'Définir une fonction', 'Complète la fonction f(x) = ' + a + 'x² ' + (b < 0 ? '− ' + -b : '+ ' + b) + 'x ' + (c < 0 ? '− ' + -c : '+ ' + c) + '.', 'def f(x):\n    {{ret}} ' + a + '*x{{p}}2' + bs + cs, { ret: { val: 'return', leurres: ['print'] }, p: { val: '**', leurres: ['^', '*'], erreurs: { '^': 'En Python, la puissance s’écrit `**`.' } } }, 'La puissance s’écrit `**` et le résultat est renvoyé avec `return`.'),
        P('Prédire', 2, 'Tableau de valeurs', 'Quelle est la valeur de Y ?', def + '\n\nY = [f(x) for x in range(3)]', py([0, 1, 2].map(f)), [[py([1, 2, 3].map(f)), 'range(3) commence à 0.'], [py([0, 1, 2]), 'On calcule les images.']], 'f(0), f(1), f(2) = ' + py([0, 1, 2].map(f)) + '.'),
        T(2, 'Tableau de valeurs', 'Complète pour obtenir les images de 0, 1, …, 9.', 'Y = [{{e}} for x in range({{n}})]', { e: { val: 'f(x)', leurres: ['x', 'f'] }, n: { val: '10', leurres: ['9'] } }, '[f(x) for x in range(10)].'),
        R(2, 'Définir une fonction', 'la fonction renvoie le discriminant de ax² + bx + c', 'def delta(a, b, c):', [[1, 'd = b**2 - 4*a*c'], [1, 'return d']], [[1, 'd = b*2 - 4*a*c', '`b*2` est le double de b ; le carré s’écrit `b**2`.']], 'Δ = b² − 4ac.'),
        P('Corriger', 3, 'Priorités de calcul', 'Que renvoie `g(3)` ?', 'def g(x):\n    return -x**2 + 1', -8, [[10, 'La puissance est prioritaire : −x**2 = −(x²).'], [-5, '`**` est la puissance.']], 'g(3) = −9 + 1 = −8.'),
      ];
    } },
    { titre: 'Le taux de variation', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const a = rng.int(1, 3), h = rng.pick([1, 2]);
      const f = (x) => x * x;
      const tx = (f(a + h) - f(a)) / h;
      const def = 'def f(x):\n    return x**2\n\ndef taux(a, h):\n    return (f(a + h) - f(a)) / h';
      return [
        P('Prédire', 1, 'Taux de variation', 'Que renvoie `taux(' + a + ', ' + h + ')` ?', def, fl(tx), [[f(a + h) - f(a), 'On divise ensuite par h.'], [fl((f(a) - f(a + h)) / h), 'C’est f(a + h) − f(a).'], [String(tx), '`/` donne un nombre décimal.']], '(' + f(a + h) + ' − ' + f(a) + ') / ' + h + ' = ' + fl(tx) + '.'),
        P('Prédire', 2, 'Taux de variation', 'Que renvoie `taux(' + a + ', 0.5)` ?', def, fl((f(a + 0.5) - f(a)) / 0.5), [[fl(f(a + 0.5) - f(a)), 'On divise par h = 0,5.'], [fl(tx), 'h vaut maintenant 0,5.']], '(f(' + (a + 0.5) + ') − f(' + a + ')) / 0,5 = ' + fl((f(a + 0.5) - f(a)) / 0.5) + '.'),
        P('Lire', 2, 'Nombre dérivé', 'Quand h devient très petit, de quelle valeur se rapproche `taux(' + a + ', h)` ?', def, [String(2 * a) + ', le nombre dérivé de f en ' + a, false], [[String(a * a) + ', l’image de ' + a, 'L’image est f(' + a + '), pas la limite du taux.', false], ['0, car h tend vers 0', 'Le numérateur ET le dénominateur tendent vers 0 : le quotient a une limite.', false], [String(2 * a + 1), 'C’est le taux pour h = 1.', false]], 'Le taux de variation tend vers f′(' + a + ') = 2 × ' + a + ' = ' + 2 * a + '.'),
        T(1, 'Taux de variation', 'Complète la fonction taux.', 'def taux(a, h):\n    return (f(a + h) {{op}} f(a)) {{div}} {{den}}', { op: { val: '-', leurres: ['+'] }, div: { val: '/', leurres: ['//', '*'] }, den: { val: 'h', leurres: ['a', 'a + h'] } }, '(f(a + h) − f(a)) / h.'),
        T(2, 'Taux de variation', 'Complète le numérateur du taux de variation.', 'def taux(a, h):\n    return ({{num}}) / h', { num: { val: 'f(a + h) - f(a)', alt: ['f(a+h)-f(a)'], leurres: ['f(a) - f(a + h)', 'f(h) - f(a)'] } }, 'Variation des images : f(a + h) − f(a).'),
        R(2, 'Taux de variation', 'la fonction renvoie le taux de variation de f entre a et b', 'def taux_ab(a, b):', [[1, 'dy = f(b) - f(a)', 1], [1, 'dx = b - a', 1], [1, 'return dy / dx']], [[1, 'return dx / dy', 'Le taux est (f(b) − f(a)) / (b − a).']], 'Variation des images divisée par variation des abscisses.'),
        P('Corriger', 3, 'Priorités de calcul', 'Un élève a oublié des parenthèses. Que renvoie `taux(' + a + ', ' + h + ')` ?', 'def f(x):\n    return x**2\n\ndef taux(a, h):\n    return f(a + h) - f(a) / h', fl(f(a + h) - f(a) / h), [[fl(tx), 'Sans parenthèses, seul f(a) est divisé par h.'], [fl((f(a + h) - f(a)) * h + 0.5), 'Calcule f(a + h) − (f(a) / h).'], ['une erreur', 'Le code s’exécute : c’est une erreur de calcul, pas de syntaxe.', false]], 'Il faut écrire `(f(a + h) - f(a)) / h`.'),
      ];
    } },
    { titre: 'Chercher un maximum', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const k = rng.int(4, 8);
      const f = (x) => -(x * x) + k * x;
      const xs = suite(k + 1), Y = xs.map(f), M = Math.max(...Y), xm = Y.indexOf(M);
      const def = 'def f(x):\n    return -x**2 + ' + k + '*x';
      const mf = 'def max_f(a, b):\n    m = f(a)\n    for x in range(a, b + 1):\n        if f(x) > m:\n            m = f(x)\n    return m';
      return [
        P('Prédire', 1, 'Images par une fonction', 'Que renvoie `f(1)` ?', def, f(1), [[1 + k, '−1**2 vaut −1.'], [k, 'N’oublie pas le terme −x².']], 'f(1) = −1 + ' + k + ' = ' + f(1) + '.'),
        P('Prédire', 2, 'Maximum sur un intervalle', 'Que renvoie `max_f(0, ' + k + ')` ?', def + '\n\n' + mf, M, [[xm, 'La fonction renvoie la valeur maximale f(x), pas l’abscisse.'], [f(k), 'm est mis à jour dès qu’on trouve une image plus grande.'], [0, 'Il existe des images positives.']], 'Le maximum des images de 0 à ' + k + ' est ' + M + ' (atteint en x = ' + xm + ').'),
        T(1, 'Maximum sur un intervalle', 'Complète la condition pour garder la plus grande image.', 'def max_f(a, b):\n    m = f(a)\n    for x in range(a, b + 1):\n        if f(x) {{op}} m:\n            m = {{maj}}\n    return m', { op: { val: '>', leurres: ['<', '=='] }, maj: { val: 'f(x)', leurres: ['x', 'm'] } }, 'On remplace m quand une image est plus grande.'),
        T(2, 'Maximum sur un intervalle', 'Complète la boucle pour parcourir les entiers de a à b inclus.', 'def max_f(a, b):\n    m = {{init}}\n    for x in range({{deb}}, {{fin}}):\n        if f(x) > m:\n            m = f(x)\n    return m', { init: { val: 'f(a)', leurres: ['0', 'a'] }, deb: { val: 'a', leurres: ['0'] }, fin: { val: 'b + 1', alt: ['b+1'], leurres: ['b'] } }, 'm part de f(a) ; x va de a à b inclus.'),
        P('Prédire', 2, 'Maximum sur un intervalle', 'Que renvoie `x_max(0, ' + k + ')` ?', def + '\n\ndef x_max(a, b):\n    xm = a\n    for x in range(a, b + 1):\n        if f(x) > f(xm):\n            xm = x\n    return xm', xm, [[M, 'La fonction renvoie l’abscisse xm, pas l’image.'], [k, 'f(' + k + ') = 0 n’est pas le maximum.']], 'f est maximale en x = ' + xm + ' (f(' + xm + ') = ' + M + ').'),
        R(3, 'Maximum sur un intervalle', 'la fonction renvoie la plus grande image de f pour x entier de a à b', 'def max_f(a, b):', [[1, 'm = f(a)'], [1, 'for x in range(a, b + 1):'], [2, 'if f(x) > m:'], [3, 'm = f(x)'], [1, 'return m']], [[1, 'm = 0', 'Si toutes les images sont négatives, le résultat serait faux.']], 'On part de f(a) et on garde la plus grande image.'),
        P('Corriger', 3, 'Maximum sur un intervalle', 'Un élève a initialisé m à 0. Que renvoie `max_neg(1, 3)` ?', 'def g(x):\n    return -x**2\n\ndef max_neg(a, b):\n    m = 0\n    for x in range(a, b + 1):\n        if g(x) > m:\n            m = g(x)\n    return m', 0, [[-1, 'C’est le bon maximum, mais aucune image ne dépasse 0 : m n’est jamais modifié.'], [-9, 'On cherche le maximum.']], 'Toutes les images sont négatives : m reste à 0. Il faut partir de m = g(a).'),
      ];
    } },
  ];

  // =====================================================================
  //                  PREMIÈRE SPÉCIALITÉ : SIMULATIONS
  // =====================================================================
  F['spe-proba'] = [
    { titre: 'Le lancer de dé', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const k = rng.int(1, 6), n = rng.pick([100, 1000]);
      const sim = 'from random import randint\n\ndef nb_' + k + '(n):\n    c = 0\n    for i in range(n):\n        if randint(1, 6) == ' + k + ':\n            c = c + 1\n    return c';
      return [
        P('Lire', 1, 'Le module random', 'Quelles valeurs peut renvoyer `randint(1, 6)` ?', 'from random import randint', ['les entiers de 1 à 6', false], [['les entiers de 1 à 5', 'Contrairement à range, randint inclut les deux bornes.', false], ['un nombre décimal entre 1 et 6', 'randint renvoie un entier.', false], ['les entiers de 0 à 6', 'La borne inférieure est 1.', false]], 'randint(a, b) renvoie un entier de a à b, bornes incluses.'),
        P('Lire', 1, 'Simuler une expérience', 'Que renvoie l’appel `nb_' + k + '(' + n + ')` ?', sim, ['le nombre de ' + k + ' obtenus en ' + n + ' lancers', false], [['la fréquence des ' + k, 'c compte les ' + k + ' ; il n’est pas divisé par n.', false], ['exactement ' + n / 6, 'Le résultat varie d’une exécution à l’autre.', false], ['la somme des lancers', 'On ajoute 1 seulement quand on obtient ' + k + '.', false]], 'c compte le nombre de ' + k + ' sur ' + n + ' lancers.'),
        T(1, 'Le module random', 'Complète pour simuler un dé à 6 faces.', 'from random import randint\nd = randint({{a}}, {{b}})', { a: { val: '1', leurres: ['0'] }, b: { val: '6', leurres: ['7', '5'], erreurs: { '7': 'randint inclut la borne de fin : 7 serait possible.' } } }, 'randint(1, 6).'),
        P('Lire', 2, 'Simuler une expérience', 'Quelle valeur la fonction peut-elle renvoyer au maximum ?', sim, n, [[n / 6, 'C’est la valeur « attendue » en moyenne, pas le maximum.'], [6, 'c compte les lancers réussis.']], 'Si tous les lancers donnent ' + k + ', c vaut ' + n + '.'),
        T(2, 'Simuler une expérience', 'Complète pour renvoyer la fréquence des ' + k + '.', sim.replace('    return c', '    return c {{op}} {{den}}').replace('c = c + 1', 'c = {{inc}}'), { inc: { val: 'c + 1', alt: ['c+1'], leurres: ['c + ' + k] }, op: { val: '/', leurres: ['//', '*'] }, den: { val: 'n', leurres: ['6', 'c'] } }, 'Fréquence = effectif / nombre de lancers.'),
        R(2, 'Simuler une expérience', 'la fonction renvoie la fréquence des 6 sur n lancers', 'def frequence_six(n):', [[1, 'c = 0'], [1, 'for i in range(n):'], [2, 'if randint(1, 6) == 6:'], [3, 'c = c + 1'], [1, 'return c / n']], [[2, 'if randint(0, 6) == 6:', 'Un dé donne les entiers de 1 à 6.']], 'On compte les 6, puis on divise par n.'),
        P('Corriger', 3, 'Le module random', 'Un élève simule un dé avec `randint(0, 6)`. Quel est le problème ?', 'd = randint(0, 6)', ['il y a 7 valeurs possibles au lieu de 6', false], [['il n’y a que 5 valeurs possibles', 'randint inclut les deux bornes : 0, 1, …, 6.', false], ['aucun problème', 'La valeur 0 ne correspond à aucune face.', false], ['randint ne peut pas renvoyer 6', 'randint inclut la borne de fin.', false]], 'randint(0, 6) donne 7 valeurs : il faut randint(1, 6).'),
      ];
    } },
    { titre: 'Une expérience de probabilité p', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const p = rng.pick([0.2, 0.3, 0.4, 0.7]), n = rng.pick([100, 1000]);
      const fr = 'from random import random\n\ndef frequence(n, p):\n    c = 0\n    for i in range(n):\n        if random() < p:\n            c = c + 1\n    return c / n';
      return [
        P('Lire', 1, 'Le module random', 'Que renvoie `random()` ?', 'from random import random', ['un nombre décimal de [0 ; 1[', false], [['0 ou 1', 'random() renvoie un décimal.', false], ['un décimal de [0 ; 1]', 'La valeur 1 n’est jamais atteinte.', false], ['un entier de 0 à 100', 'random() renvoie un décimal entre 0 et 1.', false]], 'random() renvoie un nombre décimal de [0 ; 1[.'),
        P('Lire', 1, 'Simuler une expérience', 'Quelle condition est vraie avec une probabilité de ' + String(p).replace('.', ',') + ' ?', '', 'random() < ' + p, [['random() > ' + p, 'Cette condition a une probabilité de ' + String(Math.round((1 - p) * 10) / 10).replace('.', ',') + '.'], ['random() == ' + p, 'Obtenir exactement ' + p + ' est quasiment impossible.'], ['randint(0, 1) < ' + p, 'randint(0, 1) vaut 0 ou 1 : probabilité 0,5.']], 'random() < p est vrai avec une probabilité p.'),
        T(1, 'Simuler une expérience', 'Complète : le succès a une probabilité p.', fr.replace('if random() < p', 'if {{alea}} {{op}} p'), { alea: { val: 'random()', leurres: ['randint(0, 1)', 'p'] }, op: { val: '<', leurres: ['==', '>'] } }, '`random() < p` est vrai avec une probabilité p.'),
        P('Lire', 2, 'Simuler une expérience', 'Entre quelles valeurs se trouve toujours `frequence(' + n + ', ' + p + ')` ?', fr, ['entre 0 et 1', false], [['entre 0 et ' + n, 'c est divisé par n.', false], ['exactement ' + p, 'La fréquence varie d’une simulation à l’autre.', false], ['entre ' + p + ' et 1', 'Elle peut être inférieure à p.', false]], 'c est compris entre 0 et n, donc c / n entre 0 et 1 ; elle est souvent proche de p quand n est grand.'),
        T(2, 'Simuler une expérience', 'Complète la fonction.', 'from random import random\n\ndef frequence(n, p):\n    c = {{init}}\n    for i in range({{fin}}):\n        if random() < p:\n            c = c + 1\n    return {{ret}}', { init: { val: '0', leurres: ['1'] }, fin: { val: 'n', leurres: ['p'] }, ret: { val: 'c / n', alt: ['c/n'], leurres: ['c', 'n / c'] } }, 'On compte les succès sur n essais, puis on divise par n.'),
        R(2, 'Simuler une expérience', 'la fonction renvoie la fréquence de succès', 'def frequence(n, p):', [[1, 'c = 0'], [1, 'for i in range(n):'], [2, 'if random() < p:'], [3, 'c = c + 1'], [1, 'return c / n']], [[1, 'return c', 'c est un effectif ; la fréquence est c / n.']], 'Compter les succès, puis diviser.'),
        P('Corriger', 3, 'Simuler une expérience', 'Un élève a écrit `random() > p`. Vers quelle valeur la fréquence se rapproche-t-elle quand n est grand ?', fr.replace('random() < p', 'random() > p'), [String(Math.round((1 - p) * 10) / 10).replace('.', ','), false], [[String(p).replace('.', ','), 'La condition est vraie avec une probabilité 1 − p.', false], ['0', 'La condition est souvent vraie.', false]], 'random() > p a une probabilité 1 − p.'),
      ];
    } },
    { titre: 'Deux dés', gen(rng) {
      const { P, T, R } = kitFils(rng);
      return [
        P('Lire', 1, 'Le module random', 'Quelles valeurs peut prendre s ?', 'from random import randint\nd1 = randint(1, 6)\nd2 = randint(1, 6)\ns = d1 + d2', ['les entiers de 2 à 12', false], [['les entiers de 1 à 12', 'La plus petite somme est 1 + 1 = 2.', false], ['les entiers de 0 à 12', 'Un dé ne donne jamais 0.', false], ['les entiers de 1 à 6', 'On additionne deux dés.', false]], 'De 1 + 1 = 2 à 6 + 6 = 12.'),
        P('Lire', 1, 'Simuler une expérience', 'Combien de valeurs différentes s peut-elle prendre ?', 'from random import randint\ns = randint(1, 6) + randint(1, 6)', 11, [[12, 'De 2 à 12 : 11 valeurs.'], [36, '36 est le nombre de couples (d1, d2), pas de sommes.']], '2, 3, …, 12 : 11 valeurs.'),
        T(1, 'Simuler une expérience', 'Complète pour simuler la somme de deux dés.', 'from random import randint\ns = randint(1, 6) {{op}} {{d2}}', { op: { val: '+', leurres: ['*'] }, d2: { val: 'randint(1, 6)', alt: ['randint(1,6)'], leurres: ['randint(2, 12)', '6'] } }, 'On simule chaque dé séparément.'),
        P('Corriger', 2, 'Simuler une expérience', 'Peut-on remplacer la somme de deux dés par `randint(2, 12)` ?', '', ['non : les sommes ne sont pas équiprobables', false], [['oui : on obtient les mêmes valeurs', 'Les valeurs sont les mêmes, mais 7 est bien plus fréquent que 2 avec deux dés.', false], ['non : randint ne peut pas renvoyer 12', 'randint inclut la borne de fin.', false]], 'Avec deux dés, 7 s’obtient de 6 façons et 2 d’une seule : randint(2, 12) rendrait toutes les sommes équiprobables.'),
        P('Prédire', 2, 'Fonctions et conditions', 'Que renvoie `est_double(4, 4)` ?', 'def est_double(d1, d2):\n    return d1 == d2', 'True', [['False', '4 == 4 est vrai.'], ['8', 'La fonction renvoie le résultat d’une comparaison.']], 'Les deux dés sont égaux : True.'),
        R(3, 'Simuler une expérience', 'la fonction renvoie la fréquence des doubles sur n lancers de deux dés', 'def freq_doubles(n):', [[1, 'c = 0'], [1, 'for i in range(n):'], [2, 'if randint(1, 6) == randint(1, 6):'], [3, 'c = c + 1'], [1, 'return c / n']], [[2, 'if randint(1, 6) == 6:', 'Un double, c’est deux dés égaux.']], 'On compte les doubles, puis on divise par n.'),
        P('Lire', 3, 'Simuler une expérience', 'Vers quelle valeur se rapproche `freq_doubles(n)` quand n est grand ?', '', ['1/6', false], [['1/36', 'Il y a 6 doubles parmi les 36 couples possibles.', false], ['1/2', 'Les doubles sont rares.', false], ['1/12', 'Compte les couples (1,1), (2,2), … (6,6).', false]], '6 doubles sur 36 couples équiprobables : 6/36 = 1/6.'),
      ];
    } },
  ];

  // =====================================================================
  //                            PREMIÈRE ST2S
  // =====================================================================
  // Bases de Python : on reprend trois fils de Seconde.
  F['st2s-bases'] = [F['snt-var'][0], F['snt-cond'][0], F['snt-fonctions'][0]];

  F['st2s-evol'] = [
    { titre: 'Le prix d’un produit', gen(rng) {
      const { P, T, R } = kitFils(rng);
      let p, t, t2, p1;
      do { p = rng.pick([20, 40, 60, 80, 120, 200, 250]); t = rng.pick([5, 10, 20, 25, 50]); t2 = rng.pick([10, 20, 25, 50]); p1 = p + p * t / 100; } while ((p * t) % 100 || (p1 * t2) % 100 || t2 === t);
      const p2 = p1 - p1 * t2 / 100;
      return [
        P('Prédire', 1, 'Évolutions en pourcentage', 'Le prix augmente de ' + t + ' %. Quelle est la valeur de prix ?', 'prix = ' + p + '\nprix = prix + prix * ' + t + ' / 100', fl(p1), [[fl(p * t / 100), 'C’est le montant de la hausse ; il faut l’ajouter.'], [String(p + t), 'On ajoute ' + t + ' % du prix, pas ' + t + ' €.']], p + ' + ' + p * t / 100 + ' = ' + fl(p1) + '.'),
        P('Lire', 1, 'Coefficient multiplicateur', 'Quelle instruction calcule aussi le prix après une hausse de ' + t + ' % ?', 'prix = ' + p, 'prix = prix * ' + (1 + t / 100), [['prix = prix * ' + t / 100, 'Ce serait le montant de la hausse.'], ['prix = prix + ' + t, 'On ajoute un pourcentage, pas des euros.'], ['prix = prix * ' + (1 - t / 100), 'C’est le coefficient d’une baisse.']], 'Hausse de ' + t + ' % : coefficient 1 + ' + t + '/100 = ' + (1 + t / 100) + '.'),
        T(1, 'Coefficient multiplicateur', 'Complète la fonction qui renvoie le prix après une hausse de t %.', 'def hausse(prix, t):\n    cm = 1 {{op1}} t {{op2}} 100\n    return prix * cm', { op1: { val: '+', leurres: ['-'] }, op2: { val: '/', leurres: ['*'] } }, 'cm = 1 + t / 100.'),
        P('Prédire', 2, 'Évolutions successives', 'Le prix augmente de ' + t + ' %, puis baisse de ' + t2 + ' %. Quelle est la valeur de prix à la fin ?', 'prix = ' + p + '\nprix = prix + prix * ' + t + ' / 100\nprix = prix - prix * ' + t2 + ' / 100', fl(p2), [[fl(p + p * (t - t2) / 100), 'Les pourcentages ne s’additionnent pas : la baisse porte sur le prix augmenté.'], [fl(p1), 'Il reste la baisse.']], 'Après la hausse : ' + fl(p1) + ' ; après la baisse : ' + fl(p2) + '.'),
        T(2, 'Coefficient multiplicateur', 'Complète la fonction qui renvoie le prix après une baisse de t %.', 'def baisse(prix, t):\n    return prix * ({{un}} {{op}} t / 100)', { un: { val: '1', leurres: ['100', '0'] }, op: { val: '-', leurres: ['+'] } }, 'Baisse de t % : coefficient 1 − t/100.'),
        R(2, 'Évolutions successives', 'la fonction renvoie le prix après une hausse puis une baisse', 'def evolution(prix, t1, t2):', [[1, 'prix = prix * (1 + t1 / 100)'], [1, 'prix = prix * (1 - t2 / 100)'], [1, 'return prix']], [[1, 'prix = prix * (1 + (t1 - t2) / 100)', 'Les pourcentages ne s’additionnent pas.']], 'On applique les deux coefficients l’un après l’autre.'),
        P('Corriger', 3, 'Évolutions successives', 'Après une hausse de 50 % puis une baisse de 50 %, que vaut prix ?', 'prix = 100\nprix = prix * 1.5\nprix = prix * 0.5', fl(75), [[fl(100), 'Une hausse puis une baisse du même pourcentage ne ramènent pas au prix de départ.'], [fl(150), 'La baisse s’applique ensuite.']], '100 × 1,5 × 0,5 = 75 : on perd 25 %.'),
      ];
    } },
    { titre: 'Un loyer qui augmente chaque année', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L0 = rng.pick([400, 500, 600, 800]), t = rng.pick([5, 10]), n = rng.int(2, 3);
      let L = L0; const vals = [L0]; for (let i = 0; i < n; i++) { L = L + L * t / 100; vals.push(L); }
      const f = 'def loyer(n):\n    l = ' + L0 + '\n    for i in range(n):\n        l = l + l * ' + t + ' / 100\n    return l';
      return [
        P('Prédire', 1, 'Évolutions successives', 'Un loyer de ' + L0 + ' € augmente de ' + t + ' % par an. Que renvoie `loyer(1)` ?', f, fl(vals[1]), [[fl(L0 * t / 100), 'C’est l’augmentation ; on l’ajoute au loyer.'], [String(L0 + t), 'On ajoute ' + t + ' % du loyer.']], L0 + ' + ' + L0 * t / 100 + ' = ' + fl(vals[1]) + '.'),
        P('Prédire', 2, 'Évolutions successives', 'Que renvoie `loyer(' + n + ')` ?', f, fl(L), [[fl(L0 + n * L0 * t / 100), 'L’augmentation porte chaque année sur le loyer de l’année précédente.'], [fl(vals[n - 1]), 'La boucle fait ' + n + ' tours.']], 'Valeurs successives : ' + vals.map(fl).join(' → ') + '.'),
        T(1, 'Évolutions successives', 'Complète la fonction.', 'def loyer(n):\n    l = {{init}}\n    for i in range({{fin}}):\n        l = l + l * ' + t + ' / 100\n    return l', { init: { val: String(L0), leurres: ['0', String(t)] }, fin: { val: 'n', leurres: [String(t)] } }, 'On part de ' + L0 + ' et on applique n hausses.'),
        T(2, 'Évolutions successives', 'Complète la mise à jour avec le coefficient multiplicateur.', 'def loyer(n):\n    l = ' + L0 + '\n    for i in range(n):\n        l = l * {{cm}}\n    return l', { cm: { val: String(1 + t / 100), leurres: [String(t / 100), String(t)] } }, 'Hausse de ' + t + ' % : × ' + (1 + t / 100) + '.'),
        R(2, 'Évolutions successives', 'la fonction renvoie le loyer après n années', 'def loyer(n):', [[1, 'l = ' + L0], [1, 'for i in range(n):'], [2, 'l = l * ' + (1 + t / 100)], [1, 'return l']], [[2, 'l = l + ' + t, 'On augmente de ' + t + ' %, pas de ' + t + ' €.']], 'Initialisation, n hausses, return.'),
        P('Corriger', 3, 'Évolutions successives', 'Un élève a écrit cette version. Que renvoie `loyer(' + n + ')` ?', 'def loyer(n):\n    for i in range(n):\n        l = ' + L0 + ' + ' + L0 + ' * ' + t + ' / 100\n    return l', fl(vals[1]), [[fl(L), 'Chaque tour repart de ' + L0 + ' : les hausses ne s’accumulent pas.'], [String(L0), 'La boucle calcule bien une hausse.'], ['une erreur', 'Le code s’exécute.', false]], 'Il faut partir de l = ' + L0 + ' avant la boucle et écrire `l = l + l * ' + t + ' / 100`.'),
      ];
    } },
    { titre: 'Le taux d’évolution', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const vi = rng.pick([200, 400, 500, 800]), tx = rng.pick([10, 20, 25, 50]), vf = vi + vi * tx / 100, vb = vi - vi * tx / 100;
      const f = 'def taux(vi, vf):\n    return (vf - vi) / vi * 100';
      return [
        P('Prédire', 1, 'Taux d’évolution', 'Que renvoie `taux(' + vi + ', ' + vf + ')` ?', f, fl(tx), [[String(vf - vi), 'C’est la variation absolue ; on la divise par la valeur initiale.'], [fl((vf - vi) / vf * 100), 'On divise par la valeur INITIALE.']], '(' + vf + ' − ' + vi + ') / ' + vi + ' × 100 = ' + fl(tx) + ' %.'),
        P('Prédire', 1, 'Taux d’évolution', 'Que renvoie `taux(' + vi + ', ' + vb + ')` ?', f, fl(-tx), [[fl(tx), 'La valeur diminue : le taux est négatif.'], [String(vb - vi), 'On divise par ' + vi + ' et on multiplie par 100.']], 'Baisse de ' + tx + ' % : taux de ' + fl(-tx) + '.'),
        T(1, 'Taux d’évolution', 'Complète la fonction.', 'def taux(vi, vf):\n    return ({{num}}) / {{den}} * 100', { num: { val: 'vf - vi', alt: ['vf-vi'], leurres: ['vi - vf'] }, den: { val: 'vi', leurres: ['vf'] } }, 'Taux = (VF − VI) / VI × 100.'),
        P('Prédire', 2, 'Taux d’évolution', 'Que renvoie `evolution(' + vi + ', ' + tx + ')` ?', 'def evolution(vi, t):\n    return vi + vi * t / 100', fl(vf), [[fl(vi * tx / 100), 'C’est l’augmentation seule.'], [String(vi + tx), 'On augmente de ' + tx + ' %.']], vi + ' + ' + vi * tx / 100 + ' = ' + fl(vf) + '.'),
        T(2, 'Taux d’évolution', 'Complète la fonction qui renvoie le coefficient multiplicateur entre vi et vf.', 'def coef(vi, vf):\n    return {{e}}', { e: { val: 'vf / vi', alt: ['vf/vi'], leurres: ['vi / vf', 'vf - vi'] } }, 'Coefficient = VF / VI.'),
        R(2, 'Taux d’évolution', 'la fonction renvoie le taux d’évolution en pourcentage', 'def taux(vi, vf):', [[1, 'variation = vf - vi'], [1, 't = variation / vi * 100'], [1, 'return t']], [[1, 't = variation / vf * 100', 'On divise par la valeur initiale vi.']], 'Variation, puis rapport à la valeur initiale.'),
        P('Corriger', 3, 'Taux d’évolution', 'Un élève divise par vf. Que renvoie son `taux(' + vi + ', ' + vf + ')` ?', 'def taux(vi, vf):\n    return (vf - vi) / vf * 100', fl((vf - vi) / vf * 100), [[fl(tx), 'C’est le bon taux, mais l’élève divise par la valeur finale.'], [String(vf - vi), 'La variation est bien divisée puis multipliée par 100.'], ['une erreur', 'Le code s’exécute : l’erreur est dans la formule.', false]], 'Il faut diviser par la valeur initiale vi.'),
      ];
    } },
  ];

  F['st2s-suites'] = [
    { titre: 'Les patients d’un centre', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const u0 = rng.int(80, 200), r = rng.int(5, 25), n = rng.int(3, 6), S = u0 + r * rng.int(5, 12) + rng.int(1, r - 1);
      let u = u0, k = 0; while (u < S) { u += r; k++; }
      const f = 'def patients(n):\n    u = ' + u0 + '\n    for i in range(n):\n        u = u + ' + r + '\n    return u';
      return [
        P('Prédire', 1, 'Suite arithmétique', 'Un centre reçoit ' + u0 + ' patients le premier mois, puis ' + r + ' de plus chaque mois. Que renvoie `patients(' + n + ')` ?', f, u0 + n * r, [[u0 + (n - 1) * r, 'range(' + n + ') fait ' + n + ' tours.'], [u0 * r, 'On ajoute ' + r + ' à chaque tour.']], u0 + ' + ' + n + ' × ' + r + ' = ' + (u0 + n * r) + '.'),
        P('Lire', 1, 'Suite arithmétique', 'Quelle expression donne directement `patients(n)` ?', f, u0 + ' + n * ' + r, [[u0 + ' * ' + r + '**n', 'Ce serait une suite géométrique.'], [u0 + ' + ' + r, 'Il faut tenir compte de n.'], ['(' + u0 + ' + ' + r + ') * n', 'Vérifie avec n = 0.']], 'Suite arithmétique : u(n) = u(0) + n × r.'),
        T(1, 'Suite arithmétique', 'Complète la fonction.', 'def patients(n):\n    u = {{init}}\n    for i in range(n):\n        u = u {{op}} ' + r + '\n    return u', { init: { val: String(u0), leurres: [String(r), '0'] }, op: { val: '+', leurres: ['*'] } }, 'On part de ' + u0 + ' et on ajoute ' + r + ' chaque mois.'),
        P('Prédire', 2, 'Algorithme de seuil', 'À partir de combien de mois dépasse-t-on ' + S + ' patients ? Que renvoie `mois(' + S + ')` ?', 'def mois(S):\n    u = ' + u0 + '\n    n = 0\n    while u < S:\n        u = u + ' + r + '\n        n = n + 1\n    return n', k, [[k - 1, 'Compte le dernier tour.'], [u, 'C’est le nombre de patients ; la fonction renvoie n.']], 'Après ' + k + ' mois : ' + u + ' patients.'),
        T(2, 'Algorithme de seuil', 'Complète l’algorithme de seuil.', 'def mois(S):\n    u = ' + u0 + '\n    n = 0\n    while u {{op}} S:\n        u = u + ' + r + '\n        n = {{inc}}\n    return n', { op: { val: '<', leurres: ['>'] }, inc: { val: 'n + 1', alt: ['n+1'], leurres: ['n + ' + r] } }, 'Tant que u < S, un mois de plus.'),
        R(2, 'Suite arithmétique', 'la fonction renvoie le nombre de patients au mois n', 'def patients(n):', [[1, 'u = ' + u0], [1, 'for i in range(n):'], [2, 'u = u + ' + r], [1, 'return u']], [[2, 'u = u * ' + r, 'On ajoute ' + r + ' patients, on ne multiplie pas.']], 'Initialisation, boucle, return.'),
        P('Corriger', 3, 'Suite arithmétique', 'Un élève a mis le return dans la boucle. Que renvoie `patients(' + n + ')` ?', f.replace('    return u', '        return u'), u0 + r, [[u0 + n * r, 'Le return dans la boucle arrête la fonction au premier tour.']], 'La fonction renvoie la valeur après un seul mois.'),
      ];
    } },
    { titre: 'Des bactéries qui doublent', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const b0 = rng.pick([50, 100, 200]), n = rng.int(3, 5), S = b0 * rng.int(10, 60);
      let b = b0, k = 0; while (b <= S) { b *= 2; k++; }
      const f = 'def bacteries(n):\n    b = ' + b0 + '\n    for i in range(n):\n        b = b * 2\n    return b';
      return [
        P('Prédire', 1, 'Suite géométrique', b0 + ' bactéries doublent chaque heure. Que renvoie `bacteries(' + n + ')` ?', f, b0 * 2 ** n, [[b0 * 2 * n, 'On double ' + n + ' fois : × 2^' + n + '.'], [b0 + 2 * n, 'On multiplie par 2.']], b0 + ' × 2^' + n + ' = ' + b0 * 2 ** n + '.'),
        P('Lire', 1, 'Suite géométrique', 'Quelle expression donne directement `bacteries(n)` ?', f, b0 + ' * 2**n', [[b0 + ' * 2 * n', 'Doubler n fois : × 2^n.'], [b0 + ' + 2 * n', 'C’est une suite géométrique.']], 'u(n) = u(0) × q^n.'),
        T(1, 'Suite géométrique', 'Complète : les bactéries doublent chaque heure.', 'def bacteries(n):\n    b = ' + b0 + '\n    for i in range(n):\n        b = {{maj}}\n    return b', { maj: { val: 'b * 2', alt: ['2 * b', 'b*2'], leurres: ['b + 2', 'b ** 2'] } }, 'Doubler, c’est multiplier par 2.'),
        P('Prédire', 2, 'Algorithme de seuil', 'Que renvoie `heures(' + S + ')` ?', 'def heures(S):\n    b = ' + b0 + '\n    n = 0\n    while b <= S:\n        b = b * 2\n        n = n + 1\n    return n', k, [[k - 1, 'Compte le dernier tour.'], [b, 'C’est le nombre de bactéries.']], 'Après ' + k + ' heures : ' + b + ' bactéries > ' + S + '.'),
        T(2, 'Algorithme de seuil', 'Complète l’algorithme qui cherche quand on dépasse S.', 'def heures(S):\n    b = ' + b0 + '\n    n = 0\n    while b {{op}} S:\n        b = b * 2\n        n = n + 1\n    return {{ret}}', { op: { val: '<=', alt: ['<'], leurres: ['>'] }, ret: { val: 'n', leurres: ['b'] } }, 'Tant que S n’est pas dépassé, on double.'),
        R(2, 'Algorithme de seuil', 'la fonction renvoie le nombre d’heures pour dépasser S', 'def heures(S):', [[1, 'b = ' + b0, 1], [1, 'n = 0', 1], [1, 'while b <= S:'], [2, 'b = b * 2', 2], [2, 'n = n + 1', 2], [1, 'return n']], [[2, 'b = b + 2', 'Doubler : × 2.']], 'Initialisation, boucle de seuil, return.'),
        P('Corriger', 3, 'Suite géométrique', 'Un élève a écrit `b = b + b`. Que renvoie son `bacteries(' + n + ')` ?', f.replace('b = b * 2', 'b = b + b'), b0 * 2 ** n, [[b0 * 2 * n, 'b + b = 2b : c’est bien un doublement.'], ['une erreur', 'Le code est correct.', false]], 'b + b = 2 × b : le résultat est le même.'),
      ];
    } },
    { titre: 'Comparer deux offres', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const a0 = rng.pick([100, 200]), ra = rng.pick([20, 30, 50]), b0 = rng.pick([10, 20]), n = rng.int(3, 5);
      let A = a0, B = b0, k = 0; while (B <= A) { A += ra; B *= 2; k++; }
      return [
        P('Prédire', 1, 'Suite arithmétique', 'Offre A : ' + a0 + ' € puis ' + ra + ' € de plus par mois. Que renvoie `offre_a(' + n + ')` ?', 'def offre_a(n):\n    return ' + a0 + ' + n * ' + ra, a0 + n * ra, [[a0 * ra * n, 'On ajoute ' + ra + ' par mois.'], [a0 + ra, 'Il faut tenir compte de n.']], a0 + ' + ' + n + ' × ' + ra + ' = ' + (a0 + n * ra) + '.'),
        P('Prédire', 1, 'Suite géométrique', 'Offre B : ' + b0 + ' € qui doublent chaque mois. Que renvoie `offre_b(' + n + ')` ?', 'def offre_b(n):\n    return ' + b0 + ' * 2**n', b0 * 2 ** n, [[b0 * 2 * n, '`2**n` est une puissance.'], [b0 + 2 * n, 'On multiplie.']], b0 + ' × 2^' + n + ' = ' + b0 * 2 ** n + '.'),
        T(1, 'Suite géométrique', 'Complète la formule de l’offre B.', 'def offre_b(n):\n    return ' + b0 + ' {{op}} 2{{p}}n', { op: { val: '*', leurres: ['+'] }, p: { val: '**', leurres: ['*', '^'] } }, b0 + ' × 2^n.'),
        P('Prédire', 2, 'Algorithme de seuil', 'Au bout de combien de mois l’offre B dépasse-t-elle l’offre A ? Que renvoie `croisement()` ?', 'def croisement():\n    a = ' + a0 + '\n    b = ' + b0 + '\n    n = 0\n    while b <= a:\n        a = a + ' + ra + '\n        b = b * 2\n        n = n + 1\n    return n', k, [[k - 1, 'Compte le dernier tour.'], [k + 1, 'On s’arrête dès que b > a.']], 'Après ' + k + ' mois : A = ' + A + ', B = ' + B + '.'),
        T(2, 'Algorithme de seuil', 'Complète les mises à jour des deux offres.', 'def croisement():\n    a = ' + a0 + '\n    b = ' + b0 + '\n    n = 0\n    while b <= a:\n        a = {{ma}}\n        b = {{mb}}\n        n = n + 1\n    return n', { ma: { val: 'a + ' + ra, leurres: ['a * 2', 'a * ' + ra] }, mb: { val: 'b * 2', alt: ['2 * b'], leurres: ['b + 2', 'b + ' + ra] } }, 'A augmente de ' + ra + ', B double.'),
        R(3, 'Algorithme de seuil', 'la fonction renvoie le premier mois où B dépasse A', 'def croisement():', [[1, 'a = ' + a0, 1], [1, 'b = ' + b0, 1], [1, 'n = 0', 1], [1, 'while b <= a:'], [2, 'a = a + ' + ra, 2], [2, 'b = b * 2', 2], [2, 'n = n + 1', 2], [1, 'return n']], [[2, 'b = b + 2', 'B double : × 2.']], 'On fait évoluer les deux offres jusqu’à ce que B dépasse A.'),
        P('Lire', 3, 'Comparer des suites', 'À long terme, quelle offre devient la plus avantageuse pour celui qui reçoit l’argent ?', '', ['l’offre B, car une suite géométrique de raison 2 finit par dépasser toute suite arithmétique', false], [['l’offre A, car elle part plus haut', 'L’offre A part plus haut, mais la B double chaque mois.', false], ['elles restent toujours égales', 'Elles évoluent différemment.', false]], 'Une croissance géométrique (× 2) finit toujours par dépasser une croissance arithmétique (+ ' + ra + ').'),
      ];
    } },
  ];

  F['st2s-stats'] = [
    { titre: 'La fréquentation d’une pharmacie', gen(rng) {
      const { P, T, R } = kitFils(rng);
      let L; do { L = rng.liste(5, 20, 60); } while (L.reduce((a, b) => a + b, 0) % 5);
      const s = L.reduce((a, b) => a + b, 0), mx = Math.max(...L), k = rng.int(1, 3);
      const code = 'clients = ' + py(L);
      return [
        P('Lire', 1, 'Lire une liste', 'Que vaut `clients[' + k + ']` ?', code, L[k], [[L[k - 1], 'Les indices commencent à 0.'], [k, 'On demande la valeur.']], 'clients[' + k + '] = ' + L[k] + '.'),
        P('Prédire', 1, 'Moyenne', 'Que vaut `sum(clients) / len(clients)` ?', code, fl(s / 5), [[String(s), 'On divise la somme par le nombre de jours.'], [String(s / 5), '`/` donne un nombre décimal.']], s + ' / 5 = ' + fl(s / 5) + '.'),
        T(1, 'Moyenne', 'Complète pour calculer la moyenne.', code + '\nmoyenne = {{f1}}(clients) / {{f2}}(clients)', { f1: { val: 'sum', leurres: ['max', 'len'] }, f2: { val: 'len', leurres: ['sum'] } }, 'Moyenne = somme / effectif.'),
        P('Prédire', 2, 'Maximum', 'Quelle est la valeur de m à la fin ?', code + '\nm = clients[0]\nfor x in clients:\n    if x > m:\n        m = x', mx, [[Math.min(...L), '`x > m` garde la plus grande valeur.'], [L[4], 'm n’est modifié que pour une valeur plus grande.']], 'Le maximum est ' + mx + '.'),
        T(2, 'Maximum', 'Complète pour obtenir le jour le plus fréquenté.', code + '\nm = {{init}}\nfor x in clients:\n    if x {{op}} m:\n        m = x', { init: { val: 'clients[0]', leurres: ['0', 'clients'] }, op: { val: '>', leurres: ['<'] } }, 'On part de la première valeur et on garde la plus grande.'),
        R(2, 'Moyenne', 'la fonction renvoie la moyenne de la liste', 'def moyenne(L):', [[1, 's = 0'], [1, 'for x in L:'], [2, 's = s + x'], [1, 'return s / len(L)']], [[1, 'return s', 'Il faut diviser par le nombre de valeurs.']], 'Somme, puis division.'),
        P('Corriger', 3, 'Moyenne', 'Un élève a écrit `//`. Que vaut sa moyenne ?', code + '\nmoyenne = sum(clients) // len(clients)', s / 5, [[fl(s / 5), '`//` est la division entière : le résultat est un entier.']], 'Ici la moyenne tombe juste, mais `//` arrondirait sinon : il faut `/`.'),
      ];
    } },
    { titre: 'Effectifs et fréquences', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.liste(10, 4, 20), s = rng.int(8, 14), c = L.filter((x) => x >= s).length;
      const code = 'attente = ' + py(L);
      return [
        P('Lire', 1, 'Lire une liste', 'Combien de valeurs contient la liste ? Que vaut `len(attente)` ?', code, 10, [[9, 'C’est le dernier indice.'], [L.reduce((a, b) => a + b, 0), '`len` compte, `sum` additionne.']], 'La liste contient 10 temps d’attente.'),
        P('Prédire', 1, 'Effectif', 'Quelle est la valeur de c à la fin ?', code + '\nc = 0\nfor x in attente:\n    if x >= ' + s + ':\n        c = c + 1', c, [[10 - c, 'On compte les valeurs supérieures ou égales à ' + s + '.'], [L.filter((x) => x > s).length === c ? c + 1 : L.filter((x) => x > s).length, '`>=` inclut ' + s + '.']], 'Valeurs ≥ ' + s + ' : ' + (L.filter((x) => x >= s).join(', ') || 'aucune') + '.'),
        T(1, 'Effectif', 'Complète pour compter les attentes d’au moins ' + s + ' minutes.', code + '\nc = {{init}}\nfor x in attente:\n    if x {{op}} ' + s + ':\n        c = {{inc}}', { init: { val: '0', leurres: ['1'] }, op: { val: '>=', leurres: ['>', '<='] }, inc: { val: 'c + 1', alt: ['c+1'], leurres: ['c + x'] } }, 'Le compteur augmente de 1 pour chaque valeur ≥ ' + s + '.'),
        P('Prédire', 2, 'Fréquence', 'Quelle est la valeur de f ?', code + '\nc = 0\nfor x in attente:\n    if x >= ' + s + ':\n        c = c + 1\nf = c / len(attente)', fl(c / 10), [[c, 'f est une fréquence : c / 10.'], [fl((10 - c) / 10), 'On compte les valeurs ≥ ' + s + '.'], [fl(c / 100), 'On divise par le nombre de valeurs, ici 10.']], c + ' / 10 = ' + fl(c / 10) + '.'),
        T(2, 'Fréquence', 'Complète pour calculer la fréquence.', code + '\nc = 0\nfor x in attente:\n    if x >= ' + s + ':\n        c = c + 1\nf = {{num}} / {{den}}', { num: { val: 'c', leurres: ['x'] }, den: { val: 'len(attente)', leurres: ['c', 'sum(attente)'] } }, 'Fréquence = effectif / effectif total.'),
        R(2, 'Fréquence', 'la fonction renvoie la fréquence des valeurs supérieures ou égales à s', 'def frequence(L, s):', [[1, 'c = 0'], [1, 'for x in L:'], [2, 'if x >= s:'], [3, 'c = c + 1'], [1, 'return c / len(L)']], [[3, 'c = c + x', 'On compte : +1.']], 'Effectif, puis division par la taille de la liste.'),
        P('Corriger', 3, 'Fréquence', 'Un élève divise par la somme des valeurs. Que vaut son f ?', code + '\nc = 0\nfor x in attente:\n    if x >= ' + s + ':\n        c = c + 1\nf = c / sum(attente)', fl(c / L.reduce((a, b) => a + b, 0)), [[fl(c / 10), 'C’est la bonne fréquence, mais il faut diviser par le nombre de valeurs (len), pas par leur somme.'], [String(c), 'f est un quotient.'], ['une erreur', 'Le code s’exécute : l’erreur est dans la formule.', false]], 'Fréquence = c / len(attente).'),
      ];
    } },
    { titre: 'Des températures relevées', gen(rng) {
      const { P, T, R } = kitFils(rng);
      const L = rng.liste(6, -3, 18), mn = Math.min(...L), mx = Math.max(...L);
      const code = 'temp = ' + py(L);
      return [
        P('Prédire', 1, 'Minimum', 'Quelle est la valeur de m ?', code + '\nm = temp[0]\nfor x in temp:\n    if x < m:\n        m = x', mn, [[mx, '`x < m` garde la plus petite valeur.'], [L[0], 'm change quand on trouve plus petit.']], 'La température minimale est ' + mn + '.'),
        P('Prédire', 1, 'Étendue', 'Que vaut `max(temp) - min(temp)` ?', code, mx - mn, [[mx + mn, 'L’étendue est une différence.'], [mx, 'On retire le minimum.']], 'Étendue : ' + mx + ' − (' + mn + ') = ' + (mx - mn) + '.'),
        T(1, 'Minimum', 'Complète pour obtenir la température minimale.', code + '\nm = temp[0]\nfor x in temp:\n    if x {{op}} m:\n        m = {{maj}}', { op: { val: '<', leurres: ['>'] }, maj: { val: 'x', leurres: ['m'] } }, 'On garde la plus petite valeur.'),
        P('Prédire', 2, 'Effectif', 'Combien de jours a-t-il gelé (température négative ou nulle) ? Que vaut c ?', code + '\nc = 0\nfor x in temp:\n    if x <= 0:\n        c = c + 1', L.filter((x) => x <= 0).length, [[L.filter((x) => x > 0).length, 'On compte les températures ≤ 0.'], [L.filter((x) => x < 0).length === L.filter((x) => x <= 0).length ? 6 : L.filter((x) => x < 0).length, '`<=` inclut 0.']], 'Jours de gel : ' + (L.filter((x) => x <= 0).join(', ') || 'aucun') + '.'),
        T(2, 'Étendue', 'Complète la fonction qui renvoie l’étendue.', 'def etendue(L):\n    return {{a}}(L) {{op}} {{b}}(L)', { a: { val: 'max', leurres: ['min'] }, op: { val: '-', leurres: ['+'] }, b: { val: 'min', leurres: ['max', 'len'] } }, 'Étendue = max − min.'),
        R(2, 'Minimum', 'la fonction renvoie la température minimale', 'def minimum(L):', [[1, 'm = L[0]'], [1, 'for x in L:'], [2, 'if x < m:'], [3, 'm = x'], [1, 'return m']], [[1, 'm = 0', 'Avec des températures toutes positives, le résultat serait faux.']], 'On part de la première valeur.'),
        P('Corriger', 3, 'Minimum', 'Un élève initialise m à 0. Que vaut m pour `temp = [5, 8, 3]` ?', 'temp = [5, 8, 3]\nm = 0\nfor x in temp:\n    if x < m:\n        m = x', 0, [[3, 'C’est le bon minimum, mais aucune valeur n’est inférieure à 0 : m reste 0.']], 'Il faut partir de m = temp[0].'),
      ];
    } },
  ];
})();
