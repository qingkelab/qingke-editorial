(function () {
  'use strict';

  function safe(fn) {
    try {
      fn();
    } catch (error) {
      console.warn(error);
    }
  }

  function initCopyButtons() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.copy-btn[data-copy]'));
    if (!buttons.length) return;

    var live = document.createElement('div');
    live.className = 'visually-hidden';
    live.setAttribute('role', 'status');
    live.setAttribute('aria-live', 'polite');
    document.body.appendChild(live);

    function fallbackCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (error) {
        ok = false;
      }
      area.remove();
      return ok;
    }

    function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).then(function () {
          return true;
        }).catch(function () {
          return fallbackCopy(text);
        });
      }
      return Promise.resolve(fallbackCopy(text));
    }

    buttons.forEach(function (button) {
      var original = button.textContent;
      var resetTimer;

      button.addEventListener('click', function () {
        var target = document.getElementById(button.getAttribute('data-copy'));
        if (!target) return;

        copyText(target.textContent.trim()).then(function (copied) {
          window.clearTimeout(resetTimer);
          button.textContent = copied ? '已复制' : '复制失败';
          button.classList.toggle('is-copied', copied);
          live.textContent = copied ? '已复制' : '复制失败，请手动选择文本。';
          resetTimer = window.setTimeout(function () {
            button.textContent = original;
            button.classList.remove('is-copied');
          }, 1800);
        });
      });
    });

    document.documentElement.classList.add('copy-ready');
  }

  function initMobileMenu() {
    var menu = document.querySelector('.mobile-menu');
    if (!menu) return;

    var summary = menu.querySelector('summary');
    var links = menu.querySelectorAll('a');

    links.forEach(function (link) {
      link.addEventListener('click', function () {
        menu.open = false;
      });
    });

    document.addEventListener('click', function (event) {
      if (menu.open && !menu.contains(event.target)) {
        menu.open = false;
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        if (summary) summary.focus();
      }
    });
  }

  function initActiveNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.desktop-nav a[href^="#"]'));
    if (!links.length) return;

    var sections = links.map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    }).filter(Boolean);
    if (!sections.length) return;

    var scheduled = false;

    function update() {
      scheduled = false;
      var threshold = window.innerHeight * 0.36;
      var activeHash = null;

      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= threshold) {
          activeHash = '#' + section.id;
        }
      });

      links.forEach(function (link) {
        var active = link.getAttribute('href') === activeHash;
        link.classList.toggle('is-active', active);
        if (active) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function schedule() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', update, { once: true });
    update();
  }

  function initReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    var selectors = [
      '.section-head',
      '.craft-grid',
      '.flow-step',
      '.specimen',
      '.anatomy-side',
      '.example',
      '.quality-grid',
      '.install-grid',
      '.section-end-link'
    ];
    var elements = [];
    selectors.forEach(function (selector) {
      Array.prototype.push.apply(elements, Array.prototype.slice.call(document.querySelectorAll(selector)));
    });
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    elements.forEach(function (element) {
      element.classList.add('reveal');
      observer.observe(element);
    });
  }

  safe(initMobileMenu);
  safe(initActiveNav);
  safe(initCopyButtons);
  safe(initReveal);
})();
