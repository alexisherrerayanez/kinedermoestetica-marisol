/**
 * Marisol Guajardo · Kine Dermo Estética (Versión 2)
 * Integración de agenda en línea con Cal.com + paleta de marca.
 */

const WHATSAPP_NUMBER = '56995352506';
const CAL_LINK = 'alexis-herrera-yanez-bl1yul/agenda-de-citas';

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initServiceFilter();
  initServiceToCalendarLinks();
  initFaqAccordion();
  initCalComEmbed();
});

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggleBtn || !mobileNav) return;

  const closeMenu = () => {
    mobileNav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

function initServiceFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  if (!filterButtons.length || !serviceCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('is-active');
      button.setAttribute('aria-pressed', 'true');

      serviceCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

function initServiceToCalendarLinks() {
  const buttons = document.querySelectorAll('[data-book-service]');
  const badgeText = document.getElementById('calcom-selected-service');
  const agendaSection = document.getElementById('agenda');

  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      const chosen = btn.dataset.bookService;
      if (chosen && badgeText) {
        badgeText.textContent = chosen;
      }
      if (agendaSection) {
        agendaSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        if (other !== item && other.classList.contains('is-open')) {
          other.classList.remove('is-open');
          const otherTrigger = other.querySelector('.faq-trigger');
          const otherPanel = other.querySelector('.faq-panel');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.style.maxHeight = null;
        }
      });

      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : null;
    });
  });
}

function initCalComEmbed() {
  const container = document.getElementById('my-cal-inline');
  if (!container) return;

  (function (C, A, L) {
    const p = function (a, ar) {
      a.q.push(ar);
    };
    const d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        const cal = C.Cal;
        const ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement('script')).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else {
            p(cal, ar);
          }
          return;
        }
        p(cal, ar);
      };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');

  window.Cal('init', 'consulta-privada', { origin: 'https://app.cal.com' });

  window.Cal.ns['consulta-privada']('inline', {
    elementOrSelector: '#my-cal-inline',
    calLink: CAL_LINK,
    config: {
      layout: 'month_view',
      theme: 'light',
    },
  });

  window.Cal.ns['consulta-privada']('ui', {
    theme: 'light',
    cssVarsPerTheme: {
      light: {
        'cal-brand': '#6B4358',
        'cal-brand-emphasis': '#512F41',
        'cal-brand-text': '#FFFFFF',
        'cal-text': '#2B1F26',
        'cal-text-emphasis': '#3A202E',
        'cal-border': '#E8DCE5',
      },
    },
    hideEventTypeDetails: false,
    layout: 'month_view',
  });
}
