// Interface : choix du niveau, réglages, déroulement d’une série, correction, bilan.
{
  const O = Outils;
  const $ = (s) => document.querySelector(s);
  const NOMS = globalThis.NOMS_THEMES;
  const ACTIVITES = { qcm: 'QCM', ecrire: 'Compléter en écrivant', glisser: 'Compléter avec des étiquettes', parsons: 'Remettre dans l’ordre', mix: 'Un peu de tout' };
  const ETOILES = ['', '★', '★★', '★★★'];
  const CLE_REGLAGES = 'pointpy-reglages', CLE_HISTO = 'pointpy-historique';

  // ---------- stockage local (peut être indisponible) ----------
  const lire = (cle, defaut) => { try { const v = localStorage.getItem(cle); return v ? JSON.parse(v) : defaut; } catch (e) { return defaut; } };
  const ecrire = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch (e) { /* rien */ } };

  // réglages mémorisés pour chaque classe
  const tousReglages = lire(CLE_REGLAGES, {});
  let classe = null, reglages = null;
  let serie = null;

  // ---------- vues ----------
  function montrer(id) {
    for (const v of document.querySelectorAll('.vue')) v.hidden = v.id !== id;
    window.scrollTo(0, 0);
  }

  // ---------- quels exercices pour une configuration ----------
  const themesDe = (cfg) => (cfg.theme === 'synthese' ? CLASSES[cfg.classe].themes.map((t) => t.id) : [cfg.theme]);
  const typesDe = (act) => (act === 'qcm' ? ['qcm'] : act === 'parsons' ? ['parsons'] : act === 'mix' ? ['qcm', 'trous', 'parsons'] : ['trous']);
  function candidatsPour(cfg) {
    const th = themesDe(cfg), types = typesDe(cfg.activite), res = [];
    for (const g of EXOS) {
      const t = th.find((x) => dansTheme(g, x));
      if (!t || !g.niveaux.includes(cfg.niveau)) continue;
      if (cfg.ids && !cfg.ids.includes(g.id)) continue;
      for (const ty of g.types) if (types.includes(ty)) res.push({ g, t: ty, theme: t });
    }
    return res;
  }

  // ---------- accueil : niveaux ----------
  const gNiv = $('#g-niveaux'), sous = $('#sous-choix');
  gNiv.innerHTML = NIVEAUX.map((n) => '<button type="button" data-n="' + n.id + '"><b>' + n.nom + '</b><span>' + O.echapper(n.sous) + '</span></button>').join('') +
    '<button type="button" data-n="code" class="code-btn"><b>J’ai un code de séance</b><span>donné par ton professeur</span></button>';
  gNiv.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    for (const x of gNiv.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
    const id = b.dataset.n;
    $('#bloc-seance').hidden = id !== 'code';
    if (id === 'code') { sous.hidden = true; $('#code-seance').focus(); return; }
    const N = NIVEAUX.find((n) => n.id === id);
    if (N.classes.length === 1) { sous.hidden = true; ouvrirClasse(N.classes[0].id); return; }
    sous.hidden = false;
    sous.innerHTML = '<p class="titre-zone">' + N.nom + ' : précise ta classe</p><div class="pastilles">' + N.classes.map((c) => '<button type="button" data-c="' + c.id + '">' + O.echapper(c.court || c.nom) + '</button>').join('') + '</div>';
    sous.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  sous.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) ouvrirClasse(b.dataset.c); });
  // sous le titre du bandeau : la classe choisie
  const sousTitre = (c) => { $('#sous-titre').textContent = c ? c.nom : 'Faire le point en Python'; };
  function retourAccueil() {
    sousTitre(null);
    for (const x of gNiv.querySelectorAll('button')) x.setAttribute('aria-pressed', 'false');
    sous.hidden = true; $('#bloc-seance').hidden = true;
    afficherHistorique(); montrer('accueil');
  }

  // ---------- réglages d’une classe ----------
  function ouvrirClasse(id) {
    classe = CLASSES[id];
    reglages = Object.assign({ theme: classe.themes[0].id, activite: 'qcm', niveau: 1, nb: 10 }, tousReglages[id] || {}, { classe: id, mode: 'revision' });
    if (!classe.themes.some((t) => t.id === reglages.theme) && !(reglages.theme === 'synthese' && !classe.syntheseCachee)) reglages.theme = classe.themes[0].id;
    if (classe.etiquettesSeules && reglages.activite === 'ecrire') reglages.activite = 'glisser';
    sousTitre(classe);
    // pas d’exercice à écrire soi-même dans certaines classes : seulement les étiquettes
    document.querySelector('#g-activite button[data-v="ecrire"]').hidden = !!classe.etiquettesSeules;
    document.querySelector('#g-activite button[data-v="glisser"]').textContent = classe.etiquettesSeules ? 'Compléter le code' : 'Compléter avec des étiquettes';
    $('#titre-classe').textContent = classe.nom;
    $('#note-classe').hidden = !classe.note; $('#note-classe').textContent = classe.note || '';
    $('#g-theme').innerHTML = classe.themes.concat(classe.syntheseCachee ? [] : [{ id: 'synthese', nom: 'Synthèse', desc: 'toutes les notions' }]).map((t) =>
      '<button type="button" data-v="' + t.id + '"><b>' + O.echapper(t.nom) + '</b><span>' + O.echapper(t.desc) + '</span></button>').join('');
    majReglages();
    montrer('reglages');
  }
  function majReglages() {
    // mode pas à pas : seulement pour les thèmes qui ont une progression
    // le pas à pas n’est proposé qu’au travers des codes de séance (bloc masqué)
    const prog = null;
    $('#bloc-mode').hidden = true;
    const pasAPas = false;
    $('#bloc-revision').hidden = pasAPas;
    if (prog) $('#info-progression').textContent = pasAPas ? 'Fil rouge : ' + prog.titre + ' · 8 questions, de la lecture du code à la correction d’erreurs.' : '';
    $('#info-progression').hidden = !pasAPas;
    for (const b of document.querySelectorAll('#g-mode button')) b.setAttribute('aria-pressed', String(b.dataset.v === (reglages.mode || 'progression')));
    // les activités sans exercice pour ce thème et ce niveau sont grisées
    for (const b of document.querySelectorAll('#g-activite button')) {
      const c = Object.assign({}, reglages, { activite: b.dataset.v });
      b.disabled = (avecFils(c) ? etapesFils(c, O.creerRng('dispo')).length : candidatsPour(c).length) === 0;
    }
    if (document.querySelector('#g-activite button[data-v="' + reglages.activite + '"]').disabled) reglages.activite = 'mix';
    for (const [id, cle] of [['g-theme', 'theme'], ['g-activite', 'activite'], ['g-niveau', 'niveau'], ['g-nb', 'nb']]) {
      for (const b of document.getElementById(id).querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.v === String(reglages[cle])));
    }
    tousReglages[classe.id] = reglages; ecrire(CLE_REGLAGES, tousReglages);
  }
  for (const [id, cle, nombre] of [['g-mode', 'mode'], ['g-theme', 'theme'], ['g-activite', 'activite'], ['g-niveau', 'niveau', true], ['g-nb', 'nb', true]]) {
    document.getElementById(id).addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b || b.disabled) return;
      reglages[cle] = nombre ? Number(b.dataset.v) : b.dataset.v;
      majReglages();
    });
  }

  // ---------- code de séance ----------
  const champCode = $('#code-seance'), info = $('#info-seance');
  let seanceChoisie = null;
  const PROG = (t) => ((globalThis.FILS || {})[t] || [])[0];
  const estProgression = (c) => c.mode === 'progression' && !!PROG(c.theme);
  const descr = (c) => CLASSES[c.classe].nom + ' · ' + NOMS[c.theme] + ' · ' + (estProgression(c) ? 'pas à pas · ' + PROG(c.theme).titre : ACTIVITES[c.activite] + ' · ' + ETOILES[c.niveau] + ' · ' + c.nb + ' questions');
  function verifierCode() {
    const code = champCode.value.trim().toUpperCase().replace(/[\s-]/g, '');
    if (!code) { info.hidden = true; seanceChoisie = null; return; }
    const S = (globalThis.SEANCES || {})[code];
    info.hidden = false;
    if (!S) { seanceChoisie = null; info.className = 'info-seance inconnu'; info.textContent = 'Code inconnu : vérifie avec ton professeur.'; return; }
    seanceChoisie = Object.assign({ code, classe: 'nsi1' }, S);
    info.className = 'info-seance';
    info.innerHTML = '<b>' + O.echapper(S.titre) + '</b><span>' + O.echapper(descr(seanceChoisie)) + '</span><button type="button" class="principal" id="go-seance">Commencer la séance</button>';
    $('#go-seance').addEventListener('click', () => demarrer(seanceChoisie));
  }
  $('#form-seance').addEventListener('submit', (ev) => { ev.preventDefault(); verifierCode(); if (seanceChoisie) $('#go-seance').focus(); });
  champCode.addEventListener('input', () => { if (!champCode.value.trim()) verifierCode(); });

  function afficherHistorique() {
    const h = lire(CLE_HISTO, []);
    $('#historique').hidden = h.length === 0;
    $('#liste-historique').innerHTML = h.slice(0, 6).map((r) =>
      '<li><span>' + O.echapper(r.date) + ' · ' + O.echapper(r.titre || '') + '</span><b>' + r.score + ' / ' + r.nb + '</b></li>').join('');
  }

  // ---------- construction d’une série ----------
  // cfg : {classe, theme, activite, niveau, nb, ids?, code?, titre?} ; reprise : ids des modèles à retravailler (série aléatoire)
  // ---------- révision par fils rouges (thèmes qui en ont) ----------
  // pour une difficulté N : les questions de niveau N de chaque fil, précédées de la dernière du niveau
  // en dessous (échauffement) ; en ★, on ajoute la première question ★★ pour aller un peu plus loin
  function choisirEtapes(etapes, N) {
    const idx = etapes.map((e, i) => i);
    const sel = new Set(idx.filter((i) => etapes[i].niveau === N));
    const avant = idx.filter((i) => etapes[i].niveau === N - 1).pop();
    if (avant !== undefined) sel.add(avant);
    if (N === 1) { const apres = idx.find((i) => etapes[i].niveau === 2); if (apres !== undefined) sel.add(apres); }
    return idx.filter((i) => sel.has(i));
  }
  // une séance qui liste des modèles précis (ids) garde l’ancien fonctionnement
  const avecFils = (cfg) => !estProgression(cfg) && !cfg.ids && themesDe(cfg).every((t) => (globalThis.FILS || {})[t]);
  // fils utilisés : tous ceux du thème ; en synthèse, un fil tiré au hasard par thème
  function filsDe(cfg, rng) {
    return themesDe(cfg).flatMap((t) => {
      const L = FILS[t].map((f, j) => ({ t, f, j }));
      return cfg.theme === 'synthese' ? [rng.pick(L)] : L;
    });
  }
  // les questions de chaque fil qui correspondent à la difficulté et à l’activité, dans l’ordre du fil
  function etapesFils(cfg, rng, fils, reprise) {
    const types = typesDe(cfg.activite);
    return (fils || filsDe(cfg, rng)).map(({ t, f, j }) => {
      const etapes = f.gen(rng);
      return choisirEtapes(etapes, cfg.niveau).map((i) => ({ ex: etapes[i], id: 'fil-' + t + '-' + j + '-' + i, t, titre: f.titre }))
        .filter((x) => types.includes(x.ex.type) && (!reprise || reprise.includes(x.id)));
    }).filter((p) => p.length);
  }
  function serieFils(cfg, rng, reprise) {
    const fils = rng.shuffle(filsDe(cfg, rng));
    const questions = [];
    // on alterne les fils (A, B, C, A, B…) ; s’il faut plus de questions, on recommence avec de nouvelles valeurs
    // au plus deux passages par fil : au-delà, la série est complétée par d’autres exercices du thème
    for (let passe = 0; passe < 2 && questions.length < cfg.nb; passe++) {
      const piles = etapesFils(cfg, rng, fils, reprise);
      if (!piles.length) break;
      for (let k = 0; piles.some((p) => p.length) && questions.length < cfg.nb; k++) {
        const p = piles[k % piles.length];
        if (!p.length) continue;
        const x = p.shift();
        const mode = x.ex.type === 'trous' ? (CLASSES[cfg.classe].etiquettesSeules ? 'glisser' : cfg.activite === 'ecrire' ? 'ecrire' : cfg.activite === 'glisser' ? 'glisser' : rng.pick(['ecrire', 'glisser'])) : x.ex.type;
        questions.push({ g: { id: x.id, notion: x.ex.notion }, ex: x.ex, mode, theme: x.t, fil: x.titre, niv: x.ex.niveau });
      }
      if (reprise) break;
    }
    return questions.length ? { questions, i: 0, resultats: [], cfg, reprise: !!reprise } : null;
  }

  function construireSerie(cfg, reprise) {
    const graine = cfg.code && !reprise ? 'SEANCE|' + cfg.code : Date.now() + '-' + Math.random();
    const rng = O.creerRng(graine);
    if (estProgression(cfg)) {
      // série ordonnée ; en reprise, on refait seulement les étapes manquées, avec de nouvelles valeurs
      const etapes = PROG(cfg.theme).gen(rng);
      let k = etapes.map((_, i) => i);
      if (reprise) { const f = k.filter((i) => reprise.includes('prog-' + cfg.theme + '-' + i)); if (f.length) k = f; }
      const mode = (t) => (t === 'trous' ? (CLASSES[cfg.classe].etiquettesSeules ? 'glisser' : 'ecrire') : t);
      const questions = k.map((i) => ({ g: { id: 'prog-' + cfg.theme + '-' + i, notion: etapes[i].notion }, ex: etapes[i], mode: mode(etapes[i].type), theme: cfg.theme, etape: etapes[i].etape, niv: etapes[i].niveau, rang: i + 1, total: etapes.length }));
      return { questions, i: 0, resultats: [], cfg, reprise: !!reprise };
    }
    if (avecFils(cfg)) {
      const s = serieFils(cfg, rng, reprise);
      // pas assez d’étapes de fils pour ce réglage : on complète avec les exercices du thème
      const manque = cfg.nb - (s ? s.questions.length : 0);
      if (manque > 0) {
        const plus = questionsModeles(cfg, rng, graine, manque, reprise, true);
        if (!s) return plus.length ? { questions: plus, i: 0, resultats: [], cfg, reprise: !!reprise } : null;
        s.questions = s.questions.concat(plus);
      }
      return s;
    }
    const questions = questionsModeles(cfg, rng, graine, cfg.nb, reprise, false);
    return questions.length ? { questions, i: 0, resultats: [], cfg, reprise: !!reprise } : null;
  }

  // questions tirées des gabarits du thème (complement : en reprise, seulement les gabarits ratés)
  function questionsModeles(cfg, rng, graine, nb, reprise, complement) {
    let candidats = candidatsPour(cfg);
    // en mode mélange, les QCM restent majoritaires
    if (cfg.activite === 'mix' && candidats.some((c) => c.t !== 'parsons')) candidats = candidats.filter((c) => c.t !== 'parsons' || rng.chance(0.6));
    if (reprise) { const f = candidats.filter((c) => reprise.includes(c.g.id)); if (f.length || complement) candidats = f; }
    if (!candidats.length) return [];
    if (reprise && complement) nb = Math.min(nb, candidats.length);
    const questions = [], vues = new Set();
    let tour = [];
    for (let q = 0; q < nb; q++) {
      if (!tour.length) tour = rng.shuffle(candidats);
      const c = tour.pop();
      let ex = null;
      for (let essai = 0; essai < 8; essai++) {
        ex = c.g.gen(O.creerRng(graine + '#' + q + '#' + essai), cfg.niveau, c.t);
        const cle = c.g.id + (ex.code || ex.entete || '') + ex.consigne;
        if (!vues.has(cle)) { vues.add(cle); break; }
      }
      const mode = c.t === 'qcm' ? 'qcm' : c.t === 'parsons' ? 'parsons' : CLASSES[cfg.classe].etiquettesSeules ? 'glisser' : cfg.activite === 'ecrire' ? 'ecrire' : cfg.activite === 'glisser' ? 'glisser' : rng.pick(['ecrire', 'glisser']);
      questions.push({ g: c.g, ex, mode, theme: c.theme });
    }
    return questions;
  }

  function demarrer(cfg, reprise) {
    const s = construireSerie(cfg || Object.assign({}, reglages), reprise);
    if (!s) return;
    // maths et ST2S : pas de piège entre « 12 » et « 12.0 »
    if (CLASSES[s.cfg.classe].decimauxSouples) for (const q of s.questions) if (q.ex.choix) q.ex.choix = O.sansPiegeDecimal(q.ex.choix);
    serie = s;
    sousTitre(CLASSES[s.cfg.classe]);
    montrer('exercice');
    afficherQuestion();
  }

  // ---------- affichage d’une question ----------
  let selection = null; // choix QCM ou étiquette sélectionnée

  function afficherQuestion() {
    const Q = serie.questions[serie.i], ex = Q.ex, n = serie.questions.length;
    selection = null;
    $('#compteur').textContent = (serie.i + 1) + ' / ' + n;
    $('#jauge').style.width = (100 * serie.i / n) + '%';
    $('#badges').innerHTML = (Q.etape ? '<span class="etape">Étape ' + Q.rang + '/' + Q.total + ' · ' + Q.etape + '</span>' : Q.fil ? '<span class="etape">' + O.echapper(Q.fil) + '</span>' : '<span>' + O.echapper(NOMS[Q.theme] || '') + '</span>') + '<span>' + O.echapper(Q.g.notion) + '</span><span class="etoiles">' + ETOILES[Q.niv || serie.cfg.niveau] + '</span>';
    $('#consigne').innerHTML = O.texte(ex.consigne);
    $('#aide-glisser').hidden = Q.mode !== 'glisser';
    $('#aide-parsons').hidden = Q.mode !== 'parsons';
    const codeEl = $('#code');
    codeEl.onclick = codeEl.ondragover = codeEl.ondrop = null;
    codeEl.innerHTML = ex.code ? O.colorer(ex.code) : '';
    $('#cadre-code').classList.toggle('vide', !ex.code);
    const zone = $('#zone-reponse');
    zone.innerHTML = '';
    $('#indice').hidden = true;
    $('#retour').hidden = true;
    $('#btn-indice').hidden = !ex.indice;
    $('#btn-indice').disabled = false;
    $('#valider').hidden = false;
    $('#suivant').hidden = true;

    if (Q.mode === 'qcm') {
      const lettres = 'ABCDEF';
      zone.innerHTML = '<div class="choix" role="radiogroup">' + ex.choix.map((c, k) =>
        '<button type="button" role="radio" aria-pressed="false" data-k="' + k + '"><span class="lettre">' + lettres[k] + '</span><span class="val' + (c.code ? ' mono' : '') + '">' + O.echapper(c.texte) + '</span></button>').join('') + '</div>';
      zone.querySelector('.choix').addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return;
        selection = Number(b.dataset.k);
        for (const x of zone.querySelectorAll('.choix button')) x.setAttribute('aria-pressed', String(x === b));
      });
    } else if (Q.mode === 'ecrire') {
      for (const s of codeEl.querySelectorAll('.trou')) {
        const t = ex.trous[Number(s.dataset.i)];
        const larg = Math.max(3, ...t.attendu.map((a) => a.length)) + 1;
        s.innerHTML = '<input class="saisie" type="text" data-i="' + s.dataset.i + '" style="width:' + larg + 'ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Trou ' + (Number(s.dataset.i) + 1) + '">';
      }
      const champs = codeEl.querySelectorAll('input');
      champs.forEach((c, k) => c.addEventListener('keydown', (ev) => {
        if (ev.key !== 'Enter') return;
        ev.preventDefault();
        if (k + 1 < champs.length) champs[k + 1].focus(); else valider();
      }));
    } else if (Q.mode === 'glisser') {
      monterGlisser(ex, codeEl, zone);
    } else {
      monterParsons(ex, zone);
    }
  }

  // ---------- Parsons : construire le programme en touchant les lignes ----------
  let parsons = null;
  function monterParsons(ex, zone) {
    const rng = O.creerRng(ex.consigne + ex.entete);
    const toutes = ex.lignes.map((l, k) => ({ t: l.t, n: l.n, k, leurre: false })).concat(ex.leurres.map((l, k) => ({ t: l.t, n: l.n, k, leurre: true, fb: l.fb })));
    parsons = { ex, reserve: rng.shuffle(toutes), prog: [] };
    const base = ex.base === undefined ? 1 : ex.base;
    for (const l of parsons.reserve) l.ind = ex.indentLibre ? base : l.n;
    zone.innerHTML = '<p class="titre-zone">Ton programme</p><div class="programme code" id="programme"></div><p class="titre-zone">Lignes disponibles</p><div class="reserve" id="reserve"></div>';
    const prog = zone.querySelector('#programme'), res = zone.querySelector('#reserve');
    prog.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b || parsons.fini) return;
      const i = Number(b.dataset.i);
      if (b.dataset.a === 'g') parsons.prog[i].ind = Math.max(ex.base === undefined ? 1 : ex.base, parsons.prog[i].ind - 1);
      else if (b.dataset.a === 'd') parsons.prog[i].ind = Math.min(5, parsons.prog[i].ind + 1);
      else if (b.dataset.a === 'h' && i > 0) [parsons.prog[i - 1], parsons.prog[i]] = [parsons.prog[i], parsons.prog[i - 1]];
      else { const [l] = parsons.prog.splice(i, 1); parsons.reserve.push(l); }
      dessinerParsons();
    });
    res.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b || parsons.fini) return;
      const [l] = parsons.reserve.splice(Number(b.dataset.i), 1);
      parsons.prog.push(l);
      dessinerParsons();
    });
    dessinerParsons();
  }
  function dessinerParsons(etats) {
    const ex = parsons.ex, prog = $('#programme'), res = $('#reserve');
    const esp = (n) => '    '.repeat(n);
    const base = ex.base === undefined ? 1 : ex.base;
    let h = ex.entete ? '<div class="ligne-fixe">' + O.colorer(ex.entete) + '</div>' : '';
    h += parsons.prog.map((l, i) => '<div class="ligne-prog' + (etats ? (etats[i] ? ' ok' : ' ko') : '') + '">' +
      (ex.indentLibre && !parsons.fini ? '<button type="button" class="mini" data-a="g" data-i="' + i + '" aria-label="Moins d’indentation">◀</button><button type="button" class="mini" data-a="d" data-i="' + i + '" aria-label="Plus d’indentation">▶</button>' : '') +
      '<button type="button" class="texte-ligne" data-i="' + i + '">' + esp(l.ind) + O.colorer(l.t) + '</button></div>').join('');
    if (!parsons.prog.length) h += '<div class="vide-prog">Touche les lignes ci-dessous dans l’ordre.</div>';
    prog.innerHTML = h;
    res.innerHTML = parsons.reserve.map((l, i) => '<button type="button" class="ligne-res code" data-i="' + i + '">' + (ex.indentLibre ? '' : esp(l.n - base)) + O.colorer(l.t) + '</button>').join('') || '<span class="vide-prog">Toutes les lignes sont placées.</span>';
  }
  function corrigerParsons() {
    const ex = parsons.ex, P = parsons.prog;
    // version canonique : dans un groupe de lignes interchangeables, l’ordre ne compte pas
    const attendu = ex.lignes.map((l) => l.t + '|' + l.n);
    const donne = P.map((l) => l.t + '|' + (ex.indentLibre ? l.ind : l.n));
    const etats = donne.map((d, i) => {
      if (i >= attendu.length) return false;
      if (d === attendu[i]) return true;
      const g = ex.lignes[i].g;
      return !!g && ex.lignes.some((l) => l.g === g && l.t + '|' + l.n === d);
    });
    let juste = P.length === attendu.length && etats.every(Boolean) && new Set(donne).size === donne.length;
    // autres ordres justes prévus par l’exercice
    if (!juste && (ex.autres || []).some((ordre) => ordre.length === donne.length && ordre.every((k, i) => attendu[k] === donne[i]))) {
      juste = true; etats.fill(true);
    }
    return { juste, etats };
  }

  // ---------- étiquettes : toucher puis placer (et glisser à la souris) ----------
  function monterGlisser(ex, codeEl, zone) {
    const textes = ex.trous.map((t) => t.attendu[0]);
    const pris = new Set(textes);
    for (const t of ex.trous) for (const l of t.leurres.filter((x) => String(x).trim() !== '').slice(0, 2)) if (!pris.has(l)) { pris.add(l); textes.push(l); }
    const rng = O.creerRng(ex.consigne + ex.code);
    const etqs = rng.shuffle(textes);
    zone.innerHTML = '<div class="palette" id="palette">' + etqs.map((t, k) => '<button type="button" class="etq" draggable="true" aria-pressed="false" data-k="' + k + '">' + O.echapper(t) + '</button>').join('') + '</div>';
    for (const s of codeEl.querySelectorAll('.trou')) s.innerHTML = '<button type="button" class="case" data-i="' + s.dataset.i + '" aria-label="Trou ' + (Number(s.dataset.i) + 1) + ', vide"></button>';
    const palette = zone.querySelector('#palette');
    const choisir = (b) => { selection = b; for (const x of palette.querySelectorAll('.etq')) x.setAttribute('aria-pressed', String(x === b)); codeEl.querySelectorAll('.case').forEach((c) => c.classList.toggle('cible', !!b && !c.classList.contains('pleine'))); };
    const vider = (cs) => {
      if (cs.dataset.k !== undefined) palette.querySelector('[data-k="' + cs.dataset.k + '"]').classList.remove('utilisee');
      delete cs.dataset.k; cs.textContent = ''; cs.classList.remove('pleine'); cs.setAttribute('aria-label', 'Trou ' + (Number(cs.dataset.i) + 1) + ', vide');
    };
    const placer = (cs, etq) => {
      if (cs.disabled) return;
      vider(cs);
      cs.dataset.k = etq.dataset.k; cs.textContent = etq.textContent; cs.classList.add('pleine');
      cs.setAttribute('aria-label', 'Trou ' + (Number(cs.dataset.i) + 1) + ' : ' + etq.textContent);
      etq.classList.add('utilisee'); choisir(null);
      const vide = codeEl.querySelector('.case:not(.pleine)');
      if (!vide) $('#valider').focus();
    };
    palette.addEventListener('click', (ev) => { const b = ev.target.closest('.etq'); if (!b) return; choisir(selection === b ? null : b); });
    // gestionnaires affectés (et non ajoutés) : ceux de la question précédente sont remplacés
    codeEl.onclick = (ev) => {
      const cs = ev.target.closest('.case'); if (!cs || cs.disabled) return;
      if (selection) placer(cs, selection);
      else if (cs.classList.contains('pleine')) vider(cs);
    };
    // souris : glisser-déposer natif
    palette.addEventListener('dragstart', (ev) => { const b = ev.target.closest('.etq'); if (b) { ev.dataTransfer.setData('text/plain', b.dataset.k); choisir(b); } });
    codeEl.ondragover = (ev) => { if (ev.target.closest('.case')) ev.preventDefault(); };
    codeEl.ondrop = (ev) => {
      const cs = ev.target.closest('.case'); if (!cs) return;
      ev.preventDefault();
      const etq = palette.querySelector('[data-k="' + ev.dataTransfer.getData('text/plain') + '"]');
      if (etq) placer(cs, etq);
    };
  }

  // ---------- correction ----------
  function valider() {
    const Q = serie.questions[serie.i], ex = Q.ex;
    const retour = $('#retour');
    let juste, html = '';
    if (Q.mode === 'qcm') {
      if (selection === null) { retour.hidden = false; retour.className = 'retour'; retour.innerHTML = 'Choisis une réponse avant de valider.'; return; }
      const boutons = document.querySelectorAll('.choix button');
      const c = ex.choix[selection];
      juste = c.correct;
      boutons.forEach((b, k) => { b.disabled = true; if (ex.choix[k].correct) b.classList.add('ok'); else if (k === selection) b.classList.add('ko'); });
      if (!juste && c.feedback) boutons[selection].querySelector('.val').insertAdjacentHTML('beforeend', '<span class="msg">' + O.texte(c.feedback) + '</span>');
      html = juste ? '<strong>Bonne réponse !</strong>' : '<strong>Pas tout à fait.</strong>La bonne réponse est surlignée en vert.';
    } else if (Q.mode === 'parsons') {
      if (!parsons.prog.length) { retour.hidden = false; retour.className = 'retour'; retour.innerHTML = 'Place au moins une ligne avant de valider.'; return; }
      const r = corrigerParsons();
      juste = r.juste;
      parsons.fini = true;
      dessinerParsons(r.etats);
      $('#reserve').hidden = false;
      const msgs = [];
      for (const l of parsons.prog) if (l.leurre) msgs.push('La ligne `' + l.t + '` est un piège : ' + ex.leurres[l.k].fb);
      const manque = ex.lignes.length - parsons.prog.filter((l) => !l.leurre).length;
      if (manque > 0) msgs.push('Il manque ' + manque + ' ligne(s).');
      if (!juste && ex.indentLibre && !msgs.length) msgs.push('Vérifie aussi l’indentation : elle indique ce qui est dans la boucle ou dans le if.');
      html = juste ? '<strong>Bravo, le programme est correct !</strong>' : '<strong>Pas tout à fait.</strong>Les lignes mal placées sont en rouge. Voici le programme attendu :';
      if (!juste) html += '<pre class="code solution">' + O.colorer((ex.entete ? ex.entete + '\n' : '') + ex.lignes.map((l) => '    '.repeat(l.n) + l.t).join('\n')) + '</pre>';
      if (msgs.length) html += '<ul>' + msgs.map((m) => '<li>' + O.texte(m) + '</li>').join('') + '</ul>';
    } else {
      const codeEl = $('#code');
      const elts = ex.trous.map((_, i) => codeEl.querySelector((Q.mode === 'ecrire' ? 'input' : '.case') + '[data-i="' + i + '"]'));
      const reps = elts.map((e) => (Q.mode === 'ecrire' ? e.value : e.textContent).trim());
      if (reps.every((r) => r === '')) { retour.hidden = false; retour.className = 'retour'; retour.innerHTML = 'Complète au moins un trou avant de valider.'; return; }
      let res = ex.verifier ? ex.verifier(reps) : null;
      if (!res) res = reps.map((r, i) => ex.trous[i].attendu.some((a) => O.memeReponse(a, r)));
      juste = res.every(Boolean);
      const msgs = [];
      elts.forEach((e, i) => {
        e.classList.add(res[i] ? 'ok' : 'ko');
        e.disabled = true; if (e.readOnly !== undefined) e.readOnly = true;
        if (!res[i]) {
          e.insertAdjacentHTML('afterend', '<span class="attendu">→ ' + O.echapper(ex.trous[i].attendu[0]) + '</span>');
          const t = ex.trous[i];
          const cle = Object.keys(t.erreurs).find((k) => O.normaliser(k) === O.normaliser(reps[i]));
          if (cle) msgs.push(t.erreurs[cle]);
          else if (reps[i] === '') msgs.push('Le trou ' + (i + 1) + ' est resté vide.');
        }
      });
      document.querySelectorAll('.palette .etq').forEach((b) => (b.disabled = true));
      html = juste ? '<strong>Bravo, tout est juste !</strong>' : '<strong>Il y a ' + res.filter((x) => !x).length + ' erreur(s).</strong>Les réponses attendues sont indiquées en vert.';
      if (msgs.length) html += '<ul>' + [...new Set(msgs)].map((m) => '<li>' + O.texte(m) + '</li>').join('') + '</ul>';
    }
    if (ex.explication) html += '<p>' + O.texte(ex.explication) + '</p>';
    retour.className = 'retour ' + (juste ? 'bien' : 'mal');
    retour.innerHTML = html;
    retour.hidden = false;
    serie.resultats.push({ id: Q.g.id, notion: Q.g.notion, theme: Q.theme, juste, indice: !$('#indice').hidden, consigne: ex.consigne, explication: ex.explication });
    $('#valider').hidden = true;
    $('#btn-indice').hidden = true;
    const suiv = $('#suivant');
    suiv.textContent = serie.i + 1 < serie.questions.length ? 'Question suivante' : 'Voir mon bilan';
    suiv.hidden = false;
    suiv.focus({ preventScroll: true });
    retour.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  // ---------- bilan ----------
  function bilan() {
    const R = serie.resultats, n = R.length, score = R.filter((r) => r.juste).length;
    $('#jauge').style.width = '100%';
    $('#score-val').textContent = score;
    $('#score-sur').textContent = '/ ' + n;
    const p = score / n;
    $('#bilan-message').textContent = p === 1 ? 'Parfait ! Tu peux passer à la difficulté supérieure.' : p >= 0.8 ? 'Très bien, encore quelques détails à revoir.' : p >= 0.5 ? 'C’est en bonne voie. Retravaille les notions en rouge ou en jaune.' : 'Pas de panique : relis les explications et retente une série.';
    const date = new Date().toLocaleDateString('fr-FR');
    const cfg = serie.cfg;
    $('#bilan-titre').textContent = cfg.titre && !serie.reprise ? 'Séance ' + cfg.code + ' : ' + cfg.titre : 'Série terminée';
    $('#bilan-reglages').textContent = descr(cfg) + (serie.reprise ? ' · série de révision' : '');
    // par notion
    const parNotion = {};
    for (const r of R) { const k = r.notion; parNotion[k] = parNotion[k] || { ok: 0, n: 0 }; parNotion[k].n++; if (r.juste) parNotion[k].ok++; }
    $('#barres-notions').innerHTML = Object.entries(parNotion).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([k, v]) => {
      const q = v.ok / v.n;
      return '<div class="notion"><div class="notion-tete"><span>' + O.echapper(k) + '</span><b>' + v.ok + ' / ' + v.n + '</b></div><div class="notion-barre"><div class="' + (q >= 0.8 ? '' : q >= 0.5 ? 'moyen' : 'faible') + '" style="width:' + Math.max(4, 100 * q) + '%"></div></div></div>';
    }).join('');
    const err = R.filter((r) => !r.juste);
    $('#bloc-erreurs').hidden = err.length === 0;
    $('#retravailler').hidden = err.length === 0;
    $('#liste-erreurs').innerHTML = err.map((r) => '<li><b>' + O.echapper(r.notion) + '</b>' + O.texte(r.consigne) + (r.explication ? '<p>' + O.texte(r.explication) + '</p>' : '') + '</li>').join('');
    // historique
    const h = lire(CLE_HISTO, []);
    h.unshift({ date, score, nb: n, titre: cfg.titre && !serie.reprise ? cfg.code + ' · ' + cfg.titre : CLASSES[cfg.classe].nom + ' · ' + NOMS[cfg.theme] + (estProgression(cfg) ? ' · pas à pas' : ' ' + ETOILES[cfg.niveau]) });
    ecrire(CLE_HISTO, h.slice(0, 30));
    serie.texteResultat = 'Le point Py – ' + date + ' – ' + (cfg.code && !serie.reprise ? 'séance ' + cfg.code + ' (' + cfg.titre + ')' : descr(cfg)) + ' – ' + score + '/' + n;
    $('#rejouer').textContent = cfg.code && !serie.reprise ? 'Refaire la même séance' : 'Nouvelle série (mêmes réglages)';
    $('#copier').textContent = 'Copier mon résultat';
    montrer('bilan');
  }

  // ---------- événements ----------
  $('#commencer').addEventListener('click', () => demarrer(Object.assign({}, reglages)));
  $('#changer-niveau').addEventListener('click', retourAccueil);
  const sortir = () => { if (serie && serie.cfg.code) retourAccueil(); else ouvrirClasse(serie.cfg.classe); };
  $('#valider').addEventListener('click', valider);
  $('#btn-indice').addEventListener('click', () => {
    const ex = serie.questions[serie.i].ex;
    const el = $('#indice'); el.innerHTML = '<b>Indice :</b> ' + O.texte(ex.indice); el.hidden = false;
    $('#btn-indice').disabled = true;
  });
  $('#suivant').addEventListener('click', () => {
    serie.i++;
    if (serie.i < serie.questions.length) { afficherQuestion(); window.scrollTo(0, 0); } else bilan();
  });
  let confirmeQuitter = false;
  $('#quitter').addEventListener('click', () => {
    if (!confirmeQuitter && serie && serie.resultats.length) { confirmeQuitter = true; $('#quitter').textContent = 'Sûr ? Toucher à nouveau'; setTimeout(() => { confirmeQuitter = false; $('#quitter').textContent = 'Quitter'; }, 3000); return; }
    confirmeQuitter = false; $('#quitter').textContent = 'Quitter';
    sortir();
  });
  $('#retour-accueil').addEventListener('click', retourAccueil);
  $('#rejouer').addEventListener('click', () => demarrer(serie.cfg, serie.reprise ? serie.resultats.map((r) => r.id) : null));
  $('#retravailler').addEventListener('click', () => demarrer(serie.cfg, [...new Set(serie.resultats.filter((r) => !r.juste).map((r) => r.id))]));
  $('#changer').addEventListener('click', sortir);
  $('#copier').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(serie.texteResultat); $('#copier').textContent = 'Copié !'; }
    catch (e) { $('#copier').textContent = serie.texteResultat; }
  });

  afficherHistorique();
}
