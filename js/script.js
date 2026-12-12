/* ==========================================================================
   BR HYDRAULIC SYSTEM — script.js
   Vanilla JS only. No dependencies.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Sticky header state ---------- */
  var header = document.querySelector('.header');
  function onScrollHeader() {
    if (window.scrollY > 12) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  document.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navList = document.querySelector('.nav-list');
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('is-open');
      document.body.style.overflow = expanded ? '' : 'hidden';
    });
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navList.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Scroll-to-top button ---------- */
  var fabTop = document.querySelector('.fab-top');
  if (fabTop) {
    document.addEventListener('scroll', function () {
      if (window.scrollY > 500) fabTop.classList.add('is-visible');
      else fabTop.classList.remove('is-visible');
    }, { passive: true });
    fabTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Scroll-spy: highlight active nav link ---------- */
  var navLinks = document.querySelectorAll('.nav-list a[href^="#"]');
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var section = document.getElementById(id);
    if (section) sections.push({ id: id, el: section, link: link });
  });
  if (sections.length && 'IntersectionObserver' in window) {
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var match = sections.find(function (s) { return s.el === entry.target; });
        if (!match) return;
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove('is-active'); });
          match.link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spyIO.observe(s.el); });
  }

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-counter]');
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-counter'));
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && counters.length) {
    var counterIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterIO.observe(el); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var q = item.querySelector('.faq-q');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      faqItems.forEach(function (i) {
        i.classList.remove('is-open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Gallery: auto-detect your photos ----------
     Save photos as assets/images/projects/project-01 ... project-12
     (.jpg, .jpeg, .png or .webp). Add a caption per photo below. */
  var CAPTIONS = {
    1: "Hydraulic power pack with trolley handle",
    2: "Twin power packs with five cylinders",
    3: "Hydraulic cylinders, set of four",
    4: "Power pack with oil cooler",
    5: "Heavy-duty cylinders with clevis ends",
    6: "Portable hydraulic power pack",
    7: "Large-bore hydraulic cylinder",
    8: "Power pack with solenoid valve manifold",
    9: "Compact hydraulic power pack",
    10: "Flange-mounted hydraulic cylinders",
    11: "Power pack tanks and cylinders in fabrication",
    12: "Power pack under assembly"
  };
  var EXTS = ['jpg', 'jpeg', 'png', 'webp'];
  function showGallery() {
    document.getElementById('gallery').hidden = false;
    document.querySelectorAll('[data-needs-gallery]').forEach(function (n) { n.hidden = false; });
  }
  document.querySelectorAll('.gallery-item img[data-autoload]').forEach(function (img, idx) {
    var n = idx + 1, tried = 0, base = img.getAttribute('src').replace(/\.jpg$/, '');
    var item = img.parentElement;
    img.addEventListener('error', function () {
      tried++;
      if (tried < EXTS.length) img.src = base + '.' + EXTS[tried];
      else img.style.display = 'none';
    });
    img.addEventListener('load', function () {
      if (img.naturalWidth < 2) return;
      img.style.display = 'block';
      img.alt = CAPTIONS[n] || 'BR Hydraulic System project ' + n;
      item.classList.add('has-photo');
      item.tabIndex = 0;
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', 'Enlarge: ' + img.alt);
      var ph = item.querySelector('.gallery-placeholder'); if (ph) ph.style.display = 'none';
      if (CAPTIONS[n]) { var t = document.createElement('span'); t.className = 'gallery-tag'; t.textContent = CAPTIONS[n]; item.appendChild(t); }
      showGallery();
    });
    item.addEventListener('click', function () { if (item.classList.contains('has-photo')) openLightbox(img); });
    item.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && item.classList.contains('has-photo')) { e.preventDefault(); openLightbox(img); } });
  });
  var lb;
  function openLightbox(img) {
    if (!lb) {
      lb = document.createElement('div'); lb.className = 'lightbox'; lb.hidden = true;
      lb.innerHTML = '<button type="button" aria-label="Close photo">&times;</button><img alt=""><p></p>';
      document.body.appendChild(lb);
      var close = function () { lb.hidden = true; document.body.style.overflow = ''; };
      lb.addEventListener('click', close);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close(); });
    }
    lb.querySelector('img').src = img.currentSrc || img.src;
    lb.querySelector('img').alt = img.alt;
    lb.querySelector('p').textContent = img.alt.indexOf('project ') > -1 ? '' : img.alt;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    lb.querySelector('button').focus();
  }

  /* ---------- About photo: save a workshop photo as assets/images/about.jpg ---------- */
  var aboutFrame = document.querySelector('.about-frame');
  if (aboutFrame) {
    var ap = new Image();
    ap.onload = function () { aboutFrame.innerHTML = ''; ap.alt = 'BR Hydraulic System workshop in Vatva, Ahmedabad'; aboutFrame.appendChild(ap); };
    ap.src = 'assets/images/about.jpg';
  }

  /* ---------- Enquiry forms -> WhatsApp ----------
     Both enquiry forms open WhatsApp with the details pre-filled, so
     every lead lands on the owner's phone with no backend needed. */
  var WA = '919427068801';
  var successMsg = document.querySelector('.form-success');
  document.querySelectorAll('form[data-wa]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var v = function (n) { var el = f.elements[n]; return el && el.value.trim(); };
      var lines = ['Hello BR Hydraulic System, I need: ' + v('service')];
      if (v('name')) lines.push('Name: ' + v('name'));
      lines.push('Phone: ' + v('phone'));
      if (v('email')) lines.push('Email: ' + v('email'));
      if (v('message')) lines.push('Details: ' + v('message'));
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      f.reset();
      if (successMsg && f.id === 'contact-form') {
        successMsg.classList.add('is-visible');
        setTimeout(function () { successMsg.classList.remove('is-visible'); }, 8000);
      }
    });
  });

  /* ---------- Service cards: "Enquire" link pre-selects the service ---------- */
  document.querySelectorAll('.service-card').forEach(function (card) {
    var name = card.querySelector('h3').textContent.trim();
    var a = document.createElement('a');
    a.href = '#contact'; a.className = 'card-link';
    a.textContent = 'Enquire about ' + name.toLowerCase();
    a.addEventListener('click', function () {
      var sel = document.getElementById('f-service');
      if (!sel) return;
      var key = name.split(' ').pop().toLowerCase();
      Array.prototype.some.call(sel.options, function (o) {
        if (o.text.toLowerCase().indexOf(key) > -1) { sel.value = o.text; return true; }
      });
    });
    card.appendChild(a);
  });

  /* ---------- Current year in footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
