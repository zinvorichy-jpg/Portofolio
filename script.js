/* ══════════════════════════════════════════
   RICHY ZINVO — Portfolio Premium Dark
   script.js
══════════════════════════════════════════ */

'use strict';

/* ── YEAR ── */
(function () {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ── NAVBAR SCROLL ── */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── HAMBURGER MENU ── */
(function () {
  const btn     = document.getElementById('burgerBtn');
  const menu    = document.getElementById('navMenu');
  const overlay = document.getElementById('navOverlay');
  if (!btn || !menu || !overlay) return;

  function open() {
    menu.classList.add('open');
    overlay.classList.add('visible');
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    menu.classList.remove('open');
    overlay.classList.remove('visible');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggle() {
    menu.classList.contains('open') ? close() : open();
  }

  btn.addEventListener('click', toggle);
  overlay.addEventListener('click', close);

  // Close on nav link click
  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', close);
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) close();
  });
})();

/* ── SMOOTH SCROLL WITH NAVBAR OFFSET ── */
(function () {
  const navH = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();

      const offset = target.getBoundingClientRect().top + window.scrollY - navH() - 8;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
})();

/* ── ACTIVE NAV LINK ON SCROLL ── */
(function () {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const getNavH = () => {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--nav-h').trim();
    return parseFloat(v) * 16 || 64;
  };

  function setActive() {
    const scrollY = window.scrollY + getNavH() + 80;
    let current = '';
    sections.forEach(section => {
      if (scrollY >= section.offsetTop) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href').slice(1);
      link.classList.toggle('active', href === current);
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();

/* ── REVEAL ON SCROLL (IntersectionObserver) ── */
(function () {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    // Fallback: show all immediately
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();

/* ── SKILL BARS (IntersectionObserver) ── */
(function () {
  const skillsSection = document.getElementById('skills');
  const fills = document.querySelectorAll('.skill__fill');
  if (!fills.length || !skillsSection) return;

  let animated = false;

  function animateBars() {
    if (animated) return;
    animated = true;
    fills.forEach((fill, i) => {
      const target = fill.getAttribute('data-width') || '0';
      setTimeout(() => {
        fill.style.width = target + '%';
      }, i * 60);
    });
  }

  if (!('IntersectionObserver' in window)) {
    animateBars();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateBars();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(skillsSection);
})();

/* ── CONTACT FORM ── */
(function () {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const feedback   = document.getElementById('formFeedback');
  if (!form || !submitBtn || !feedback) return;

  /* Validation helpers */
  function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (!input || !error) return false;
    if (!message) {
      input.classList.remove('error');
      error.textContent = '';
      return true;
    }
    input.classList.add('error');
    error.textContent = message;
    return false;
  }

  function validateName() {
    const val = document.getElementById('name').value.trim();
    if (!val) return showError('name', 'nameError', 'Veuillez saisir votre nom.');
    if (val.length < 2) return showError('name', 'nameError', 'Le nom est trop court.');
    return showError('name', 'nameError', '');
  }

  function validateEmail() {
    const val = document.getElementById('email').value.trim();
    const re  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) return showError('email', 'emailError', 'Veuillez saisir votre email.');
    if (!re.test(val)) return showError('email', 'emailError', 'L\'adresse email n\'est pas valide.');
    return showError('email', 'emailError', '');
  }

  function validateMessage() {
    const val = document.getElementById('message').value.trim();
    if (!val) return showError('message', 'messageError', 'Veuillez saisir votre message.');
    if (val.length < 10) return showError('message', 'messageError', 'Le message est trop court (min. 10 caractères).');
    return showError('message', 'messageError', '');
  }

  /* Inline validation on blur */
  document.getElementById('name')?.addEventListener('blur', validateName);
  document.getElementById('email')?.addEventListener('blur', validateEmail);
  document.getElementById('message')?.addEventListener('blur', validateMessage);

  /* Clear error on focus */
  ['name','email','message'].forEach(id => {
    document.getElementById(id)?.addEventListener('focus', () => {
      const errorId = id + 'Error';
      const error   = document.getElementById(errorId);
      const input   = document.getElementById(id);
      if (error) error.textContent = '';
      if (input) input.classList.remove('error');
    });
  });

  /* Submit */
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const validName    = validateName();
    const validEmail   = validateEmail();
    const validMessage = validateMessage();

    if (!validName || !validEmail || !validMessage) {
      // Focus first error
      const first = form.querySelector('.error');
      if (first) first.focus();
      return;
    }

    /* Loading state */
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    feedback.textContent = '';
    feedback.className = 'form__feedback';

    try {
      const data = new FormData(form);
      const response = await fetch(form.action, {
        method:  'POST',
        body:    data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        feedback.textContent = '✓ Message envoyé avec succès ! Je vous répondrai très prochainement.';
        feedback.classList.add('success');
        form.reset();
      } else {
        const json = await response.json().catch(() => ({}));
        const msg  = json?.errors?.map(e => e.message).join(', ') || 'Une erreur est survenue. Veuillez réessayer.';
        feedback.textContent = '✕ ' + msg;
        feedback.classList.add('error');
      }
    } catch {
      feedback.textContent = '✕ Impossible d\'envoyer le message. Vérifiez votre connexion et réessayez.';
      feedback.classList.add('error');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
})();
