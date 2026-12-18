// Thème : listes et tuples
(function () {
  const { py, pyRange, somme, qcm, trouer, Tuple, ERREUR } = globalThis.Outils;
  const E = globalThis.EXOS;

  const MOTS = [
    ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
    ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'],
    ['python', 'nsi', 'liste', 'tuple', 'boucle', 'indice'],
    ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  ];
  const NOMS = ['L', 'T', 'liste', 'notes', 'tab'];

  // ---------- 1. Accéder à un élément, indices négatifs, tranches ----------
  E.push({
    id: 'l-index', theme: ['listes', 'spe-listes'], notion: 'Indices et tranches', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const nom = rng.pick(NOMS);
      let n = rng.int(5, 7);
      const L = rng.chance(0.6) ? rng.distincts(n, 1, 60) : rng.pick(MOTS).slice(0, n);
      n = L.length;
      let expr, r, leurres, expl;
      if (niv === 1) {
        if (rng.chance(0.2)) {
          expr = nom + '[' + n + ']'; r = ERREUR;
          leurres = [
            { texte: py(L[n - 1]), feedback: 'La liste a ' + n + ' éléments, d’indices 0 à ' + (n - 1) + ' : l’indice ' + n + ' n’existe pas.' },
            { texte: 'None', feedback: 'Python ne renvoie pas None : il déclenche une erreur `IndexError`.' },
            { texte: py(L[0]), feedback: 'Python ne revient pas au début de la liste.' },
          ];
          expl = 'Les indices vont de 0 à ' + (n - 1) + ' : `' + expr + '` provoque une erreur `IndexError: list index out of range`.';
        } else {
          const k = rng.int(1, n - 2);
          expr = nom + '[' + k + ']'; r = L[k];
          leurres = [
            { texte: py(L[k - 1]), feedback: 'Les indices commencent à 0 : `' + expr + '` est le ' + (k + 1) + 'e élément.' },
            { texte: py(L[k + 1]), feedback: 'Compte à partir de l’indice 0.' },
            { texte: String(k), feedback: k + ' est l’indice ; on demande la valeur stockée à cet indice.' },
          ];
          expl = 'Indice 0 → ' + py(L[0]) + ', indice 1 → ' + py(L[1]) + (k > 1 ? ', …, indice ' + k + ' → ' + py(L[k]) : '') + '.';
        }
      } else if (niv === 2) {
        const k = rng.int(1, 3);
        if (rng.chance(0.7)) {
          expr = nom + '[-' + k + ']'; r = L[n - k];
          leurres = [
            { texte: py(L[k]), feedback: 'Un indice négatif compte à partir de la fin : -1 est le dernier élément.' },
            { texte: py(L[n - k - 1]), feedback: '`' + nom + '[-1]` est le dernier élément (pas `' + nom + '[0]`).' },
            { texte: py(L[n - k + 1 < n ? n - k + 1 : 0]), feedback: '-1 désigne le dernier, -2 l’avant-dernier, etc.' },
            { texte: 'une erreur', code: false, feedback: 'Les indices négatifs sont autorisés en Python.' },
          ];
          expl = '`' + nom + '[-' + k + ']` est le ' + (k === 1 ? 'dernier élément' : k + 'e élément en partant de la fin') + ' : ' + py(L[n - k]) + '.';
        } else {
          expr = nom + '[len(' + nom + ') - ' + k + ']'; r = L[n - k];
          leurres = [
            { texte: py(L[n - k - 1]), feedback: '`len(' + nom + ')` vaut ' + n + ' : on prend l’élément d’indice ' + (n - k) + '.' },
            { texte: py(L[n - k + 1 < n ? n - k + 1 : 0]), feedback: '`len(' + nom + ')` vaut ' + n + ', et ' + n + ' − ' + k + ' = ' + (n - k) + '.' },
            { texte: String(n - k), feedback: 'C’est l’indice ; on demande la valeur.' },
          ];
          expl = '`len(' + nom + ')` vaut ' + n + ', donc on lit l’indice ' + (n - k) + ' : ' + py(L[n - k]) + '.';
        }
      } else {
        const i = rng.int(1, 2), j = rng.int(i + 2, n - 1);
        const forme = rng.pick(['ij', 'i:', ':j']);
        if (forme === 'ij') {
          expr = nom + '[' + i + ':' + j + ']'; r = L.slice(i, j);
          leurres = [
            { texte: py(L.slice(i, j + 1)), feedback: 'Dans une tranche, l’indice de fin est exclu (comme dans range).' },
            { texte: py(L.slice(i - 1, j)), feedback: 'L’élément d’indice ' + i + ' est inclus, mais on commence à compter à 0.' },
            { texte: py(L.slice(i + 1, j + 1)), feedback: 'On commence à l’indice ' + i + ' inclus.' },
            { texte: py(L.slice(i, i + j)), feedback: 'Le second nombre est l’indice de fin, pas le nombre d’éléments.' },
          ];
        } else if (forme === 'i:') {
          expr = nom + '[' + i + ':]'; r = L.slice(i);
          leurres = [
            { texte: py(L.slice(i + 1)), feedback: 'L’indice de début est inclus.' },
            { texte: py(L.slice(0, i)), feedback: '`[' + i + ':]` va de l’indice ' + i + ' jusqu’à la fin.' },
            { texte: py(L.slice(i - 1)), feedback: 'Les indices commencent à 0.' },
          ];
        } else {
          expr = nom + '[:' + j + ']'; r = L.slice(0, j);
          leurres = [
            { texte: py(L.slice(0, j + 1)), feedback: 'L’indice de fin ' + j + ' est exclu.' },
            { texte: py(L.slice(j)), feedback: '`[:' + j + ']` va du début jusqu’à l’indice ' + j + ' exclu.' },
            { texte: py(L.slice(0, j - 1)), feedback: 'On s’arrête juste avant l’indice ' + j + '.' },
          ];
        }
        expl = 'Une tranche `[debut:fin]` contient les indices de debut (inclus) à fin (exclu) : ' + py(r) + '.';
      }
      return {
        consigne: 'On définit la liste ci-dessous. Quelle est la valeur de `' + expr + '` ?',
        code: nom + ' = ' + py(L),
        choix: qcm({ texte: py(r), code: r !== ERREUR }, leurres, rng),
        indice: 'Écris les indices 0, 1, 2… sous chaque élément.',
        explication: expl,
      };
    },
  });

  // ---------- 2. Modifier une liste ----------
  E.push({
    id: 'l-modif', theme: 'listes', notion: 'Modifier une liste', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const nom = rng.pick(['L', 'T', 't']);
      const n = rng.int(4, 5);
      const L = rng.distincts(n, 1, 30);
      let code, r, leurres, expl, consigne = 'Quelle est la valeur de `' + nom + '` à la fin de l’exécution ?';
      const avec = (i, v) => { const c = L.slice(); c[i] = v; return c; };
      if (niv === 1) {
        const k = rng.int(1, n - 2), op = rng.pick(['+', '*']), v = op === '+' ? rng.int(2, 9) : rng.int(2, 3);
        const f = (x) => (op === '+' ? x + v : x * v);
        code = nom + ' = ' + py(L) + '\n' + nom + '[' + k + '] = ' + nom + '[' + k + '] ' + op + ' ' + v;
        r = avec(k, f(L[k]));
        leurres = [
          { texte: py(avec(k - 1, f(L[k - 1]))), feedback: 'Les indices commencent à 0 : on modifie le ' + (k + 1) + 'e élément.' },
          { texte: py(avec(k + 1, f(L[k + 1]))), feedback: 'Compte les indices à partir de 0.' },
          { texte: py(L.map(f)), feedback: 'Seul l’élément d’indice ' + k + ' est modifié.' },
          { texte: py(L), feedback: 'Une liste est modifiable : l’affectation `' + nom + '[' + k + '] = …` change la liste.' },
        ];
        expl = 'Seul l’élément d’indice ' + k + ' change : ' + L[k] + ' devient ' + f(L[k]) + '.';
      } else if (niv === 2) {
        const k = rng.int(0, n - 1), v = rng.int(31, 60);
        code = nom + ' = ' + py(L) + '\n' + nom + '[' + k + '] = ' + v;
        r = avec(k, v);
        const ins = L.slice(); ins.splice(k, 0, v);
        const ins2 = L.slice(); ins2.splice(k + 1, 0, v);
        leurres = [
          { texte: py(ins), feedback: 'L’affectation remplace l’élément ; elle n’insère rien.' },
          { texte: py(k > 0 ? avec(k - 1, v) : avec(k + 1, v)), feedback: 'Les indices commencent à 0.' },
          { texte: py(ins2), feedback: 'On remplace l’élément d’indice ' + k + ', sans décaler les autres.' },
          { texte: py(L.concat([v])), feedback: 'Pour ajouter à la fin, il faudrait `append`. Ici on remplace.' },
        ];
        expl = 'L’élément d’indice ' + k + ' (' + L[k] + ') est remplacé par ' + v + '. La longueur ne change pas.';
      } else {
        if (rng.chance(0.5)) {
          const k = rng.int(0, n - 1), v = rng.int(70, 99);
          code = nom + ' = ' + py(L) + '\nM = ' + nom + '\nM[' + k + '] = ' + v;
          r = avec(k, v);
          leurres = [
            { texte: py(L), feedback: '`M = ' + nom + '` ne copie pas la liste : M et ' + nom + ' désignent la même liste. Modifier M modifie donc ' + nom + '.' },
            { texte: py(L.concat([v])), feedback: 'On remplace l’élément d’indice ' + k + '.' },
            { texte: py(k > 0 ? avec(k - 1, v) : avec(k + 1, v)), feedback: 'Les indices commencent à 0.' },
          ];
          expl = 'Après `M = ' + nom + '`, les deux noms désignent la même liste en mémoire : la modification se voit aussi dans ' + nom + '.';
        } else {
          const p = rng.pick([2, 3, 10]);
          code = nom + ' = ' + py(L) + '\nfor i in range(1, len(' + nom + ')):\n    ' + nom + '[i] = ' + nom + '[i] * ' + p;
          r = L.map((x, i) => (i >= 1 ? x * p : x));
          leurres = [
            { texte: py(L.map((x) => x * p)), feedback: 'La boucle commence à l’indice 1 : le premier élément n’est pas modifié.' },
            { texte: py(L.map((x, i) => (i >= 1 && i < n - 1 ? x * p : x))), feedback: '`range(1, len(' + nom + '))` va jusqu’au dernier indice, ' + (n - 1) + '.' },
            { texte: py(L.map((x, i) => (i >= 2 ? x * p : x))), feedback: 'L’indice 1 est le deuxième élément.' },
            { texte: py(L), feedback: '`' + nom + '[i] = …` modifie bien la liste.' },
          ];
          expl = 'i prend les valeurs 1 à ' + (n - 1) + ' : tous les éléments sauf le premier sont multipliés par ' + p + '.';
        }
      }
      return { consigne, code, choix: qcm({ texte: py(r) }, leurres, rng), indice: 'Repère précisément quel indice est modifié.', explication: expl };
    },
  });

  // ---------- 3. Méthodes append, pop, remove ----------
  // Chaque erreur classique est simulée : si elle ne change rien au résultat, le distracteur est éliminé.
  function executer(L, ops, mode) {
    const c = L.slice(); let x = null;
    for (const o of ops) {
      if (o.m === 'append') { if (mode === 'appendDebut') c.unshift(o.v); else if (mode === 'voisin') c.splice(c.length - 1, 0, o.v); else c.push(o.v); }
      else if (o.m === 'pop') {
        let i = o.i === undefined ? c.length - 1 : o.i;
        if (mode === 'popPremier' && o.i === undefined) i = 0;
        if (mode === 'voisin') i = o.i === undefined ? c.length - 2 : o.i + 1;
        if (mode === 'popValeur' && o.i !== undefined) { const p = c.indexOf(o.i); if (p >= 0) i = p; }
        x = c.splice(i, 1)[0];
        if (mode === 'popIndice' && o.i !== undefined) x = o.i;
      } else if (o.m === 'remove') {
        if (mode === 'removeTous') { for (let p = c.indexOf(o.v); p >= 0; p = c.indexOf(o.v)) c.splice(p, 1); }
        else if (mode === 'removeIndice' && o.v < c.length) c.splice(o.v, 1);
        else if (mode === 'voisin' && c.indexOf(o.v) + 1 < c.length) c.splice(c.indexOf(o.v) + 1, 1);
        else c.splice(c.indexOf(o.v), 1);
      }
    }
    return { L: c, x };
  }
  const FB_METH = {
    popValeur: '`pop(i)` enlève l’élément d’indice i, pas l’élément qui vaut i.',
    popIndice: '`pop(i)` renvoie l’élément supprimé, pas son indice.',
    appendDebut: '`append` ajoute l’élément à la fin de la liste.',
    removeTous: '`remove(v)` n’enlève que la première occurrence de v.',
    removeIndice: '`remove(v)` enlève la valeur v, pas l’élément d’indice v.',
    popPremier: '`pop()` sans paramètre enlève le dernier élément.',
    voisin: 'Attention aux positions : les indices commencent à 0, `pop()` retire le tout dernier élément et `append` ajoute tout à la fin.',
    rien: 'Ces méthodes modifient directement la liste.',
  };
  E.push({
    id: 'l-methodes', theme: 'listes', notion: 'Méthodes append, pop, remove', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const nom = rng.pick(['L', 'liste', 'T']);
      let L = rng.distincts(rng.int(4, 5), 1, 12);
      const ops = [];
      const tirer = (c) => {
        const m = rng.pick(['append', 'pop', 'popi', 'remove']);
        if (m === 'append') return { m: 'append', v: rng.int(20, 40) };
        if (m === 'pop') return { m: 'pop' };
        if (m === 'popi' || c.slice(0, -1).filter((v) => v < 20).length === 0) return { m: 'pop', i: rng.int(1, c.length - 2) };
        return { m: 'remove', v: rng.pick(c.slice(0, -1).filter((v) => v < 20)) };
      };
      let x = false;
      if (niv === 3) {
        if (rng.chance(0.5)) { // pop avec récupération de la valeur
          ops.push(tirer(L)); ops.push({ m: 'pop', i: rng.int(1, 2) }); x = true;
        } else { // remove avec doublon
          const v = rng.pick(L); L = L.concat([v]);
          ops.push(tirer(L)); ops.push({ m: 'remove', v });
        }
      } else {
        const nb = niv === 1 ? 1 : 2;
        let cur = L.slice();
        for (let k = 0; k < nb; k++) { const o = tirer(cur); ops.push(o); cur = executer(cur, [o], 'ok').L; }
      }
      const lignes = [nom + ' = ' + py(L)].concat(ops.map((o, k) => {
        const appel = nom + '.' + o.m + '(' + (o.m === 'append' || o.m === 'remove' ? o.v : o.i === undefined ? '' : o.i) + ')';
        return x && k === ops.length - 1 ? 'x = ' + appel : appel;
      }));
      const tx = (res) => (x ? py(new Tuple([res.x, res.L])) : py(res.L));
      const ok = executer(L, ops, 'ok');
      const leurres = Object.keys(FB_METH).filter((m) => m !== 'rien').map((m) => ({ texte: tx(executer(L, ops, m)), feedback: FB_METH[m] }));
      leurres.push({ texte: tx({ L, x: ok.x }), feedback: FB_METH.rien });
      if (ops.length > 1) leurres.push({ texte: tx(executer(L, ops.slice(0, 1), 'ok')), feedback: 'Toutes les instructions sont exécutées, l’une après l’autre.' });
      const ech = ok.L.slice(); if (ech.length > 1) [ech[0], ech[1]] = [ech[1], ech[0]];
      leurres.push({ texte: tx({ L: ech, x: ok.x }), feedback: 'Les éléments qui restent gardent leur ordre de départ.' });
      // explication pas à pas
      const etapes = []; let c = L.slice();
      for (const o of ops) { c = executer(c, [o], 'ok').L; etapes.push(py(c)); }
      return {
        consigne: x ? 'Quelle est la valeur du couple `(x, ' + nom + ')` à la fin de l’exécution ?' : 'Quelle est la valeur de `' + nom + '` à la fin de l’exécution ?',
        code: lignes.join('\n'), choix: qcm({ texte: tx(ok) }, leurres, rng),
        indice: '`append(v)` ajoute v à la fin ; `pop(i)` enlève et renvoie l’élément d’indice i (le dernier si rien n’est précisé) ; `remove(v)` enlève la première occurrence de v.',
        explication: 'États successifs de ' + nom + ' : ' + etapes.join(' puis ') + (x ? ', et x vaut ' + py(ok.x) + '.' : '.'),
      };
    },
  });

  // ---------- 4. Listes de listes (tableaux) ----------
  E.push({
    id: 'l-2d', theme: 'listes', notion: 'Listes de listes', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const nl = 3, nc = rng.int(3, 4);
      const vals = rng.distincts(nl * nc, 1, 50);
      const M = Array.from({ length: nl }, (_, i) => vals.slice(i * nc, (i + 1) * nc));
      const code = 'M = [ ' + M.map((l) => py(l)).join(',\n      ') + ' ]';
      const i = rng.int(1, nl - 1), j = rng.int(1, nc - 1);
      if (niv === 1) {
        const leurres = [
          { texte: String(j < nl && i < nc ? M[j][i] : M[i - 1][j]), feedback: 'Le premier indice choisit la ligne, le second la colonne.' },
          { texte: String(M[i - 1][j - 1]), feedback: 'Les indices commencent à 0 : `M[' + i + ']` est la ' + (i + 1) + 'e ligne.' },
          { texte: String(M[i][j - 1]), feedback: 'Dans la ligne `M[' + i + ']`, on prend l’élément d’indice ' + j + '.' },
          { texte: String(M[i - 1][j]), feedback: '`M[0]` est la première ligne.' },
        ];
        return {
          consigne: 'Quelle est la valeur de `M[' + i + '][' + j + ']` ?', code,
          choix: qcm({ texte: String(M[i][j]) }, leurres, rng),
          indice: '`M[' + i + ']` est une ligne (une liste) ; on prend ensuite son élément d’indice ' + j + '.',
          explication: '`M[' + i + ']` vaut ' + py(M[i]) + ', et son élément d’indice ' + j + ' est ' + M[i][j] + '.',
        };
      }
      if (niv === 2) {
        const v = M[i][j];
        const leurres = [
          { texte: 'M[' + j + '][' + i + ']', feedback: 'Ligne d’abord, colonne ensuite : `M[ligne][colonne]`.' },
          { texte: 'M[' + (i + 1) + '][' + (j + 1) + ']', feedback: 'Les indices commencent à 0.' },
          { texte: 'M[' + i + ', ' + j + ']', feedback: 'Cette syntaxe n’existe pas pour les listes : il faut deux paires de crochets.' },
          { texte: 'M[' + (i * nc + j) + ']', feedback: 'M ne contient que ' + nl + ' éléments (les lignes) : il faut deux indices.' },
        ];
        return {
          consigne: 'Quelle expression vaut ' + v + ' ?', code,
          choix: qcm({ texte: 'M[' + i + '][' + j + ']' }, leurres, rng),
          indice: 'Repère d’abord la ligne qui contient ' + v + ', puis sa position dans cette ligne.',
          explication: v + ' est dans la ligne d’indice ' + i + ', à l’indice ' + j + ' : `M[' + i + '][' + j + ']`.',
        };
      }
      const forme = rng.pick(['len', 'colonne', 'ligne']);
      if (forme === 'len') {
        const quoi = rng.pick(['len(M)', 'len(M[0])']);
        const r = quoi === 'len(M)' ? nl : nc;
        return {
          consigne: 'Quelle est la valeur de `' + quoi + '` ?', code,
          choix: qcm({ texte: String(r) }, [
            { texte: String(quoi === 'len(M)' ? nc : nl), feedback: quoi === 'len(M)' ? 'M contient ' + nl + ' lignes : c’est sa longueur.' : '`M[0]` est la première ligne, qui contient ' + nc + ' éléments.' },
            { texte: String(nl * nc), feedback: 'len compte les éléments de premier niveau seulement.' },
            { texte: String(r - 1), feedback: 'len donne le nombre d’éléments, pas le dernier indice.' },
          ], rng),
          indice: 'Combien d’éléments (de lignes) la liste M contient-elle ?',
          explication: quoi === 'len(M)' ? 'M est une liste de ' + nl + ' lignes.' : 'La ligne `M[0]` contient ' + nc + ' nombres.',
        };
      }
      const c = rng.int(0, nc - 1), l = rng.int(0, nl - 1);
      const col = forme === 'colonne';
      const codeBoucle = code + '\ns = 0\n' + (col ? 'for ligne in M:\n    s = s + ligne[' + c + ']' : 'for x in M[' + l + ']:\n    s = s + x');
      const r = col ? somme(M.map((li) => li[c])) : somme(M[l]);
      const leurres = col ? [
        { texte: String(somme(M[Math.min(c, nl - 1)])), feedback: 'On additionne l’élément d’indice ' + c + ' de chaque ligne : c’est une colonne.' },
        { texte: String(c > 0 ? somme(M.map((li) => li[c - 1])) : somme(M.map((li) => li[c + 1]))), feedback: 'Les indices commencent à 0.' },
        { texte: String(M[nl - 1][c]), feedback: 's accumule les valeurs : ce n’est pas seulement la dernière.' },
        { texte: String(somme(vals)), feedback: 'On n’additionne qu’une valeur par ligne.' },
      ] : [
        { texte: String(somme(M.map((li) => li[Math.min(l, nc - 1)]))), feedback: '`M[' + l + ']` est une ligne, pas une colonne.' },
        { texte: String(l > 0 ? somme(M[l - 1]) : somme(M[l + 1])), feedback: 'Les indices commencent à 0.' },
        { texte: String(M[l][nc - 1]), feedback: 's accumule toutes les valeurs de la ligne.' },
        { texte: String(somme(vals)), feedback: 'On ne parcourt qu’une seule ligne.' },
      ];
      return {
        consigne: 'Quelle est la valeur de s à la fin de l’exécution ?', code: codeBoucle,
        choix: qcm({ texte: String(r) }, leurres, rng),
        indice: col ? 'À chaque tour, `ligne` est une liste entière ; on y prend l’élément d’indice ' + c + '.' : 'On parcourt les éléments de la ligne `M[' + l + ']`.',
        explication: col ? 's = ' + M.map((li) => li[c]).join(' + ') + ' = ' + r + '.' : 's = ' + M[l].join(' + ') + ' = ' + r + '.',
      };
    },
  });

  // ---------- 5. Listes en compréhension ----------
  const FORMULES = [
    { t: 'x**2', f: (x) => x * x }, { t: '2*x', f: (x) => 2 * x }, { t: '2*x + 1', f: (x) => 2 * x + 1 },
    { t: '10*x', f: (x) => 10 * x }, { t: 'x + 3', f: (x) => x + 3 }, { t: '3*x', f: (x) => 3 * x },
  ];
  E.push({
    id: 'l-compr', theme: ['listes', 'spe-listes'], notion: 'Listes en compréhension', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const F = rng.pick(FORMULES);
      if (niv === 1) {
        const a = rng.pick([0, 0, 1]), b = a + rng.int(3, 5);
        const rt = a === 0 ? 'range(' + b + ')' : 'range(' + a + ', ' + b + ')';
        const r = pyRange(a, b).map(F.f);
        return {
          consigne: 'Quelle est la valeur de l’expression suivante ?', code: '[ ' + F.t + ' for x in ' + rt + ' ]',
          choix: qcm({ texte: py(r) }, [
            { texte: py(pyRange(a, b + 1).map(F.f)), feedback: 'La borne ' + b + ' est exclue.' },
            { texte: py(pyRange(a + 1, b + 1).map(F.f)), feedback: 'x commence à ' + a + '.' },
            { texte: py(pyRange(a, b)), feedback: 'Chaque x est transformé par l’expression `' + F.t + '`.' },
            { texte: py(r.slice(1)), feedback: 'La première valeur de x est ' + a + '.' },
          ], rng),
          indice: 'Écris les valeurs de x, puis applique `' + F.t + '` à chacune.',
          explication: 'x prend les valeurs ' + pyRange(a, b).join(', ') + ' ; on obtient ' + py(r) + '.',
        };
      }
      if (niv === 2) {
        if (rng.chance(0.5)) {
          const t = rng.distincts(rng.int(5, 6), 1, 25), s = rng.int(6, 18);
          const op = rng.pick(['>', '<']);
          const ok = (x) => (op === '>' ? x > s : x < s);
          const r = t.filter(ok);
          return {
            consigne: 'Que vaut u à la fin de l’exécution ?', code: 't = ' + py(t) + '\nu = [ x for x in t if x ' + op + ' ' + s + ' ]',
            choix: qcm({ texte: py(r) }, [
              { texte: py(t.filter((x) => !ok(x))), feedback: 'On garde les éléments qui vérifient la condition `x ' + op + ' ' + s + '`.' },
              { texte: py(t), feedback: 'Le `if` filtre : certains éléments ne sont pas gardés.' },
              { texte: py(t.filter((x) => ok(x) || x === s).concat(r.length ? [] : [0])), feedback: 'Vérifie chaque élément un par un.' },
              { texte: py(r.map((x) => t.indexOf(x))), feedback: 'On garde les valeurs, pas les indices.' },
            ], rng),
            indice: 'Pour chaque élément de t, demande-toi : est-il ' + (op === '>' ? 'plus grand' : 'plus petit') + ' que ' + s + ' ?',
            explication: 'On garde, dans l’ordre, les éléments de t qui vérifient `x ' + op + ' ' + s + '` : ' + py(r) + '.',
          };
        }
        // question inverse : quelle instruction produit la liste ?
        const n = rng.int(4, 6);
        const cible = pyRange(n).map(F.f);
        const nomV = rng.pick(['tableau', 'L', 'res']);
        const expr = (m) => nomV + ' = [ ' + F.t + ' for x in range(' + m + ') ]';
        const leurres = [
          { texte: expr(n - 1), feedback: '`range(' + (n - 1) + ')` ne donne que ' + (n - 1) + ' valeurs.' },
          { texte: expr(n + 1), feedback: '`range(' + (n + 1) + ')` donne ' + (n + 1) + ' valeurs : une de trop.' },
          { texte: expr(cible[n - 1]), feedback: 'La borne de range indique le nombre de valeurs de x, pas la plus grande valeur obtenue.' },
          { texte: expr(cible[n - 1] + 1), feedback: 'On compte les valeurs de x : il en faut ' + n + '.' },
        ];
        return {
          consigne: 'Quelle instruction permet d’affecter la liste `' + py(cible) + '` à la variable ' + nomV + ' ?',
          choix: qcm({ texte: expr(n) }, leurres, rng),
          indice: 'Combien d’éléments la liste contient-elle ?',
          explication: 'La liste a ' + n + ' éléments, obtenus pour x = 0, 1, …, ' + (n - 1) + ' : il faut `range(' + n + ')`.',
        };
      }
      // niveau 3
      if (rng.chance(0.5)) {
        const mots = rng.shuffle(rng.pick(MOTS.slice(0, 3))).slice(0, 4);
        const r = mots.map((m) => m.length);
        return {
          consigne: 'Que vaut t à la fin de l’exécution ?', code: 'mots = ' + py(mots) + '\nt = [ len(m) for m in mots ]',
          choix: qcm({ texte: py(r) }, [
            { texte: String(mots.length), feedback: 'On applique `len` à chaque mot, pas à la liste entière.' },
            { texte: py(r.map((x) => x - 1)), feedback: '`len` compte tous les caractères.' },
            { texte: py(mots), feedback: 'Chaque mot est remplacé par sa longueur.' },
          ], rng),
          indice: 'm prend successivement chaque mot de la liste.',
          explication: 'Chaque mot est remplacé par son nombre de lettres : ' + py(r) + '.',
        };
      }
      const n = rng.int(3, 4), op = rng.pick(['>', '<', '!=']);
      const test = (a, b) => (op === '>' ? a > b : op === '<' ? a < b : a !== b);
      const r = [], tous = [];
      for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { tous.push(new Tuple([a, b])); if (test(a, b)) r.push(new Tuple([a, b])); }
      const inv = []; for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) if (test(a, b)) inv.push(new Tuple([a, b]));
      const large = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (test(a, b) || a === b) large.push(new Tuple([a, b]));
      return {
        consigne: 'Quelle est la valeur de l’expression suivante ?', code: '[ (a, b) for a in range(' + n + ') for b in range(' + n + ') if a ' + op + ' b ]',
        choix: qcm({ texte: py(r) }, [
          { texte: py(tous), feedback: 'Le `if` ne garde que les couples qui vérifient `a ' + op + ' b`.' },
          { texte: py(inv), feedback: 'La première boucle (sur a) est la boucle extérieure : les couples sont rangés par valeur de a.' },
          { texte: py(large), feedback: 'Les couples avec a = b ne vérifient pas la condition.' },
          { texte: py(r.map((t) => new Tuple([t.items[1], t.items[0]]))), feedback: 'Le couple s’écrit (a, b) : a d’abord.' },
        ], rng),
        indice: 'Pour a = 0, b prend toutes les valeurs ; puis a = 1, etc.',
        explication: 'On parcourt a puis b, et on garde les couples où `a ' + op + ' b` : ' + py(r) + '.',
      };
    },
  });

  // ---------- 6. Construire une liste avec append dans une boucle ----------
  E.push({
    id: 'l-append', theme: ['listes', 'spe-listes'], notion: 'Construire une liste avec append', niveaux: [1, 2, 3], types: ['qcm'],
    gen(rng, niv) {
      const F = rng.pick(FORMULES);
      const g = (x) => F.f(x);
      const t = F.t.replace(/x/g, 'i');
      let code, r, leurres, expl;
      if (niv === 1) {
        const n = rng.int(3, 5);
        code = 'L = []\nfor i in range(' + n + '):\n    L.append(' + t + ')';
        r = pyRange(n).map(g);
        leurres = [
          { texte: py(pyRange(1, n + 1).map(g)), feedback: '`range(' + n + ')` commence à 0.' },
          { texte: py(pyRange(n + 1).map(g)), feedback: 'i ne prend pas la valeur ' + n + '.' },
          { texte: py([g(n - 1)]), feedback: '`append` ajoute un élément à chaque tour : la liste grandit.' },
          { texte: py(pyRange(n)), feedback: 'On ajoute `' + t + '`, pas i.' },
        ];
        expl = 'i prend les valeurs 0 à ' + (n - 1) + ' ; on ajoute ' + t + ' à chaque tour : ' + py(r) + '.';
      } else if (niv === 2) {
        const n = rng.int(6, 10), k = rng.pick([2, 3]);
        code = 'L = []\nfor i in range(' + n + '):\n    if i % ' + k + ' == 0:\n        L.append(i)';
        r = pyRange(n).filter((i) => i % k === 0);
        leurres = [
          { texte: py(pyRange(n).filter((i) => i % k !== 0)), feedback: '`i % ' + k + ' == 0` est vrai quand i est un multiple de ' + k + '.' },
          { texte: py(pyRange(n + 1).filter((i) => i % k === 0)), feedback: 'i s’arrête à ' + (n - 1) + '.' },
          { texte: py(pyRange(1, n).filter((i) => i % k === 0)), feedback: '0 est un multiple de ' + k + ' : 0 % ' + k + ' vaut 0.' },
          { texte: py(pyRange(n).filter((i) => i % k === 0).map((i) => i / k)), feedback: 'On ajoute i lui-même.' },
        ];
        expl = 'On garde les multiples de ' + k + ' entre 0 et ' + (n - 1) + ' : ' + py(r) + '.';
      } else {
        const L0 = rng.distincts(5, 1, 20);
        code = 'L = ' + py(L0) + '\nres = []\nfor i in range(len(L) - 1):\n    res.append(L[i+1] - L[i])';
        r = pyRange(4).map((i) => L0[i + 1] - L0[i]);
        leurres = [
          { texte: py(pyRange(4).map((i) => L0[i] - L0[i + 1])), feedback: 'On calcule `L[i+1] - L[i]` : l’élément suivant moins l’élément courant.' },
          { texte: py(r.slice(0, 3)), feedback: '`range(len(L) - 1)` donne 4 valeurs : 0, 1, 2, 3.' },
          { texte: py(r.concat([L0[4]])), feedback: 'La boucle s’arrête à i = 3 : il n’y a que 4 écarts entre 5 nombres.' },
          { texte: py(pyRange(4).map((i) => L0[i + 1] + L0[i])), feedback: 'C’est une différence, pas une somme.' },
        ];
        expl = 'On calcule les écarts entre éléments voisins : ' + pyRange(4).map((i) => L0[i + 1] + ' − ' + L0[i]).join(', ') + '.';
      }
      return { consigne: 'Que vaut ' + (niv === 3 ? 'res' : 'L') + ' à la fin de l’exécution ?', code, choix: qcm({ texte: py(r) }, leurres, rng), indice: 'Fais un tableau : valeur de i, élément ajouté, liste obtenue.', explication: expl };
    },
  });

  // ---------- 7. Tuples et types ----------
  E.push({
    id: 'l-types', theme: 'listes', notion: 'Tuples et types', niveaux: [1, 2], types: ['qcm'],
    gen(rng, niv) {
      const forme = rng.pick(niv === 1 ? ['immuable', 'tupleindex', 'listechaine'] : ['typef', 'type2d', 'immuable', 'tupleindex']);
      if (forme === 'immuable') {
        const T = rng.distincts(3, 1, 9), v = rng.int(10, 20), k = rng.int(0, 2);
        const c = T.slice(); c[k] = v;
        return {
          consigne: 'On exécute le script suivant. Que se passe-t-il ?', code: 'T = ' + py(new Tuple(T)) + '\nT[' + k + '] = ' + v,
          choix: qcm({ texte: 'Python affiche une erreur', code: false }, [
            { texte: 'T vaut ' + py(new Tuple(c)), code: false, feedback: 'Un tuple est immuable : on ne peut pas modifier ses éléments.' },
            { texte: 'T vaut ' + py(c), code: false, feedback: 'Python ne transforme pas un tuple en liste.' },
            { texte: 'T vaut ' + py(new Tuple(T.concat([v]))), code: false, feedback: 'Un tuple ne peut pas être modifié, ni agrandi.' },
          ], rng),
          indice: 'Quelle est la différence entre un tuple et une liste ?',
          explication: 'Les tuples sont immuables : `T[' + k + '] = ' + v + '` provoque une erreur `TypeError`.',
        };
      }
      if (forme === 'tupleindex') {
        const T = rng.distincts(5, 1, 20), i = rng.int(1, 3), j = (i + rng.int(1, 4)) % 5;
        const op = rng.pick(['+', '-']);
        const r = op === '+' ? T[i] + T[j] : T[i] - T[j];
        const f = (a, b) => (op === '+' ? a + b : a - b);
        return {
          consigne: 'Quelle est la valeur de r à la fin de l’exécution ?', code: 'T = ' + py(new Tuple(T)) + '\nr = T[' + i + '] ' + op + ' T[' + j + ']',
          choix: qcm({ texte: String(r) }, [
            { texte: String(f(T[i - 1], T[j > 0 ? j - 1 : 4])), feedback: 'Les indices commencent à 0, pour un tuple comme pour une liste.' },
            { texte: String(f(T[i + 1], T[j < 4 ? j + 1 : 0])), feedback: 'Compte les indices à partir de 0.' },
            { texte: String(f(i, j)), feedback: 'On utilise les valeurs stockées, pas les indices.' },
            { texte: 'une erreur', code: false, feedback: 'On peut lire les éléments d’un tuple ; on ne peut juste pas les modifier.' },
          ], rng),
          indice: 'Repère T[' + i + '] et T[' + j + '].',
          explication: 'T[' + i + '] = ' + T[i] + ' et T[' + j + '] = ' + T[j] + ', donc r = ' + r + '.',
        };
      }
      if (forme === 'listechaine') {
        const m = rng.pick(['NSI', 'Python', 'code', 'abc']);
        return {
          consigne: 'Quelle est la valeur de l’expression `list("' + m + '")` ?',
          choix: qcm({ texte: py(m.split('')) }, [
            { texte: py([m]), feedback: '`list` transforme chaque caractère de la chaîne en un élément.' },
            { texte: py(new Tuple(m.split(''))), feedback: '`list` renvoie une liste (crochets), pas un tuple.' },
            { texte: 'une erreur', code: false, feedback: 'Une chaîne est une séquence : on peut la convertir en liste.' },
          ], rng),
          indice: 'Une chaîne de caractères est une séquence de caractères.',
          explication: 'On obtient la liste des caractères : ' + py(m.split('')) + '.',
        };
      }
      if (forme === 'typef') {
        const nf = rng.pick(['f', 'g', 'calcul']);
        return {
          consigne: 'Quel est le type de l’expression `' + nf + '(4)` ?', code: 'def ' + nf + '(x):\n    return (x, x**2)',
          choix: qcm({ texte: 'un tuple', code: false }, [
            { texte: 'une liste', code: false, feedback: 'Les parenthèses avec des virgules créent un tuple.' },
            { texte: 'un entier', code: false, feedback: 'La fonction renvoie deux valeurs regroupées.' },
            { texte: 'un flottant', code: false, feedback: 'La fonction renvoie deux valeurs regroupées.' },
          ], rng),
          explication: '`(x, x**2)` est un tuple : ' + nf + '(4) vaut (4, 16).',
        };
      }
      const jours = rng.shuffle(MOTS[0]).slice(0, 3);
      const L = jours.map((j) => [j, rng.int(5, 25), rng.int(50, 99) / 100]);
      const i = rng.int(0, 2), j = rng.int(0, 2);
      const types = ['chaîne de caractères', 'nombre entier', 'nombre flottant'];
      return {
        consigne: 'Quel est le type de la variable a définie par `a = L[' + i + '][' + j + ']` ?',
        code: 'L = [ ' + L.map((l) => py(l)).join(',\n      ') + ' ]',
        choix: qcm({ texte: types[j], code: false }, types.filter((_, k) => k !== j).map((t) => ({ texte: t, code: false, feedback: '`L[' + i + ']` est une ligne ; son élément d’indice ' + j + ' est ' + py(L[i][j]) + '.' })).concat([{ texte: 'liste', code: false, feedback: '`L[' + i + ']` est une liste, mais `L[' + i + '][' + j + ']` est un de ses éléments.' }]), rng),
        explication: '`L[' + i + '][' + j + ']` vaut ' + py(L[i][j]) + ' : c’est un(e) ' + types[j] + '.',
      };
    },
  });

  // ---------- 8. Compléter : accès par indice ----------
  E.push({
    id: 'l-trous-index', theme: 'listes', notion: 'Indices et tranches', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      const n = rng.int(6, 7);
      const L = rng.distincts(n, 1, 60);
      if (niv <= 2) {
        const k = rng.int(1, n - 1);
        const trous = [{ attendu: [String(k), String(k - n)], leurres: [String(k + 1), String(k - 1)], erreurs: { [String(k + 1)]: 'Les indices commencent à 0 : ' + L[k] + ' est à l’indice ' + k + '.' }, aide: '' }];
        return {
          consigne: niv === 1 ? 'Complète pour que x vaille ' + L[k] + '.' : 'Complète avec un indice NÉGATIF pour que x vaille ' + L[k] + '.',
          code: 'L = ' + py(L) + '\nx = L[⟦0⟧]',
          trous: niv === 2 ? [{ attendu: [String(k - n)], leurres: [String(k), String(k - n - 1), String(-k)], erreurs: { [String(k)]: 'C’est juste, mais on demande un indice négatif : ' + (k - n) + '.', [String(-k)]: 'L’indice -1 désigne le dernier élément : ' + L[k] + ' est à l’indice ' + (k - n) + '.' }, aide: '' }] : trous,
          indice: niv === 1 ? 'Le premier élément a l’indice 0.' : 'L’indice -1 désigne le dernier élément, -2 l’avant-dernier…',
          explication: L[k] + ' est à l’indice ' + k + ', ou ' + (k - n) + ' en partant de la fin.',
        };
      }
      const i = rng.int(1, 3), j = rng.int(i + 2, n);
      const cible = L.slice(i, j);
      const verifier = (rep) => {
        const nums = rep.map((s) => (String(s).trim() === '' ? undefined : /^-?\d+$/.test(String(s).trim()) ? parseInt(s, 10) : NaN));
        if (nums.some((x) => Number.isNaN(x))) return null;
        const a = nums[0] === undefined ? 0 : nums[0] < 0 ? n + nums[0] : nums[0];
        const b = nums[1] === undefined ? n : nums[1] < 0 ? n + nums[1] : nums[1];
        return py(L.slice(a, b)) === py(cible) ? [true, true] : null;
      };
      return {
        consigne: 'Complète pour que M vaille ' + py(cible) + '.',
        code: 'L = ' + py(L) + '\nM = L[⟦0⟧:⟦1⟧]',
        trous: [
          { attendu: [String(i)], leurres: [String(i + 1), String(i - 1)], erreurs: {}, aide: '' },
          { attendu: [String(j)], leurres: [String(j - 1), String(j + 1)], erreurs: { [String(j - 1)]: 'L’indice de fin est exclu : il faut aller un cran plus loin.' }, aide: '' },
        ],
        verifier,
        indice: 'Dans `L[debut:fin]`, l’indice fin est exclu.',
        explication: 'Une solution : `L[' + i + ':' + j + ']` (indices ' + i + ' à ' + (j - 1) + ').',
      };
    },
  });

  // ---------- 9. Compléter un parcours de liste ----------
  E.push({
    id: 'l-trous-parcours', theme: 'listes', notion: 'Parcourir une liste', niveaux: [1, 2, 3], types: ['trous'],
    gen(rng, niv) {
      const variante = rng.pick(['somme', 'compter', 'filtrer', 'indicemax', 'doubler']);
      let modele, cases, consigne, expl;
      const lenL = { val: 'len(L)', leurres: ['len(L) - 1', 'L'], erreurs: { 'len(L)-1': '`range(len(L) - 1)` oublie le dernier élément.', 'L': '`range` attend un nombre : on écrit `range(len(L))`.' } };
      if (variante === 'somme') {
        consigne = 'Complète la fonction pour qu’elle renvoie la somme des éléments de L.';
        modele = 'def somme(L):\n    s = {{init}}\n    for i in range({{lenL}}):\n        s = s + {{elt}}\n    return {{ret}}';
        cases = { init: { val: '0', leurres: ['1'] }, lenL, elt: { val: 'L[i]', leurres: ['i', 'L'], erreurs: { 'i': 'i est l’indice ; la valeur est `L[i]`.' } }, ret: { val: 's', leurres: ['L[i]'] } };
        expl = 'On parcourt les indices de 0 à len(L) − 1 et on ajoute `L[i]` à s.';
      } else if (variante === 'compter') {
        const s = rng.int(5, 15);
        consigne = 'Complète la fonction pour qu’elle renvoie le nombre d’éléments de L strictement supérieurs à ' + s + '.';
        modele = 'def compte(L):\n    c = {{init}}\n    for x in {{seq}}:\n        if x {{op}} ' + s + ':\n            c = {{maj}}\n    return c';
        cases = { init: { val: '0', leurres: ['1'] }, seq: { val: 'L', leurres: ['len(L)', 'range(L)'], erreurs: { 'len(L)': '`for x in L` parcourt directement les valeurs de L.' } }, op: { val: '>', leurres: ['>=', '<'], erreurs: { '>=': 'Strictement supérieur : `>`.' } }, maj: { val: 'c + 1', alt: ['1 + c'], leurres: ['c + x', 'x'], erreurs: { 'c+x': 'On compte : c augmente de 1.' } } };
        expl = '`for x in L` donne directement chaque valeur ; on augmente c de 1 quand x > ' + s + '.';
      } else if (variante === 'filtrer') {
        consigne = 'Complète la fonction pour qu’elle renvoie la liste des éléments pairs de L.';
        modele = 'def pairs(L):\n    res = {{init}}\n    for x in L:\n        if x {{op}} 2 == 0:\n            res.{{meth}}(x)\n    return {{ret}}';
        cases = { init: { val: '[]', leurres: ['0', '()'], erreurs: { '0': 'res doit être une liste : on part de la liste vide `[]`.' } }, op: { val: '%', leurres: ['//', '/'] }, meth: { val: 'append', leurres: ['pop', 'remove'] }, ret: { val: 'res', leurres: ['L', 'x'] } };
        expl = 'On part d’une liste vide et on ajoute avec `append` chaque x dont le reste par 2 vaut 0.';
      } else if (variante === 'indicemax') {
        consigne = 'Complète la fonction pour qu’elle renvoie l’indice du plus grand élément de L.';
        modele = 'def indice_max(L):\n    k = {{init}}\n    for i in range({{debut}}, len(L)):\n        if L[i] > {{comp}}:\n            k = {{maj}}\n    return k';
        cases = { init: { val: '0', leurres: ['L[0]'], erreurs: { 'L[0]': 'k est un indice : on part de l’indice 0.' } }, debut: { val: '1', alt: ['0'], leurres: ['2'] }, comp: { val: 'L[k]', leurres: ['k', 'L[i-1]'], erreurs: { 'k': 'On compare des valeurs : `L[i] > L[k]`.', 'L[i-1]': 'On compare au plus grand trouvé jusqu’ici, `L[k]`, pas au voisin.' } }, maj: { val: 'i', leurres: ['L[i]', 'k + 1'], erreurs: { 'L[i]': 'On garde l’indice i, pas la valeur.' } } };
        expl = 'k mémorise l’indice du plus grand élément rencontré ; on compare `L[i]` à `L[k]`.';
      } else {
        const p = rng.pick([2, 3, 10]);
        consigne = 'Complète la fonction pour qu’elle multiplie par ' + p + ' chaque élément de L (la liste est modifiée, rien n’est renvoyé).';
        modele = 'def multiplier(L):\n    for i in range({{lenL}}):\n        {{cible}} = {{expr}}';
        cases = { lenL, cible: { val: 'L[i]', leurres: ['i', 'x'], erreurs: { 'i': 'Changer i ne modifie pas la liste : il faut `L[i] = …`.' } }, expr: { val: 'L[i] * ' + p, alt: [p + ' * L[i]'], leurres: ['i * ' + p, 'L * ' + p], erreurs: { ['i*' + p]: 'On multiplie la valeur `L[i]`, pas l’indice.' } } };
        expl = 'On parcourt les indices et on remplace chaque `L[i]` par `L[i] * ' + p + '` : la liste est modifiée en place.';
      }
      const noms = Object.keys(cases);
      const nb = niv === 1 ? 1 : niv === 2 ? 2 : Math.min(4, noms.length);
      const t = trouer(modele, cases, noms, rng, nb);
      return { consigne, code: t.code, trous: t.trous, indice: '`for i in range(len(L))` parcourt les indices ; `for x in L` parcourt directement les valeurs.', explication: expl };
    },
  });

  // ---------- 10. Compléter : parcours d’une liste de listes ----------
  E.push({
    id: 'l-trous-2d', theme: 'listes', notion: 'Listes de listes', niveaux: [2, 3], types: ['trous'],
    gen(rng, niv) {
      const quoi = rng.pick(['max', 'somme']);
      const modele = quoi === 'max'
        ? 'def maximum(tab):\n    m = {{init}}\n    for i in range({{lignes}}):\n        for j in range({{cols}}):\n            if tab[i][j] > m:\n                m = {{maj}}\n    return m'
        : 'def somme(tab):\n    s = {{init}}\n    for i in range({{lignes}}):\n        for j in range({{cols}}):\n            s = s + {{maj}}\n    return s';
      const cases = {
        init: quoi === 'max' ? { val: 'tab[0][0]', leurres: ['0', 'tab[0]'], erreurs: { '0': 'Si toutes les valeurs sont négatives, le maximum serait faux. On part du premier élément `tab[0][0]`.', 'tab[0]': '`tab[0]` est une ligne entière (une liste).' } } : { val: '0', leurres: ['tab[0][0]'] },
        lignes: { val: 'len(tab)', leurres: ['len(tab[i])', 'len(tab[0])'], erreurs: { 'len(tab[0])': '`len(tab[0])` est le nombre de colonnes ; le nombre de lignes est `len(tab)`.' } },
        cols: { val: 'len(tab[i])', alt: ['len(tab[0])'], leurres: ['len(tab)', 'len(tab[j])'], erreurs: { 'len(tab)': '`len(tab)` est le nombre de lignes ; une ligne contient `len(tab[i])` éléments.' } },
        maj: { val: 'tab[i][j]', leurres: ['tab[j][i]', 'tab[i]'], erreurs: { 'tab[j][i]': 'Le premier indice est la ligne (i), le second la colonne (j).' } },
      };
      const t = trouer(modele, cases, Object.keys(cases), rng, niv === 2 ? 2 : 4);
      return {
        consigne: quoi === 'max' ? 'Complète la fonction pour qu’elle renvoie la plus grande valeur du tableau tab (liste de listes).' : 'Complète la fonction pour qu’elle renvoie la somme de toutes les valeurs du tableau tab (liste de listes).',
        code: t.code, trous: t.trous,
        indice: 'i parcourt les lignes, j parcourt les colonnes de la ligne i.',
        explication: '`len(tab)` donne le nombre de lignes, `len(tab[i])` le nombre d’éléments de la ligne i, et `tab[i][j]` l’élément ligne i, colonne j.',
      };
    },
  });
})();
