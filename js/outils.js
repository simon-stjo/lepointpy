// Outils communs : hasard reproductible, affichage façon Python, coloration du code, trous.
(function () {
  const G = globalThis;

  // ---------- Hasard reproductible (même graine => même série) ----------
  function hacher(s) {
    let h = 1779033703 ^ s.length;
    for (let i = 0; i < s.length; i++) {
      h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  }
  function creerRng(graine) {
    let a = hacher(String(graine));
    const r = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const rng = {
      random: r,
      int: (a, b) => a + Math.floor(r() * (b - a + 1)),
      pick: (t) => t[Math.floor(r() * t.length)],
      chance: (p) => r() < p,
      shuffle: (t) => {
        const c = t.slice();
        for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
        return c;
      },
      liste: (n, a, b) => Array.from({ length: n }, () => rng.int(a, b)),
      distincts: (n, a, b) => rng.shuffle(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n),
    };
    return rng;
  }

  // ---------- Valeurs Python ----------
  class Tuple { constructor(items) { this.items = items; } }
  class Flottant { constructor(v) { this.v = v; } }
  class Dico { constructor(paires) { this.paires = paires; } } // dictionnaire : liste de [clé, valeur] dans l’ordre d’insertion
  const ERREUR = { erreur: true };

  function py(v) {
    if (v === ERREUR) return 'une erreur';
    if (v === null || v === undefined) return 'None';
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (v instanceof Tuple) return '(' + v.items.map(py).join(', ') + (v.items.length === 1 ? ',' : '') + ')';
    if (v instanceof Dico) return '{' + v.paires.map(([k, x]) => py(k) + ': ' + py(x)).join(', ') + '}';
    if (v instanceof Flottant) return Number.isInteger(v.v) ? v.v.toFixed(1) : String(v.v);
    if (Array.isArray(v)) return '[' + v.map(py).join(', ') + ']';
    if (typeof v === 'string') return "'" + v + "'";
    return String(v);
  }

  function pyRange(a, b, c) {
    if (b === undefined) { b = a; a = 0; }
    c = c || 1;
    const res = [];
    if (c > 0) for (let i = a; i < b; i += c) res.push(i);
    else for (let i = a; i > b; i += c) res.push(i);
    return res;
  }
  const somme = (t) => t.reduce((x, y) => x + y, 0);

  // ---------- QCM : bonne réponse + distracteurs, sans doublons ----------
  // correct : {texte, code?}  ;  leurres : [{texte, feedback}]
  function qcm(correct, leurres, rng, nb) {
    nb = nb || 4;
    const vus = new Set([correct.texte]);
    const choix = [{ texte: correct.texte, code: correct.code !== false, correct: true }];
    for (const l of leurres) {
      if (choix.length >= nb) break;
      if (l == null || l.texte == null || vus.has(l.texte)) continue;
      vus.add(l.texte);
      choix.push({ texte: l.texte, code: l.code !== undefined ? l.code : correct.code !== false, correct: false, feedback: l.feedback || '' });
    }
    // si les erreurs simulées coïncident, on complète avec des valeurs voisines (réponses numériques)
    if (/^-?\d+$/.test(correct.texte)) {
      const v = parseInt(correct.texte, 10);
      for (const d of [1, -1, 2, -2, 3, 10]) {
        if (choix.length >= nb) break;
        const t = String(v + d);
        if (vus.has(t)) continue;
        vus.add(t);
        choix.push({ texte: t, code: true, correct: false, feedback: 'Refais le calcul pas à pas, en notant les valeurs des variables.' });
      }
    }
    return rng.shuffle(choix);
  }

  // ---------- Code à trous ----------
  // modele : code avec des marqueurs {{nom}} ; cases : {nom: {val, alt:[], leurres:[], erreurs:{saisie: message}, aide}}
  // On choisit nbTrous marqueurs à transformer en trous, les autres sont remplacés par leur valeur.
  function trouer(modele, cases, noms, rng, nbTrous, obligatoires) {
    obligatoires = obligatoires || [];
    let choisis = obligatoires.slice();
    for (const n of rng.shuffle(noms)) {
      if (choisis.length >= nbTrous) break;
      if (!choisis.includes(n)) choisis.push(n);
    }
    const ordre = [];
    let code = modele.replace(/\{\{(\w+)\}\}/g, (m, nom) => {
      if (choisis.includes(nom) && !ordre.includes(nom)) { ordre.push(nom); return '⟦' + (ordre.length - 1) + '⟧'; }
      return cases[nom].val;
    });
    const trous = ordre.map((nom) => {
      const c = cases[nom];
      return { nom, attendu: [c.val].concat(c.alt || []), leurres: c.leurres || [], erreurs: c.erreurs || {}, aide: c.aide || '' };
    });
    return { code, trous };
  }

  const normaliser = (s) => String(s).replace(/\s+/g, '').replace(/"/g, "'");
  // Même réponse, à l’ordre près des termes d’une somme ou d’un produit simple avec un nombre : « n + 1 » = « 1 + n », « 2 * u » = « u * 2 ».
  // (on se limite au cas où l’un des deux termes est un nombre : « L + M » ne vaut pas « M + L » pour des listes)
  const memeReponse = (attendu, rep) => {
    const a = normaliser(attendu), r = normaliser(rep);
    if (a === r) return true;
    const m = r.match(/^([\w.\[\]]+)([+*])([\w.\[\]]+)$/);
    if (!m || m[1][0] === '[' || m[3][0] === '[') return false;
    const nombre = (x) => /^\d+(\.\d+)?$/.test(x);
    if (!nombre(m[1]) && !nombre(m[3])) return false;
    return a === m[3] + m[2] + m[1];
  };

  // Retire d’un QCM le piège « 12 » / « 12.0 » (entier ou décimal de même valeur), pour les classes de maths.
  // S’il reste moins de 3 choix, on ajoute une valeur voisine, écrite comme la bonne réponse.
  function sansPiegeDecimal(choix) {
    const bon = choix.find((c) => c.correct);
    if (!bon || !/^-?\d+(\.0)?$/.test(bon.texte)) return choix;
    const v = parseFloat(bon.texte), dec = bon.texte.endsWith('.0');
    const res = choix.filter((c) => c.correct || !/^-?\d+(\.0)?$/.test(c.texte) || parseFloat(c.texte) !== v);
    for (const w of [v + 1, v - 1, 2 * v, v + 10]) {
      if (res.length >= 3) break;
      const t = dec ? w.toFixed(1) : String(w);
      if (res.some((c) => c.texte === t)) continue;
      res.splice(1 + (Math.abs(w * 7) % res.length), 0, { texte: t, code: bon.code, correct: false, feedback: 'Refais le calcul étape par étape.' });
    }
    return res;
  }

  // ---------- Coloration syntaxique (Python) ----------
  const MOTS = new Set(['def', 'return', 'for', 'in', 'if', 'elif', 'else', 'while', 'and', 'or', 'not', 'True', 'False', 'None', 'assert', 'break', 'continue', 'is']);
  const FONCS = new Set(['range', 'len', 'print', 'list', 'abs', 'type', 'min', 'max', 'sum', 'int', 'str', 'float', 'tuple']);
  function echapper(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function colorer(code) {
    const re = /(#[^\n]*)|('[^'\n]*'|"[^"\n]*")|(⟦\d+⟧)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g;
    let out = '', m;
    while ((m = re.exec(code))) {
      if (m[1]) out += '<span class="k-com">' + echapper(m[1]) + '</span>';
      else if (m[2]) out += '<span class="k-str">' + echapper(m[2]) + '</span>';
      else if (m[3]) out += '<span class="trou" data-i="' + m[3].slice(1, -1) + '"></span>';
      else if (m[4]) out += '<span class="k-num">' + m[4] + '</span>';
      else if (m[5]) {
        const w = m[5];
        if (MOTS.has(w)) out += '<span class="k-mot">' + w + '</span>';
        else if (FONCS.has(w)) out += '<span class="k-fn">' + w + '</span>';
        else out += w;
      } else out += echapper(m[6]);
    }
    return out;
  }
  // texte avec `code` en ligne
  function texte(s) {
    return echapper(s).replace(/`([^`]+)`/g, (m, c) => '<code>' + c + '</code>');
  }

  G.Outils = { creerRng, Tuple, Flottant, Dico, ERREUR, py, pyRange, somme, qcm, trouer, normaliser, memeReponse, sansPiegeDecimal, colorer, texte, echapper };
  G.EXOS = G.EXOS || [];
})();
