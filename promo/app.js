(function () {
  'use strict';

  var news = Array.isArray(window.MEDINA_NEWS) ? window.MEDINA_NEWS.slice() : [];

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatDate(iso) {
    var date = new Date(String(iso) + 'T12:00:00');
    if (isNaN(date.getTime())) return String(iso || '');
    try {
      return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
    } catch (error) {
      return String(iso || '');
    }
  }

  function newsBullets(item) {
    if (!Array.isArray(item.bullets) || !item.bullets.length) return '';
    return '<ul>' + item.bullets.map(function (line) { return '<li>' + escapeHtml(line) + '</li>'; }).join('') + '</ul>';
  }

  function renderNews() {
    var container = document.getElementById('newsList');
    if (!container || !news.length) return;
    var latest = news[0];
    var featured = '<article class="news-featured reveal">' +
      '<div class="news-top">' +
        '<span class="news-pill">Última novedad · v' + escapeHtml(latest.version) + '</span>' +
        (latest.tag ? '<span class="news-pill alt">' + escapeHtml(latest.tag) + '</span>' : '') +
        '<time class="news-date" datetime="' + escapeHtml(latest.date) + '">' + escapeHtml(formatDate(latest.date)) + '</time>' +
      '</div>' +
      '<h3>' + escapeHtml(latest.title) + '</h3>' +
      '<p>' + escapeHtml(latest.summary) + '</p>' +
      newsBullets(latest) +
    '</article>';
    var rest = news.slice(1).map(function (item) {
      return '<article class="news-card reveal">' +
        '<div class="news-top">' +
          '<span class="news-pill">v' + escapeHtml(item.version) + '</span>' +
          (item.tag ? '<span class="news-pill alt">' + escapeHtml(item.tag) + '</span>' : '') +
          '<time class="news-date" datetime="' + escapeHtml(item.date) + '">' + escapeHtml(formatDate(item.date)) + '</time>' +
        '</div>' +
        '<h3>' + escapeHtml(item.title) + '</h3>' +
        '<p>' + escapeHtml(item.summary) + '</p>' +
        newsBullets(item) +
      '</article>';
    }).join('');
    container.innerHTML = featured + rest;
  }

  function initHeader() {
    var header = document.querySelector('.site-header');
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('siteNav');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 18);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    if (toggle && nav) {
      var setOpen = function (open) {
        nav.classList.toggle('open', open);
        header.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('open'));
      });
      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setOpen(false); });
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
          setOpen(false);
          toggle.focus();
        }
      });
      document.addEventListener('click', function (event) {
        if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
      });
    }
  }

  function initReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (node) { node.classList.add('visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function initLightbox() {
    var dialog = document.getElementById('lightbox');
    var img = document.getElementById('lightboxImg');
    var caption = document.getElementById('lightboxCaption');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    if (!dialog || !img || !caption || !items.length) return;
    var current = 0;

    function show(index) {
      current = (index + items.length) % items.length;
      var item = items[current];
      var thumb = item.querySelector('img');
      img.src = item.getAttribute('data-full') || (thumb ? thumb.src : '');
      img.alt = thumb ? thumb.alt : '';
      var captionText = item.getAttribute('data-caption') || '';
      caption.textContent = captionText;
      caption.hidden = !captionText;
    }

    function open(index) {
      show(index);
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    function close() {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }

    items.forEach(function (item, index) {
      item.addEventListener('click', function () { open(index); });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { show(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(current + 1); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) close();
    });
    document.addEventListener('keydown', function (event) {
      if (!dialog.hasAttribute('open') && !dialog.open) return;
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });
  }

  function initYear() {
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  renderNews();
  initHeader();
  initReveal();
  initLightbox();
  initYear();
})();
