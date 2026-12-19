// La page de lancement (openfunnel.org/launch) : un écran à la fois, d'après ce que rend le serveur. Elle ne voit jamais
// l'accès donné à ExtraOrbital : il reste dans un cookie qu'aucun script ne peut lire.
(function () {
  'use strict';
  // De retour d'ExtraOrbital, ou avec un lancement à montrer : le formulaire ne passe pas en éclair avant lui.
  var retour = location.hash === '#go';
  if (retour || (memoire() && location.hash !== '#update')) document.documentElement.classList.add('suite');

  // Un texte, dans la langue de la page : elle porte la traduction de chacun (#dits, rempli par site/pages.mjs). {…} y attend le mot donné.
  var traductions = null;
  function dit(texte, mot) {
    if (!traductions) traductions = JSON.parse(el('dits').textContent);
    var t = Object.hasOwn(traductions, texte) ? traductions[texte] : texte;
    // Un nom écrit en lettres latines garde son sens de lecture au milieu de l'arabe.
    return mot === undefined ? t : t.replace(/\{\w+\}/, function () { return document.dir === 'rtl' ? '\u2068' + mot + '\u2069' : mot; });
  }
  function pasDe(quoi) {
    return quoi === 'maj'
      ? [['projet', dit('Find your site')], ['code', dit('Add the latest code')], ['construction', dit('Build the site')], ['ouverture', dit('Open it')]]
      : [['projet', dit('Create the project and its database')], ['code', dit('Add the code')], ['construction', dit('Build the site')], ['ouverture', dit('Open it')]];
  }
  function ditDe(ancre) {
    return { expired: dit('That took too long. Start again.'), name: dit('Use at least three letters from a to z, or numbers.'), wait: dit('Too many attempts. Wait a few minutes, then try again.') }[ancre];
  }
  var COCHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var enRoute = false, ecran = 'debut';
  var el = function (id) { return document.getElementById(id); };

  // Ce qui s'affiche seul quand on revient : un lancement en route ou arrêté, et le code d'un site neuf de cette page.
  function aMontrer(e) {
    if (!e.etape || e.choix || (e.erreur && e.erreur.genre)) return false;
    return e.etape !== 'pret' || Boolean(e.code && e.app === document.querySelector('[name="app"]').value);
  }
  function memoire(e) {
    try {
      if (!e) return localStorage.getItem('launch') !== null;
      if (aMontrer(e)) localStorage.setItem('launch', e.app); else localStorage.removeItem('launch');
    } catch (x) { /* un navigateur qui ne garde rien : le formulaire passe en éclair, sans plus */ }
    return false;
  }

  function montrer(id) {
    document.documentElement.classList.remove('suite');
    ['debut', 'suivi', 'lequel', 'pret'].forEach(function (x) { el(x).hidden = x !== id; });
    el('sortie').hidden = id === 'debut' || (id === 'suivi' && el('panne').hidden);
    if (id !== ecran && id !== 'debut') { el(id).querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0); }
    ecran = id;
  }
  function onglet(id) {
    ['new', 'update'].forEach(function (x) { el(x).hidden = x !== id; el('t-' + x).setAttribute('aria-selected', String(x === id)); });
  }
  function alerter(texte) { el('alerte').textContent = texte || ''; el('alerte').hidden = !texte; }
  // Le nom tapé, en lettres latines simples : la même règle que le serveur (src/lib/lettres.ts).
  var SIMPLES = new Map('đd ðd łl øo ıi ßss æae œoe þth ħh аa бb вv гg ґg дd еe ёyo єye жzh зz иi іi їyi йy кk лl мm нn оo пp рr сs тt уu фf хkh цts чch шsh щshch ъ ыy ь эe юyu яya'.split(' ').map(function (x) { return [x[0], x.slice(1)]; }));
  function apercu() {
    var nom = Array.from(el('name').value.toLowerCase().normalize('NFC'), function (c) { return SIMPLES.has(c) ? SIMPLES.get(c) : c; }).join('').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    el('apercu').textContent = nom.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'my-academy';
  }

  function suivre(e, panne) {
    var pas = pasDe(e.quoi), ici = e.etape === 'envoi' ? 'construction' : e.etape, rang = pas.findIndex(function (p) { return p[0] === ici; });
    el('suivi-titre').textContent = e.quoi !== 'maj' ? dit('Launching {name}', e.projet) : e.projet ? dit('Updating {name}', e.projet) : dit('Updating your site');
    el('pas').replaceChildren.apply(el('pas'), pas.map(function (p, i) {
      var li = document.createElement('li');
      li.className = i < rang ? 'ok' : i === rang ? 'encours' + (panne ? ' arret' : '') : '';
      if (i === rang) li.setAttribute('aria-current', 'step');
      li.innerHTML = '<i>' + COCHE + '</i><span></span>';
      li.lastChild.textContent = p[1];
      return li;
    }));
    el('panne').hidden = !panne;
    if (panne) {
      el('panne-texte').textContent = dit(panne.texte, panne.mot);
      var l = el('panne-lien'); l.hidden = !panne.lien; if (panne.lien) l.href = panne.lien;
    }
    montrer('suivi');
  }

  function afficher(e) {
    memoire(e);
    if (!e.etape || (e.erreur && e.erreur.genre)) {
      if (e.quoi === 'maj') onglet('update');
      if (e.erreur) { alerter(dit(e.erreur.texte, e.erreur.mot)); if (e.projet) { el('name').value = e.projet; apercu(); } }
      montrer('debut');
      if (e.erreur && e.erreur.genre === 'nom') el('name').focus();
      return false;
    }
    if (e.choix) {
      el('sites').querySelectorAll('button').forEach(function (b) { b.remove(); });
      e.choix.forEach(function (nom) { var b = document.createElement('button'); b.className = 'btn grand second'; b.name = 'name'; b.value = nom; b.textContent = nom; el('sites').append(b); });
      montrer('lequel');
      return false;
    }
    if (e.etape === 'pret') {
      el('pret-titre').textContent = e.quoi === 'maj' ? dit('Your site is up to date.') : dit('Your site is online.');
      el('adresse').textContent = e.adresse.replace(/^https:\/\//, '');
      el('adresse').dataset.copie = e.adresse;
      el('avec-code').hidden = !e.code;
      if (e.code) el('code').textContent = e.code;
      var b = el('ouvrir');
      b.textContent = e.code ? dit('Set up my site') : dit('Open my site');
      // Le code passe par l'ancre : elle reste dans le navigateur, et la page d'installation l'efface en arrivant.
      if (/^https:\/\//.test(e.adresse)) b.href = e.adresse + (e.code ? '/installation#' + new URLSearchParams({ code: e.code, email: e.email || '' }) : '');
      montrer('pret');
      return false;
    }
    suivre(e, e.erreur);
    return !e.erreur;
  }

  async function appeler(methode, chemin) {
    var r = await fetch('/launch/' + chemin, { method: methode, credentials: 'same-origin' });
    if (r.status === 429) throw { dit: (await r.json()).message };
    if (!r.ok) throw {};
    return r.json();
  }
  async function avancer(e) {
    if (enRoute) return;
    enRoute = true;
    var rates = 0;
    while (afficher(e)) {
      // Seule notre réponse arrête tout de suite ; un réseau coupé se retente, et ce qu'en dit le navigateur ne s'affiche pas.
      try { e = await appeler('POST', 'step'); rates = 0; } catch (x) {
        if (x.dit || ++rates > 4) { suivre(e, { texte: x.dit || dit('The connection was lost. Check it, then try again.') }); break; }
        await new Promise(function (f) { setTimeout(f, 1500 * rates); });
      }
    }
    enRoute = false;
  }
  async function reprendre(force) {
    var e;
    try { e = await appeler('GET', 'state'); } catch (x) { e = { etape: null }; }
    if (force && e.erreur && !e.erreur.genre) delete e.erreur;
    if (!force && !retour && !aMontrer(e)) e = { etape: null };
    return avancer(e);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var ancre = location.hash.slice(1);
    if (ancre) history.replaceState(null, '', location.pathname);
    if (ancre === 'update') onglet('update');
    // Sur téléphone, la barre d'onglets déborde : l'onglet de cette page y est ramené à l'écran.
    var bas = document.querySelector('.onglets.bas'), o = bas && bas.querySelector('[aria-current]');
    if (o) { var r = o.getBoundingClientRect(), c = bas.getBoundingClientRect(); bas.scrollLeft += r.left + r.width / 2 - c.left - c.width / 2; }
    ['new', 'update'].forEach(function (x) { el('t-' + x).addEventListener('click', function () { onglet(x); alerter(''); }); });
    el('name').addEventListener('input', apercu);
    el('reessayer').addEventListener('click', function () { reprendre(true); });
    el('encore').addEventListener('click', function () { alerter(''); onglet('new'); montrer('debut'); scrollTo(0, 0); });
    document.addEventListener('click', function (ev) {
      var b = ev.target.closest('.copier');
      if (!b) return;
      var quoi = b.previousElementSibling;
      navigator.clipboard.writeText(quoi.dataset.copie || quoi.textContent).then(function () {
        b.classList.add('fait'); b.setAttribute('aria-label', dit('Copied'));
        setTimeout(function () { b.classList.remove('fait'); b.setAttribute('aria-label', dit('Copy')); }, 1600);
      });
    });
    if (ditDe(ancre)) { alerter(ditDe(ancre)); montrer('debut'); return; }
    // « Update a site », demandé par un lien : le lancement déjà fini de ce navigateur ne passe pas devant.
    if (ancre === 'update') return;
    reprendre(false);
  });
})();
