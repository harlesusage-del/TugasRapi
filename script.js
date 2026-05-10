/**
 * ================================================================
 *  TUGAS RAPI — script.js
 *  Premium Academic Service Website
 *
 *  Table of Contents:
 *  01. Config & Constants
 *  02. Utility Functions
 *  03. Navbar — Scroll Behaviour & Active Link
 *  04. Mobile Menu — Toggle & Close
 *  05. Smooth Scroll
 *  06. Scroll Reveal — Intersection Observer
 *  07. Stats Counter Animation
 *  08. Portfolio Filter
 *  09. Portfolio Modal
 *  10. QC Progress Bar Animation
 *  11. Floating WA Button — Scroll Visibility
 *  12. Keyboard Navigation & Focus Trap (Modal)
 *  13. Init — DOMContentLoaded
 * ================================================================
 */

'use strict';

/* ================================================================
   01. CONFIG & CONSTANTS
================================================================ */

const CONFIG = {
  // Navbar
  SCROLL_THRESHOLD:       80,    // px before navbar gets is-scrolled class
  ACTIVE_LINK_OFFSET:     120,   // px offset for active nav link detection

  // Counter animation
  COUNTER_DURATION:       1800,  // ms — total count-up time
  COUNTER_EASE_STEPS:     60,    // RAF steps for smooth easing

  // Scroll reveal
  REVEAL_THRESHOLD:       0.12,  // 12% of element must be visible
  REVEAL_ROOT_MARGIN:     '0px 0px -60px 0px',

  // WA button
  WA_HIDE_THRESHOLD:      300,   // px scrolled before WA button appears

  // Portfolio filter animation
  FILTER_STAGGER:         60,    // ms stagger between card animations

  // Modal
  MODAL_ANIMATION_MS:     300,   // must match CSS transition duration

  // QC progress animation trigger threshold
  QC_THRESHOLD:           0.3,
};

// All section IDs for nav link highlighting
const NAV_SECTION_IDS = ['hero', 'stats', 'why-us', 'portfolio', 'testimonials', 'how-it-works', 'pricing', 'qc', 'cta'];


/* ================================================================
   02. UTILITY FUNCTIONS
================================================================ */

/**
 * Safely query a single element — returns null without throwing.
 * @param {string} selector
 * @param {Element|Document} [context=document]
 * @returns {Element|null}
 */
const $ = (selector, context = document) => context.querySelector(selector);

/**
 * Safely query multiple elements — always returns an array.
 * @param {string} selector
 * @param {Element|Document} [context=document]
 * @returns {Element[]}
 */
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

/**
 * Easing function: ease-out cubic
 * t = progress 0→1, returns eased value 0→1
 * @param {number} t
 * @returns {number}
 */
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Clamp a number between min and max.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/**
 * Debounce — wraps a function so it only fires after `delay` ms of silence.
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Throttle — wraps a function so it fires at most once per `limit` ms.
 * @param {Function} fn
 * @param {number} limit
 * @returns {Function}
 */
const throttle = (fn, limit) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn(...args);
    }
  };
};

/**
 * PrefersReducedMotion — check system preference.
 * @returns {boolean}
 */
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ================================================================
   03. NAVBAR — SCROLL BEHAVIOUR & ACTIVE LINK
================================================================ */

const initNavbar = () => {
  const navbar    = $('#navbar');
  const navLinks  = $$('.nav-link');
  const sections  = NAV_SECTION_IDS
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (!navbar) return;

  // --- Scroll class toggle ---
  const onScroll = throttle(() => {
    const scrollY = window.scrollY;

    // Scrolled state for visual treatment
    navbar.classList.toggle('is-scrolled', scrollY > CONFIG.SCROLL_THRESHOLD);

    // Active nav link highlight
    highlightActiveNavLink(scrollY, sections, navLinks);
  }, 100);

  window.addEventListener('scroll', onScroll, { passive: true });

  // Run once on load in case page is pre-scrolled
  onScroll();
};

/**
 * Determines which section is currently in view and marks
 * the corresponding nav link as active.
 * @param {number} scrollY
 * @param {Element[]} sections
 * @param {Element[]} navLinks
 */
