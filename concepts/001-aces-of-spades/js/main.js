/* =========================================================
   Aces Of Spades — RCS Concept Design
   Concept UI only. No real booking, payment, or form submission.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var navToggle = document.getElementById('navToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  function closeMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Gallery ---------- */
  var galleryData = [
    { cat: 'fades', label: 'Skin Fade' },
    { cat: 'cuts', label: 'Classic Cut' },
    { cat: 'beard', label: 'Beard Sculpt' },
    { cat: 'lineups', label: 'Sharp Line-Up' },
    { cat: 'before-after', label: 'Before & After' },
    { cat: 'fades', label: 'Taper Fade' },
    { cat: 'cuts', label: 'Textured Crop' },
    { cat: 'beard', label: 'Full Beard Trim' },
    { cat: 'lineups', label: 'Clean Edge-Up' },
    { cat: 'before-after', label: 'Before & After' },
    { cat: 'fades', label: 'Burst Fade' },
    { cat: 'cuts', label: 'Signature Cut' }
  ];
  var galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    galleryData.forEach(function (item) {
      var el = document.createElement('div');
      el.className = 'gallery-item show';
      el.setAttribute('data-cat', item.cat);
      el.innerHTML =
        '<svg class="icon"><use href="#i-image"></use></svg>' +
        '<span>Your Work Here</span>' +
        '<span class="cat-tag">' + item.label + '</span>';
      galleryGrid.appendChild(el);
    });
  }
  var filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      document.querySelectorAll('.gallery-item').forEach(function (item) {
        var show = f === 'all' || item.getAttribute('data-cat') === f;
        item.classList.toggle('show', show);
      });
    });
  });

  /* ---------- Booking wizard ---------- */
  var steps = ['1', '2', '3', '4', '5', '6'];
  var stepEls = document.querySelectorAll('.booking-step');
  var pillEls = document.querySelectorAll('.step-pill');
  var currentStepIndex = 0;
  var booking = { service: null, price: null, barber: null, date: null, time: null, payment: null };

  var bookingNav = document.getElementById('bookingNav');
  var bookingBack = document.getElementById('bookingBack');
  var bookingNext = document.getElementById('bookingNext');
  var bookingSummary = document.getElementById('bookingSummary');

  function showStep(index) {
    var stepKey = index < steps.length ? steps[index] : 'confirm';
    stepEls.forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-step') === stepKey);
    });
    pillEls.forEach(function (pill, i) {
      pill.classList.toggle('active', i === index);
      pill.classList.toggle('done', i < index);
    });
    if (stepKey === 'confirm') {
      bookingNav.style.display = 'none';
    } else {
      bookingNav.style.display = 'flex';
      bookingBack.style.visibility = index === 0 ? 'hidden' : 'visible';
      bookingNext.textContent = '';
      var label = index === steps.length - 1 ? 'Confirm (Concept)' : 'Continue';
      bookingNext.innerHTML = label + ' <svg class="icon" style="width:16px;height:16px;"><use href="#i-arrow-right"></use></svg>';
    }
    if (stepKey === '6') updateSummary();
  }

  function updateSummary() {
    if (!bookingSummary) return;
    bookingSummary.innerHTML =
      '<strong>' + (booking.service || 'Service not selected') + '</strong>' +
      (booking.price ? ' (' + booking.price + ') ' : ' ') +
      'with <strong>' + (booking.barber || 'any barber') + '</strong> on ' +
      '<strong>' + (booking.date || 'a selected date') + '</strong> at ' +
      '<strong>' + (booking.time || 'a selected time') + '</strong>.';
  }

  function selectOption(container, cardSelector, key, extraKey) {
    var el = document.getElementById(container);
    if (!el) return;
    el.addEventListener('click', function (e) {
      var card = e.target.closest(cardSelector);
      if (!card) return;
      el.querySelectorAll(cardSelector).forEach(function (c) { c.classList.remove('selected'); });
      card.classList.add('selected');
      booking[key] = card.getAttribute('data-value');
      if (extraKey) booking[extraKey] = card.getAttribute('data-price');
    });
  }
  selectOption('serviceOptions', '.option-card', 'service', 'price');
  selectOption('barberOptions', '.option-card', 'barber');
  selectOption('paymentOptions', '.payment-card', 'payment');

  var timeOptions = document.getElementById('timeOptions');
  if (timeOptions) {
    timeOptions.addEventListener('click', function (e) {
      var card = e.target.closest('.time-cell');
      if (!card || card.disabled) return;
      timeOptions.querySelectorAll('.time-cell').forEach(function (c) { c.classList.remove('selected'); });
      card.classList.add('selected');
      booking.time = card.getAttribute('data-value');
    });
  }

  /* ---------- Date grid (next 14 available days) ---------- */
  var dateOptions = document.getElementById('dateOptions');
  if (dateOptions) {
    var dows = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var today = new Date();
    var count = 0;
    var i = 0;
    while (count < 14) {
      var d = new Date(today);
      d.setDate(today.getDate() + i);
      i++;
      var btn = document.createElement('button');
      btn.className = 'date-cell';
      var label = dows[d.getDay()] + ' ' + (d.getMonth() + 1) + '/' + d.getDate();
      btn.setAttribute('data-value', label);
      btn.innerHTML = '<span class="dow">' + dows[d.getDay()] + '</span><span class="dnum">' + d.getDate() + '</span>';
      dateOptions.appendChild(btn);
      count++;
    }
    dateOptions.addEventListener('click', function (e) {
      var card = e.target.closest('.date-cell');
      if (!card || card.disabled) return;
      dateOptions.querySelectorAll('.date-cell').forEach(function (c) { c.classList.remove('selected'); });
      card.classList.add('selected');
      booking.date = card.getAttribute('data-value');
    });
  }

  /* ---------- Booking form validation (step 5) ---------- */
  function validateBookingForm() {
    var nameEl = document.getElementById('bkName');
    var phoneEl = document.getElementById('bkPhone');
    var emailEl = document.getElementById('bkEmail');
    var valid = true;

    function setError(input, message) {
      var field = input.closest('.form-field');
      var err = field.querySelector('.err');
      if (message) {
        field.classList.add('invalid');
        err.textContent = message;
        valid = false;
      } else {
        field.classList.remove('invalid');
        err.textContent = '';
      }
    }

    setError(nameEl, nameEl.value.trim().length < 2 ? 'Please enter your name.' : '');
    setError(phoneEl, phoneEl.value.trim().length < 7 ? 'Please enter a valid phone number.' : '');
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    setError(emailEl, emailOk ? '' : 'Please enter a valid email address.');

    return valid;
  }

  /* ---------- Wizard navigation ---------- */
  if (bookingNext) {
    bookingNext.addEventListener('click', function () {
      var stepKey = steps[currentStepIndex];
      if (stepKey === '5' && !validateBookingForm()) return;

      if (currentStepIndex < steps.length - 1) {
        currentStepIndex++;
        showStep(currentStepIndex);
      } else {
        currentStepIndex++;
        showStep(currentStepIndex);
      }
      var shell = document.querySelector('.booking-shell');
      if (shell) shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  if (bookingBack) {
    bookingBack.addEventListener('click', function () {
      if (currentStepIndex > 0) {
        currentStepIndex--;
        showStep(currentStepIndex);
      }
    });
  }
  var bookingRestart = document.getElementById('bookingRestart');
  if (bookingRestart) {
    bookingRestart.addEventListener('click', function () {
      currentStepIndex = 0;
      booking = { service: null, price: null, barber: null, date: null, time: null, payment: null };
      document.querySelectorAll('.option-card.selected, .payment-card.selected, .time-cell.selected, .date-cell.selected')
        .forEach(function (c) { c.classList.remove('selected'); });
      var form = document.getElementById('bookingForm');
      if (form) form.reset();
      showStep(0);
    });
  }
  showStep(0);

  /* ---------- Contact form (concept only, no submission) ---------- */
  var contactForm = document.getElementById('contactForm');
  var contactSuccess = document.getElementById('contactSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('cName');
      var emailEl = document.getElementById('cEmail');
      var msgEl = document.getElementById('cMessage');
      var valid = true;

      function setError(input, message) {
        var field = input.closest('.form-field');
        var err = field.querySelector('.err');
        if (message) {
          field.classList.add('invalid');
          err.textContent = message;
          valid = false;
        } else {
          field.classList.remove('invalid');
          err.textContent = '';
        }
      }

      setError(nameEl, nameEl.value.trim().length < 2 ? 'Please enter your name.' : '');
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
      setError(emailEl, emailOk ? '' : 'Please enter a valid email address.');
      setError(msgEl, msgEl.value.trim().length < 5 ? 'Please enter a short message.' : '');

      if (!valid) {
        if (contactSuccess) contactSuccess.classList.remove('show');
        return;
      }
      if (contactSuccess) contactSuccess.classList.add('show');
      contactForm.reset();
    });
  }
})();
