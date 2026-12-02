(function () {
  var menu = document.getElementById('menu');
  var retour = null;
  function closeDd(except) {
    document.querySelectorAll('.dd.open').forEach(function (d) {
      if (d !== except) { d.classList.remove('open'); d.querySelector('.dd-b').setAttribute('aria-expanded', 'false'); }
    });
  }
  function basculer(b, ouvert) {
    b.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = !ouvert;
  }
  /* Menu mobile : menu.py produit une liste plate (rubriques en <span>, pages en .mi).
     On la range ici en rubriques dépliables, on signale la page en cours (rubrique ouverte),
     et on place en tête le bouton de contact et les langues. */
  function preparer() {
    var liste = menu && menu.querySelector('[data-menu-lang]');
    if (!liste || liste.getAttribute('data-pret')) return;
    liste.setAttribute('data-pret', '1');
    var contact = liste.querySelector('a[data-ct]');
    var groupe = null, n = 0;
    Array.prototype.slice.call(liste.children).forEach(function (el) {
      if (el.tagName === 'SPAN') {
        n++;
        var g = document.createElement('div'), b = document.createElement('button'), l = document.createElement('div');
        g.className = 'mg';
        b.type = 'button'; b.className = 'mg-b';
        b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'mg-' + n);
        b.appendChild(document.createElement('span')).textContent = el.textContent;
        b.appendChild(document.createElement('span')).className = 'mg-c';
        b.lastChild.setAttribute('aria-hidden', 'true');
        l.className = 'mg-l'; l.id = 'mg-' + n; l.hidden = true;
        g.appendChild(b); g.appendChild(l);
        liste.replaceChild(g, el); groupe = l; return;
      }
      if (groupe && el !== contact && el.classList.contains('mi')) groupe.appendChild(el);
    });
    var ici = location.pathname.replace(/index\.html$/, '');
    liste.querySelectorAll('a.mi').forEach(function (a) {
      if (a.host !== location.host || a.hash || a.pathname.replace(/index\.html$/, '') !== ici) return;
      a.setAttribute('aria-current', 'page');
      var l = a.closest('.mg-l');
      if (l) basculer(l.previousElementSibling, true);
    });
    var tete = document.createElement('div');
    tete.className = 'mt';
    if (contact) tete.appendChild(contact);
    var langue = document.querySelector('header a[hreflang]');
    if (langue) {
      var nav = langue.parentNode.cloneNode(true);
      nav.removeAttribute('style'); nav.className = 'ml';
      nav.querySelectorAll('[style]').forEach(function (x) { x.removeAttribute('style'); });
      tete.appendChild(nav);
    }
    liste.insertBefore(tete, liste.firstChild);
  }
  function focusables() {
    return Array.prototype.filter.call(menu.querySelectorAll('a[href],button'), function (x) { return x.offsetParent !== null; });
  }
  function ouvrir() {
    preparer();
    retour = document.activeElement;
    menu.hidden = false; menu.scrollTop = 0;
    var x = menu.querySelector('[data-close]');
    if (x) x.focus();
  }
  function fermer() {
    if (menu.hidden) return;
    menu.hidden = true;
    if (retour && retour.focus) retour.focus();
    retour = null;
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;
    var b = t.closest('.dd-b');
    closeDd(b ? b.parentNode : null);
    if (b) { var o = b.parentNode.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); return; }
    var g = t.closest('.mg-b');
    if (g) { basculer(g, g.getAttribute('aria-expanded') !== 'true'); return; }
    if (t.closest('[data-burger]')) { e.preventDefault(); ouvrir(); return; }
    if (t.closest('[data-close]') || (t.closest('#menu a'))) { retour = null; fermer(); }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('[data-burger]')) { e.preventDefault(); ouvrir(); return; }
    if (e.key === 'Escape') { fermer(); closeDd(null); }
    if (e.key === 'Tab' && menu && !menu.hidden) {
      var f = focusables(); if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  /* En-tête collant (moins de 1280 px) : fine ombre dès qu'on a défilé */
  var bg = document.querySelector('[data-burger]'), hd = bg && bg.closest('header');
  if (hd) {
    var ombre = function () { hd.classList.toggle('hd-ombre', window.scrollY > 8); };
    window.addEventListener('scroll', ombre, { passive: true }); ombre();
  }
})();
/* Animations et interactions communes au prototype et au site de production :
   apparition au defilement, compteurs, comptes a rebours, bandeau des echeances, feuille de route, fiches echeance. */
