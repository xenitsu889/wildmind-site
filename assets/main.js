// ============================================================
// WILDMIND SOLUTIONS — SHARED JS
// ============================================================

(function () {
  var saved;
  try { saved = localStorage.getItem('wm-theme'); } catch (e) {}
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  try {
    if (window.matchMedia('(hover: none)').matches) {
      document.documentElement.setAttribute('data-input', 'touch');
    }
  } catch (e) {}

  function initMobileDrawer() {
    var drawer = document.getElementById('mobile-drawer');
    var toggle = document.querySelector('.menu-toggle');
    var closeBtn = document.querySelector('.mobile-drawer-close');
    var overlay = document.querySelector('.mobile-drawer-overlay');
    if (!drawer || !toggle) return;

    /* the drawer covers the whole screen, so it must not live inside the fixed nav */
    if (drawer.closest('nav.site-nav')) {
      document.body.appendChild(drawer);
    }

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
    }

    toggle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggle.focus();
      }
    });

    drawer.querySelectorAll('.mobile-nav-accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    });
  }

  function initMobileNavActive() {
    var drawer = document.getElementById('mobile-drawer');
    if (!drawer) return;

    var path = window.location.pathname;
    if (path.endsWith('/')) path = path.slice(0, -1) || '/';
    if (path === '/' || path === '') path = '/index.html';

    drawer.querySelectorAll('.mobile-drawer-nav a[href]').forEach(function (link) {
      var linkPath;
      try {
        linkPath = new URL(link.getAttribute('href'), window.location.origin).pathname;
      } catch (e) {
        return;
      }
      if (linkPath.endsWith('/')) linkPath = linkPath.slice(0, -1) || '/';
      if (linkPath === path) {
        link.classList.add('active');
        var accordion = link.closest('.mobile-nav-accordion');
        if (accordion) accordion.open = true;
      }
    });
  }

  function initFilterTabs() {
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var tabs = group.querySelectorAll('.filter-tab');
      var targetId = group.getAttribute('data-filter-group');
      var items = document.querySelectorAll('[data-filter-target="' + targetId + '"]');
      if (!tabs.length || !items.length) return;

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var filter = tab.getAttribute('data-filter');
          tabs.forEach(function (t) { t.classList.remove('is-active'); });
          tab.classList.add('is-active');
          items.forEach(function (item) {
            var cats = (item.getAttribute('data-category') || '').split(' ');
            if (filter === 'all' || cats.indexOf(filter) !== -1) {
              item.classList.remove('is-filtered-out');
            } else {
              item.classList.add('is-filtered-out');
            }
          });
        });
      });
    });
  }

  window.techIconFallback = function (img, slug, letters) {
    if (!img.dataset.triedJsdelivr) {
      img.dataset.triedJsdelivr = '1';
      img.src = 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/' + slug + '.svg';
      return;
    }
    var span = document.createElement('span');
    span.className = 'tech-fallback';
    span.textContent = letters;
    img.replaceWith(span);
  };

  function initTechExplorer() {
    document.querySelectorAll('[data-tech-explorer]').forEach(function (explorer) {
      var tabs = explorer.querySelectorAll('.tech-tab');
      var panels = explorer.querySelectorAll('.tech-panel');
      if (!tabs.length || !panels.length) return;

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var target = tab.getAttribute('data-tech-tab');
          tabs.forEach(function (t) {
            t.classList.remove('is-active');
            t.setAttribute('aria-selected', 'false');
          });
          tab.classList.add('is-active');
          tab.setAttribute('aria-selected', 'true');
          panels.forEach(function (panel) {
            panel.classList.toggle('is-active', panel.getAttribute('data-tech-panel') === target);
          });
        });
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        item.parentElement.querySelectorAll('.faq-item.is-open').forEach(function (open) {
          if (open !== item) {
            open.classList.remove('is-open');
            open.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          }
        });
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  // The logo strip loops by showing its logos twice in one moving row
  function initLogoStrip() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.client-logos-grid').forEach(function (group) {
      var track = document.createElement('div');
      track.className = 'client-logos-track';
      group.parentNode.insertBefore(track, group);
      track.appendChild(group);
      var copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('img').forEach(function (img) { img.alt = ''; });
      track.appendChild(copy);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
          document.documentElement.removeAttribute('data-theme');
          try { localStorage.setItem('wm-theme', 'light'); } catch (e) {}
        } else {
          document.documentElement.setAttribute('data-theme', 'dark');
          try { localStorage.setItem('wm-theme', 'dark'); } catch (e) {}
        }
      });
    }

    var nav = document.querySelector('nav.site-nav');
    if (nav) {
      var syncSiteNavOffset = function () {
        var height = Math.ceil(nav.getBoundingClientRect().height);
        var offset = height + 24;
        document.documentElement.style.setProperty('--site-nav-offset', offset + 'px');
      };

      syncSiteNavOffset();

      var navResizeTimer;
      window.addEventListener('resize', function () {
        clearTimeout(navResizeTimer);
        navResizeTimer = setTimeout(syncSiteNavOffset, 100);
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncSiteNavOffset);
      }

      var onScroll = function () {
        if (window.scrollY > 12) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
      document.querySelectorAll('.reveal').forEach(function (el) {
        observer.observe(el);
      });
    } else {
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('in');
      });
    }

    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    var closeBtns = document.querySelectorAll('.dropdown-close-btn');
    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var wrapper = btn.closest('.nav-dropdown');
        if (!wrapper) return;
        wrapper.classList.add('is-force-closed');
        btn.blur();
        var clearClosed = function () {
          wrapper.classList.remove('is-force-closed');
          wrapper.removeEventListener('mouseleave', clearClosed);
        };
        wrapper.addEventListener('mouseleave', clearClosed);
      });
    });

    initMobileDrawer();
    initMobileNavActive();
    initFilterTabs();
    initTechExplorer();
    initFaq();
    initLogoStrip();
  });
})();
