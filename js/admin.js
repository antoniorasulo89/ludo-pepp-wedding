/* ========================================
   ADMIN JS — Pannello Modifica Contenuti
   ======================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'ludo_pepp_content';
  const RSVP_KEY = 'ludo_pepp_rsvp';

  /* --- DEFAULT DATA --- */
  const defaults = {
    brideName: 'Ludovica',
    groomName: 'Pepp',
    weddingDate: '2027-06-05',
    heroQuote: "L'amore è l'unica cosa che cresce quando la si dona",
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80',

    timeline: [
      { year: '2019', title: 'Il Primo Incontro', text: "Un caffè pomeridiano che non doveva durare mezz'ora. Ci siamo guardati negli occhi e il tempo si è fermato.", image: 'https://images.unsplash.com/photo-1529551739587-e242c564f727?auto=format&fit=crop&w=600&q=80' },
      { year: '2020', title: 'Il Primo Viaggio Insieme', text: 'La Costiera Amalfitana, il sole, il mare e la consapevolezza che volevamo esplorare il mondo insieme.', image: 'https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=600&q=80' },
      { year: '2022', title: 'Ci Siamo Sposati (civilmente)', text: 'Un "sì" intimo davanti ai nostri genitori. Un pranzo semplice, un brindisi con le lacrime agli occhi.', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80' },
      { year: '2024', title: 'La Proposta', text: 'Sotto le stelle, con un anello che racconta la nostra storia. "Vuoi sposarmi davanti a tutti?"', image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80' },
      { year: '2027', title: 'Il Grande Giorno', text: '5 Giugno 2027. Il giorno in cui festeggiamo il nostro amore con voi.', image: '' }
    ],

    ceremonyName: 'Chiesa Conventuale Santa Maria Delle Grazie',
    ceremonyTime: 'ore 15:00',
    ceremonyAddress: "Via S. Francesco D'Assisi, 45, 80014 Giugliano in Campania (NA)",
    ceremonyNotes: 'Arrivate 15-20 minuti prima. Il posto è accessibile per chi ha difficoltà motorie.',
    receptionName: 'Hotel Raito Amalfi Coast',
    receptionTime: 'Aperitivo ore 18:00 — Cena ore 20:00',
    receptionAddress: 'Via Nuova Raito, 9, 84019 Vietri sul Mare (SA)',
    receptionNotes: "Parcheggio disponibile. Seguite le indicazioni all'ingresso della location.",

    rsvpSubtitle: 'Facci sapere se potrai esserci! La tua presenza è il regalo più bello.',

    listaMessage: 'Il regalo più grande per noi è la vostra presenza. Vedervi festeggiare con noi è tutto ciò che desideriamo.',
    listaSubtext: 'Per chi volesse fare un pensiero, abbiamo pensato ad alcune opzioni:',
    listaOpt1Title: 'Lista Amazon', listaOpt1Desc: 'Un contributo per la nostra casa nuova', listaOpt1Link: '#',
    listaOpt2Title: 'Luna di Miele', listaOpt2Desc: 'Un contributo per il nostro viaggio da sogno', listaOpt2Link: '#',
    listaOpt3Title: 'Bomboniera Solidale', listaOpt3Desc: "Invece della bomboniera, una donazione a un'associazione che ci sta a cuore", listaOpt3Link: '#',

    dresscodeLevel: 'Semi-formale',
    dresscodeDesc: 'Vi invitiamo a vestirevi in modo elegante ma comodo. La palette cromatica del matrimonio comprende tonalità di rosa antico, bianco e oro.',
    dressTip1Title: 'Cerimonia in Chiesa', dressTip1Text: 'Spalle coperte per le signore, abiti che coprano le ginocchia per tutti. Evitate jeans e sneakers.',
    dressTip2Title: 'Ricevimento', dressTip2Text: 'Se il ricevimento è all\'aperto, scarpe comode per erba e ghiaia. Portate un coprispalla per la sera.',
    dressTip3Title: 'Consiglio pratico', dressTip3Text: 'Prevedete un ombrello elegante nel caso di pioggia.',
    dressFlowers: 'Se preferite un contributo ai fiori invece di portare mazzi, fatecelo sapere con garbo.',

    gallery: [
      { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80', alt: 'Coppia al tramonto', wide: true },
      { src: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&w=600&q=80', alt: 'Anelli nuziali', wide: false },
      { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80', alt: 'Momento romantico', wide: false },
      { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80', alt: 'Location matrimonio', wide: false },
      { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80', alt: 'Festa di matrimonio', wide: true },
      { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80', alt: 'Dettagli matrimonio', wide: false },
      { src: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=600&q=80', alt: 'Fiori', wide: false },
      { src: 'https://images.unsplash.com/photo-1521316730702-829a8e30dfd0?auto=format&fit=crop&w=600&q=80', alt: 'Coppia felice', wide: false },
      { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80', alt: 'Dettaglio abito', wide: false },
      { src: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=600&q=80', alt: 'Coppia in natura', wide: false }
    ],

    faq: [
      { q: 'Entro quando devo confermare la presenza?', a: 'Vi preghiamo di confermare entro il 15 Aprile 2027 per darci il tempo di organizzare ogni dettaglio.' },
      { q: "C'è una lista nozze? Dove posso trovarla?", a: 'Sì! La trovi nella sezione Lista Nozze del sito. Il regalo più bello è la vostra presenza.' },
      { q: 'I bambini sono invitati?', a: 'Assolutamente sì! I bambini sono i benvenuti. Non vediamo l\'ora di festeggiare con tutta la famiglia.' },
      { q: 'Posso portare un accompagnatore?', a: 'Certo! Nel form RSVP potrai indicare il nome del tuo accompagnatore.' },
      { q: 'Ci sono hotel convenzionati?', a: 'Per i dettagli sugli alloggi, contattateci per consigli personalizzati nella zona di Vietri sul Mare.' },
      { q: 'Come arrivo alla location?', a: "Le mappe con gli indirizzi esatti sono nella sezione Info Evento. Per entrambe le location c'è parcheggio." }
    ],

    hotels: [
      { name: 'Hotel Raito', address: 'Via Nuova Raito, 9 — Vietri sul Mare', note: 'Location del ricevimento — camere riservate', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80' },
      { name: 'B&B La Costiera', address: 'Via Roma, 22 — Vietri sul Mare', note: 'A 5 minuti dalla chiesa — colazione inclusa', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80' },
      { name: 'Agriturismo Il Bosco', address: 'Località Fertilia — Giugliano in Campania', note: 'Vista panoramica — ideale per famiglie', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80' }
    ],

    contactEmail: 'ludovicaepepp@matrimonio.it',
    contactPhone: '+39 333 123 4567',
    contactPhoneName: 'Ludovica',
    contactWhatsApp: 'https://wa.me/393331234567',

    footerTagline: 'Insieme per sempre'
  };

  /* --- LOAD / SAVE --- */
  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
    } catch { return { ...defaults }; }
  }

  function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function loadRsvp() {
    try {
      return JSON.parse(localStorage.getItem(RSVP_KEY)) || [];
    } catch { return []; }
  }

  /* --- TOAST --- */
  function toast(msg, type) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast ' + (type || '') + ' show';
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* --- POPULATE FORMS --- */
  function populateAll(data) {
    document.querySelectorAll('[data-field]').forEach(el => {
      const field = el.getAttribute('data-field');
      const val = getNestedVal(data, field);
      if (val === undefined) return;

      if (el.type === 'checkbox') {
        el.checked = !!val;
      } else {
        el.value = val;
      }
    });

    document.querySelectorAll('.image-preview[data-preview]').forEach(prev => {
      const field = prev.getAttribute('data-preview');
      const val = getNestedVal(data, field);
      if (val) {
        prev.innerHTML = '<img src="' + val + '" alt="Preview">';
        prev.classList.add('has-image');
      }
    });

    renderRsvpList();
  }

  function getNestedVal(obj, path) {
    return path.split(/[\[\].]+/).reduce((o, k) => (o || {})[k], obj);
  }

  function setNestedVal(obj, path, val) {
    const keys = path.split(/[\[\].]+/);
    let cur = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!(keys[i] in cur)) cur[keys[i]] = {};
      cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = val;
  }

  /* --- COLLECT FORM DATA --- */
  function collectData() {
    const data = loadData();
    document.querySelectorAll('[data-field]').forEach(el => {
      const field = el.getAttribute('data-field');
      let val;
      if (el.type === 'checkbox') {
        val = el.checked;
      } else {
        val = el.value;
      }
      setNestedVal(data, field, val);
    });
    return data;
  }

  /* --- NAV --- */
  document.querySelectorAll('.admin-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sec = btn.getAttribute('data-section');
      document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
      document.getElementById('sec-' + sec).classList.add('active');
    });
  });

  /* --- FILE UPLOAD → base64 → data URL --- */
  document.querySelectorAll('.btn-upload').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('.file-input');
      if (input) input.click();
    });
  });

  document.querySelectorAll('.file-input').forEach(input => {
    input.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        toast('Immagine troppo grande (max 2MB)', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = ev => {
        const dataUrl = ev.target.result;
        const target = input.getAttribute('data-target');
        const textInput = input.parentElement.querySelector('input[type="url"]');
        if (textInput) textInput.value = dataUrl;

        const preview = input.closest('.form-group, .timeline-entry, .gallery-entry, .hotel-entry')
          ?.querySelector('.image-preview');
        if (preview) {
          preview.innerHTML = '<img src="' + dataUrl + '" alt="Preview">';
          preview.classList.add('has-image');
        }
      };
      reader.readAsDataURL(file);
    });
  });

  /* --- IMAGE PREVIEW on URL change --- */
  document.querySelectorAll('input[data-field]').forEach(input => {
    if (input.type !== 'url') return;
    input.addEventListener('change', () => {
      const group = input.closest('.form-group, .timeline-entry, .gallery-entry, .hotel-entry');
      if (!group) return;
      const preview = group.querySelector('.image-preview');
      if (!preview) return;
      if (input.value) {
        preview.innerHTML = '<img src="' + input.value + '" alt="Preview">';
        preview.classList.add('has-image');
      } else {
        preview.innerHTML = '';
        preview.classList.remove('has-image');
      }
    });
  });

  /* --- SAVE --- */
  document.getElementById('btnSave').addEventListener('click', () => {
    const data = collectData();
    saveData(data);
    toast('Salvato con successo!', 'success');
  });

  /* --- PREVIEW --- */
  document.getElementById('btnPreview').addEventListener('click', () => {
    const data = collectData();
    saveData(data);
    window.open('index.html', '_blank');
  });

  /* --- EXPORT HTML --- */
  document.getElementById('btnExport').addEventListener('click', () => {
    const data = collectData();
    saveData(data);
    toast('Dati salvati. Apri index.html per vedere le modifiche.', 'success');
  });

  /* --- RSVP LIST --- */
  function renderRsvpList() {
    const list = document.getElementById('rsvpList');
    const responses = loadRsvp();
    if (!responses.length) {
      list.innerHTML = '<p class="rsvp-empty">Nessuna risposta ancora.</p>';
      return;
    }
    list.innerHTML = responses.map((r, i) =>
      '<div class="rsvp-item">' +
        '<span class="rsvp-name">' + esc(r.name) + '</span>' +
        '<span class="rsvp-status ' + r.attendance + '">' +
          (r.attendance === 'yes' ? 'Partecipa' : 'Non partecipa') +
        '</span>' +
        '<span class="rsvp-status">' +
          (r.plusOne ? '+1: ' + esc(r.plusOne) : '') +
          (r.dietary ? ' | Diet: ' + esc(r.dietary) : '') +
          (r.song ? ' | Canzone: ' + esc(r.song) : '') +
        '</span>' +
      '</div>'
    ).join('');
  }

  function esc(s) {
    const d = document.createElement('div');
    d.textContent = s || '';
    return d.innerHTML;
  }

  /* --- ADD/REMOVE ENTRIES --- */
  function setupAddRemove(addBtnId, containerId, entryClass, fieldPrefix, defaultsArr) {
    const addBtn = document.getElementById(addBtnId);
    if (!addBtn) return;
    addBtn.addEventListener('click', () => {
      const container = document.getElementById(containerId);
      const idx = container.querySelectorAll('.' + entryClass).length;
      const newEntry = { src: '', alt: '', wide: false, year: '', title: '', text: '', q: '', a: '', name: '', address: '', note: '', image: '' };
      const d = defaultsArr && defaultsArr[0] ? { ...defaultsArr[0] } : newEntry;

      const html = container.querySelector('.' + entryClass)?.outerHTML || '';
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      const entry = tmp.firstElementChild;
      if (entry) {
        entry.setAttribute('data-index', idx);
        entry.querySelectorAll('[data-field]').forEach(el => {
          const field = el.getAttribute('data-field').replace(/\[\d+\]/, '[' + idx + ']');
          el.setAttribute('data-field', field);
          if (el.type === 'checkbox') el.checked = false;
          else el.value = '';
        });
        const num = entry.querySelector('.entry-num');
        if (num) num.textContent = idx + 1;
        container.appendChild(entry);
        attachRemoveButtons(entryClass);
      }
    });
  }

  function attachRemoveButtons(entryClass) {
    document.querySelectorAll('.btn-remove-entry, .btn-remove-gallery, .btn-remove-faq, .btn-remove-hotel').forEach(btn => {
      btn.onclick = () => {
        const entry = btn.closest('.timeline-entry, .gallery-entry, .faq-entry, .hotel-entry');
        if (entry && entry.parentElement.children.length > 1) {
          entry.remove();
          renumber(entryClass);
        }
      };
    });
  }

  function renumber(entryClass) {
    const container = document.querySelector('.' + entryClass)?.parentElement;
    if (!container) return;
    container.querySelectorAll('.' + entryClass).forEach((entry, i) => {
      const num = entry.querySelector('.entry-num');
      if (num) num.textContent = i + 1;
    });
  }

  setupAddRemove('addTimeline', 'timelineEditor', 'timeline-entry', 'timeline', defaults.timeline);
  setupAddRemove('addGallery', 'galleryEditor', 'gallery-entry', 'gallery', defaults.gallery);
  setupAddRemove('addFaq', 'faqEditor', 'faq-entry', 'faq', defaults.faq);
  setupAddRemove('addHotel', 'hotelEditor', 'hotel-entry', 'hotel', defaults.hotels);
  attachRemoveButtons('timeline-entry');
  attachRemoveButtons('gallery-entry');
  attachRemoveButtons('faq-entry');
  attachRemoveButtons('hotel-entry');

  /* --- INIT --- */
  populateAll(loadData());
})();