const highlightActiveNavLink = (scrollY, sections, navLinks) => {
  let currentId = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - CONFIG.ACTIVE_LINK_OFFSET;
    if (scrollY >= sectionTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href'); // e.g. "#why-us"
    const isActive = href === `#${currentId}`;
    link.classList.toggle('is-active', isActive);
    link.setAttribute('aria-current', isActive ? 'true' : 'false');
  });
};


/* ================================================================
   04. MOBILE MENU — TOGGLE & CLOSE
================================================================ */

const initMobileMenu = () => {
  const hamburger   = $('#hamburger');
  const mobileMenu  = $('#mobile-menu');
  const mobileLinks = $$('.mobile-nav-link', mobileMenu);

  if (!hamburger || !mobileMenu) return;

  let isOpen = false;

  /**
   * Open the mobile menu.
   */
  const openMenu = () => {
    isOpen = true;
    mobileMenu.removeAttribute('hidden');
    hamburger.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Trap focus — move focus to first link
    const firstLink = $('a, button', mobileMenu);
    if (firstLink) {
      // Slight delay to allow animation to start
      setTimeout(() => firstLink.focus(), 50);
    }
  };

  /**
   * Close the mobile menu.
   */
  const closeMenu = () => {
    isOpen = false;
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    // Wait for CSS transition before hiding
    setTimeout(() => {
      mobileMenu.setAttribute('hidden', '');
    }, CONFIG.MODAL_ANIMATION_MS);
  };

  // Hamburger button toggle
  hamburger.addEventListener('click', () => {
    if (isOpen) closeMenu();
    else openMenu();
  });

  // Close on nav link click (smooth scroll will handle the rest)
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (isOpen) closeMenu();
    });
  });

  // Also close if WA button inside mobile menu is clicked
  const mobileWaBtn = $('.btn--primary', mobileMenu);
  if (mobileWaBtn) {
    mobileWaBtn.addEventListener('click', () => {
      if (isOpen) closeMenu();
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeMenu();
      hamburger.focus(); // Return focus to trigger
    }
  });

  // Close when clicking outside the menu area
  document.addEventListener('click', (e) => {
    if (
      isOpen &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Close menu on resize to desktop
  window.addEventListener('resize', debounce(() => {
    if (window.innerWidth > 1024 && isOpen) {
      closeMenu();
    }
  }, 200));
};


/* ================================================================
   05. SMOOTH SCROLL
================================================================ */

const initSmoothScroll = () => {
  const navbar = $('#navbar');

  /**
   * Handle anchor link clicks for smooth scrolling.
   * Native CSS scroll-behavior: smooth handles most cases,
   * but this gives us offset control for the fixed navbar.
   */
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('a[href^="#"]');
    if (!trigger) return;

    const targetId = trigger.getAttribute('href').slice(1);
    if (!targetId) return;

    const target = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();

    const navHeight = navbar ? navbar.offsetHeight : 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    if (prefersReducedMotion()) {
      window.scrollTo({ top: targetTop });
    } else {
      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      });
    }

    // Update URL without jumping
    history.pushState(null, '', `#${targetId}`);

    // Move focus to target for accessibility
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    target.addEventListener('blur', () => {
      target.removeAttribute('tabindex');
    }, { once: true });
  });
};


/* ================================================================
   06. SCROLL REVEAL — INTERSECTION OBSERVER
================================================================ */

const initScrollReveal = () => {
  if (prefersReducedMotion()) return;

  // Elements to reveal on scroll
  const revealSelectors = [
    '.stat-card',
    '.feature-card',
    '.portfolio-card',
    '.testimonial-card',
    '.step-card',
    '.pricing-card',
    '.qc-checklist__item',
    '.section-header',
    '.pricing__statement',
    '.final-cta__inner > *',
    '.hero__content > *',
    '.qc-section__content > *',
    '.qc-section__visual',
    '.pricing__note',
  ];

  const elements = $$(revealSelectors.join(', '));

  // Add reveal class and stagger delays for grid items
  elements.forEach((el, index) => {
    el.classList.add('reveal');

    // Stagger siblings inside grid/list containers
    const parent = el.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(c =>
        c.classList.contains('reveal')
      );
      const siblingIndex = siblings.indexOf(el);
      if (siblingIndex > 0 && siblingIndex <= 4) {
        el.classList.add(`reveal-delay-${siblingIndex}`);
      }
    }
  });

  // Create the observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Once revealed, no need to keep observing
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: CONFIG.REVEAL_THRESHOLD,
      rootMargin: CONFIG.REVEAL_ROOT_MARGIN,
    }
  );

  elements.forEach(el => observer.observe(el));
};


