// Problèmes de Parsons : remettre dans l'ordre les lignes d'un programme du cours.
// Chaque ligne : [indentation (en niveaux, 1 = corps de la fonction), texte, groupe facultatif].
// Les lignes d'un même groupe, consécutives, peuvent être échangées sans que le programme change.
// « autres » : d'autres ordres justes, donnés par les numéros des lignes (0 = première ligne).
// Niveau 1 : indentation donnée. Niveau 2 : + une ligne piège. Niveau 3 : indentation à placer soi-même + une ligne piège.
(function () {
  const E = globalThis.EXOS;

  const PROGS = {
    boucles: [
      { consigne: 'renvoie la somme des entiers de 1 à n', entete: 'def somme(n):',
        lignes: [[1, 's = 0'], [1, 'for i in range(1, n + 1):'], [2, 's = s + i'], [1, 'return s']],
        leurres: [[1, 'for i in range(1, n):', '`range(1, n)` s’arrête à n − 1 : n ne serait pas ajouté.'], [2, 'return s', 'Un `return` dans la boucle arrête la fonction dès le premier tour.']],
        expl: 'On initialise s à 0 avant la boucle, on ajoute i à chaque tour, et on renvoie s après la boucle.' },
      { consigne: 'affiche n, n − 1, …, 1 (compte à rebours)', entete: 'def compte_a_rebours(n):',
        lignes: [[1, 'while n > 0:'], [2, 'print(n)'], [2, 'n = n - 1']],
        leurres: [[1, 'while n >= 0:', 'Avec `n >= 0`, le programme afficherait aussi 0.'], [2, 'n = n + 1', 'n augmenterait sans fin : la boucle ne s’arrêterait jamais.']],
        expl: 'On affiche n tant qu’il est strictement positif, puis on le diminue de 1 : sans cette ligne, la boucle serait infinie. L’ordre compte : on affiche avant de diminuer.' },
      { consigne: 'renvoie le produit 1 × 2 × … × n', entete: 'def factorielle(n):',
        lignes: [[1, 'p = 1'], [1, 'for i in range(1, n + 1):'], [2, 'p = p * i'], [1, 'return p']],
        leurres: [[1, 'p = 0', 'Si p vaut 0 au départ, le produit reste 0.'], [1, 'for i in range(n):', 'Avec `range(n)`, i vaut 0 au premier tour et p devient 0.']],
        expl: 'Pour un produit, on part de 1 et on multiplie par chaque i de 1 à n.' },
      { consigne: 'renvoie le plus petit entier n tel que 2**n > N', entete: 'def plus_petite_puissance(N):',
        lignes: [[1, 'n = 0'], [1, 'while 2**n <= N:'], [2, 'n = n + 1'], [1, 'return n']],
        leurres: [[1, 'while 2**n > N:', 'La boucle doit continuer tant que l’on n’a PAS dépassé N.'], [2, 'return n', 'Le `return` doit être après la boucle.']],
        expl: 'On augmente n tant que 2**n ne dépasse pas N ; à la sortie de la boucle, 2**n > N pour la première fois.' },
    ],
    listes: [
      { consigne: 'renvoie la somme des éléments de L', entete: 'def somme(L):',
        lignes: [[1, 's = 0'], [1, 'for i in range(len(L)):'], [2, 's = s + L[i]'], [1, 'return s']],
        leurres: [[2, 's = s + i', 'i est l’indice ; la valeur est `L[i]`.'], [1, 'for i in range(len(L) - 1):', 'Le dernier élément serait oublié.']],
        expl: 'On parcourt tous les indices de L et on ajoute `L[i]` à s.' },
      { consigne: 'renvoie la liste des éléments pairs de L', entete: 'def pairs(L):',
        lignes: [[1, 'res = []'], [1, 'for x in L:'], [2, 'if x % 2 == 0:'], [3, 'res.append(x)'], [1, 'return res']],
        leurres: [[1, 'res = 0', 'res doit être une liste : on part de la liste vide `[]`.'], [2, 'if x // 2 == 0:', 'La parité se teste avec le reste : `x % 2 == 0`.']],
        expl: 'On part d’une liste vide et on y ajoute chaque élément pair avec `append`.' },
      { consigne: 'renvoie le nombre d’éléments de L strictement supérieurs à s', entete: 'def compte(L, s):',
        lignes: [[1, 'c = 0'], [1, 'for x in L:'], [2, 'if x > s:'], [3, 'c = c + 1'], [1, 'return c']],
        leurres: [[3, 'c = c + x', 'On compte : c augmente de 1.'], [2, 'if x >= s:', 'Strictement supérieur : `>`.']],
        expl: 'Le compteur c part de 0 et augmente de 1 pour chaque élément supérieur à s.' },
      { consigne: 'renvoie l’indice du plus grand élément de L', entete: 'def indice_max(L):',
        lignes: [[1, 'k = 0'], [1, 'for i in range(1, len(L)):'], [2, 'if L[i] > L[k]:'], [3, 'k = i'], [1, 'return k']],
        leurres: [[3, 'k = L[i]', 'k est un indice : on garde i, pas la valeur.'], [2, 'if L[i] > k:', 'On compare deux valeurs : `L[i] > L[k]`.']],
        expl: 'k mémorise l’indice du plus grand élément rencontré ; on le met à jour quand `L[i] > L[k]`.' },
      { consigne: 'renvoie la plus grande valeur du tableau tab (liste de listes)', entete: 'def maximum(tab):',
        lignes: [[1, 'm = tab[0][0]'], [1, 'for i in range(len(tab)):'], [2, 'for j in range(len(tab[i])):'], [3, 'if tab[i][j] > m:'], [4, 'm = tab[i][j]'], [1, 'return m']],
        leurres: [[1, 'm = 0', 'Avec des valeurs toutes négatives, le résultat serait faux.'], [2, 'for j in range(len(tab)):', '`len(tab)` est le nombre de lignes, pas de colonnes.']],
        expl: 'Deux boucles imbriquées : i parcourt les lignes, j les colonnes de la ligne i.' },
    ],
    parcours: [
      { consigne: 'renvoie la plus petite valeur de T', entete: 'def minimum(T):',
        lignes: [[1, 'mini = T[0]'], [1, 'for i in range(1, len(T)):'], [2, 'if T[i] < mini:'], [3, 'mini = T[i]'], [1, 'return mini']],
        leurres: [[1, 'mini = 0', 'Si toutes les valeurs sont positives, mini resterait à 0.'], [2, 'return mini', 'Le `return` doit être après la boucle.']],
        expl: 'On part du premier élément et on garde à chaque tour la plus petite valeur rencontrée.' },
      { consigne: 'renvoie la moyenne des valeurs de T', entete: 'def moyenne(T):',
        lignes: [[1, 'somme = 0'], [1, 'for i in range(len(T)):'], [2, 'somme = somme + T[i]'], [1, 'return somme / len(T)']],
        leurres: [[2, 'return somme / len(T)', 'Dans la boucle, la fonction s’arrêterait au premier tour.'], [1, 'return somme // len(T)', '`//` est la division entière : la moyenne serait arrondie.']],
        expl: 'On additionne toutes les valeurs, puis on divise par leur nombre, une fois la boucle terminée.' },
      { consigne: 'renvoie l’indice de val dans L, ou -1 si val est absente', entete: 'def recherche(L, val):',
        lignes: [[1, 'for i in range(len(L)):'], [2, 'if L[i] == val:'], [3, 'return i'], [1, 'return -1']],
        leurres: [[2, 'return -1', 'Dans la boucle, `return -1` arrêterait la recherche dès le premier élément différent de val.'], [3, 'return L[i]', 'On veut l’indice i, pas la valeur.']],
        expl: 'On renvoie i dès qu’on trouve val. `return -1` est après la boucle : on n’y arrive que si on a tout parcouru sans trouver.' },
      { consigne: 'renvoie le nombre de fois où val apparaît dans T', entete: 'def nb_occurrences(T, val):',
        lignes: [[1, 'c = 0'], [1, 'for i in range(len(T)):'], [2, 'if T[i] == val:'], [3, 'c = c + 1'], [1, 'return c']],
        leurres: [[2, 'if i == val:', 'On compare la valeur `T[i]` à val, pas l’indice.'], [2, 'return c', 'Le `return` doit être après la boucle.']],
        expl: 'Le compteur c augmente de 1 chaque fois que `T[i] == val`.' },
      { consigne: 'renvoie True si T est triée par ordre croissant, False sinon', entete: 'def est_triee(T):',
        lignes: [[1, 'for i in range(1, len(T)):'], [2, 'if T[i] < T[i-1]:'], [3, 'return False'], [1, 'return True']],
        leurres: [[2, 'return True', 'Dans la boucle, la fonction s’arrêterait après la première comparaison.'], [1, 'for i in range(len(T)):', 'Pour i = 0, on comparerait T[0] à T[-1], le dernier élément.']],
        expl: 'Dès que deux voisins sont mal rangés, on renvoie False. On ne renvoie True qu’après avoir tout vérifié.' },
    ],
    tris: [
      { consigne: 'échange les éléments d’indices a et b de la liste L', entete: 'def echange(L, a, b):',
        lignes: [[1, 'temp = L[a]'], [1, 'L[a] = L[b]'], [1, 'L[b] = temp']],
        leurres: [[1, 'L[b] = L[a]', 'L[a] a déjà été remplacé : son ancienne valeur est dans temp.'], [1, 'temp = L[b]', 'On sauvegarde la valeur qui va être écrasée en premier : L[a].']],
        expl: 'On sauvegarde L[a] dans temp avant de l’écraser, puis on met temp dans L[b].' },
      { consigne: 'trie la liste L par sélection', entete: 'def tri_selection(L):',
        lignes: [[1, 'for i in range(len(L) - 1):'], [2, 'indice_mini = i'], [2, 'for j in range(i + 1, len(L)):'], [3, 'if L[j] < L[indice_mini]:'], [4, 'indice_mini = j'], [2, 'L[i], L[indice_mini] = L[indice_mini], L[i]']],
        leurres: [[3, 'if L[j] < L[i]:', 'C’est le bug classique : on compare au plus petit élément trouvé, `L[indice_mini]`.'], [3, 'L[i], L[indice_mini] = L[indice_mini], L[i]', 'L’échange se fait une seule fois par passage, après la boucle sur j.']],
        expl: 'Pour chaque i, on cherche l’indice du minimum entre i et la fin (boucle sur j), puis on fait UN échange avec L[i].' },
      { consigne: 'trie la liste L par insertion', entete: 'def tri_insertion(L):',
        lignes: [[1, 'for i in range(1, len(L)):'], [2, 'tmp = L[i]', 1], [2, 'j = i', 1], [2, 'while j > 0 and L[j-1] > tmp:'], [3, 'L[j] = L[j-1]'], [3, 'j = j - 1'], [2, 'L[j] = tmp']],
        leurres: [[2, 'L[i] = tmp', 'L’élément est inséré dans le trou d’indice j, pas en i.'], [2, 'while j > 0 and L[j-1] < tmp:', 'On décale les éléments PLUS GRANDS que tmp.']],
        expl: 'On sauvegarde L[i], on décale vers la droite les éléments plus grands, puis on place tmp dans le trou d’indice j.' },
      { consigne: 'insère x à sa place dans la liste L, déjà triée', entete: 'def inserer(L, x):',
        lignes: [[1, 'L.append(x)'], [1, 'j = len(L) - 1'], [1, 'while j > 0 and L[j-1] > x:'], [2, 'L[j] = L[j-1]'], [2, 'j = j - 1'], [1, 'L[j] = x']],
        leurres: [[1, 'j = len(L)', 'Le dernier indice est len(L) − 1.'], [1, 'while L[j-1] > x:', 'Sans `j > 0`, on lirait L[-1] quand x est le plus petit.']],
        expl: 'On ajoute x à la fin, puis on le fait « descendre » en décalant les éléments plus grands, comme dans le tri par insertion.' },
    ],
    dicho: [
      { consigne: 'renvoie l’indice de val dans la liste triée L (ou -1), par dichotomie', entete: 'def recherche_dichotomique(L, val):',
        lignes: [[1, 'debut = 0', 1], [1, 'fin = len(L) - 1', 1], [1, 'while debut <= fin:'], [2, 'milieu = (debut + fin) // 2'], [2, 'if L[milieu] == val:'], [3, 'return milieu'], [2, 'elif val < L[milieu]:'], [3, 'fin = milieu - 1'], [2, 'else:'], [3, 'debut = milieu + 1'], [1, 'return -1']],
        leurres: [[3, 'fin = milieu', 'Le milieu a déjà été testé : on l’exclut avec `milieu - 1`, sinon la boucle peut ne jamais s’arrêter.'], [1, 'while debut < fin:', 'Quand debut == fin, il reste un élément à tester.']],
        expl: 'On teste l’élément du milieu, puis on ne garde que la moitié qui peut contenir val. On renvoie -1 quand la zone de recherche est vide.' },
      { consigne: 'rend la monnaie avec l’algorithme glouton (pieces est triée par ordre décroissant)', entete: 'def rendu_monnaie(pieces, montant):',
        lignes: [[1, 'res = []'], [1, 'for p in pieces:'], [2, 'while montant >= p:'], [3, 'res.append(p)', 1], [3, 'montant = montant - p', 1], [1, 'return res']],
        leurres: [[2, 'if montant >= p:', 'Avec `if`, on ne rendrait chaque pièce qu’une seule fois.'], [2, 'while montant > p:', 'Si le montant restant est égal à p, on peut encore rendre p.']],
        expl: 'Pour chaque pièce, de la plus grande à la plus petite, on la rend tant qu’elle ne dépasse pas le montant restant.' },
    ],
  };

  function ajouterParsons(id, theme, progs) {
    E.push({
      id, theme, notion: 'Remettre un programme dans l’ordre', niveaux: [1, 2, 3], types: ['parsons'],
      gen(rng, niv) {
        const P = rng.pick(progs);
        const lignes = P.lignes.map(([n, t, g]) => ({ t, n, g: g || 0 }));
        let leurres = [];
        if (niv >= 2) {
          // niveau 3 : l’indentation n’est pas donnée, donc un leurre identique au texte d’une bonne ligne n’aurait pas de sens
          const possibles = P.leurres.filter(([n, t]) => niv < 3 || !lignes.some((l) => l.t === t));
          leurres = rng.shuffle(possibles).slice(0, 1).map(([n, t, fb]) => ({ t, n, fb }));
        }
        const quoi = P.entete ? 'pour que la fonction ' + P.consigne : 'pour que le programme ' + P.consigne;
        return {
          consigne: 'Remets les lignes dans l’ordre ' + quoi + '.' + (leurres.length ? ' Attention : une ligne est en trop.' : '') + (niv === 3 ? ' C’est à toi de régler l’indentation.' : ''),
          entete: P.entete || '', base: P.entete ? 1 : 0, lignes, leurres, indentLibre: niv === 3,
          autres: P.autres || [],
          indice: 'Commence par les initialisations, puis la boucle ou le test, et termine par ce qui se fait après.',
          explication: P.expl,
        };
      },
    });
  }
  globalThis.ajouterParsons = ajouterParsons;
  for (const theme of Object.keys(PROGS)) ajouterParsons('p-' + theme, theme === 'boucles' ? ['boucles', 'snt-boucles'] : theme, PROGS[theme]);

  // ---------- Seconde SNT ----------
  ajouterParsons('p-snt-var', ['snt-var', 'st2s-bases'], [
    { consigne: 'échange les valeurs de a et b', lignes: [[0, 'a = 5', 1], [0, 'b = 8', 1], [0, 'temp = a'], [0, 'a = b'], [0, 'b = temp']],
      autres: [[0, 2, 1, 3, 4]],
      leurres: [[0, 'b = a', 'a a déjà été remplacé par b : son ancienne valeur est dans temp.'], [0, 'temp = b', 'On sauvegarde d’abord la valeur qui va être écrasée : a.']],
      expl: 'On sauvegarde a dans temp avant de l’écraser, puis on met temp dans b.' },
    { consigne: 'calcule la moyenne de trois notes et l’affiche', lignes: [[0, 'n1 = 12', 1], [0, 'n2 = 15', 1], [0, 'n3 = 9', 1], [0, 'moy = (n1 + n2 + n3) / 3'], [0, 'print(moy)']],
      leurres: [[0, 'moy = n1 + n2 + n3 / 3', 'Sans parenthèses, seule n3 est divisée par 3.']],
      expl: 'Les variables doivent être définies avant d’être utilisées, et le calcul fait avant l’affichage.' },
    { consigne: 'convertit une durée en heures et minutes', lignes: [[0, 'duree = 135'], [0, 'h = duree // 60', 1], [0, 'm = duree % 60', 1], [0, 'print(h, "h", m, "min")']],
      leurres: [[0, 'h = duree / 60', '`/` donne un nombre décimal ; il faut la division entière `//`.']],
      expl: 'Quotient et reste de la division par 60, puis affichage.' },
  ]);
  ajouterParsons('p-snt-cond', ['snt-cond', 'st2s-bases'], [
    { consigne: 'renvoie l’état de l’eau à la température t', entete: 'def etat(t):',
      lignes: [[1, 'if t <= 0:'], [2, 'return "glace"'], [1, 'elif t < 100:'], [2, 'return "liquide"'], [1, 'else:'], [2, 'return "vapeur"']],
      leurres: [[1, 'else t < 100:', '`else` ne prend pas de condition : il faut `elif`.']],
      expl: 'On teste les cas dans l’ordre : if, puis elif, puis else.' },
    { consigne: 'renvoie le tarif selon l’âge (6 € avant 18 ans, 10 € sinon)', entete: 'def tarif(age):',
      lignes: [[1, 'if age < 18:'], [2, 'prix = 6'], [1, 'else:'], [2, 'prix = 10'], [1, 'return prix']],
      leurres: [[2, 'return prix', 'Placé dans le else, le return ne serait pas atteint pour les moins de 18 ans.'], [1, 'if age > 18:', 'Un jeune de 17 ans doit payer 6 € : la condition est `age < 18`.']],
      expl: 'Le return est en dehors du if / else : il est exécuté dans les deux cas.' },
    { consigne: 'renvoie "pair" ou "impair"', entete: 'def parite(n):',
      lignes: [[1, 'if n % 2 == 0:'], [2, 'return "pair"'], [1, 'else:'], [2, 'return "impair"']],
      leurres: [[1, 'if n % 2 = 0:', 'Pour comparer, on écrit `==`.']],
      expl: 'n est pair quand le reste de sa division par 2 vaut 0.' },
  ]);
  ajouterParsons('p-snt-fonctions', ['snt-fonctions', 'st2s-bases'], [
    { consigne: 'renvoie le plus grand des deux nombres', entete: 'def maximum(a, b):',
      lignes: [[1, 'if a > b:'], [2, 'return a'], [1, 'else:'], [2, 'return b']],
      leurres: [[2, 'print(a)', '`print` affiche mais ne renvoie rien.']],
      expl: 'Si a est plus grand, on renvoie a ; sinon b.' },
    { consigne: 'renvoie le prix TTC (TVA de 20 %)', entete: 'def prix_ttc(ht):',
      lignes: [[1, 'tva = ht * 20 / 100'], [1, 'ttc = ht + tva'], [1, 'return ttc']],
      leurres: [[1, 'print(ttc)', 'La fonction doit renvoyer le résultat avec `return`.']],
      expl: 'On calcule la TVA, puis le prix TTC, puis on le renvoie.' },
    { consigne: 'renvoie la moyenne de trois nombres', entete: 'def moyenne(a, b, c):',
      lignes: [[1, 's = a + b + c'], [1, 'm = s / 3'], [1, 'return m']],
      leurres: [[1, 'return s', 'Il faut renvoyer la moyenne m, pas la somme.']],
      expl: 'Somme, division par 3, puis return.' },
  ]);

  // ---------- Première spécialité ----------
  ajouterParsons('p-spe-suites', 'spe-suites', [
    { consigne: 'renvoie u(n) pour u(0) = 5 et u(n+1) = 3u(n) − 2', entete: 'def u(n):',
      lignes: [[1, 'u = 5'], [1, 'for i in range(n):'], [2, 'u = 3 * u - 2'], [1, 'return u']],
      leurres: [[1, 'for i in range(n + 1):', 'On applique la relation n fois pour obtenir u(n).'], [2, 'return u', 'Dans la boucle, la fonction s’arrêterait au premier tour.']],
      expl: 'On part de u(0), on applique n fois la relation de récurrence, puis on renvoie u.' },
    { consigne: 'renvoie la liste des termes u(0), …, u(n) pour u(n+1) = u(n) + 4 et u(0) = 1', entete: 'def termes(n):',
      lignes: [[1, 'L = [1]'], [1, 'for i in range(n):'], [2, 'L.append(L[-1] + 4)'], [1, 'return L']],
      leurres: [[1, 'L = []', 'La liste doit contenir le premier terme : L[-1] n’existerait pas.']],
      expl: 'On part de [u(0)] et on ajoute à chaque tour le dernier terme + 4.' },
  ]);
  ajouterParsons('p-spe-seuil', 'spe-seuil', [
    { consigne: 'renvoie le premier rang n tel que u(n) > S, avec u(0) = 2 et u(n+1) = 1,2 u(n)', entete: 'def seuil(S):',
      lignes: [[1, 'u = 2', 1], [1, 'n = 0', 1], [1, 'while u <= S:'], [2, 'u = 1.2 * u', 2], [2, 'n = n + 1', 2], [1, 'return n']],
      leurres: [[1, 'while u > S:', 'On continue tant que le seuil n’est PAS dépassé.'], [2, 'return n', 'Le return doit être après la boucle.']],
      expl: 'Tant que u ≤ S, on calcule le terme suivant et on augmente n.' },
    { consigne: 'renvoie la somme u(0) + u(1) + … + u(n−1), avec u(0) = 1 et u(k+1) = 2u(k)', entete: 'def somme(n):',
      lignes: [[1, 's = 0', 1], [1, 'u = 1', 1], [1, 'for k in range(n):'], [2, 's = s + u'], [2, 'u = 2 * u'], [1, 'return s']],
      leurres: [[1, 's = 1', 'La somme part de 0.']],
      expl: 'À chaque tour, on ajoute le terme courant, puis on calcule le suivant.' },
  ]);
  ajouterParsons('p-spe-listes', 'spe-listes', [
    { consigne: 'renvoie la liste des entiers pairs de 0 à n', entete: 'def pairs(n):',
      lignes: [[1, 'L = []'], [1, 'for k in range(n + 1):'], [2, 'if k % 2 == 0:'], [3, 'L.append(k)'], [1, 'return L']],
      leurres: [[3, 'L = L + k', 'On ajoute un élément à une liste avec `append`.']],
      expl: 'On parcourt les entiers de 0 à n et on ajoute les pairs à la liste.' },
    { consigne: 'renvoie la moyenne des éléments de L', entete: 'def moyenne(L):',
      lignes: [[1, 's = 0'], [1, 'for x in L:'], [2, 's = s + x'], [1, 'return s / len(L)']],
      leurres: [[2, 'return s / len(L)', 'Le return doit être après la boucle.'], [2, 's = s + 1', 'On additionne les valeurs x, pas 1.']],
      expl: 'On additionne tous les éléments, puis on divise par leur nombre.' },
  ]);
  ajouterParsons('p-spe-fonctions', 'spe-fonctions', [
    { consigne: 'renvoie le taux de variation de f entre a et b', entete: 'def taux(f, a, b):',
      lignes: [[1, 'dy = f(b) - f(a)', 1], [1, 'dx = b - a', 1], [1, 'return dy / dx']],
      leurres: [[1, 'return dx / dy', 'Le taux de variation est (f(b) − f(a)) / (b − a).']],
      expl: 'Taux de variation = variation des images / variation des abscisses.' },
    { consigne: 'renvoie la plus grande valeur de f(x) pour x entier de a à b', entete: 'def max_f(f, a, b):',
      lignes: [[1, 'm = f(a)'], [1, 'for x in range(a, b + 1):'], [2, 'if f(x) > m:'], [3, 'm = f(x)'], [1, 'return m']],
      leurres: [[1, 'm = 0', 'Si toutes les images sont négatives, le résultat serait faux.']],
      expl: 'On part de f(a) et on garde la plus grande image rencontrée.' },
  ]);
  ajouterParsons('p-spe-proba', 'spe-proba', [
    { consigne: 'renvoie la fréquence de 6 obtenus sur n lancers de dé', entete: 'def frequence_six(n):',
      lignes: [[1, 'c = 0'], [1, 'for i in range(n):'], [2, 'if randint(1, 6) == 6:'], [3, 'c = c + 1'], [1, 'return c / n']],
      leurres: [[2, 'if randint(0, 6) == 6:', 'Un dé donne les entiers de 1 à 6 : randint(1, 6).'], [1, 'return c', 'c est un effectif ; la fréquence est c / n.']],
      expl: 'On compte les 6 sur n lancers, puis on divise par n.' },
    { consigne: 'renvoie la somme de deux dés', entete: 'def deux_des():',
      lignes: [[1, 'd1 = randint(1, 6)', 1], [1, 'd2 = randint(1, 6)', 1], [1, 'return d1 + d2']],
      leurres: [[1, 'return randint(2, 12)', 'Les sommes de 2 à 12 ne sont pas équiprobables : il faut lancer deux dés.']],
      expl: 'On simule chaque dé séparément, puis on additionne.' },
  ]);

  // ---------- Première ST2S ----------
  ajouterParsons('p-st2s-evol', 'st2s-evol', [
    { consigne: 'renvoie le prix après une hausse de t %', entete: 'def hausse(p, t):',
      lignes: [[1, 'cm = 1 + t / 100'], [1, 'p = p * cm'], [1, 'return p']],
      leurres: [[1, 'cm = t / 100', 'Le coefficient multiplicateur d’une hausse est 1 + t/100.']],
      expl: 'On calcule le coefficient multiplicateur, puis on l’applique au prix.' },
    { consigne: 'renvoie le prix après n hausses successives de t %', entete: 'def evolution(p, t, n):',
      lignes: [[1, 'for i in range(n):'], [2, 'p = p * (1 + t / 100)'], [1, 'return p']],
      leurres: [[2, 'p = p + t', 'On augmente de t %, pas de t euros.']],
      expl: 'On multiplie n fois par le coefficient 1 + t/100.' },
  ]);
  ajouterParsons('p-st2s-suites', 'st2s-suites', [
    { consigne: 'renvoie u(n) pour la suite arithmétique de premier terme 120 et de raison 8', entete: 'def u(n):',
      lignes: [[1, 'u = 120'], [1, 'for i in range(n):'], [2, 'u = u + 8'], [1, 'return u']],
      leurres: [[2, 'u = u * 8', 'Une suite arithmétique ajoute la raison.']],
      expl: 'On part de 120 et on ajoute 8, n fois.' },
    { consigne: 'renvoie le nombre d’heures pour que 50 bactéries, qui doublent chaque heure, dépassent S', entete: 'def heures(S):',
      lignes: [[1, 'u = 50', 1], [1, 'n = 0', 1], [1, 'while u <= S:'], [2, 'u = 2 * u', 2], [2, 'n = n + 1', 2], [1, 'return n']],
      leurres: [[2, 'u = u + 2', 'La population double : on multiplie par 2.']],
      expl: 'Tant que S n’est pas dépassé, la population double et on compte une heure de plus.' },
  ]);
  ajouterParsons('p-st2s-stats', 'st2s-stats', [
    { consigne: 'renvoie la moyenne des valeurs de L', entete: 'def moyenne(L):',
      lignes: [[1, 's = 0'], [1, 'for x in L:'], [2, 's = s + x'], [1, 'return s / len(L)']],
      leurres: [[1, 'return s', 'Il faut diviser la somme par le nombre de valeurs.']],
      expl: 'On additionne toutes les valeurs, puis on divise par leur nombre.' },
    { consigne: 'renvoie la plus grande valeur de L', entete: 'def maximum(L):',
      lignes: [[1, 'm = L[0]'], [1, 'for x in L:'], [2, 'if x > m:'], [3, 'm = x'], [1, 'return m']],
      leurres: [[3, 'm = m + x', 'On remplace m par la nouvelle valeur plus grande.']],
      expl: 'On part de la première valeur et on garde la plus grande rencontrée.' },
  ]);

  // ---------- Terminale NSI ----------
  ajouterParsons('p-tnsi-rec', 'tnsi-rec', [
    { consigne: 'renvoie n! de façon récursive', entete: 'def fact(n):',
      lignes: [[1, 'if n == 0:'], [2, 'return 1'], [1, 'return n * fact(n - 1)']],
      leurres: [[1, 'return n * fact(n)', 'L’appel doit porter sur un problème plus petit : fact(n − 1).']],
      expl: 'Cas de base d’abord, puis l’appel récursif sur n − 1.' },
    { consigne: 'renvoie la somme des éléments de L de façon récursive', entete: 'def somme(L):',
      lignes: [[1, 'if L == []:'], [2, 'return 0'], [1, 'return L[0] + somme(L[1:])']],
      leurres: [[1, 'return L[0] + somme(L)', 'Il faut rappeler la fonction sur la liste privée de son premier élément.']],
      expl: 'La somme d’une liste vide vaut 0 ; sinon, premier élément + somme du reste.' },
    { consigne: 'renvoie x puissance n de façon récursive', entete: 'def puissance(x, n):',
      lignes: [[1, 'if n == 0:'], [2, 'return 1'], [1, 'return x * puissance(x, n - 1)']],
      leurres: [[2, 'return 0', 'x⁰ = 1.']],
      expl: 'x⁰ = 1, et xⁿ = x × xⁿ⁻¹.' },
  ]);
  ajouterParsons('p-tnsi-piles', 'tnsi-piles', [
    { consigne: 'renvoie la liste L inversée, à l’aide d’une pile', entete: 'def inverser(L):',
      lignes: [[1, 'pile = []'], [1, 'for x in L:'], [2, 'pile.append(x)'], [1, 'res = []'], [1, 'while len(pile) > 0:'], [2, 'res.append(pile.pop())'], [1, 'return res']],
      autres: [[3, 0, 1, 2, 4, 5, 6], [0, 3, 1, 2, 4, 5, 6]],
      leurres: [[2, 'res.append(pile.pop(0))', '`pop(0)` retire le premier élément : on aurait une file.']],
      expl: 'On empile tout, puis on dépile tout : l’ordre est inversé.' },
    { consigne: 'renvoie True si les parenthèses de s sont équilibrées', entete: 'def equilibre(s):',
      lignes: [[1, 'pile = []'], [1, 'for c in s:'], [2, 'if c == "(":'], [3, 'pile.append(c)'], [2, 'elif len(pile) == 0:'], [3, 'return False'], [2, 'else:'], [3, 'pile.pop()'], [1, 'return len(pile) == 0']],
      leurres: [[1, 'return True', 'Il reste peut-être des « ( » non refermées dans la pile.']],
      expl: 'On empile les « ( », on dépile à chaque « ) » ; à la fin, la pile doit être vide.' },
  ]);
})();
