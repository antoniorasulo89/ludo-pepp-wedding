/* ========================================
   MAIN JS — Ludovica & Pepp Wedding
   Loads content from localStorage (admin panel)
   ======================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'ludo_pepp_content';
  const RSVP_KEY = 'ludo_pepp_rsvp';

  const ITALIAN_MONTHS = ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];

  /* --- LOAD SAVED DATA --- */
  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function getVal(data, path) {
    return path.split(/[\[\].]+/).reduce((o, k) => (o || {})[k], data);
  }

  /* --- FORMAT DATE --- */
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T12:00:00');
    return d.getDate() + ' ' + ITALIAN_MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  /* --- POPULATE TEXT --- */
  function populateTexts(data) {
    if (!data) return;

    document.querySelectorAll('[data-text]').forEach(el => {
      const field = el.getAttribute('data-text');
      let val = getVal(data, field);
      if (field === 'weddingDateFormatted') {
        val = formatDate(data.weddingDate);
      }
      if (field === 'footerNames') {
        val = (data.brideName || '') + ' & ' + (data.groomName || '');
      }
      if (val !== undefined && val !== null) {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-src]').forEach(el => {
      const field = el.getAttribute('data-src');
      const val = getVal(data, field);
      if (val) el.src = val;
    });

    document.querySelectorAll('[data-href]').forEach(el => {
      const field = el.getAttribute('data-href');
      const val = getVal(data, field);
      if (val) el.href = val;
    });

    if (data.brideName && data.groomName) {
      document.title = data.brideName + ' & ' + data.groomName + ' — ' + formatDate(data.weddingDate);
    }
  }

  /* --- RENDER TIMELINE --- */
  function renderTimeline(data) {
    const container = document.getElementById('timelineContainer');
    if (!container || !data.timeline) return;

    let html = '<div class="timeline-line"></div>';
    data.timeline.forEach((item, i) => {
      const isLast = i === data.timeline.length - 1;
      const isRight = i % 2 === 1;
      html += '<div class="timeline-item' + (isRight ? ' timeline-item--right' : '') + ' reveal">';
      html += '<div class="timeline-dot' + (isLast ? ' timeline-dot--active' : '') + '"></div>';
      html += '<div class="timeline-card' + (isLast ? ' timeline-card--active' : '') + '">';
      html += '<span class="timeline-year">' + esc(item.year) + '</span>';
      html += '<h3>' + esc(item.title) + '</h3>';
      html += '<p>' + esc(item.text) + '</p>';
      if (item.image) {
        html += '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" class="timeline-img" loading="lazy">';
      }
      html += '</div></div>';
    });
    container.innerHTML = html;
  }

  /* --- RENDER GALLERY --- */
  function renderGallery(data) {
    const container = document.getElementById('galleryContainer');
    if (!container || !data.gallery) return;

    let html = '';
    data.gallery.forEach((item) => {
      const cls = item.wide ? ' gallery-item--wide' : '';
      html += '<div class="gallery-item' + cls + '">';
      html += '<img src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" loading="lazy">';
      html += '</div>';
    });
    container.innerHTML = html;

    container.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!img) return;
        openLightbox(img.src, img.alt);
      });
    });
  }

  /* --- RENDER FAQ --- */
  function renderFaq(data) {
    const container = document.getElementById('faqContainer');
    if (!container || !data.faq) return;

    let html = '';
    data.faq.forEach((item) => {
      html += '<div class="faq-item">';
      html += '<button class="faq-question" aria-expanded="false">';
      html += '<span>' + esc(item.q) + '</span>';
      html += '<svg class="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>';
      html += '</button>';
      html += '<div class="faq-answer" hidden><p>' + esc(item.a) + '</p></div>';
      html += '</div>';
    });
    container.innerHTML = html;

    container.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item.querySelector('.faq-answer');
        const isOpen = item.classList.contains('open');

        container.querySelectorAll('.faq-item.open').forEach(openItem => {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-answer').hidden = true;
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('open');
          answer.hidden = false;
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* --- RENDER HOTELS --- */
  function renderHotels(data) {
    const container = document.getElementById('hotelsContainer');
    if (!container || !data.hotels) return;

    let html = '';
    data.hotels.forEach((item) => {
      html += '<div class="hotel-card">';
      if (item.image) {
        html += '<div class="hotel-img"><img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy"></div>';
      }
      html += '<div class="hotel-info">';
      html += '<h4>' + esc(item.name) + '</h4>';
      html += '<p>' + esc(item.address) + '</p>';
      if (item.note) html += '<span class="hotel-note">' + esc(item.note) + '</span>';
      html += '</div></div>';
    });
    container.innerHTML = html;
  }

  /* --- ESC --- */
  function esc(s) {
    const d = document.createElement('div');
    d.textContent = s || '';
    return d.innerHTML;
  }

  /* --- COUNTDOWN --- */
  let weddingDateObj = null;

  function updateCountdown() {
    if (!weddingDateObj) return;
    const now = new Date();
    const diff = weddingDateObj - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '0';
      document.getElementById('cd-hours').textContent = '0';
      document.getElementById('cd-minutes').textContent = '0';
      document.getElementById('cd-seconds').textContent = '0';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent = days;
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
  }

  /* --- NAVBAR SCROLL --- */
  const navbar = document.getElementById('navbar');
  function handleNavScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* --- MOBILE NAV --- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* --- REVEAL ON SCROLL --- */
  function setupReveal() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }
  }

  /* --- LIGHTBOX --- */
  function openLightbox(src, alt) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = src;
    img.alt = alt || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox').hidden = true;
    document.body.style.overflow = '';
  }

  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) closeLightbox();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  /* --- RSVP FORM --- */
  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpSuccess = document.getElementById('rsvpSuccess');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('guestName');
      const attendance = document.querySelector('input[name="attendance"]:checked');
      let valid = true;

      name.classList.remove('form-error');
      if (!name.value.trim()) { name.classList.add('form-error'); valid = false; }
      if (!attendance) {
        valid = false;
        const rg = document.querySelector('.radio-group');
        rg.style.outline = '2px solid #c94040';
        setTimeout(() => rg.style.outline = '', 2000);
      }
      if (!valid) return;

      const response = {
        name: name.value.trim(),
        plusOne: document.getElementById('guestPlusOne').value.trim(),
        attendance: attendance.value,
        dietary: document.getElementById('dietary').value.trim(),
        song: document.getElementById('song').value.trim(),
        timestamp: new Date().toISOString()
      };

      const rsvps = JSON.parse(localStorage.getItem(RSVP_KEY) || '[]');
      rsvps.push(response);
      localStorage.setItem(RSVP_KEY, JSON.stringify(rsvps));

      rsvpForm.hidden = true;
      rsvpSuccess.hidden = false;
      rsvpSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- SMOOTH SCROLL --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* --- INIT --- */
  const data = loadData();

  if (data) {
    populateTexts(data);
    weddingDateObj = new Date(data.weddingDate + 'T15:00:00');
    renderTimeline(data);
    renderGallery(data);
    renderFaq(data);
    renderHotels(data);
  } else {
    weddingDateObj = new Date('2027-06-05T15:00:00');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  setTimeout(setupReveal, 100);
})();