/* ================================================================
   07. STATS COUNTER ANIMATION
================================================================ */

const initStatsCounter = () => {
  const counters = $$('.stat-card__number[data-count]');
  if (!counters.length) return;

  // Use IntersectionObserver to trigger only when visible
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
};

/**
 * Animate a counter element from 0 to its data-count value.
 * @param {Element} el
 */
const animateCounter = (el) => {
  const target  = parseInt(el.dataset.count, 10);
  const suffix  = el.dataset.suffix || '';
  const duration = CONFIG.COUNTER_DURATION;
  const startTime = performance.now();

  // If reduced motion, just set final value
  if (prefersReducedMotion()) {
    el.textContent = target + suffix;
    return;
  }

  const tick = (currentTime) => {
    const elapsed  = currentTime - startTime;
    const progress = clamp(elapsed / duration, 0, 1);
    const eased    = easeOutCubic(progress);
    const current  = Math.round(eased * target);

    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      // Ensure exact final value
      el.textContent = target + suffix;
    }
  };

  requestAnimationFrame(tick);
};


/* ================================================================
   08. PORTFOLIO FILTER
================================================================ */

const initPortfolioFilter = () => {
  const filterBtns   = $$('.filter-btn');
  const portfolioGrid = $('#portfolio-grid');
  const cards        = $$('.portfolio-card', portfolioGrid);

  if (!filterBtns.length || !cards.length) return;

  let currentFilter = 'all';

  /**
   * Filter cards by category with a smooth stagger animation.
   * @param {string} filter
   */
  const filterCards = (filter) => {
    if (filter === currentFilter) return;
    currentFilter = filter;

    let visibleIndex = 0;

    cards.forEach((card) => {
      const category = card.dataset.category || '';
      const shouldShow = filter === 'all' || category === filter;

      if (shouldShow) {
        // Remove hidden state and stagger the reveal
        card.classList.remove('is-hidden');

        if (!prefersReducedMotion()) {
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';

          setTimeout(() => {
            card.style.transition = 'opacity 320ms ease, transform 320ms ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, visibleIndex * CONFIG.FILTER_STAGGER);
        }

        visibleIndex++;
      } else {
        // Hide with a quick fade-out
        if (!prefersReducedMotion()) {
          card.style.transition = 'opacity 180ms ease';
          card.style.opacity = '0';
          setTimeout(() => {
            card.classList.add('is-hidden');
            card.style.opacity = '';
            card.style.transform = '';
            card.style.transition = '';
          }, 180);
        } else {
          card.classList.add('is-hidden');
        }
      }
    });
  };

  // Attach click handlers to filter buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active state & aria
      filterBtns.forEach(b => {
        b.classList.remove('filter-btn--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('filter-btn--active');
      btn.setAttribute('aria-selected', 'true');

      filterCards(filter);
    });

    // Keyboard: Enter and Space trigger click
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });
};


/* ================================================================
   09. PORTFOLIO MODAL
================================================================ */

const initPortfolioModal = () => {
  const overlay     = $('#modal-overlay');
  const modal       = $('#modal');
  const closeBtn    = $('#modal-close');
  const cards       = $$('.portfolio-card');

  // Modal content targets
  const modalTag      = $('#modal-tag');
  const modalTitle    = $('#modal-title');
  const modalProblem  = $('#modal-problem');
  const modalSolution = $('#modal-solution');
  const modalResult   = $('#modal-result');

  if (!overlay || !modal || !closeBtn) return;

  // Focusable elements inside modal for focus trap
  const getFocusableElements = () =>
    $$('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])', modal)
      .filter(el => !el.hasAttribute('disabled') && !el.closest('[hidden]'));

  let lastFocusedElement = null;

  /**
   * Populate modal with data from a portfolio card and open it.
   * @param {Element} card
   */
  const openModal = (card) => {
    const { title, tag, problem, solution, result } = card.dataset;

    // Populate fields
    if (modalTag)      modalTag.textContent      = tag      || '';
    if (modalTitle)    modalTitle.textContent     = title    || '';
    if (modalProblem)  modalProblem.textContent   = problem  || '';
    if (modalSolution) modalSolution.textContent  = solution || '';
    if (modalResult)   modalResult.textContent    = result   || '';

    // Remember what was focused before opening
    lastFocusedElement = document.activeElement;

    // Show overlay
    overlay.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';

    // Move focus into modal after animation
    setTimeout(() => {
      const focusable = getFocusableElements();
      if (focusable.length) {
        focusable[0].focus();
      } else {
        modal.focus();
      }
    }, CONFIG.MODAL_ANIMATION_MS);
  };

  /**
   * Close the modal and restore focus.
   */
  const closeModal = () => {
    document.body.style.overflow = '';

    // Trigger CSS out-animation by hiding
    overlay.setAttribute('hidden', '');

    // Restore focus to the element that opened the modal
    if (lastFocusedElement) {
      setTimeout(() => {
        lastFocusedElement.focus();
        lastFocusedElement = null;
      }, CONFIG.MODAL_ANIMATION_MS);
    }
  };

  // Open modal on card click
  cards.forEach(card => {
    card.addEventListener('click', () => openModal(card));

    // Keyboard: Enter and Space open modal
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card);
      }
    });
  });

  // Close on button click
  closeBtn.addEventListener('click', closeModal);

  // Close on overlay background click (not on modal itself)
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hasAttribute('hidden')) {
      closeModal();
    }
  });

  // Focus trap inside modal
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;

    const focusable = getFocusableElements();
    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      // Shift+Tab: wrap from first to last
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      // Tab: wrap from last to first
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
};


