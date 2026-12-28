// Sparkfully — shared site behavior (no dependencies)

document.addEventListener('DOMContentLoaded', function () {
  initLucideIcons();
  initHeaderScroll();
  initMobileNav();
  initScrollReveal();
  initFaqAccordion();
  initOnboardingForm();
  initFooterYear();
  initPortfolioFilters();
  initWorkCarousel();
  initPortfolioSets();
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

  document.querySelectorAll('.nav-logo, .nav-primary a').forEach(function (link) {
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

// ---- Homepage: selected work carousel ---------------------------------
// The strip is a real scroll container, so swipe, trackpad and wheel work
// natively. Auto-movement advances scrollLeft. For the loop, a hidden copy of
// the cards sits on each side of the real set (which stays in the middle).

function initWorkCarousel() {
  var root = document.querySelector('.work-carousel');
  if (!root) return;

  var strip = root.querySelector('.work-strip');
  var pauseBtn = root.querySelector('.work-pause');
  var originals = Array.prototype.slice.call(strip.querySelectorAll('.work-card'));
  var count = originals.length;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduce = motionQuery.matches;
  var SPEED = 45; // px per second

  // Reduced motion gets a plain, finite strip: no copies, no movement
  if (!reduce) {
    var before = document.createDocumentFragment();
    var after = document.createDocumentFragment();
    [before, after].forEach(function (fragment) {
      originals.forEach(function (card) {
        var copy = card.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.tabIndex = -1;
        fragment.appendChild(copy);
      });
    });
    strip.insertBefore(before, originals[0]);
    strip.appendChild(after);
  }
  pauseBtn.hidden = reduce;
  motionQuery.addEventListener('change', function () { window.location.reload(); });

  var cards = Array.prototype.slice.call(strip.querySelectorAll('.work-card'));

  var pos = 0;          // our own sub-pixel position
  var expected = 0;     // scrollLeft as the browser reported it after our write
  var frame = null;
  var lastTime = null;
  var holdUntil = 0;
  var glideUntil = 0;   // an arrow-driven smooth scroll is in progress
  var glideTarget = 0;
  var userPaused = false;
  var hovering = false;
  var focused = false;
  var touching = false;
  var dragging = false;
  var lightboxOpen = false;
  var onScreen = false;

  function pad() { return parseFloat(getComputedStyle(strip).paddingLeft) || 0; }
  function cardLeft(card) { return card.offsetLeft - pad(); }
  function loopWidth() { return reduce ? 0 : originals[0].offsetLeft - cards[0].offsetLeft; }

  function hold(ms) { holdUntil = Math.max(holdUntil, performance.now() + ms); }

  function moveTo(x) {
    strip.scrollLeft = x;
    pos = x;
    expected = strip.scrollLeft;
  }

  // Keep the position inside the middle copy; the jump is exactly one set
  function wrap() {
    var width = loopWidth();
    if (!width) return;
    var x = strip.scrollLeft;
    var shift = x >= 2 * width ? -width : (x < width - 1 ? width : 0);
    if (!shift) return;
    moveTo(x + shift);
    dragStartScroll += shift;
  }

  function tick(time) {
    var delta = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;

    // An arrow-driven scroll lasts until it arrives (with a safety timeout)
    if (glideUntil && (Math.abs(strip.scrollLeft - glideTarget) <= 1 || performance.now() >= glideUntil)) {
      glideUntil = 0;
      pos = expected = strip.scrollLeft;
    }

    if (!glideUntil) {
      if (Math.abs(strip.scrollLeft - expected) > 1.5) {
        // The visitor moved it
        pos = expected = strip.scrollLeft;
        hold(2500);
      } else if (!reduce && !userPaused && !hovering && !focused && !touching &&
                 !dragging && !lightboxOpen && time > holdUntil) {
        pos += SPEED * delta;
        strip.scrollLeft = pos;
        expected = strip.scrollLeft;
      }
      wrap();
    }
    frame = window.requestAnimationFrame(tick);
  }

  // No work at all while the tab is hidden or the section is off screen
  function updateLoop() {
    var wanted = onScreen && !document.hidden;
    if (wanted && frame === null) {
      lastTime = null;
      frame = window.requestAnimationFrame(tick);
    } else if (!wanted && frame !== null) {
      window.cancelAnimationFrame(frame);
      frame = null;
    }
  }

  new IntersectionObserver(function (entries) {
    onScreen = entries[entries.length - 1].isIntersecting;
    updateLoop();
  }).observe(strip);
  document.addEventListener('visibilitychange', updateLoop);

  // ---- Arrows: one card at a time
  function step(direction) {
    var gliding = performance.now() < glideUntil;
    var from = gliding ? glideTarget : strip.scrollLeft;
    var width = loopWidth();
    if (width) {
      var shift = from >= 2 * width ? -width : (from < width - 1 ? width : 0);
      if (shift) {
        moveTo(strip.scrollLeft + shift);
        from += shift;
      }
    }

    var index = 0;
    cards.forEach(function (card, i) {
      if (Math.abs(cardLeft(card) - from) < Math.abs(cardLeft(cards[index]) - from)) index = i;
    });
    var next = Math.max(0, Math.min(cards.length - 1, index + direction));
    // Mid-card (after drifting), "previous" first returns to this card's start
    if (direction < 0 && from - cardLeft(cards[index]) > 2) next = index;
    if (direction > 0 && cardLeft(cards[index]) - from > 2) next = index;

    glideTarget = cardLeft(cards[next]);
    glideUntil = performance.now() + (reduce ? 0 : 2000);
    hold(4000);
    strip.scrollTo({ left: glideTarget, behavior: reduce ? 'auto' : 'smooth' });
    if (reduce) pos = expected = strip.scrollLeft;
  }

  root.querySelector('.work-prev').addEventListener('click', function () { step(-1); });
  root.querySelector('.work-next').addEventListener('click', function () { step(1); });

  strip.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  });

  pauseBtn.addEventListener('click', function () {
    userPaused = !userPaused;
    // An explicit "play" should not wait out an earlier hold
    if (!userPaused) holdUntil = 0;
    pauseBtn.setAttribute('aria-pressed', String(userPaused));
    pauseBtn.setAttribute('aria-label', userPaused ? 'Play movement' : 'Pause movement');
    pauseBtn.querySelector('path').setAttribute('d', userPaused ? 'M7 5l12 7-12 7z' : 'M9 5v14M15 5v14');
  });

  // ---- Pause on hover, keyboard focus and touch
  strip.addEventListener('pointerenter', function (event) {
    if (event.pointerType === 'mouse') hovering = true;
  });
  strip.addEventListener('pointerleave', function (event) {
    if (event.pointerType !== 'mouse') return;
    hovering = false;
    hold(800);
  });
  strip.addEventListener('focusin', function (event) {
    if (!event.target.matches(':focus-visible')) return;
    focused = true;
    if (event.target !== strip) moveTo(cardLeft(event.target));
  });
  strip.addEventListener('focusout', function (event) {
    if (!strip.contains(event.relatedTarget)) focused = false;
  });
  strip.addEventListener('touchstart', function () { touching = true; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (type) {
    strip.addEventListener(type, function (event) {
      touching = event.touches.length > 0;
      hold(2500);
    }, { passive: true });
  });

  // ---- Mouse drag
  var pointerDown = false;
  var dragStartX = 0;
  var dragStartScroll = 0;

  // Stops text selection, and keeps a mouse click from focusing a hidden copy
  strip.addEventListener('mousedown', function (event) { event.preventDefault(); });

  strip.addEventListener('pointerdown', function (event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pointerDown = true;
    dragging = false;
    glideUntil = 0;
    dragStartX = event.clientX;
    dragStartScroll = strip.scrollLeft;
  });
  window.addEventListener('pointermove', function (event) {
    if (!pointerDown) return;
    var distance = event.clientX - dragStartX;
    if (!dragging && Math.abs(distance) > 6) {
      dragging = true;
      strip.classList.add('is-dragging');
    }
    if (dragging) moveTo(dragStartScroll - distance);
  });

  var suppressClick = false;
  function endDrag() {
    if (!pointerDown) return;
    pointerDown = false;
    if (!dragging) return;
    dragging = false;
    strip.classList.remove('is-dragging');
    hold(2500);
    // The click that follows a drag arrives before this timeout
    suppressClick = true;
    window.setTimeout(function () { suppressClick = false; }, 0);
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // ---- Lightbox
  var lightbox = root.querySelector('.work-lightbox');
  var lightboxImg = lightbox.querySelector('.work-lb-img');
  var current = 0;
  var opener = null;

  // Largest file listed in the card's markup, in the format the browser chose
  function largest(img) {
    var list = /\.webp$/.test(img.currentSrc)
      ? img.parentNode.querySelector('source').getAttribute('srcset')
      : img.getAttribute('srcset');
    return list.split(',').pop().trim().split(' ')[0];
  }

  function show(index) {
    current = (index + count) % count;
    var img = originals[current].querySelector('img');
    lightboxImg.src = largest(img);
    lightboxImg.alt = img.alt;
  }

  cards.forEach(function (card, i) {
    card.addEventListener('click', function () {
      if (suppressClick) return;
      opener = originals[i % count];
      lightboxOpen = true;
      show(i % count);
      document.body.classList.add('work-lb-open');
      lightbox.showModal();
    });
  });

  lightbox.addEventListener('close', function () {
    lightboxOpen = false;
    hovering = false;
    hold(800);
    document.body.classList.remove('work-lb-open');
    if (opener) {
      var x = strip.scrollLeft;
      opener.focus({ preventScroll: true });
      // Keyboard users get the focused card brought back into view
      if (!opener.matches(':focus-visible')) moveTo(x);
    }
  });

  lightbox.querySelector('.work-lb-close').addEventListener('click', function () { lightbox.close(); });
  lightbox.querySelector('.work-lb-prev').addEventListener('click', function () { show(current - 1); });
  lightbox.querySelector('.work-lb-next').addEventListener('click', function () { show(current + 1); });
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight') show(current + 1);
    else if (event.key === 'ArrowLeft') show(current - 1);
    else if (event.key === 'Tab') {
      var buttons = Array.prototype.slice.call(lightbox.querySelectorAll('button'));
      var at = buttons.indexOf(document.activeElement);
      event.preventDefault();
      buttons[(at + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
    }
  });

  // Start on the real set, and hold the same place when the width changes
  var lastWidth = window.innerWidth;
  var lastLoop = loopWidth();
  moveTo(lastLoop);
  window.addEventListener('resize', function () {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    var width = loopWidth();
    if (width && lastLoop) moveTo(width + (pos - lastLoop) * width / lastLoop);
    lastLoop = width;
    glideUntil = 0;
  });
}

// ---- Portfolio: listing image set arrows -------------------------------

function initPortfolioSets() {
  document.querySelectorAll('.portfolio-sets, .brand-story-track').forEach(initPortfolioSet);
}

function initPortfolioSet(strip) {
  var prev = strip.parentNode.querySelector('.portfolio-sets-prev');
  var next = strip.parentNode.querySelector('.portfolio-sets-next');

  function step(direction) {
    var sets = strip.children;
    var width = sets[1].offsetLeft - sets[0].offsetLeft;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollBy({ left: direction * width, behavior: reduce ? 'auto' : 'smooth' });
  }

  // Grey out the arrow that has nowhere left to go
  function update() {
    prev.disabled = strip.scrollLeft <= 1;
    next.disabled = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 1;
  }

  // Fade slides out as they leave the strip and back in as they arrive
  if ('IntersectionObserver' in window) {
    var fader = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-faded', entry.intersectionRatio < 0.6);
      });
    }, { root: strip, threshold: 0.6 });
    Array.prototype.forEach.call(strip.children, function (slide) { fader.observe(slide); });
  }

  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  strip.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
