// Spark Brand Media — shared site behavior (no dependencies)

document.addEventListener('DOMContentLoaded', function () {
  initLucideIcons();
  initHeaderScroll();
  initMobileNav();
  initScrollReveal();
  initFaqAccordion();
  initOnboardingForm();
  initFooterYear();
  initPortfolioFilters();
});

// ---- Portfolio: sticky section chips ---------------------------------------
// Highlights the chip for the section in view, keeps that chip visible in the
// swipeable row on small screens, and marks the bar as stuck so it can show
// its divider. Without JS the chips are still plain anchor links.

function initPortfolioFilters() {
  var bar = document.querySelector('.portfolio-filters-bar');
  if (!bar) return;

  var row = bar.querySelector('.portfolio-filters');
  var chips = Array.prototype.slice.call(row.querySelectorAll('.portfolio-chip'));
  var allChip = chips[0];
  var sections = chips.slice(1).map(function (chip) {
    return { chip: chip, el: document.querySelector(chip.getAttribute('href')) };
  }).filter(function (s) { return s.el; });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = null;
  var lockedUntilScrollEnds = false;
  var scrollEndTimer = null;
  var ticking = false;

  function setActive(chip) {
    if (chip === current) return;
    current = chip;
    chips.forEach(function (c) {
      var on = c === chip;
      c.classList.toggle('is-active', on);
      if (on) c.setAttribute('aria-current', 'location');
      else c.removeAttribute('aria-current');
    });
    // Keep the active chip in view when the row scrolls sideways (≤900px)
    if (row.scrollWidth > row.clientWidth) {
      var left = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
      row.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function update() {
    ticking = false;
    var barTop = parseFloat(getComputedStyle(bar).top) || 0;
    var barRect = bar.getBoundingClientRect();
    var stuck = barRect.top <= barTop + 0.5 && window.scrollY > 0;
    bar.classList.toggle('is-stuck', stuck);

    if (lockedUntilScrollEnds) return;

    // Until the bar is pinned the visitor is still at the page intro: "All
    // work". After that, the active section is the last one whose top has
    // passed a line a little below the chip bar.
    var line = barRect.bottom + 120;
    var active = allChip;
    if (stuck) {
      sections.forEach(function (s) {
        if (s.el.getBoundingClientRect().top <= line) active = s.chip;
      });
    }
    // At the very bottom the last section may never reach the line
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      active = sections[sections.length - 1].chip;
    }
    setActive(active);
  }

  function onScroll() {
    // After a chip click, hold its highlight until the smooth scroll settles
    // so the chips in between don't flicker on.
    if (lockedUntilScrollEnds) {
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(function () {
        lockedUntilScrollEnds = false;
        update();
      }, 150);
    }
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setActive(chip);
      lockedUntilScrollEnds = true;
      clearTimeout(scrollEndTimer);
      // If the page doesn't need to move, release the lock anyway
      scrollEndTimer = setTimeout(function () {
        lockedUntilScrollEnds = false;
      }, 1000);
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

// ---- Footer year ----------------------------------------------------

function initFooterYear() {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ---- Lucide icons ----------------------------------------------------

function initLucideIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

// ---- Sticky header border-on-scroll -------------------------------------

function initHeaderScroll() {
  var header = document.querySelector('.site-header');
  if (!header) return;

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 4);
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ---- Mobile nav toggle ---------------------------------------------------

function initMobileNav() {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav-primary');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---- Scroll reveal (fade/slide-in) ---------------------------------------

function initScrollReveal() {
  var targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (el) { observer.observe(el); });
}

// ---- FAQ accordion --------------------------------------------------------

function initFaqAccordion() {
  var items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(function (item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      items.forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// ---- Onboarding form: client-side validation only -------------------------
// No server-side processing happens here. See the TODO comments in
// onboarding.html for wiring this form up to a real Zoho Form endpoint.

function initOnboardingForm() {
  var form = document.getElementById('onboarding-form');
  if (!form) return;

  var successMessage = document.getElementById('form-success');

  form.addEventListener('submit', function (event) {
    var isValid = true;
    var firstInvalidField = null;

    form.querySelectorAll('[data-required], [required]').forEach(function (field) {
      var group = field.closest('.form-field');
      if (!group) return;

      var fieldValid = true;

      if (field.type === 'checkbox') {
        fieldValid = field.checked;
      } else if (field.type === 'email') {
        fieldValid = field.value.trim() !== '' && isValidEmail(field.value.trim());
      } else {
        fieldValid = field.value.trim() !== '';
      }

      group.classList.toggle('has-error', !fieldValid);

      if (!fieldValid) {
        isValid = false;
        if (!firstInvalidField) firstInvalidField = field;
      }
    });

    // "What do you need first?" requires at least one checked option
    var multiselect = form.querySelector('[data-multiselect-group]');
    if (multiselect) {
      var checked = multiselect.querySelectorAll('input[type="checkbox"]:checked');
      var group = multiselect.closest('.form-field');
      var groupValid = checked.length > 0;
      if (group) group.classList.toggle('has-error', !groupValid);
      if (!groupValid) {
        isValid = false;
        if (!firstInvalidField) firstInvalidField = multiselect;
      }
    }

    if (!isValid) {
      event.preventDefault();
      if (firstInvalidField && firstInvalidField.scrollIntoView) {
        firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Placeholder action URL — real submission will only work once the
    // action attribute is replaced with a live Zoho Form endpoint. Until
    // then, prevent default and show a friendly success state instead of
    // a broken network request.
    if (form.getAttribute('action') === 'ZOHO_FORM_ACTION_URL_HERE') {
      event.preventDefault();
      if (successMessage) {
        successMessage.classList.add('is-visible');
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