/* ================================================================
   10. QC PROGRESS BAR ANIMATION
================================================================ */

const initQCProgressAnimation = () => {
  const progressFills = $$('.qc-progress-fill');
  if (!progressFills.length) return;

  // Store original widths, reset to 0
  const originalWidths = progressFills.map(el => el.style.width || '100%');
  progressFills.forEach(el => {
    el.style.width = '0%';
    el.style.transition = 'none';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Stagger each bar's animation
          progressFills.forEach((fill, i) => {
            setTimeout(() => {
              fill.style.transition = `width ${800 + i * 100}ms cubic-bezier(0.4, 0, 0.2, 1)`;
              fill.style.width = originalWidths[i];
            }, i * 150 + 200);
          });

          observer.disconnect();
        }
      });
    },
    { threshold: CONFIG.QC_THRESHOLD }
  );

  // Observe the QC visual section
  const qcVisual = $('.qc-section__visual');
  if (qcVisual) observer.observe(qcVisual);
};


/* ================================================================
   11. FLOATING WA BUTTON — SCROLL VISIBILITY & INTERACTION
================================================================ */

const initWAButton = () => {
  const waBtn = $('#wa-float');
  if (!waBtn) return;

  // Initial state — hidden below fold until user scrolls
  waBtn.style.transition =
    'opacity 350ms ease, transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1)';
  waBtn.style.opacity   = '0';
  waBtn.style.transform = 'scale(0.7) translateY(12px)';
  waBtn.style.pointerEvents = 'none';

  let isVisible = false;

  const updateVisibility = throttle(() => {
    const scrollY = window.scrollY;
    const shouldShow = scrollY > CONFIG.WA_HIDE_THRESHOLD;

    if (shouldShow && !isVisible) {
      isVisible = true;
      waBtn.style.opacity       = '1';
      waBtn.style.transform     = 'scale(1) translateY(0)';
      waBtn.style.pointerEvents = 'auto';
    } else if (!shouldShow && isVisible) {
      isVisible = false;
      waBtn.style.opacity       = '0';
      waBtn.style.transform     = 'scale(0.7) translateY(12px)';
      waBtn.style.pointerEvents = 'none';
    }
  }, 100);

  window.addEventListener('scroll', updateVisibility, { passive: true });

  // Run once immediately
  updateVisibility();
};