(function () {
  var d = document, de = d.documentElement, DAY = 86400000;
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function all(sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); }
  function utc(s) { var p = s.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function today() { var n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); }
  function days(s) { return Math.round((utc(s) - today()) / DAY); }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }

  /* comptes a rebours */
  all('[data-cd]').forEach(function (w) {
    var n = days(w.getAttribute('data-cd')), mx = +(w.getAttribute('data-cd-max') || 0);
    var f = w.querySelector('.cd-f'), p = w.querySelector('.cd-p');
    if (f) { f.hidden = n < 0; var b = f.querySelector('b'); if (b) b.textContent = Math.max(n, 0); }
    if (p) { p.hidden = n >= 0; var b2 = p.querySelector('b'); if (b2) b2.textContent = Math.max(-n, 0); }
    if (f && w.getAttribute('data-cd-u') === 'm') { /* echeance approximative : en mois, puis en jours sous deux mois */
      var mo = n >= 60, um = f.querySelector('.um'), ud = f.querySelector('.ud'), bm = f.querySelector('b');
      if (bm && mo) bm.textContent = Math.round(n / 30.44);
      if (um) um.hidden = !mo; if (ud) ud.hidden = mo;
    }
    if (mx) w.hidden = n > mx;
  });
  /* bandeau des echeances : le HTML porte chaque echeance une seule fois.
     Ici : compte en jours, repartition entre les deux lignes (avant et apres la frontiere), copies pour la boucle, vitesse constante. */
  all('.tk').forEach(function (tk) {
    var tr = all('.tk-t', tk); if (!tr.length) return;
    var near = null, far = null;
    tr.forEach(function (t) { if (t.getAttribute('data-tkr') === '1') far = t; else near = t; });
    var cut = +((near || far).getAttribute('data-tkc') || 548);
    var items = all('.tk-i', tk).filter(function (c) { return c.getAttribute('aria-hidden') !== 'true'; });
    all('.tk-i[aria-hidden="true"]', tk).forEach(function (c) { c.parentNode.removeChild(c); });
    items.sort(function (x, y) { return utc(x.getAttribute('data-tk')) - utc(y.getAttribute('data-tk')); });
    items.forEach(function (c) {
      var n = days(c.getAttribute('data-tk')), bb = c.querySelector('b');
      if (c.parentNode) c.parentNode.removeChild(c);
      if (n < 0) return;
      if (bb) { bb.textContent = n; c.classList.toggle('u', n <= 90); }
      var dest = n >= cut ? (far || near) : (near || far);
      c.hidden = false; dest.appendChild(c);
    });
    tr.forEach(function (t) {
      var kids = all('.tk-i', t), r = t.parentNode && t.parentNode.parentNode;
      if (r && r.classList.contains('tk-r')) r.hidden = !kids.length;
      if (!kids.length || RM) return;
      kids.forEach(function (k) { var c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.setAttribute('tabindex', '-1'); t.appendChild(c); });
      var w = t.scrollWidth / 2, v = +(t.getAttribute('data-tkv') || 60);
      if (w > 0) t.style.animationDuration = Math.max(12, w / v).toFixed(1) + 's';
    });
    if (!RM) tk.classList.add('tk-on');
  });

  /* anneau et ligne du temps des fiches */
  all('[data-ring]').forEach(function (r) {
    var a = utc(r.getAttribute('data-from')), z = utc(r.getAttribute('data-to'));
    var g = r.querySelector('.rg'); if (g) g.style.setProperty('--off', (339.3 * (1 - clamp((today() - a) / (z - a)))).toFixed(1));
  });
  all('[data-tl]').forEach(function (tl) {
    var li = all('[data-at]', tl), t = today(), p = 0, n = li.length;
    li.forEach(function (x, i) {
      var a = utc(x.getAttribute('data-at'));
      if (a <= t) { x.classList.add('done'); p = i / (n - 1); var nx = li[i + 1]; if (nx) { var z = utc(nx.getAttribute('data-at')); p += clamp((t - a) / (z - a)) / (n - 1); } }
    });
    tl.style.setProperty('--p', clamp(p).toFixed(4));
    var now = tl.querySelector('.ec-now'); if (now) now.hidden = !(p > 0 && p < 1);
  });

  /* compteurs : le chiffre reel est dans le HTML. L'animation est reservee aux visiteurs :
     un robot d'indexation garde le chiffre reel, et une minuterie retablit la valeur si l'animation ne tourne pas. */
  var BOT = !!navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview|fetch|scrap/i.test(navigator.userAgent || '');
  function countUp(el) {
    if (RM || BOT || el.__cu) return; el.__cu = 1;
    var to = parseInt(String(el.textContent).replace(/\D/g, ''), 10); if (!(to > 1)) return;
    var t0 = 0, dur = 800 + Math.min(to * 3, 700), done = false;
    function end() { if (done) return; done = true; el.textContent = to; }
    function step(t) { if (done) return; if (!t0) t0 = t; var k = Math.min((t - t0) / dur, 1); k = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * k); if (k < 1) requestAnimationFrame(step); else end(); }
    el.textContent = 0; requestAnimationFrame(step); setTimeout(end, dur + 600);
  }

  /* apparition au defilement */
  if ('IntersectionObserver' in window) {
    de.classList.add('fx');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.hasAttribute('data-cu')) { countUp(e.target); return; }
        e.target.classList.add('in');
      });
    }, { rootMargin: '0px 0px -7% 0px' });
    all('.view > div > section, .view > div > main > section').forEach(function (s, i, arr) {
      var pv = s.previousElementSibling;
      if ((pv && pv.tagName === 'HEADER') || (!pv && s.parentNode.tagName === 'MAIN')) return; /* premier ecran : pas d'effet */
      s.classList.add('rv'); io.observe(s);
    });
    all('.an, [data-cu]').forEach(function (x) { io.observe(x); });
  }

  /* feuille de route */
  all('[data-rm]').forEach(function (root) {
    var st = { type: '', fam: '', view: 'list' }, timer = null, paused = false, idx = -1;
    var rows = all('.rm-e', root), chips = all('.rm-ch', root);
    function row(id) { return root.querySelector('.rm-e[data-id="' + id + '"]'); }
    function has(r, attr, v) { return (' ' + (r.getAttribute(attr) || '') + ' ').indexOf(' ' + v + ' ') >= 0; }
    function apply() {
      var n = 0;
      rows.forEach(function (r) {
        var c = st.type && has(r, 'data-c', st.type), s = st.type && has(r, 'data-s', st.type);
        var ok = (!st.type || c || s) && (!st.fam || r.getAttribute('data-fam') === st.fam);
        r.hidden = !ok; if (ok) n++;
        r.classList.toggle('is-c', !!c); r.classList.toggle('is-s', !!s && !c);
      });
      all('.rm-y', root).forEach(function (y) { y.hidden = !y.querySelector('.rm-e:not([hidden])'); });
      chips.forEach(function (ch) { var r = row(ch.getAttribute('data-ev')); ch.hidden = !!(r && r.hidden); });
      all('[data-n]', root).forEach(function (x) { x.textContent = n; });
      all('.rm-empty', root).forEach(function (x) { x.hidden = n > 0; });
      all('[data-type]', root).forEach(function (b) { if (b.classList.contains('rm-c')) b.setAttribute('aria-pressed', b.getAttribute('data-type') === st.type ? 'true' : 'false'); });
      all('[data-famb]', root).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-famb') === st.fam ? 'true' : 'false'); });
      all('.rm-mx tbody tr', root).forEach(function (tr) { tr.classList.toggle('on', !!st.type && tr.getAttribute('data-row') === st.type); });
      idx = -1;
    }
    function view(v) {
      st.view = v;
      all('.rm-v', root).forEach(function (x) { x.hidden = x.getAttribute('data-v') !== v; });
      all('.rm-t', root).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-view') === v ? 'true' : 'false'); });
      if (v === 'fz') { var fz = root.querySelector('.rm-fz'); if (fz) fz.classList.add('in'); play(); } else stop();
    }
    function caption(ch) {
      chips.forEach(function (c) { c.classList.toggle('on', c === ch); });
      var r = ch && row(ch.getAttribute('data-ev')), cap = root.querySelector('.rm-cap'); if (!r || !cap) return;
      cap.querySelector('span').textContent = (r.querySelector('.rm-d') || {}).textContent || '';
      cap.querySelector('b').textContent = (r.querySelector('.rm-tt') || {}).textContent || '';
    }
    function next() {
      var vis = chips.filter(function (c) { return !c.hidden && c.getAttribute('data-date'); }).sort(function (a, b) { return a.getAttribute('data-date') < b.getAttribute('data-date') ? -1 : 1; });
      if (!vis.length) return; idx = (idx + 1) % vis.length; caption(vis[idx]);
    }
    function play() { stop(); if (idx < 0) next(); if (RM || paused) return; timer = setInterval(next, 2600); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function goRow(id) {
      var r = row(id); if (!r) return;
      if (r.hidden) { st.type = ''; st.fam = ''; apply(); }
      view('list');
      setTimeout(function () { r.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash'); }, 60);
    }
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target : e.target.parentNode, b;
      if ((b = t.closest('.rm-c[data-type]'))) { st.type = b.getAttribute('data-type'); apply(); return; }
      if ((b = t.closest('[data-famb]'))) { st.fam = b.getAttribute('data-famb'); apply(); return; }
      if ((b = t.closest('.rm-t'))) { view(b.getAttribute('data-view')); return; }
      if ((b = t.closest('.rm-pp'))) { paused = !paused; b.setAttribute('aria-pressed', paused ? 'true' : 'false'); if (paused) stop(); else play(); return; }
      if ((b = t.closest('.rm-bb'))) {
        st.type = b.getAttribute('data-type'); st.fam = ''; apply(); view('list');
        var y = root.querySelector('.rm-y[data-year="' + b.getAttribute('data-year') + '"]');
        if (y) setTimeout(function () { y.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }, 60);
        return;
      }
      if ((b = t.closest('.rm-ch[data-row]'))) { e.preventDefault(); e.stopPropagation(); goRow(b.getAttribute('data-ev')); }
    });
    var fzEl = root.querySelector('.rm-fz');
    if (fzEl) {
      fzEl.addEventListener('mouseover', function (e) { var c = e.target.closest && e.target.closest('.rm-ch'); if (c) { stop(); caption(c); } });
      fzEl.addEventListener('focusin', function (e) { var c = e.target.closest && e.target.closest('.rm-ch'); if (c) { stop(); caption(c); } });
      fzEl.addEventListener('mouseleave', function () { if (st.view === 'fz' && !paused && !RM && !timer) timer = setInterval(next, 2600); });
    }
    all('.rm-now', root).forEach(function (n) {
      var a = utc(n.getAttribute('data-a')), z = utc(n.getAttribute('data-z'));
      n.style.left = (clamp((today() - a) / (z - a)) * 100).toFixed(2) + '%';
    });
    all('.rm-v', root).forEach(function (x) { x.hidden = x.getAttribute('data-v') !== 'list'; });
    all('.rm-tabs', root).forEach(function (x) { x.hidden = false; });
    apply();
  });
})();

