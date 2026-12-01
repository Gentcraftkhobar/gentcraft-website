/* Gent Craft Salon — public site logic */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (id, w = 900) => (/^(https?:)?\/\//.test(id) || id.startsWith('/') || id.startsWith('img/')) ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || store.get('gc_lang') || ((navigator.language || '').startsWith('ar') ? 'ar' : 'en');
  if (!['en', 'ar'].includes(lang)) lang = 'en';
  const t = k => (I18N[lang][k] ?? I18N.en[k] ?? k);

  const DATA = window.SITE;
  const state = { service: null, barber: 0, date: null, time: null };

  // ---------- time slots (from each barber's working days, hours and break) ----------
  const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const toTime = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  function riyadhNow() { const d = new Date(Date.now() + 180 * 60000); return { date: d.toISOString().slice(0, 10), minutes: d.getUTCHours() * 60 + d.getUTCMinutes() }; }
  function barberSlots(barber, date, dur) {
    if (!String(barber.work_days).split(',').includes(String(new Date(date + 'T00:00:00Z').getUTCDay()))) return [];
    if (String(barber.days_off || '').split(',').map(s => s.trim()).includes(date)) return [];
    const step = Number(DATA.settings.slot_minutes) || 30, now = riyadhNow(), out = [];
    for (let s = toMin(barber.start_time); s + dur <= toMin(barber.end_time); s += step) {
      const e = s + dur;
      if (date === now.date && s <= now.minutes + 30) continue;
      if (barber.break_start && s < toMin(barber.break_end) && e > toMin(barber.break_start)) continue;
      out.push(toTime(s));
    }
    return out;
  }
  async function fetchSlots() {
    const svc = DATA.services.find(s => s.id === state.service);
    const list = state.barber ? DATA.barbers.filter(b => b.id === state.barber) : DATA.barbers;
    return [...new Set(list.flatMap(b => barberSlots(b, state.date, svc.duration)))].sort();
  }


  // ---------- formatting ----------
  const L = (o, base) => o[`${base}_${lang}`] || o[`${base}_en`] || '';
  const S = k => DATA.settings[k] || '';
  const price = p => lang === 'ar' ? `${p} ${t('from')}` : `${t('from')} ${p}`;
  const fmtTime = s => { let [h, m] = s.split(':').map(Number); const ap = h >= 12 ? t('pm') : t('am'); h = h % 12 || 12; return `${h}:${String(m).padStart(2, '0')} ${ap}`; };
  const fmtDate = d => { const x = new Date(d + 'T00:00:00Z'); return `${t('days')[x.getUTCDay()]} ${x.getUTCDate()} ${t('months')[x.getUTCMonth()]}`; };
  const waLink = msg => `https://wa.me/${S('whatsapp')}?text=${encodeURIComponent(msg)}`;
  const telLink = () => `tel:${S('phone').replace(/[^\d+]/g, '')}`;
  // If a photo fails to load, swap in a branded placeholder (never loops: placeholder is inline)
  const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a1712"/><stop offset="1" stop-color="#0b0b0c"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><text x="200" y="168" text-anchor="middle" font-family="Georgia,serif" font-size="64" fill="#c9a24b" opacity=".55">GC</text></svg>');
  const fallbackImg = e => { if (!e.target.src.startsWith('data:')) e.target.src = PLACEHOLDER; };

  // ---------- render ----------
  function applyLang() {
    const html = document.documentElement;
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $$('[data-lang]').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    document.title = lang === 'ar' ? `${S('salon_name_ar') || 'صالون جنت كرافت'} | صالون حلاقة رجالي فاخر في الخبر` : `${S('salon_name')} | Premium Men's Barber Shop in Al Khobar`;
    store.set('gc_lang', lang);
    renderAll();
  }
  function renderAll() {
    $$('[data-setting="salon_name"]').forEach(el => {
      const full = lang === 'ar' ? (S('salon_name_ar') || S('salon_name')) : S('salon_name');
      el.textContent = el.closest('.brand') ? full.replace(/\s*(salon|صالون)\s*/i, ' ').trim() : full;   // logo shows short name; tagline says "Salon"
    });
    renderServices(); renderOffers(); renderGallery(); renderTeam(); renderReviews(); renderContact(); renderBookingSelects(); renderDates(); renderSlotsUI(); renderSummary();
  }
  function renderServices() {
    $('#servicesGrid').innerHTML = DATA.services.map(s => `
      <article class="svc reveal">
        <div class="svc-img"><img loading="lazy" src="${esc(s.image)}" alt="${esc(L(s, 'name'))}" width="400" height="280"></div>
        <div class="svc-body">
          <div class="svc-top"><h3>${esc(L(s, 'name'))}</h3><span class="price">${esc(price(s.price))}</span></div>
          <p>${esc(L(s, 'desc'))}</p>
          <div class="svc-foot"><span class="dur">◷ ${s.duration} ${t('min')}</span><button class="link-btn" data-book="${s.id}">${t('bookThis')} →</button></div>
        </div>
      </article>`).join('');
    observe();
  }
  function renderOffers() {
    const none = !DATA.offers.length;
    $('#offers').hidden = none; $$('a[href="#offers"]').forEach(a => { (a.closest('li') || a).hidden = none; });
    if (none) return;
    $('#offersGrid').innerHTML = DATA.offers.map((o, i) => `
      <article class="offer reveal ${i === 0 ? 'offer-lg' : ''}" style="--bg:url('${esc(o.image)}')">
        <div class="offer-inner">
          ${L(o, 'badge') ? `<span class="badge">${esc(L(o, 'badge'))}</span>` : ''}
          <h3>${esc(L(o, 'title'))}</h3>
          <p>${esc(L(o, 'desc'))}</p>
          <div class="offer-foot"><strong class="offer-price">${esc(o.price_text)}</strong><a href="#booking" class="btn btn-gold btn-sm">${t('claim')}</a></div>
        </div>
      </article>`).join('');
    observe();
  }
  let galleryFilter = 'all';
  function renderGallery() {
    $('#gallery-grid').innerHTML = GALLERY.filter(g => galleryFilter === 'all' || g.c === galleryFilter).map(g => `
      <figure class="g-item reveal" data-full="${esc(img(g.src, 1600))}"><img loading="lazy" src="${esc(img(g.src, 700))}" alt="${esc(g[lang])}" width="400" height="500"><figcaption>${esc(g[lang])}</figcaption></figure>`).join('');
    observe();
  }
  function renderTeam() {
    if (!$('#teamGrid')) return;
    $('#teamGrid').innerHTML = DATA.barbers.map(b => `
      <article class="barber reveal"><div class="barber-img"><img loading="lazy" src="${esc(b.photo)}" alt="${esc(L(b, 'name'))}" width="360" height="440"></div>
      <h3>${esc(L(b, 'name'))}</h3><p>${esc(L(b, 'title'))}</p><button class="link-btn" data-barber="${b.id}">${t('bookThis')} →</button></article>`).join('');
    observe();
  }
  function renderReviews() {
    if (!$('#reviewsGrid')) return;
    $('#reviewsGrid').innerHTML = t('reviews').map(r => `
      <blockquote class="review reveal"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p>“${esc(r.t)}”</p><cite><span class="avatar">${esc(r.n[0])}</span>${esc(r.n)}</cite></blockquote>`).join('');
    observe();
  }
  function renderContact() {
    const addr = S(`address_${lang}`), hours = S(`hours_${lang}`), ig = S('instagram');
    $('#cAddress').textContent = addr; $('#fAddress').textContent = addr;
    $('#cHours').textContent = hours; $('#fHours').textContent = hours;
    for (const id of ['#cPhone', '#fPhone']) { $(id).textContent = S('phone'); $(id).href = telLink(); }
    for (const id of ['#callBtn', '#callFloat', '#fTel']) $(id).href = telLink();
    for (const id of ['#cEmail', '#fEmail']) { const a = $(id), em = S('email'); a.textContent = em; a.href = 'mailto:' + em; a.closest('li, p').hidden = !em; }
    for (const id of ['#waBtn', '#waFloat', '#waBookBtn', '#fWa']) $(id).href = waLink(t('waMsg'));
    for (const id of ['#igBtn', '#fIg', '#igHandle']) $(id).href = `https://instagram.com/${ig}`;
    $('#igHandle').textContent = '@' + ig;
    const mq = encodeURIComponent(S('map_query') || addr);
    const src = `https://www.google.com/maps?q=${mq}&hl=${lang}&z=14&output=embed`;
    if ($('#mapFrame').src !== src) $('#mapFrame').src = src;
    $('#mapLink').href = `https://www.google.com/maps/search/?api=1&query=${mq}`;
    $('#instaGrid').innerHTML = GALLERY.slice(0, 6).map(g => `<a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener" aria-label="Instagram"><img loading="lazy" src="${esc(img(g.src, 300))}" alt="" width="150" height="150"></a>`).join('');
    $('#year').textContent = new Date().getFullYear();
  }

  // ---------- booking ----------
  function renderBookingSelects() {
    $('#bService').innerHTML = `<option value="">${t('chooseService')}</option>` + DATA.services.map(s => `<option value="${s.id}" ${s.id === state.service ? 'selected' : ''}>${esc(L(s, 'name'))} — ${esc(price(s.price))} · ${s.duration} ${t('min')}</option>`).join('');
    $('#bBarber').innerHTML = `<option value="0">${t('anyBarber')}</option>` + DATA.barbers.map(b => `<option value="${b.id}" ${b.id === state.barber ? 'selected' : ''}>${esc(L(b, 'name'))}</option>`).join('');
  }
  function renderDates() {
    const now = riyadhNow(), base = Date.parse(now.date + 'T00:00:00Z');
    if (!state.date) state.date = now.date;
    $('#dateStrip').innerHTML = Array.from({ length: 14 }, (_, i) => {
      const d = new Date(base + i * 864e5), iso = d.toISOString().slice(0, 10);
      const top = i === 0 ? t('today') : i === 1 ? t('tomorrow') : t('days')[d.getUTCDay()];
      return `<button type="button" role="radio" aria-checked="${iso === state.date}" class="date ${iso === state.date ? 'on' : ''}" data-date="${iso}"><small>${top}</small><strong>${d.getUTCDate()}</strong><small>${t('months')[d.getUTCMonth()]}</small></button>`;
    }).join('');
  }
  let slotReq = 0, lastSlots = null;
  async function loadSlots() {
    state.time = null; renderSummary();
    if (!state.service || !state.date) { lastSlots = null; return renderSlotsUI(); }
    const my = ++slotReq;
    $('#slots').innerHTML = `<p class="muted"><span class="spinner"></span> ${t('loadingSlots')}</p>`;
    try { const s = await fetchSlots(); if (my !== slotReq) return; lastSlots = s; }
    catch { if (my !== slotReq) return; lastSlots = []; }
    renderSlotsUI();
  }
  function renderSlotsUI() {
    const box = $('#slots');
    if (!state.service || lastSlots === null) { box.innerHTML = `<p class="muted">${t('pickFirst')}</p>`; return; }
    if (!lastSlots.length) { box.innerHTML = `<p class="muted">${t('noSlots')}</p>`; return; }
    box.innerHTML = lastSlots.map(s => `<button type="button" role="radio" aria-checked="${s === state.time}" class="slot ${s === state.time ? 'on' : ''}" data-time="${s}">${fmtTime(s)}</button>`).join('');
  }
  function renderSummary() {
    const box = $('#bookSummary'), svc = DATA.services.find(s => s.id === state.service);
    if (!svc || !state.time) { box.hidden = true; return; }
    const b = DATA.barbers.find(x => x.id === state.barber);
    box.hidden = false;
    box.innerHTML = `<div><span>${t('sumService')}</span><strong>${esc(L(svc, 'name'))}</strong></div><div><span>${t('sumBarber')}</span><strong>${esc(b ? L(b, 'name') : t('anyBarber'))}</strong></div><div><span>${t('sumWhen')}</span><strong>${fmtDate(state.date)} · ${fmtTime(state.time)}</strong></div><div><span>${t('sumPrice')}</span><strong class="gold">${esc(price(svc.price))}</strong></div>`;
    $('.steps').querySelectorAll('span').forEach((s, i) => s.classList.toggle('on', i < 3));
  }
  function setErr(field, key) {
    const el = $(`.err[data-for="${field}"]`); if (el) el.textContent = key ? t(key) : '';
    const input = { name: '#bName', mobile: '#bMobile', service: '#bService' }[field];
    if (input) $(input).setAttribute('aria-invalid', key ? 'true' : 'false');
  }
  const mobileOk = v => /^(?:\+?966|00966|0)?5\d{8}$/.test(v.replace(/[\s\-()]/g, ''));
  function validate() {
    const name = $('#bName').value.trim(), mobile = $('#bMobile').value.trim(); let ok = true;
    const chk = (f, cond, key) => { setErr(f, cond ? null : key); if (!cond) ok = false; };
    chk('name', name.length >= 2 && name.length <= 60 && /^[\p{L}\s.'-]+$/u.test(name), 'errName');
    chk('mobile', mobileOk(mobile), 'errMobile');
    chk('service', !!state.service, 'errService');
    chk('date', !!state.date, 'errDate');
    chk('time', !!state.time, 'errTime');
    return ok;
  }
  function onSubmit(e) {
    e.preventDefault(); $('#formMsg').textContent = '';
    if (!validate()) { const f = $('[aria-invalid="true"]') || $('.err:not(:empty)'); f?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const svc = DATA.services.find(s => s.id === state.service), b = DATA.barbers.find(x => x.id === state.barber);
    const r = { name: $('#bName').value.trim(), mobile: $('#bMobile').value.trim(), notes: $('#bNotes').value.trim(),
      service: L(svc, 'name'), barber: b ? L(b, 'name') : t('anyBarber'), price: price(svc.price), date: state.date, time: state.time };
    let msg = t('waBooking').replace('{name}', r.name).replace('{mobile}', r.mobile).replace('{service}', r.service).replace('{price}', r.price)
      .replace('{barber}', r.barber).replace('{date}', fmtDate(r.date)).replace('{time}', fmtTime(r.time));
    if (r.notes) msg += '\n' + t('waNotes') + ' ' + r.notes;
    showConfirm(r, waLink(msg));
  }
  function showConfirm(r, link) {
    $('#cmDetails').innerHTML = `<div><dt>${t('sumService')}</dt><dd>${esc(r.service)}</dd></div><div><dt>${t('sumBarber')}</dt><dd>${esc(r.barber)}</dd></div><div><dt>${t('sumWhen')}</dt><dd>${fmtDate(r.date)} · ${fmtTime(r.time)}</dd></div><div><dt>${t('sumPrice')}</dt><dd>${esc(r.price)}</dd></div>`;
    $('#cmWa').href = link;
    const m = $('#confirmModal'); m.hidden = false; requestAnimationFrame(() => m.classList.add('open')); $('#cmWa').focus();
  }
  function closeModal() { const m = $('#confirmModal'); m.classList.remove('open'); setTimeout(() => (m.hidden = true), 250); }

  // ---------- interactions ----------
  let io;
  function observe() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { $$('.reveal').forEach(el => el.classList.add('in')); return; }
    io ||= new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal:not(.in)').forEach(el => io.observe(el));
  }
  function bind() {
    $$('[data-lang]').forEach(b => b.addEventListener('click', () => { if (lang !== b.dataset.lang) { lang = b.dataset.lang; applyLang(); } }));
    const burger = $('#burger'), menu = $('#menu');
    const toggleMenu = open => { menu.classList.toggle('open', open); burger.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.body.classList.toggle('no-scroll', open); };
    burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
    menu.addEventListener('click', e => { if (e.target.closest('a')) toggleMenu(false); });
    const header = $('.header');
    addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 30), { passive: true });

    // active nav link
    const links = $$('.menu a[href^="#"]:not(.menu-cta)');
    const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'about', 'services', 'gallery', 'offers', 'contact'].forEach(id => { const el = id === 'top' ? $('.hero') : $('#' + id); if (el) { el.id ||= id; spy.observe(el); } });

    document.addEventListener('click', e => {
      const bk = e.target.closest('[data-book]'), bb = e.target.closest('[data-barber]');
      if (bk) { state.service = Number(bk.dataset.book); renderBookingSelects(); loadSlots(); $('#booking').scrollIntoView({ behavior: 'smooth' }); }
      if (bb) { state.barber = Number(bb.dataset.barber); renderBookingSelects(); loadSlots(); $('#booking').scrollIntoView({ behavior: 'smooth' }); }
      const d = e.target.closest('.date'); if (d) { state.date = d.dataset.date; renderDates(); setErr('date'); loadSlots(); }
      const s = e.target.closest('.slot'); if (s) { state.time = s.dataset.time; setErr('time'); renderSlotsUI(); renderSummary(); }
      const chip = e.target.closest('.chip'); if (chip) { galleryFilter = chip.dataset.filter; $$('.chip').forEach(c => c.classList.toggle('active', c === chip)); renderGallery(); }
      const g = e.target.closest('.g-item'); if (g) { $('#lbImg').src = g.dataset.full; $('#lbImg').alt = g.querySelector('img').alt; $('#lightbox').hidden = false; }
    });
    $('#lightbox').addEventListener('click', e => { if (e.target.id !== 'lbImg') $('#lightbox').hidden = true; });
    $('#bService').addEventListener('change', e => { state.service = Number(e.target.value) || null; setErr('service'); loadSlots(); });
    $('#bBarber').addEventListener('change', e => { state.barber = Number(e.target.value) || 0; loadSlots(); });
    $('#bName').addEventListener('blur', () => $('#bName').value && validateField('name'));
    $('#bMobile').addEventListener('blur', () => $('#bMobile').value && validateField('mobile'));
    $('#bookingForm').addEventListener('submit', onSubmit);
    $('#cmClose').addEventListener('click', closeModal);
    $('#cmWa').addEventListener('click', () => setTimeout(() => { closeModal(); $('#bookingForm').reset(); state.time = null; renderSlotsUI(); renderSummary(); }, 400));
    $('#confirmModal').addEventListener('click', e => { if (e.target.id === 'confirmModal') closeModal(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); $('#lightbox').hidden = true; } });
    document.addEventListener('error', e => { if (e.target.tagName === 'IMG') fallbackImg(e); }, true);
  }
  function validateField(f) {
    if (f === 'name') { const v = $('#bName').value.trim(); setErr('name', v.length >= 2 && /^[\p{L}\s.'-]+$/u.test(v) ? null : 'errName'); }
    if (f === 'mobile') setErr('mobile', mobileOk($('#bMobile').value) ? null : 'errMobile');
  }

  (function init() {
    bind();
    applyLang();
    observe();
  })();
})();