/* ================================================================
   12. KEYBOARD NAVIGATION & FOCUS TRAP (MODAL)
================================================================ */
// Note: Focus trap logic is embedded in initPortfolioModal (section 09).
// This section handles global keyboard accessibility enhancements.

const initKeyboardNav = () => {
  // Allow portfolio filter buttons to be navigated with arrow keys
  const filterBtns = $$('.filter-btn');

  filterBtns.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      let targetIndex = index;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        targetIndex = (index + 1) % filterBtns.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        targetIndex = (index - 1 + filterBtns.length) % filterBtns.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        targetIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        targetIndex = filterBtns.length - 1;
      } else {
        return; // Not a navigation key
      }

      filterBtns[targetIndex].focus();
    });
  });
};


/* ================================================================
   13. HERO ENTRANCE ANIMATION
================================================================ */

const initHeroEntrance = () => {
  if (prefersReducedMotion()) return;

  // Hero content children enter with staggered fade-up
  const heroChildren = $$('.hero__content > *');
  const heroVisual   = $('.hero__visual');

  heroChildren.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 600ms ease ${i * 100}ms, transform 600ms cubic-bezier(0.4, 0, 0.2, 1) ${i * 100}ms`;
  });

  if (heroVisual) {
    heroVisual.style.opacity   = '0';
    heroVisual.style.transform = 'translateX(32px) scale(0.97)';
    heroVisual.style.transition = 'opacity 700ms ease 300ms, transform 700ms cubic-bezier(0.4, 0, 0.2, 1) 300ms';
  }

  // Trigger on next frame to ensure initial state is painted
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroChildren.forEach(el => {
        el.style.opacity   = '1';
        el.style.transform = 'translateY(0)';
      });

      if (heroVisual) {
        heroVisual.style.opacity   = '1';
        heroVisual.style.transform = 'translateX(0) scale(1)';
      }
    });
  });
};


/* ================================================================
   14. NAVBAR LOGO HOVER EFFECT
================================================================ */

const initLogoEffect = () => {
  const logoMark = $('.logo-mark');
  if (!logoMark) return;

  logoMark.addEventListener('mouseenter', () => {
    if (prefersReducedMotion()) return;
    logoMark.style.transition = 'transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1)';
    logoMark.style.transform  = 'rotate(-8deg) scale(1.1)';
  });

  logoMark.addEventListener('mouseleave', () => {
    logoMark.style.transform = 'rotate(0deg) scale(1)';
  });
};


/* ================================================================
   15. ACTIVE SECTION HIGHLIGHT IN QC VISUAL
================================================================ */

const initQCCardInteraction = () => {
  // Make each QC checklist item subtly highlight on hover
  const items = $$('.qc-checklist__item');

  items.forEach((item) => {
    item.style.transition = 'background-color 200ms ease, transform 200ms ease';
    item.style.borderRadius = '10px';
    item.style.padding      = '6px 8px';
    item.style.marginInline = '-8px';
    item.style.cursor       = 'default';

    item.addEventListener('mouseenter', () => {
      if (prefersReducedMotion()) return;
      item.style.backgroundColor = '#F0F4FF';
      item.style.transform        = 'translateX(4px)';
    });

    item.addEventListener('mouseleave', () => {
      item.style.backgroundColor = '';
      item.style.transform        = '';
    });
  });
};


/* ================================================================
   16. TESTIMONIAL CARD INTERACTION
================================================================ */

const initTestimonialInteraction = () => {
  if (prefersReducedMotion()) return;

  const cards = $$('.testimonial-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      // Slightly dim other cards for focus effect
      cards.forEach(other => {
        if (other !== card) {
          other.style.transition = 'opacity 250ms ease';
          other.style.opacity    = '0.65';
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      cards.forEach(other => {
        other.style.opacity = '';
      });
    });
  });
};


/* ================================================================
   17. PRICING CARD INTERACTION
================================================================ */

const initPricingInteraction = () => {
  if (prefersReducedMotion()) return;

  const cards = $$('.pricing-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      cards.forEach(other => {
        if (other !== card) {
          other.style.transition = 'opacity 250ms ease, transform 250ms ease';
          other.style.opacity    = '0.7';
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      cards.forEach(other => {
        other.style.opacity   = '';
        other.style.transform = '';
      });
    });
  });
};


/* ================================================================
   18. STEP CARD SEQUENTIAL HIGHLIGHT
================================================================ */

const initStepCardAnimation = () => {
  if (prefersReducedMotion()) return;

  const steps = $$('.step-card');
  if (steps.length < 2) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Stagger the number counter visibility
          steps.forEach((step, i) => {
            setTimeout(() => {
              const numEl = step.querySelector('.step-card__number');
              if (numEl) {
                numEl.style.transition = 'color 400ms ease';
                numEl.style.color      = 'var(--color-accent)';
                numEl.style.opacity    = '1';
              }
            }, i * 200);
          });

          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const stepsSection = $('.how-it-works');
  if (stepsSection) observer.observe(stepsSection);
};


/* ================================================================
   19. COPY-TO-CLIPBOARD FOR PHONE NUMBER (Optional UX)
================================================================ */

const initPhoneInteraction = () => {
  // If any element has data-copy attribute, enable clipboard copy
  const copyEls = $$('[data-copy]');

  copyEls.forEach(el => {
    el.style.cursor = 'pointer';
    el.setAttribute('title', 'Klik untuk salin');

    el.addEventListener('click', async () => {
      const text = el.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);

        // Visual feedback
        const original = el.textContent;
        el.textContent = '✓ Tersalin!';
        setTimeout(() => {
          el.textContent = original;
        }, 2000);
      } catch {
        // Clipboard API not available — silently fail
      }
    });
  });
};


/* ================================================================
   20. PERFORMANCE: LAZY LOAD IMAGES (future-proof)
================================================================ */

const initLazyImages = () => {
  // Uses native loading="lazy" attribute — this is a polyfill fallback
  if ('loading' in HTMLImageElement.prototype) return; // Native support

  const images = $$('img[loading="lazy"]');
  if (!images.length) return;

  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        imgObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imgObserver.observe(img));
};


/* ================================================================
   21. ERROR BOUNDARY — Global uncaught error handler
================================================================ */

window.addEventListener('error', (e) => {
  // Silently log without breaking user experience
  console.warn('[TugasRapi] Script error caught:', e.message);
});

window.addEventListener('unhandledrejection', (e) => {
  console.warn('[TugasRapi] Unhandled promise rejection:', e.reason);
});


/* ================================================================
   13. INIT — DOMContentLoaded
================================================================ */

/**
 * Master initializer — runs all modules after DOM is ready.
 * Order matters: layout-critical modules first.
 */
const init = () => {
  // --- Phase 1: Layout & Navigation (immediate) ---
  initNavbar();
  initMobileMenu();
  initSmoothScroll();

  // --- Phase 2: Hero entrance (immediate, visual impact) ---
  initHeroEntrance();
  initLogoEffect();

  // --- Phase 3: Interactive components ---
  initPortfolioFilter();
  initPortfolioModal();
  initKeyboardNav();

  // --- Phase 4: Scroll-driven animations ---
  initScrollReveal();
  initStatsCounter();
  initQCProgressAnimation();
  initStepCardAnimation();
  initWAButton();

  // --- Phase 5: Micro-interactions ---
  initTestimonialInteraction();
  initPricingInteraction();
  initQCCardInteraction();

  // --- Phase 6: Utilities ---
  initPhoneInteraction();
  initLazyImages();

  // Log init confirmation in development
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('%c[TugasRapi] ✅ All modules initialized', 'color: #059669; font-weight: bold;');
  }
};

// Bootstrap
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM already parsed (script loaded with defer/async)
  init();
}
