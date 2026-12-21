/* ============================================================================
   Gedeelde chrome (header, footer, WhatsApp, gedrag) - theme.js
   Onderdeel van het theme (repo: vanderburg-theme).

   TWEE ROLLEN, ÉÉN BRON:
   1. Runtime (op de site): geladen via
        <script defer src="https://rjvdburg.github.io/vanderburg-theme/theme.js"></script>
      Leest `site.json` uit de site-repo en injecteert de chrome.
   2. Baker (in de CMS of node): de pure functies headerOuterHTML/footerOuterHTML/
      waOuterHTML (cfg → HTML-string) worden hergebruikt om pagina's te BAKKEN tot
      self-contained platte HTML. Zo bestaat de chrome maar op één plek.

   Config komt uit `site.json` in de root van de SITE-repo; ontbreekt die, dan
   gelden de DEFAULTS (Van der Burg). Override kan via window.SITE = {...}.
   ========================================================================== */
(function () {
  'use strict';
  var BASE = 'https://rjvdburg.github.io/vanderburg-editorial-theme/';
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;'); };
  var DEF_LOGO = BASE + 'assets/default-logo.svg';
  var DEF_LOGO_WHITE = BASE + 'assets/default-logo-white.svg';
  var fb = function (def) { return ' onerror="this.onerror=null;this.src=\'' + def + '\'"'; };
  var WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>';

  /* ── DEFAULTS (Van der Burg) - fallback als er geen site.json is ────────── */
  var DEFAULTS = {
    brand: 'Van der Burg Coaching',
    logo: 'assets/vanderburg-logo.svg',
    logoWhite: 'assets/vanderburg-logo-white.svg',
    logoAlt: 'Van der Burg Coaching & Relatietherapie',
    cta: { label: 'Gratis kennismaking', href: 'contact.html' },
    nav: [
      { href: 'index.html', label: 'Home' },
      { href: 'over-deborah.html', label: 'Over Deborah' },
      { href: 'diensten.html', label: 'Diensten', sub: [
        { href: 'relatietherapie.html', label: 'Relatietherapie' },
        { href: 'eft-relatietherapie.html', label: 'EFT-relatietherapie' },
        { href: 'individuele-coaching.html', label: 'Individuele Coaching' },
        { href: 'v-cirkel-coaching.html', label: 'V-Cirkel Coaching' },
        { href: 'burn-out-stress-coaching.html', label: 'Burn-out & Stress Coaching' },
        { href: 'kennismaking.html', label: 'Kennismaking' }
      ] },
      { href: 'tarieven.html', label: 'Tarieven' },
      { href: 'contact.html', label: 'Contact' }
    ],
    footer: {
      tagline: 'Waar zelfkennis de basis vormt voor groei. Ontdek wie je bent en versterk je relaties.',
      columns: [
        { title: 'Navigatie', links: [
          { href: 'index.html', label: 'Home' },
          { href: 'over-deborah.html', label: 'Over Deborah' },
          { href: 'diensten.html', label: 'Diensten' },
          { href: 'tarieven.html', label: 'Tarieven' },
          { href: 'contact.html', label: 'Contact' }
        ] },
        { title: 'Diensten', links: [
          { href: 'relatietherapie.html', label: 'Relatietherapie' },
          { href: 'eft-relatietherapie.html', label: 'EFT-relatietherapie' },
          { href: 'v-cirkel-coaching.html', label: 'V-Cirkel Coaching' },
          { href: 'individuele-coaching.html', label: 'Individuele Coaching' },
          { href: 'burn-out-stress-coaching.html', label: 'Burn-out & Stress Coaching' },
          { href: 'werkgebied.html', label: 'Werkgebied' }
        ] }
      ],
      contact: {
        title: 'Contact',
        address: ['Offemweg 47', '2201 HB Noordwijk'],
        phone: '085-1249076', phoneHref: 'tel:+31851249076',
        email: 'deborah@vanderburgcoaching.com'
      },
      bottom: '© 2026 Van der Burg Coaching & Relatietherapie · Noordwijk'
    },
    social: [
      { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/in/deborah-van-der-burg-27343b9/' },
      { label: 'Instagram', short: 'ig', href: 'https://www.instagram.com/vanderburg_coaching/' }
    ],
    whatsapp: { number: '31851249076', text: 'Hoi Deborah, ik heb een vraag.', label: 'Hoe kan ik je helpen?' }
  };

  function currentPage() {
    return (typeof location !== 'undefined' ? (location.pathname.split('/').pop() || 'index.html') : 'index.html');
  }

  function activeHrefFor(cfg, current) {
    for (var i = 0; i < cfg.nav.length; i++) {
      var it = cfg.nav[i];
      if (it.href === current) return it.href;
      if (it.sub) for (var j = 0; j < it.sub.length; j++) if (it.sub[j].href === current) return it.href;
    }
    return current;
  }

  /* ── Pure HTML-builders (cfg → string) - gedeeld door runtime én baker ──── */
  function headerOuterHTML(cfg, current) {
    current = current || currentPage();
    /* Landingspagina (site.json "landing"): rustig ankermenu + één knop, zonder het gewone menu */
    var lp = cfg.landing && cfg.landing[current];
    if (lp) cfg = Object.assign({}, cfg, { nav: lp.nav || [], cta: lp.cta || cfg.cta });
    var active = activeHrefFor(cfg, current);
    var links = cfg.nav.map(function (it) {
      var cls = it.href === active ? ' class="active"' : '';
      if (it.sub && it.sub.length) {
        var sub = it.sub.map(function (s) {
          return '<li><a href="' + s.href + '">' + esc(s.label) + '</a></li>';
        }).join('');
        return '<li class="has-sub"><a href="' + it.href + '"' + cls + '>' + esc(it.label) + '</a>' +
               '<div class="submenu"><ul class="submenu-inner">' + sub + '</ul></div></li>';
      }
      return '<li><a href="' + it.href + '"' + cls + '>' + esc(it.label) + '</a></li>';
    }).join('');
    var mobile = cfg.nav.map(function (it) {
      var row = '<a href="' + it.href + '">' + esc(it.label) + '</a>';
      if (it.sub) row += it.sub.map(function (s) {
        return '<a href="' + s.href + '" class="msub">- ' + esc(s.label) + '</a>';
      }).join('');
      return row;
    }).join('');
    var cta = cfg.cta || {};
    return '<header class="site-header' + (lp ? ' lp-header' : '') + '" id="siteHeader">' +
      '<nav class="nav">' +
        '<a href="index.html" class="logo" aria-label="' + esc(cfg.brand) + ' home">' +
          '<img src="' + (cfg.logoMark || cfg.logoWhite || DEF_LOGO_WHITE) + '" alt="' + esc(cfg.logoAlt || cfg.brand) + '"' + fb(DEF_LOGO_WHITE) + '></a>' +
        '<ul class="nav-links">' + links + '</ul>' +
        (cta.label ? '<a href="' + (cta.href || 'contact.html') + '" class="btn btn-cta cta">' + esc(cta.label) + '</a>' : '') +
        '<button class="hamburger" id="hamburger" aria-label="Menu" aria-expanded="false">' +
          '<span></span><span></span><span></span></button>' +
      '</nav>' +
      '<div class="mobile-menu" id="mobileMenu">' + mobile +
        (cta.label ? '<a href="' + (cta.href || 'contact.html') + '" class="btn btn-cta">' + esc(cta.label) + '</a>' : '') +
      '</div>' +
    '</header>';
  }

  function footerOuterHTML(cfg) {
    var f = cfg.footer || {};
    var social = (cfg.social || []).map(function (s) {
      return '<a href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '">' + esc(s.short || s.label) + '</a>';
    }).join('');
    var cols = (f.columns || []).map(function (c) {
      var links = (c.links || []).map(function (l) {
        return '<li><a href="' + l.href + '">' + esc(l.label) + '</a></li>';
      }).join('');
      return '<div><h4>' + esc(c.title) + '</h4><ul class="footer-links">' + links + '</ul></div>';
    }).join('');
    var ct = f.contact || {};
    var addr = (ct.address || []).map(esc).join('<br>');
    var contactHtml = '<div class="footer-contact"><h4>' + esc(ct.title || 'Contact') + '</h4>' +
      (addr ? '<p>' + addr + '</p>' : '') +
      (ct.phone ? '<p><a href="' + (ct.phoneHref || 'tel:' + ct.phone) + '">' + esc(ct.phone) + '</a></p>' : '') +
      (ct.email ? '<p><a href="mailto:' + ct.email + '">' + esc(ct.email) + '</a></p>' : '') +
      '</div>';
    return '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
        '<div>' +
          '<div class="flogo"><img src="' + (cfg.footerLogo || cfg.logoWhite || DEF_LOGO_WHITE) + '" alt="' + esc(cfg.brand) + '"' + fb(DEF_LOGO_WHITE) + '></div>' +
          (f.tagline ? '<p>' + esc(f.tagline) + '</p>' : '') +
          (social ? '<div class="social">' + social + '</div>' : '') +
        '</div>' + cols + contactHtml +
      '</div>' +
      ((f.bottom || f.legal || cfg.tracking) ? '<div class="footer-bottom">' + esc(f.bottom || '') +
        ((f.legal && f.legal.length) || cfg.tracking ? '<span class="footer-legal">' +
          (f.legal || []).map(function (l) { return '<a href="' + l.href + '">' + esc(l.label) + '</a>'; }).join('') +
          (cfg.tracking ? '<button type="button" class="footer-cc" data-cc-open>Cookie-instellingen</button>' : '') +
        '</span>' : '') + '</div>' : '') +
    '</div></footer>';
  }

  function waOuterHTML(cfg) {
    var w = cfg.whatsapp;
    if (!w || !w.number) return '';
    var href = 'https://wa.me/' + w.number + (w.text ? '?text=' + encodeURIComponent(w.text) : '');
    /* w.class: extra class, bijv. "qlwapp__button" zodat de bestaande GTM-trigger (WhatsApp-conversie) blijft werken */
    return '<a class="wa-float' + (w['class'] ? ' ' + w['class'] : '') + '" href="' + href + '" target="_blank" rel="noopener" aria-label="WhatsApp - ' +
      esc(w.label || 'Contact') + '">' + WA_SVG + '<span>' + esc(w.label || 'WhatsApp') + '</span></a>';
  }

  /* ── Meting & toestemming (dec 2026: 1-op-1 overgenomen van de WordPress-site) ──
     Config komt uit site.json "tracking". trackingBoot draait als eerste script in <head>:
     - Consent Mode v2: standaard alles 'denied' in EER/CH/VK (zoals Site Kit), wait_for_update 500;
       een eerder gemaakte keuze (localStorage vdb_consent, 365 dagen) wordt meteen toegepast.
     - Alleen op de productie-domeinen (tracking.hosts) worden de Google tag en GTM geladen,
       zodat test-kopieen (workers.dev, github.io) geen bezoeken of conversies meten.
       Testen kan met ?vdb_track=1 (geldt voor die tab; ?vdb_track=0 zet het weer uit).
     - Google Ads-conversies bij klik op mailto/tel (was een los script op WordPress) en
       op de contactpagina de extra bel-conversie (was een GTM-trigger op WordPress-HTML).
     LET OP: geen letterlijke tag-namen als "<main" in deze functies (bake-veiligheidscheck). */
  function trackingBoot(T) {
    var w = window, d = document, live = (T.hosts || []).indexOf(location.hostname) > -1;
    try {
      var q = location.search;
      if (/[?&]vdb_track=1\b/.test(q)) sessionStorage.setItem('vdb_track', '1');
      if (/[?&]vdb_track=0\b/.test(q)) sessionStorage.removeItem('vdb_track');
      if (sessionStorage.getItem('vdb_track') === '1') live = true;
    } catch (e) {}
    w.dataLayer = w.dataLayer || [];
    var gtag = w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
    var G = 'granted', D = 'denied', KEY = 'vdb_consent', MAX = 365 * 864e5;
    gtag('consent', 'default', { ad_personalization: D, ad_storage: D, ad_user_data: D, analytics_storage: D,
      functionality_storage: D, security_storage: D, personalization_storage: D, region: T.region, wait_for_update: 500 });
    var map = function (c) {
      return { analytics_storage: c.s ? G : D, ad_storage: c.m ? G : D, ad_user_data: c.m ? G : D, ad_personalization: c.m ? G : D,
        personalization_storage: c.p ? G : D, functionality_storage: G, security_storage: G };
    };
    var get = function () {
      try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); return c && c.t && (Date.now() - c.t) < MAX ? c : null; }
      catch (e) { return null; }
    };
    w.vdbConsent = {
      get: get,
      set: function (c) {
        c = { v: 1, t: Date.now(), s: !!c.s, m: !!c.m, p: !!c.p };
        try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
        gtag('consent', 'update', map(c));
        w.dataLayer.push({ event: 'vdb_consent_update', consent_statistics: c.s, consent_marketing: c.m, consent_preferences: c.p });
        return c;
      }
    };
    var cur = get(); if (cur) gtag('consent', 'update', map(cur));
    w.__vdbTracking = live;
    if (!live) return;
    var load = function (src) { var s = d.createElement('script'); s.async = true; s.src = src; (d.head || d.documentElement).appendChild(s); };
    if (T.googleTag) {
      gtag('set', 'linker', { domains: [T.hosts[0]] }); gtag('js', new Date()); gtag('config', T.googleTag);
      load('https://www.googletagmanager.com/gtag/js?id=' + T.googleTag);
    }
    if (T.gtm) { w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' }); load('https://www.googletagmanager.com/gtm.js?id=' + T.gtm); }
    if (T.ads && T.conv) d.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href^="mailto:"], a[href^="tel:"]') : null;
      if (!a) return;
      var send = function (l) { if (l) gtag('event', 'conversion', { send_to: T.ads + '/' + l }); };
      if ((a.getAttribute('href') || '').toLowerCase().indexOf('mailto:') === 0) send(T.conv.email);
      else {
        send(T.conv.tel);
        if (T.conv.telContact && /(^|\/)contact(\.html)?\/?$/.test(location.pathname) && a.closest('main')) send(T.conv.telContact);
      }
    }, true);
  }
  function trackingHeadHTML(cfg) {
    return cfg.tracking ? '<script>(' + trackingBoot.toString() + ')(' + JSON.stringify(cfg.tracking) + ');<\/script>' : '';
  }

  /* Cookiebanner (zelfde keuzes en teksten als de Complianz-banner op WordPress). Werkt via window.vdbConsent. */
  function consentUI() {
    var C = window.vdbConsent;
    if (!C || document.getElementById('ccBox')) return;
    var cats = [
      ['f', 'Functioneel', 'De technische opslag of toegang is strikt noodzakelijk voor het legitieme doel het gebruik mogelijk te maken van een specifieke dienst waarom de abonnee of gebruiker uitdrukkelijk heeft gevraagd, of met als enig doel de uitvoering van de transmissie van een communicatie over een elektronisch communicatienetwerk.', 1],
      ['p', 'Voorkeuren', 'De technische opslag of toegang is noodzakelijk voor het legitieme doel voorkeuren op te slaan die niet door de abonnee of gebruiker zijn aangevraagd.'],
      ['s', 'Statistieken', 'De technische opslag of toegang die uitsluitend voor statistische doeleinden wordt gebruikt.'],
      ['m', 'Marketing', 'De technische opslag of toegang is nodig om gebruikersprofielen op te stellen voor het verzenden van reclame, of om de gebruiker op een site of over verschillende sites te volgen voor soortgelijke marketingdoeleinden.']
    ];
    var box = document.createElement('div');
    box.id = 'ccBox'; box.className = 'cc';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'ccT'); box.setAttribute('aria-describedby', 'ccM');
    box.setAttribute('data-nosnippet', '');
    box.innerHTML = '<p class="cc-t" id="ccT">Beheer toestemming</p>' +
      '<p class="cc-m" id="ccM">Om de beste ervaringen te bieden, gebruiken wij technologieën zoals cookies om informatie over je apparaat op te slaan en/of te raadplegen. Door in te stemmen met deze technologieën kunnen wij gegevens zoals surfgedrag of unieke ID\'s op deze site verwerken. Als je geen toestemming geeft of je toestemming intrekt, kan dit een nadelige invloed hebben op bepaalde functies en mogelijkheden.</p>' +
      '<div class="cc-cats" hidden>' + cats.map(function (c) {
        return '<label class="cc-cat"><span class="cc-row"><span class="cc-name">' + c[1] + '</span>' +
          (c[3] ? '<span class="cc-always">Altijd actief</span>' : '<input type="checkbox" data-k="' + c[0] + '">') +
          '</span><span class="cc-desc">' + c[2] + '</span></label>';
      }).join('') + '</div>' +
      '<div class="cc-btns"><button type="button" class="cc-btn cc-acc" data-a="acc">Accepteren</button>' +
      '<button type="button" class="cc-btn" data-a="rej">Weigeren</button>' +
      '<button type="button" class="cc-btn" data-a="save" hidden>Voorkeuren opslaan</button>' +
      '<button type="button" class="cc-more" data-a="pref">Bekijk voorkeuren</button></div>' +
      '<p class="cc-links"><a href="cookiebeleid.html">Cookiebeleid</a><a href="privacy-beleid.html">Privacybeleid</a></p>';
    document.body.appendChild(box);
    var q = function (s) { return box.querySelector(s); };
    var boxes = function () { return [].slice.call(box.querySelectorAll('input[data-k]')); };
    var prefs = function (on) { q('.cc-cats').hidden = !on; q('[data-a=save]').hidden = !on; q('[data-a=pref]').hidden = on; };
    var open = function (withPrefs) {
      var c = C.get() || {};
      boxes().forEach(function (i) { i.checked = !!c[i.getAttribute('data-k')]; });
      prefs(!!withPrefs); box.classList.add('is-open');
    };
    var close = function () { box.classList.remove('is-open'); };
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-a]') : null; if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'acc') { C.set({ s: 1, m: 1, p: 1 }); close(); }
      else if (a === 'rej') { C.set({}); close(); }
      else if (a === 'pref') prefs(true);
      else if (a === 'save') { var c = {}; boxes().forEach(function (i) { c[i.getAttribute('data-k')] = i.checked; }); C.set(c); close(); }
    });
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-cc-open]') : null;
      if (t) { e.preventDefault(); open(true); }
    });
    if (!C.get()) open(false);
  }

  /* ── Gedrag (scroll-blur, hamburger, count-up, contactformulier) ─────────── */
  function wireBehaviour() {
    var h = document.getElementById('siteHeader');
    if (h) {
      var RAMP = 120;
      var onScroll = function () {
        /* Editorial: vaste donker-teal masthead - niet witwassen; alleen schaduw bij scrollen. */
        var t = Math.min(Math.max(window.scrollY, 0) / RAMP, 1);
        h.style.background = 'rgba(2,26,28,' + (t * 0.97).toFixed(3) + ')';
        h.style.boxShadow = t > 0.02 ? ('0 2px 18px rgba(2,26,28,' + (t * 0.28).toFixed(3) + ')') : 'none';
        h.style.borderBottomColor = 'rgba(245,239,233,' + (t * 0.14).toFixed(3) + ')';
        h.classList.toggle('scrolled', window.scrollY > 40);
      };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }

    var nums = [].slice.call(document.querySelectorAll('.stat-num'));
    function countUp(el) {
      if (el._counted) return; el._counted = true;
      var target = parseFloat(el.getAttribute('data-target')) || 0;
      var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suf = el.getAttribute('data-suffix') || '';
      var dur = 1400, t0 = null;
      function step(ts) {
        if (!t0) t0 = ts; var p = Math.min((ts - t0) / dur, 1); var e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(step); else el.textContent = target.toFixed(dec) + suf;
      }
      requestAnimationFrame(step);
      setTimeout(function () { el.textContent = target.toFixed(dec) + suf; }, dur + 400);
    }
    function checkNums() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      nums.forEach(function (el) {
        if (el._counted) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) countUp(el);
      });
    }
    if (nums.length) {
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); countUp(en.target); } });
        }, { threshold: 0.4 });
        nums.forEach(function (n) { io.observe(n); });
      }
      window.addEventListener('scroll', checkNums, { passive: true });
      window.addEventListener('resize', checkNums, { passive: true });
      checkNums();
    }

    var burger = document.getElementById('hamburger'), menu = document.getElementById('mobileMenu');
    if (burger && menu) {
      burger.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        burger.setAttribute('aria-expanded', open);
      });
      menu.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (a) { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
      });
    }

    /* Ervaringen-carousel: wisselt automatisch (data-interval, standaard 7 s); pauzeert bij muis/focus en verborgen tab */
    [].forEach.call(document.querySelectorAll('.hp-carousel'), function (car) {
      var slides = [].slice.call(car.querySelectorAll('.hp-slide'));
      var dotsWrap = car.querySelector('.hp-dots');
      if (slides.length < 2 || !dotsWrap) return;
      var ms = parseInt(car.getAttribute('data-interval') || '7000', 10) || 7000;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var cur = 0, timer = null, hover = false, focus = false;
      dotsWrap.innerHTML = '';
      var dots = slides.map(function (s, n) {
        s.setAttribute('aria-roledescription', 'slide');
        s.setAttribute('aria-label', (n + 1) + ' van ' + slides.length);
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'hp-dot';
        b.setAttribute('aria-label', 'Toon ervaring ' + (n + 1) + ' van ' + slides.length);
        b.addEventListener('click', function () { if (n !== cur) show(n, n < cur); play(); });
        dotsWrap.appendChild(b);
        return b;
      });
      var leaveT = null;
      function show(n, back) {
        var next = (n + slides.length) % slides.length;
        var prev = cur;
        if (leaveT) { clearTimeout(leaveT); leaveT = null; }
        slides.forEach(function (s) { s.classList.remove('is-leaving'); });
        car.classList.toggle('is-back', !!back);
        void car.offsetWidth; /* wachtpositie (rechts, of links bij terug) eerst vastzetten */
        cur = next;
        slides.forEach(function (s, k) {
          var on = k === cur;
          if (k === prev && !on && car.classList.contains('is-anim')) s.classList.add('is-leaving');
          s.classList.toggle('is-active', on);
          s.setAttribute('aria-hidden', on ? 'false' : 'true');
        });
        leaveT = setTimeout(function () { slides.forEach(function (s) { s.classList.remove('is-leaving'); }); }, 1200);
        dots.forEach(function (d, k) { d.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
      }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }
      function play() {
        stop();
        if (reduce || hover || focus || document.hidden) return;
        timer = setInterval(function () { show(cur + 1); }, ms);
      }
      car.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; stop(); } });
      car.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; play(); } });
      car.addEventListener('focusin', function () { focus = true; stop(); });
      car.addEventListener('focusout', function (e) { if (!car.contains(e.relatedTarget)) { focus = false; play(); } });
      document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(); });
      car.classList.add('is-ready');
      show(0);
      requestAnimationFrame(function () { requestAnimationFrame(function () { car.classList.add('is-anim'); }); });
      play();
    });

    var cform = document.getElementById('contactForm');
    if (cform) {
      cform.addEventListener('submit', function (e) {
        e.preventDefault();
        var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
        var naam = val('cf-naam'), email = val('cf-email'), tel = val('cf-tel'), bericht = val('cf-bericht');
        var loose = cform.hasAttribute('data-loose');
        if (!naam || !email || (!loose && !bericht)) { alert(loose ? 'Vul je naam en je e-mailadres of telefoonnummer in.' : 'Vul je naam, e-mail en bericht in.'); return; }
        var to = (window.__contactEmail) || 'deborah@vanderburgcoaching.com';
        var subject = (cform.getAttribute('data-subject') || 'Contactaanvraag via website') + ' - ' + naam;
        var body = 'Naam: ' + naam + '\n' + (loose ? 'E-mail of telefoon: ' + email : 'E-mail: ' + email + '\nTelefoon: ' + (tel || '-')) + '\n\nBericht:\n' + (bericht || '-');
        window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      });
    }
  }

  /* ── Runtime: config laden + injecteren ─────────────────────────────────── */
  function loadSiteJson() {
    return fetch('site.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; });
  }
  function build(cfg) {
    if (document.getElementById('siteHeader')) return; // al aanwezig (bijv. gebakken pagina)
    if (cfg.footer && cfg.footer.contact && cfg.footer.contact.email) window.__contactEmail = cfg.footer.contact.email;
    document.body.insertAdjacentHTML('afterbegin', headerOuterHTML(cfg));
    document.body.insertAdjacentHTML('beforeend', footerOuterHTML(cfg));
    var wa = waOuterHTML(cfg); if (wa) document.body.insertAdjacentHTML('beforeend', wa);
    wireBehaviour();
  }
  function start() {
    loadSiteJson().then(function (site) {
      var cfg = Object.assign({}, DEFAULTS, site);
      if (window.SITE) cfg = Object.assign(cfg, window.SITE);
      build(cfg);
    });
  }

  /* ── Baker: pagina → platte, self-contained HTML (gedeeld door CMS + builder)
     Inline theme.css, header vóór <main>, footer+WhatsApp+gedrag ná </main>,
     externe theme-verwijzingen weg. Markers maken opnieuw bakken idempotent;
     de <main>-content blijft ongemoeid. ───────────────────────────────────── */
  function bakePage(html, page, cssText, cfg) {
    var email = (cfg.footer && cfg.footer.contact && cfg.footer.contact.email) || '';
    var BEH = '<script>window.__contactEmail=' + JSON.stringify(email) + ';(' + wireBehaviour.toString() + ')();' +
      (cfg.tracking ? '(' + consentUI.toString() + ')();' : '') + '<\/script>';
    var reBlock = function (k) { return new RegExp('<!-- CMS:' + k + ':START -->[\\s\\S]*?<!-- CMS:' + k + ':END -->'); };
    var ensure = function (h, key, inner, fbIns) {
      var b = '<!-- CMS:' + key + ':START -->\n' + inner + '\n<!-- CMS:' + key + ':END -->';
      return reBlock(key).test(h) ? h.replace(reBlock(key), function () { return b; }) : fbIns(h, b);
    };
    /* Meting: de oude losse CMS:GA4-tag (zonder toestemming) vervalt; het TRACKING-blok staat direct na <meta charset> */
    html = html.replace(/\s*<!-- CMS:GA4:START -->[\s\S]*?<!-- CMS:GA4:END -->/, '');
    if (cfg.tracking) {
      html = ensure(html, 'TRACKING', trackingHeadHTML(cfg), function (h, b) {
        return /<meta charset[^>]*>/i.test(h) ? h.replace(/<meta charset[^>]*>/i, function (m) { return m + '\n' + b; })
          : h.replace(/<head[^>]*>/i, function (m) { return m + '\n' + b; });
      });
    } else html = html.replace(new RegExp('\\s*' + reBlock('TRACKING').source), '');
    /* Deelafbeelding (social media / WhatsApp-preview): site.json "share" = {base, image, width, height, alt, pages:{"pagina.html":"assets/x.jpg"}}.
       Een pagina met een eigen og:image (buiten dit blok) houdt die. */
    var sh = cfg.share;
    var ownOg = /<meta property="og:image"/.test(html.replace(reBlock('SHARE'), ''));
    if (sh && sh.image && !ownOg) {
      var img = (sh.pages && sh.pages[page]) || sh.image;
      var abs = /^https?:/.test(img) ? img : (sh.base || '').replace(/\/?$/, '/') + img.replace(/^\//, '');
      var tags = '<meta property="og:image" content="' + abs + '">\n' +
        (sh.width ? '<meta property="og:image:width" content="' + sh.width + '">\n<meta property="og:image:height" content="' + sh.height + '">\n' : '') +
        (sh.alt ? '<meta property="og:image:alt" content="' + esc(sh.alt).replace(/"/g, '&quot;') + '">\n' : '') +
        '<meta name="twitter:card" content="summary_large_image">';
      html = ensure(html, 'SHARE', tags, function (h, b) {
        return /<!-- CMS:THEMECSS:START -->/.test(h) ? h.replace('<!-- CMS:THEMECSS:START -->', function (m) { return b + '\n' + m; })
          : h.replace(/<\/head>/i, function (m) { return b + '\n' + m; });
      });
    } else html = html.replace(new RegExp('\\s*' + reBlock('SHARE').source), '');
    html = ensure(html, 'THEMECSS', '<style>\n' + cssText + '\n</style>', function (h, b) {
      return /<link[^>]+theme\.css[^>]*>/.test(h) ? h.replace(/<link[^>]+theme\.css[^>]*>/, b) : h.replace('</head>', b + '\n</head>');
    });
    html = html.replace(/\s*<script[^>]+theme\.js[^>]*><\/script>/g, '');
    var headerHTML = headerOuterHTML(cfg, page).replace(/ onerror="[^"]*"/g, '');
    html = ensure(html, 'HEADER', headerHTML, function (h, b) { return h.replace(/<main\b/, b + '\n<main'); });
    var chrome = (footerOuterHTML(cfg) + '\n' + waOuterHTML(cfg)).replace(/ onerror="[^"]*"/g, '') + '\n' + BEH;
    html = ensure(html, 'CHROME', chrome, function (h, b) { return h.replace(/<\/main>/, '</main>\n' + b); });
    return html;
  }

  /* ── Export (baker) + auto-run (runtime) ────────────────────────────────── */
  var API = {
    DEFAULTS: DEFAULTS, esc: esc, activeHrefFor: activeHrefFor,
    headerOuterHTML: headerOuterHTML, footerOuterHTML: footerOuterHTML, waOuterHTML: waOuterHTML,
    // een gebakken pagina heeft een kleine runtime nodig voor scroll-blur/hamburger/count-up:
    wireBehaviour: wireBehaviour,
    bakePage: bakePage
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (typeof window !== 'undefined') window.Theme = API;

  var isBrowser = (typeof document !== 'undefined');
  var libOnly = (typeof window !== 'undefined' && window.THEME_LIB_ONLY);
  if (isBrowser && !libOnly) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  }
})();
