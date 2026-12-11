/* Ersetzt jQuery/Slick/prettyPhoto des Redaxo-Originals. Schaltet dieselben CSS-Klassen
   wie das Original (show/active/open), damit die Original-Stylesheets greifen.
   Ohne JavaScript: Menue und Popups per :target, Akkordeons aufgeklappt (overrides.css). */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  document.addEventListener('DOMContentLoaded', function () {
    var html = document.documentElement, body = document.body;
    var knopf = document.querySelector('.device-menu'), nav = document.querySelector('.header-nav'), rest = document.getElementById('restpage');
    function menue(auf) {
      if (!knopf || !nav) return;
      knopf.classList.toggle('open', auf); nav.classList.toggle('active', auf);
      if (rest) rest.classList.toggle('vis', auf);
      html.classList.toggle('lock-scroll', auf); body.classList.toggle('lock-scroll', auf);
      knopf.setAttribute('aria-expanded', auf ? 'true' : 'false');
      if (auf) body.classList.add('hinweise-ausgeblendet'); // Menue frei: "Neu!"-Fenster weg
    }
    if (knopf) knopf.addEventListener('click', function (e) { e.preventDefault(); menue(!knopf.classList.contains('open')); });
    if (rest) rest.addEventListener('click', function () { menue(false); });
    $$('.menue-schliessen').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); menue(false); }); });
    // Menuepunkt mit Sprungmarke auf der aktuellen Seite (z. B. /#kontakt): Menue schliessen, die Seite laedt nicht neu
    $$('.header-nav a[href*="#"]').forEach(function (a) {
      if (a.classList.contains('dropdown-toggle') || a.classList.contains('menue-schliessen')) return;
      a.addEventListener('click', function () { if (a.hash.length > 1 && a.pathname === location.pathname) menue(false); });
    });

    // Untermenues (+Dermatologie, +Aesthetik)
    $$('.dropdown-toggle').forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        var menu = t.parentNode.querySelector('.dropdown-menu');
        var zu = !menu || menu.style.display !== 'block';
        $$('.button-dropdown .dropdown-menu').forEach(function (m) { m.style.display = 'none'; });
        $$('.button-dropdown .dropdown-toggle').forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-expanded', 'false'); });
        if (zu && menu) { menu.style.display = 'block'; t.classList.add('active'); t.setAttribute('aria-expanded', 'true'); }
      });
    });

    // Akkordeon
    $$('button.accordion').forEach(function (b) {
      b.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        var auf = !b.classList.contains('active');
        b.classList.toggle('active', auf); b.setAttribute('aria-expanded', auf ? 'true' : 'false');
      });
    });

    // Popups (Personen, News)
    function schliessen(p) { p.classList.remove('show'); $$('video', p).forEach(function (v) { v.pause(); }); }
    $$('a.popopen.vorschau[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var p = document.getElementById(a.getAttribute('href').slice(1));
        if (!p) return; e.preventDefault(); p.classList.add('show');
      });
    });
    $$('.popup-background a.popopen.popup').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); schliessen(a.closest('.popup-background')); if (location.hash) history.replaceState(null, '', location.pathname); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $$('.popup-background.show').forEach(schliessen); menue(false); } });

    // Hinweis-Popups ("Neu!") nach 3 Minuten ausblenden (wie Original)
    setTimeout(function () { $$('.hinweis-zu').forEach(function (c) { c.checked = true; }); }, 180000);
    // Beim Scrollen (ab 80 px) "Neu!"-Fenster langsam ausblenden; sie kommen nicht wieder
    if ($$('.popup-container').length) {
      var weg = function () { if (window.scrollY > 80) { document.body.classList.add('hinweise-ausgeblendet'); window.removeEventListener('scroll', weg); } };
      window.addEventListener('scroll', weg, { passive: true });
    }
    $$('label.close-popup').forEach(function (l) {
      l.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); l.click(); } });
    });

    // Leisten (Slick-Ersatz): Pfeile zum Blaettern
    $$('.news-leiste, .slickinner, .slickinnerinner, .slickinnerinnertext, .slickfull.bildleiste').forEach(function (l) {
      if (l.children.length < 2) return;
      var pf = document.createElement('div'); pf.className = 'leiste-pfeile';
      // Farbschema eines Standorts: Pfeilgrafik aus <body data-pfeil> (Base.astro), sonst Orange
      var pfeil = document.body.classList.contains('aesthetik') ? '/hautaerzte-germersheim/media/bet_pfeil_grafik_braun.svg' : (document.body.getAttribute('data-pfeil') || '/hautaerzte-germersheim/media/bet_pfeil_grafik.svg');
      [['zurueck', 'Vorheriger Eintrag', -1], ['weiter', 'Nächster Eintrag', 1]].forEach(function (d) {
        var b = document.createElement('button'); b.type = 'button'; b.className = d[0]; b.setAttribute('aria-label', d[1]);
        b.innerHTML = '<img src="' + pfeil + '" alt="">';
        b.addEventListener('click', function () {
          var w = l.children[0].getBoundingClientRect().width + 30;
          var ende = l.scrollLeft + l.clientWidth >= l.scrollWidth - 5;
          if (d[2] > 0 && ende) l.scrollTo({ left: 0, behavior: 'smooth' });
          else if (d[2] < 0 && l.scrollLeft <= 5) l.scrollTo({ left: l.scrollWidth, behavior: 'smooth' });
          else l.scrollBy({ left: d[2] * w, behavior: 'smooth' });
        });
        pf.appendChild(b);
      });
      var ziel = l.classList.contains('slickfull') && l.parentNode.querySelector('.slider-pfeile');
      if (ziel) ziel.appendChild(pf);
      else l.parentNode.insertBefore(pf, l.nextSibling);
    });

    // Zwei-Klick-Einbettungen (YouTube, Google Street View, Karte, Terminbuchung): erst nach Klick laden
    $$('.zwei-klick-start').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = b.closest('.zwei-klick'), f = document.createElement('iframe');
        f.src = c.getAttribute('data-src') + (c.getAttribute('data-anbieter') === 'youtube' ? (c.getAttribute('data-src').indexOf('?') < 0 ? '?' : '&') + 'autoplay=1' : '');
        f.setAttribute('allowfullscreen', ''); f.setAttribute('loading', 'lazy');
        f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); f.setAttribute('allow', 'autoplay; fullscreen');
        f.style.border = '0';
        if (c.getAttribute('data-breite')) { f.width = c.getAttribute('data-breite'); f.height = c.getAttribute('data-hoehe'); }
        // Name fuer Bildschirmleser; der Fokus wandert in den Rahmen (sonst stuende er nach dem Klick auf <body>)
        f.title = { youtube: 'Video (YouTube)', 'google-maps': '360°-Rundgang durch die Praxis (Google Street View)', 'google-maps-karte': 'Karte (Google Maps)', samedi: 'Online-Terminbuchung (samedi)' }[c.getAttribute('data-anbieter')] || 'Eingebetteter Inhalt';
        c.innerHTML = ''; c.appendChild(f); c.classList.add('geladen');
        f.setAttribute('tabindex', '-1'); f.focus();
      });
    });
  });
})();