/* Formulaire de contact (fenêtre) : ouvert par les boutons « Parler à un associé ».
   Un bouton est un lien <a href="#ecrire" data-ct="Sujet"> : aucune adresse de courriel dans les pages.
   (Ancien format, encore compris : un lien mailto: vers l'adresse du cabinet.)
   Les demandes partent vers le CRM d'Actalan (app.actalan.com), jamais vers un service tiers.
   Si l'envoi échoue, un lien de courriel est proposé dans la fenêtre. */
(function () {
  var MAIL = 'serge.ribeiro@actalan.com';
  var API = 'https://app.actalan.com/api/public/demandes-site';
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  if (lang !== 'en' && lang !== 'pt') lang = 'fr';
  var T = {
    fr: { titre: 'Écrire à un associé', intro: 'Un associé vous répond, en général sous deux jours ouvrés.', nom: 'Nom', societe: 'Société', email: 'Adresse électronique', tel: 'Téléphone (facultatif)', objet: 'Objet', message: 'Message', obj: { DIAGNOSTIC_FLASH: 'Diagnostic Flash LCB-FT', MISSION: 'Mission ou projet', CANDIDATURE: 'Candidature', AUTRE: 'Autre' }, consent: 'J’accepte qu’Actalan utilise ces informations pour me répondre. Elles ne sont ni cédées ni revendues et sont conservées au plus trois ans après notre dernier échange.', legal: 'Mentions légales', legalUrl: 'mentions-legales.html', envoyer: 'Envoyer', envoi: 'Envoi…', fermer: 'Fermer', merci: 'Merci, votre message est bien parti. Un associé vous répondra rapidement.', erreur: 'L’envoi n’a pas abouti.', erreurMail: 'Écrivez-nous directement à ', requis: 'Champ obligatoire', emailInvalide: 'Adresse électronique invalide', consentRequis: 'Cochez la case pour envoyer.', trop: 'Trop d’envois depuis cette connexion : réessayez dans un quart d’heure ou écrivez-nous directement à ', sujet: 'Sujet : ' },
    en: { titre: 'Write to a partner', intro: 'A partner will reply, usually within two business days.', nom: 'Name', societe: 'Company', email: 'Email address', tel: 'Phone (optional)', objet: 'Subject', message: 'Message', obj: { DIAGNOSTIC_FLASH: 'AML/CFT Flash Diagnostic', MISSION: 'Assignment or project', CANDIDATURE: 'Job application', AUTRE: 'Other' }, consent: 'I agree that Actalan may use this information to reply to me. It is never sold or shared and is kept for at most three years after our last exchange.', legal: 'Legal notice', legalUrl: 'legal-notice.html', envoyer: 'Send', envoi: 'Sending…', fermer: 'Close', merci: 'Thank you, your message has been sent. A partner will reply shortly.', erreur: 'Your message could not be sent.', erreurMail: 'Please write to us directly at ', requis: 'Required field', emailInvalide: 'Invalid email address', consentRequis: 'Tick the box to send.', trop: 'Too many messages from this connection: try again in fifteen minutes or write to us directly at ', sujet: 'Topic: ' },
    pt: { titre: 'Escrever a um sócio', intro: 'Um sócio responde-lhe, em geral em dois dias úteis.', nom: 'Nome', societe: 'Empresa', email: 'Endereço eletrónico', tel: 'Telefone (opcional)', objet: 'Assunto', message: 'Mensagem', obj: { DIAGNOSTIC_FLASH: 'Diagnóstico Flash BC/FT', MISSION: 'Missão ou projeto', CANDIDATURE: 'Candidatura', AUTRE: 'Outro' }, consent: 'Aceito que a Actalan utilize estas informações para me responder. Não são cedidas nem vendidas e são conservadas no máximo três anos após o nosso último contacto.', legal: 'Informação legal', legalUrl: 'informacao-legal.html', envoyer: 'Enviar', envoi: 'A enviar…', fermer: 'Fechar', merci: 'Obrigado, a sua mensagem foi enviada. Um sócio responderá em breve.', erreur: 'Não foi possível enviar a mensagem.', erreurMail: 'Escreva-nos diretamente para ', requis: 'Campo obrigatório', emailInvalide: 'Endereço eletrónico inválido', consentRequis: 'Assinale a caixa para enviar.', trop: 'Demasiados envios a partir desta ligação: tente de novo dentro de quinze minutos ou escreva-nos diretamente para ', sujet: 'Tema: ' }
  }[lang];

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs) { if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  var dlg, form, retour, ouvertLe = 0, dernierLien = null;

  function champ(nom, label, type, requis, extra) {
    var id = 'ct-' + nom;
    var input = type === 'textarea' ? el('textarea', { id: id, name: nom, rows: '5', maxlength: '4000' }) : el('input', { id: id, name: nom, type: type, maxlength: extra || '200' });
    if (requis) input.setAttribute('required', '');
    if (nom === 'email') input.setAttribute('autocomplete', 'email');
    if (nom === 'nom') input.setAttribute('autocomplete', 'name');
    if (nom === 'societe') input.setAttribute('autocomplete', 'organization');
    if (nom === 'telephone') input.setAttribute('autocomplete', 'tel');
    var err = el('span', { 'class': 'ct-err', id: id + '-err', 'aria-live': 'polite' });
    input.setAttribute('aria-describedby', id + '-err');
    return el('div', { 'class': 'ct-f' + (type === 'textarea' ? ' ct-wide' : '') }, [el('label', { 'for': id, text: label + (requis ? ' *' : '') }), input, err]);
  }

  function construire() {
    var select = el('select', { id: 'ct-objet', name: 'objet' });
    ['MISSION', 'DIAGNOSTIC_FLASH', 'CANDIDATURE', 'AUTRE'].forEach(function (v) { select.appendChild(el('option', { value: v, text: T.obj[v] })); });
    var piege = el('div', { 'class': 'ct-piege', 'aria-hidden': 'true' }, [el('label', { 'for': 'ct-site', text: 'Site web' }), el('input', { id: 'ct-site', name: 'siteWeb', type: 'text', tabindex: '-1', autocomplete: 'off' })]);
    var consent = el('input', { id: 'ct-consent', name: 'consentement', type: 'checkbox', required: '' });
    form = el('form', { 'class': 'ct-form', novalidate: '' }, [
      champ('nom', T.nom, 'text', true, '120'), champ('societe', T.societe, 'text', false, '160'),
      champ('email', T.email, 'email', true), champ('telephone', T.tel, 'tel', false, '40'),
      el('div', { 'class': 'ct-f ct-wide' }, [el('label', { 'for': 'ct-objet', text: T.objet }), select]),
      champ('message', T.message, 'textarea', true), piege,
      el('div', { 'class': 'ct-consent ct-wide' }, [consent, el('label', { 'for': 'ct-consent' }, [T.consent + ' ', el('a', { href: T.legalUrl, target: '_blank', rel: 'noopener', text: T.legal })])]),
      el('p', { 'class': 'ct-statut ct-wide', role: 'status', 'aria-live': 'polite' }),
      el('div', { 'class': 'ct-actions ct-wide' }, [el('button', { type: 'button', 'class': 'ct-btn ct-sec', 'data-ct-close': '', text: T.fermer }), el('button', { type: 'submit', 'class': 'ct-btn', text: T.envoyer })])
    ]);
    dlg = el('div', { 'class': 'ct-back', hidden: '' }, [
      el('div', { 'class': 'ct-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ct-titre' }, [
        el('div', { 'class': 'ct-head' }, [el('h2', { id: 'ct-titre', text: T.titre }), el('button', { type: 'button', 'class': 'ct-x', 'data-ct-close': '', 'aria-label': T.fermer, text: '×' })]),
        el('p', { 'class': 'ct-intro', text: T.intro }), form
      ])
    ]);
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg || (e.target.closest && e.target.closest('[data-ct-close]'))) fermer(); });
    document.addEventListener('keydown', function (e) {
      if (!dlg || dlg.hidden) return;
      if (e.key === 'Escape') { fermer(); return; }
      if (e.key !== 'Tab') return;
      var f = dlg.querySelectorAll('input:not([tabindex="-1"]), select, textarea, button, a[href]');
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
    });
    form.addEventListener('submit', envoyer);
    // Une erreur affichée disparaît dès que le champ est corrigé.
    form.addEventListener('input', function (e) {
      var n = e.target && e.target.name;
      if (n) erreur(n, '');
      if (n === 'consentement' && e.target.checked) form.querySelector('.ct-statut').textContent = '';
    });
    form.addEventListener('change', function (e) {
      if (e.target && e.target.name === 'consentement' && e.target.checked) form.querySelector('.ct-statut').textContent = '';
    });
  }

  function objetDepuis(sujet) {
    if (/diagnostic/i.test(sujet)) return 'DIAGNOSTIC_FLASH';
    if (/candidature/i.test(sujet) || /carrieres|careers|carreiras/.test(location.pathname)) return 'CANDIDATURE';
    if (/projet|d[ée]monstrateur/i.test(sujet)) return 'MISSION';
    return sujet && !/contact site/i.test(sujet) ? 'AUTRE' : 'MISSION';
  }

  function sujetDe(lien) {
    if (!lien) return '';
    if (lien.hasAttribute('data-ct')) return lien.getAttribute('data-ct') || '';
    try { return decodeURIComponent(((lien.getAttribute('href') || '').split('subject=')[1] || '').split('&')[0]); } catch (e) { return ''; }
  }

  function ouvrir(lien) {
    if (!dlg) construire();
    dernierLien = lien;
    var sujet = sujetDe(lien);
    form.reset();
    form.querySelector('.ct-statut').textContent = '';
    form.querySelectorAll('.ct-err').forEach(function (x) { x.textContent = ''; });
    form.querySelectorAll('.ct-f, .ct-consent, button[type=submit]').forEach(function (x) { x.hidden = false; });
    form.querySelector('.ct-statut').classList.remove('ct-ok');
    form.querySelector('button[type=submit]').disabled = false;
    form.objet.value = objetDepuis(sujet);
    var precis = sujet.match(/^Projet\s*:\s*(.+)$/i);
    if (precis) form.message.value = T.sujet + precis[1] + '\n\n';
    dlg.hidden = false;
    document.documentElement.classList.add('ct-ouvert');
    ouvertLe = Date.now();
    retour = document.activeElement;
    setTimeout(function () { form.nom.focus(); }, 30);
  }

  function fermer() {
    if (!dlg || dlg.hidden) return;
    dlg.hidden = true;
    document.documentElement.classList.remove('ct-ouvert');
    if (retour && retour.focus) retour.focus();
  }

  function erreur(nom, txt) { var e = document.getElementById('ct-' + nom + '-err'); if (e) e.textContent = txt; }

  function lienMail() {
    var sujet = sujetDe(dernierLien);
    var a = el('a', { href: 'mailto:' + MAIL + (sujet ? '?subject=' + encodeURIComponent(sujet) : ''), text: MAIL });
    a.setAttribute('data-ct-direct', '');
    return a;
  }

  function envoyer(e) {
    e.preventDefault();
    var ok = true, f = form;
    form.querySelectorAll('.ct-err').forEach(function (x) { x.textContent = ''; });
    ['nom', 'email', 'message'].forEach(function (n) { if (!f[n].value.trim()) { erreur(n, T.requis); ok = false; } });
    if (f.email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) { erreur('email', T.emailInvalide); ok = false; }
    var statut = form.querySelector('.ct-statut');
    statut.textContent = '';
    if (!f.consentement.checked) { statut.textContent = T.consentRequis; ok = false; }
    if (!ok) { var premier = form.querySelector('.ct-err:not(:empty)'); if (premier) premier.previousSibling.focus(); return; }
    var bouton = form.querySelector('button[type=submit]');
    bouton.disabled = true; bouton.textContent = T.envoi;
    var corps = {
      nom: f.nom.value.trim(), societe: f.societe.value.trim(), email: f.email.value.trim(), telephone: f.telephone.value.trim(),
      objet: f.objet.value, message: f.message.value.trim(), consentement: true, page: location.href, langue: lang,
      siteWeb: f.siteWeb.value, duree: Date.now() - ouvertLe
    };
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) })
      .then(function (r) {
        bouton.textContent = T.envoyer;
        if (r.ok) {
          form.querySelectorAll('.ct-f, .ct-consent').forEach(function (x) { x.hidden = true; });
          bouton.hidden = true;
          statut.textContent = T.merci;
          statut.classList.add('ct-ok');
          var fermerBtn = form.querySelector('.ct-actions [data-ct-close]');
          if (fermerBtn) fermerBtn.focus();
          return;
        }
        bouton.disabled = false;
        statut.textContent = r.status === 429 ? T.trop : T.erreur + ' ' + T.erreurMail;
        statut.appendChild(lienMail());
      })
      .catch(function () {
        bouton.disabled = false; bouton.textContent = T.envoyer;
        statut.textContent = T.erreur + ' ' + T.erreurMail;
        statut.appendChild(lienMail());
      });
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[data-ct], a[href^="mailto:' + MAIL + '"]');
    // data-act : lien de courriel pré-rempli par un diagnostic (résultat dans le corps du courriel), laissé tel quel.
    if (!a || a.hasAttribute('data-ct-direct') || a.hasAttribute('data-act')) return;
    e.preventDefault();
    ouvrir(a);
  });
})();
