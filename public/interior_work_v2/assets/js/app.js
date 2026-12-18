/* =========================================================
   Vinyas Interiors - lead collector engine
   Every lead is: validated -> saved locally (backup) -> POSTed to your endpoint
   -> tracked as a conversion -> handed to WhatsApp / phone in one tap.
   ========================================================= */

/* ----- 1. EDIT THESE (see README-SETUP.md) ------------------------------- */
const CONFIG = {
  phoneTel: '+919220570863',        // used by every Call button
  phoneDisplay: '+91 92205 70863',  // shown on screen
  whatsapp: '919220570863',         // WhatsApp number, country code first, no + or spaces
  endpoint: 'https://script.google.com/macros/s/AKfycbyqOQ-ezk4Jl2BZ9sowfuqUKaF_lViO2u68On3rbk0D7qQWGbwchvLuGf3OhOB0kJ1Z/exec',  // Google Apps Script web app that writes leads to the Google Sheet
  extraFields: {},                  // extra fields sent with every lead, e.g. { access_key: 'YOUR_WEB3FORMS_KEY' }
  catalogueUrl: '',                 // e.g. '/interior_work_v2/assets/Vinyas-Signature-Ceilings-Catalogue.pdf' (leave '' to send it on WhatsApp)
  ga4Id: 'G-VWVV0GDVW2',            // GA4 Measurement ID
  metaPixelId: '',                  // Facebook / Instagram pixel id
  adsId: '',                        // Google Ads conversion id, e.g. 'AW-123456789'
  adsLabels: { lead: '', whatsapp: '', call: '' },  // conversion labels from Google Ads (Goals > Conversions)
  autoOpenWhatsApp: false,          // true = open WhatsApp automatically right after a lead submits
  popupDelaySec: 40                 // timed popup for phones (desktop uses exit intent)
};
/* ------------------------------------------------------------------------- */

(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
    sget: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }
  };
  var ic = function (n, c) { return '<svg class="ic ' + (c || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };

  /* ---------- analytics (loads only if ids are set) ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var gid = CONFIG.ga4Id || CONFIG.adsId;
  if (gid) {
    var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + gid; document.head.appendChild(g);
    gtag('js', new Date());
    if (CONFIG.ga4Id) gtag('config', CONFIG.ga4Id);
    if (CONFIG.adsId) gtag('config', CONFIG.adsId);
  }
  if (CONFIG.metaPixelId) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.metaPixelId); window.fbq('track', 'PageView');
  }
  function track(name, params) {
    params = params || {};
    try { window.dataLayer.push({ event: name, ...params }); } catch (e) { }
    try { if (CONFIG.ga4Id) gtag('event', name, params); } catch (e) { }
    /* WhatsApp and Call taps also get their own event names, so each can be its own conversion */
    try { if (CONFIG.ga4Id && name === 'contact_click') gtag('event', params.method === 'whatsapp' ? 'whatsapp_click' : 'call_click', params); } catch (e) { }
    try {
      if (CONFIG.adsId) {
        var lb = name === 'generate_lead' ? CONFIG.adsLabels.lead : (name === 'contact_click' ? (params.method === 'whatsapp' ? CONFIG.adsLabels.whatsapp : CONFIG.adsLabels.call) : '');
        if (lb) gtag('event', 'conversion', { send_to: CONFIG.adsId + '/' + lb });
      }
    } catch (e) { }
    try { if (window.fbq) { if (name === 'generate_lead') window.fbq('track', 'Lead', params); else if (name === 'contact_click') window.fbq('track', 'Contact', params); } } catch (e) { }
  }

  /* ---------- attribution (utm, referrer, landing) ---------- */
  var attr = store.get('vn_attr');
  if (!attr) {
    var q = new URLSearchParams(location.search); attr = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'].forEach(function (k) { if (q.get(k)) attr[k] = q.get(k); });
    attr.referrer = document.referrer || ''; attr.landing = location.pathname;
    store.set('vn_attr', attr);
  }

  /* ---------- contact links ---------- */
  function waLink(msg) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(msg); }
  var STATIC_DEFAULT = 'Hi Vinyas Interiors, I am looking for a false ceiling in Gurgaon / Delhi NCR. Please share design options and a quote.';
  var topic = '';
  function defaultMsg() { return 'Hi Vinyas Interiors, I am looking for ' + (topic || 'a false ceiling') + ' in Gurgaon / Delhi NCR. Please share design options and a quote.'; }
  var pageName = document.title.split('|')[0].trim();
  function wireContact() {
    $$('[data-tel]').forEach(function (a) { a.href = 'tel:' + CONFIG.phoneTel; });
    $$('[data-phone-text]').forEach(function (n) { n.textContent = CONFIG.phoneDisplay; });
    $$('[data-wa]').forEach(function (a) {
      var m = a.getAttribute('data-wa');
      if (!m || m === 'default' || m === STATIC_DEFAULT) m = defaultMsg();
      a.href = waLink(m); a.target = '_blank'; a.rel = 'noopener';
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    if (a.hasAttribute('data-tel')) track('contact_click', { method: 'call', location: a.getAttribute('data-loc') || '' });
    if (a.hasAttribute('data-wa')) track('contact_click', { method: 'whatsapp', location: a.getAttribute('data-loc') || '' });
  });

  /* ---------- lead form ---------- */
  var INTERESTS = ['Living room ceiling', 'Bedroom ceiling', 'Kitchen / bathroom ceiling', 'Dining, pooja or hall ceiling', 'Full home ceilings', 'Office / retail ceiling', 'Complete home interiors', 'Not sure, need advice'];
  var uid = 0;
  function formHTML(o) {
    var id = 'lf' + (++uid);
    var opts = '<option value="">Select (optional)</option>' + INTERESTS.map(function (t) { return '<option' + (o.interest === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('');
    return '<form class="lf' + (o.theme === 'dark' ? ' dark' : '') + '" novalidate data-source="' + esc(o.source) + '" data-ceiling="' + esc(o.ceiling || '') + '" data-quiz="' + esc(o.quiz || '') + '" data-magnet="' + (o.magnet ? 1 : 0) + '">' +
      '<div><label for="' + id + 'n">Your name</label><input id="' + id + 'n" name="name" autocomplete="name" placeholder="e.g. Rahul Sharma" required><p class="err" data-e="name"></p></div>' +
      '<div><label for="' + id + 'p">Mobile / WhatsApp number</label><div class="ph"><span>+91</span><input id="' + id + 'p" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="14" placeholder="10-digit mobile number" required></div><p class="err" data-e="phone"></p></div>' +
      (o.hideInterest ? '' : '<div><label for="' + id + 'i">What do you need?</label><select id="' + id + 'i" name="interest">' + opts + '</select></div>') +
      (o.full ? '<div><label for="' + id + 'm">Room size, city or any detail (optional)</label><textarea id="' + id + 'm" name="message" placeholder="e.g. 3BHK in Gurgaon, living room + 2 bedrooms"></textarea></div>' : '') +
      '<input class="hp" name="company_website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn btn-gold btn-block" type="submit">' + esc(o.cta || 'Get My 3D Ceiling Options') + ' ' + ic('arrow') + '</button>' +
      '<p class="fine">' + esc(o.fine || 'By submitting you agree to be contacted on call or WhatsApp about your enquiry.') + ' <a href="/privacy-policy/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Privacy policy</a></p></form>';
  }
  function mountForms(root) {
    $$('[data-lead]', root).forEach(function (m) {
      if (m.getAttribute('data-ready')) return; m.setAttribute('data-ready', 1);
      m.innerHTML = formHTML({
        source: m.getAttribute('data-source') || 'form', theme: m.getAttribute('data-theme'), cta: m.getAttribute('data-cta'),
        full: m.hasAttribute('data-full'), magnet: m.hasAttribute('data-magnet'), fine: m.getAttribute('data-fine'), hideInterest: m.hasAttribute('data-hide-interest'),
        interest: m.getAttribute('data-interest')
      });
    });
  }
  function cleanPhone(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
    if (d.length === 11 && d[0] === '0') d = d.slice(1);
    return d;
  }
  function validate(form) {
    var ok = true, n = form.elements.name, p = form.elements.phone;
    function bad(el, key, msg) { el.classList.add('bad'); $('[data-e="' + key + '"]', form).textContent = msg; ok = false; }
    [n, p].forEach(function (el) { el.classList.remove('bad'); }); $$('.err', form).forEach(function (e) { e.textContent = ''; });
    if (n.value.trim().length < 2) bad(n, 'name', 'Please enter your name.');
    var ph = cleanPhone(p.value);
    if (!/^[6-9]\d{9}$/.test(ph)) bad(p, 'phone', 'Enter a valid 10-digit mobile number.');
    if (!ok) { var f = $('.bad', form); if (f) f.focus(); }
    return ok ? ph : null;
  }
  function saveLocal(lead) { var all = store.get('vn_leads') || []; all.push(lead); store.set('vn_leads', all.slice(-50)); store.set('vn_has_lead', 1); }
  function sendBackend(lead) {
    if (!CONFIG.endpoint) return Promise.resolve(false);
    var body = new URLSearchParams();
    var merged = Object.assign({}, CONFIG.extraFields, lead);
    Object.keys(merged).forEach(function (k) { var v = merged[k]; body.append(k, v && typeof v === 'object' ? JSON.stringify(v) : v); });
    return fetch(CONFIG.endpoint, { method: 'POST', body: body, mode: 'no-cors', keepalive: true }).then(function () { return true; }).catch(function () { return false; });
  }
  function retryPending() {
    var p = store.get('vn_pending'); if (!p || !p.length || !CONFIG.endpoint) return;
    store.set('vn_pending', []);
    p.forEach(function (l) { sendBackend(l).then(function (ok) { if (!ok) { var q = store.get('vn_pending') || []; q.push(l); store.set('vn_pending', q); } }); });
  }
  function leadMsg(l) {
    var what = l.ceiling || l.interest || 'ceiling design options';
    var s = 'Hi Vinyas Interiors, I am ' + l.name + '. I am interested in: ' + what + '.';
    if (l.quiz) s += ' (' + l.quiz + ')';
    if (l.message) s += ' Note: ' + l.message;
    return s + ' My number: +91 ' + l.phone + '. (Sent from your website)';
  }
  function successHTML(l, dark, magnet) {
    var msg = leadMsg(l);
    var cat = magnet && CONFIG.catalogueUrl ? '<a class="btn btn-gold" href="' + esc(CONFIG.catalogueUrl) + '" target="_blank" rel="noopener" download>' + ic('arrow') + ' Download the Catalogue (PDF)</a>' : '';
    var sub = magnet && !CONFIG.catalogueUrl ? 'Tap below and we will send the Signature Ceilings catalogue on WhatsApp right away.' : 'Our design team will call or WhatsApp you on +91 ' + esc(l.phone) + '. For the fastest reply, tap WhatsApp below.';
    return '<div class="ok' + (dark ? ' on-dark-ok' : '') + '" role="status"><div class="tick">' + ic('check') + '</div><h3>Thank you, ' + esc(l.name.split(' ')[0]) + '!</h3><p>' + sub + '</p><div class="btns">' + cat +
      '<a class="btn btn-wa" href="' + waLink(magnet ? 'Hi Vinyas Interiors, please send me the Signature Ceilings catalogue. I am ' + l.name + ', +91 ' + l.phone + '.' : msg) + '" target="_blank" rel="noopener" data-loc="thanks">' + ic('wa', 'fill') + ' Continue on WhatsApp</a>' +
      '<a class="btn btn-line on-light" style="' + (dark ? 'border-color:rgba(255,255,255,.5);color:#fff' : '') + '" href="tel:' + CONFIG.phoneTel + '" data-tel data-loc="thanks">' + ic('phone') + ' Call us' + '</a></div></div>';
  }
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('form.lf'); if (!form) return;
    e.preventDefault();
    var phone = validate(form); if (!phone) return;
    var btn = $('button[type=submit]', form); btn.disabled = true;
    var dark = form.classList.contains('dark'), magnet = form.getAttribute('data-magnet') === '1';
    var f = form.elements;
    var lead = Object.assign({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: f.name.value.trim(), phone: phone,
      interest: f.interest ? f.interest.value : '', message: f.message ? f.message.value.trim() : '',
      ceiling: form.getAttribute('data-ceiling'), quiz: form.getAttribute('data-quiz'),
      source: form.getAttribute('data-source'), page: location.href.split('#')[0], page_title: pageName,
      submitted_at: new Date().toISOString(), brand: 'Vinyas Interiors', variant: svc
    }, attr);
    if (f.company_website.value) { form.parentNode.innerHTML = successHTML(lead, dark, magnet); return; } /* bot: look successful, send nothing */
    saveLocal(lead);
    sendBackend(lead).then(function (ok) { if (!ok && CONFIG.endpoint) { var q = store.get('vn_pending') || []; q.push(lead); store.set('vn_pending', q); } });
    track('generate_lead', { source: lead.source, ceiling: lead.ceiling || '', interest: lead.interest || '' });
    var holder = form.parentNode; holder.innerHTML = successHTML(lead, dark, magnet); wireContact();
    var dlg = form.closest('dialog'); if (dlg) dlg.scrollTop = 0;
    if (CONFIG.autoOpenWhatsApp) setTimeout(function () { window.open(waLink(leadMsg(lead)), '_blank', 'noopener'); }, 900);
  });
  document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('bad')) e.target.classList.remove('bad'); });

  /* ---------- dialogs ---------- */
  function openDlg(d) { if (d && !d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); document.documentElement.style.overflow = 'hidden'; } }
  function closeDlg(d) { if (d && d.open) { d.close ? d.close() : d.removeAttribute('open'); } document.documentElement.style.overflow = ''; }
  $$('dialog').forEach(function (d) {
    d.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    d.addEventListener('click', function (e) { if (e.target === d) closeDlg(d); });
  });
  document.addEventListener('click', function (e) { var x = e.target.closest('[data-close]'); if (x) closeDlg(x.closest('dialog')); });

  var enq = $('#dlg-enq');
  function openEnquiry(o) {
    if (!enq) return;
    var body = $('#enq-body');
    var img = o.img || '/interior_work_v2/assets/img/ceiling-design-look-up-1200.webp';
    var meta = (o.best || o.lighting || o.materials) ? '<div class="qv-meta">' + (o.best ? '<div><b>Best for</b><span>' + esc(o.best) + '</span></div>' : '') + (o.lighting ? '<div><b>Lighting</b><span>' + esc(o.lighting) + '</span></div>' : '') + (o.materials ? '<div style="grid-column:1/-1"><b>Typical materials</b><span>' + esc(o.materials) + '</span></div>' : '') + '</div>' : '';
    body.innerHTML = '<div class="qv"><div class="qv-img"><img src="' + esc(img) + '" alt="' + esc(o.alt || o.title) + '" width="1200" height="1000"></div><div class="qv-b"><span class="eyebrow">' + esc(o.kicker || 'Ceiling design') + '</span><h2 id="enq-title">' + esc(o.title) + '</h2><p class="lede" style="font-size:15px">' + esc(o.desc || 'Tell us where to send your options. We will share 2 to 3 ceiling ideas for your room in 3D.') + '</p>' + meta +
      '<div data-lead data-source="' + esc(o.source || 'enquiry') + '" data-cta="' + esc(o.cta || 'Get This Design in 3D') + '"></div>' +
      '<p class="fine" style="margin-top:14px;font-size:13px">Prefer to talk? <a href="tel:' + CONFIG.phoneTel + '" data-tel data-loc="enquiry" style="color:var(--gold-d);font-weight:700">Call now</a> or <a href="' + waLink('Hi Vinyas Interiors, I like the ' + o.title + '. Please share details.') + '" data-wa="Hi Vinyas Interiors, I like the ' + esc(o.title) + '. Please share details." data-loc="enquiry" style="color:var(--wa);font-weight:700" target="_blank" rel="noopener">WhatsApp us</a>.</p></div></div>';
    mountForms(body);
    var form = $('form.lf', body); if (form) { form.setAttribute('data-ceiling', o.ceiling || ''); if (o.interest) { var s = form.elements.interest; if (s) s.value = o.interest; } }
    wireContact(); openDlg(enq); track('view_item', { item: o.title });
  }
  window.vnOpenEnquiry = openEnquiry;

  /* ceilings catalogue data lives on the cards */
  var cards = $$('.cc');
  function cardData(c) {
    return {
      id: c.dataset.id, name: c.dataset.name, rooms: (c.dataset.rooms || '').split(' '), look: (c.dataset.look || '').split(' '),
      img: c.dataset.img, imgLg: c.dataset.imgLg, alt: c.dataset.alt, best: c.dataset.best, lighting: c.dataset.lighting, materials: c.dataset.materials, desc: c.dataset.desc
    };
  }
  function openCeiling(id) {
    var c = cards.filter(function (x) { return x.dataset.id === id; })[0]; if (!c) return;
    var d = cardData(c);
    openEnquiry({ title: d.name, img: d.imgLg, alt: d.alt, best: d.best, lighting: d.lighting, materials: d.materials, desc: d.desc, ceiling: d.name, source: 'ceiling-' + d.id, kicker: 'Ceiling design', cta: 'Get This Design in 3D' });
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openCeiling(o.getAttribute('data-open')); return; }
    var q = e.target.closest('[data-enquire]');
    if (q) {
      e.preventDefault(); var mm = $('#mnav'); if (mm) mm.classList.remove('open');
      openEnquiry({ title: q.getAttribute('data-enquire'), img: q.getAttribute('data-img'), alt: q.getAttribute('data-alt'), desc: q.getAttribute('data-desc'), best: q.getAttribute('data-best'), ceiling: q.getAttribute('data-enquire'), source: q.getAttribute('data-src') || 'enquire', kicker: q.getAttribute('data-kicker') || 'Ceiling design', cta: q.getAttribute('data-cta') });
      return;
    }
    var g = e.target.closest('[data-quote]');
    if (g) { e.preventDefault(); var m2 = $('#mnav'); if (m2) m2.classList.remove('open'); openEnquiry({ title: 'Get Your Ceiling Design Quote', kicker: 'Vinyas Interiors', desc: 'Share your details and we will call you to understand the room, then show you 2 to 3 ceiling options in 3D before any work starts.', source: g.getAttribute('data-quote') || 'quote-button', cta: 'Request My Quote' }); }
  });

  /* ---------- gallery filter ---------- */
  var chips = $$('.chip[data-filter]');
  chips.forEach(function (ch) {
    ch.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === ch ? 'true' : 'false'); });
      var f = ch.getAttribute('data-filter'), n = 0;
      cards.forEach(function (c) { var show = f === 'all' || (c.dataset.rooms || '').split(' ').indexOf(f) > -1; c.hidden = !show; if (show) n++; });
      var live = $('#gal-count'); if (live) live.textContent = n + ' ceiling designs shown';
    });
  });

  /* ---------- ceiling finder quiz ---------- */
  var quiz = $('#quiz');
  if (quiz) {
    var ROOMS = [['living', 'Living room'], ['bedroom', 'Master bedroom'], ['kids', "Kids' room"], ['kitchen', 'Kitchen'], ['bath', 'Bathroom / balcony'], ['pooja', 'Pooja room'], ['dining', 'Dining'], ['theatre', 'Home theatre'], ['office', 'Office / clinic'], ['retail', 'Retail / cafe']];
    var LOOKS = [['warm', 'Warm and glowing', 'Cove light, soft layers'], ['modern', 'Modern and sleek', 'Clean lines, linear light'], ['grand', 'Grand and classic', 'Coffers, mouldings, domes'], ['wood', 'Natural wood', 'Slats, beams, veneer'], ['bold', 'Bold statement', 'Curves, 3D panels, backlit']];
    var WHEN = [['now', 'Ready to start soon', 'Within a month'], ['soon', 'In 1 to 3 months', 'Planning stage'], ['plan', 'Just exploring', 'Gathering ideas']];
    var st = { step: 0, room: '', look: '', when: '' };
    var label = function (arr, k) { var r = arr.filter(function (a) { return a[0] === k; })[0]; return r ? r[1] : ''; };
    var render = function () {
      var pct = [25, 50, 75, 100][st.step];
      var top = '<div class="q-top"><span class="q-step">' + (st.step < 3 ? 'Step ' + (st.step + 1) + ' of 3' : 'Your matches') + '</span>' + (st.step > 0 ? '<button class="q-back" type="button" data-qback>&larr; Back</button>' : '') + '</div><div class="q-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></div>';
      var html = '';
      if (st.step === 0) html = '<h3>Which room is the ceiling for?</h3><div class="opts">' + ROOMS.map(function (r) { return '<button type="button" class="opt" data-room="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div>';
      if (st.step === 1) html = '<h3>What look do you love?</h3><div class="opts">' + LOOKS.map(function (r) { return '<button type="button" class="opt" data-look="' + r[0] + '"><span>' + r[1] + '<small>' + r[2] + '</small></span></button>'; }).join('') + '</div>';
      if (st.step === 2) html = '<h3>When do you plan to start?</h3><div class="opts">' + WHEN.map(function (r) { return '<button type="button" class="opt" data-when="' + r[0] + '"><span>' + r[1] + '<small>' + r[2] + '</small></span></button>'; }).join('') + '</div>';
      if (st.step === 3) {
        var scored = cards.map(function (c, i) { var d = cardData(c); return { d: d, s: (d.rooms.indexOf(st.room) > -1 ? 3 : 0) + (d.look.indexOf(st.look) > -1 ? 2 : 0) - i / 100 }; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
        var names = scored.map(function (x) { return x.d.name; }).join(', ');
        var summary = 'Room: ' + label(ROOMS, st.room) + '; Look: ' + label(LOOKS, st.look) + '; Start: ' + label(WHEN, st.when) + '; Matches: ' + names;
        html = '<h3>Your best ceiling matches</h3><div class="recs">' + scored.map(function (x, i) { return '<div class="rec"><img src="' + esc(x.d.img) + '" alt="' + esc(x.d.alt) + '" width="320" height="320" loading="lazy"><span><em>Match ' + (i + 1) + '</em>' + esc(x.d.name.replace(/ Ceiling$/, '')) + '</span></div>'; }).join('') + '</div>' +
          '<p style="font-size:14.5px;color:var(--muted);margin-bottom:14px">Where should we send the 3D views for your <b>' + esc(label(ROOMS, st.room).toLowerCase()) + '</b>?</p>' +
          formHTML({ source: 'ceiling-finder', theme: 'light', cta: 'Send Me These in 3D', hideInterest: true, ceiling: names + ' (' + label(ROOMS, st.room) + ')', quiz: summary });
        track('quiz_complete', { room: st.room, look: st.look, when: st.when });
      }
      quiz.innerHTML = top + html;
      if (st.step === 3) { var fm = $('form.lf', quiz); fm.setAttribute('data-ceiling', fm.getAttribute('data-ceiling')); }
    };
    quiz.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-qback')) { st.step = Math.max(0, st.step - 1); render(); return; }
      if (b.dataset.room) { st.room = b.dataset.room; st.step = 1; render(); track('quiz_step', { step: 1 }); }
      else if (b.dataset.look) { st.look = b.dataset.look; st.step = 2; render(); track('quiz_step', { step: 2 }); }
      else if (b.dataset.when) { st.when = b.dataset.when; st.step = 3; render(); }
      else return;
      quiz.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    render();
    /* let other buttons pre-select a room */
    $$('[data-quiz-room]').forEach(function (b) { b.addEventListener('click', function () { st.room = b.getAttribute('data-quiz-room'); st.step = 1; render(); $('#finder').scrollIntoView({ behavior: 'smooth' }); }); });
  }

  /* ---------- rail (styles carousel) ---------- */
  $$('[data-rail]').forEach(function (rail) {
    var id = rail.id, step = function () { return Math.max(260, rail.clientWidth * .8); };
    $$('[data-rail-btn="' + id + '"]').forEach(function (b) { b.addEventListener('click', function () { rail.scrollBy({ left: (+b.getAttribute('data-dir')) * step(), behavior: 'smooth' }); }); });
    rail.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); rail.scrollBy({ left: step(), behavior: 'smooth' }); } if (e.key === 'ArrowLeft') { e.preventDefault(); rail.scrollBy({ left: -step(), behavior: 'smooth' }); } });
  });

  /* ---------- header, sticky bar, menu ---------- */
  var hdr = $('.hdr'), bar = $('.bar');
  function onScroll() {
    var y = window.scrollY;
    if (hdr) hdr.classList.toggle('solid', y > 40 || !$('.hero'));
    if (bar) bar.classList.toggle('show', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var mb = $('.menu-btn'), mn = $('#mnav');
  if (mb && mn) {
    mb.addEventListener('click', function () { var o = mn.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    $$('a', mn).forEach(function (a) { a.addEventListener('click', function () { mn.classList.remove('open'); mb.setAttribute('aria-expanded', false); }); });
  }

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.rv').forEach(function (n) { io.observe(n); });
  } else { $$('.rv').forEach(function (n) { n.classList.add('in'); }); }

  /* ---------- exit-intent (desktop) + timed (mobile) popup ---------- */
  var pop = $('#dlg-pop');
  function popAllowed() { return pop && !store.sget('vn_pop') && !store.get('vn_has_lead') && !document.querySelector('dialog[open]'); }
  function showPop() { if (!popAllowed()) return; store.sset('vn_pop', 1); openDlg(pop); track('popup_shown', {}); }
  if (pop) {
    var armed = false; setTimeout(function () { armed = true; }, 9000);
    document.addEventListener('mouseout', function (e) { if (armed && !e.relatedTarget && e.clientY <= 0 && window.matchMedia('(hover:hover)').matches) showPop(); });
    setTimeout(function () { if (window.matchMedia('(hover:none)').matches && window.scrollY > 500) showPop(); }, CONFIG.popupDelaySec * 1000);
  }

  /* ---------- Google Ads message match: /?svc=gypsum  (see SEM-KEYWORD-PLAN.md) ---------- */
  var VARIANTS = {
    gypsum: ['Gypsum False Ceiling Contractors', 'Gypsum false ceiling design and installation on a GI steel frame, with joints taped and finished paint-ready, for homes and offices. Send your room details for a quote.', 'a gypsum false ceiling', ''],
    pop: ['POP False Ceiling Work & Design', 'POP false ceiling work for curves, cornices, mouldings and detailing, finished by skilled hands. Send your room details for a quote.', 'a POP false ceiling', ''],
    stretch: ['Stretch Ceiling Installation', 'Seamless stretch ceiling installation in matte, gloss or printed film, with perimeter cove light. Send your room details for a quote.', 'a stretch ceiling', 'Kitchen / bathroom ceiling'],
    wooden: ['Wooden False Ceiling Work', 'Wooden slat, veneer and beam ceilings with integrated linear lighting. Send your room details for a quote.', 'a wooden false ceiling', ''],
    cove: ['Cove Lighting False Ceiling Design', 'Peripheral cove, tray and layered false ceilings with concealed LED lighting. Send your room details for a quote.', 'a cove lighting false ceiling', ''],
    living: ['Living Room False Ceiling Design', 'Cove, floating island, curved and wooden slat false ceilings for living rooms. See 3D options for your room and get a quote.', 'a living room false ceiling', 'Living room ceiling'],
    bedroom: ['Bedroom False Ceiling Design', 'Tray, cove and classic moulding false ceilings for bedrooms. See 3D options for your room and get a quote.', 'a bedroom false ceiling', 'Bedroom ceiling'],
    kitchen: ['Kitchen False Ceiling Work', 'Moisture-resistant false ceilings for kitchens: flat linear profiles and stretch ceilings. Get a quote for your kitchen.', 'a kitchen false ceiling', 'Kitchen / bathroom ceiling'],
    pooja: ['Pooja Room Ceiling Design', 'Dome, jaali and backlit ceilings for pooja rooms, planned with the right lighting. Get a quote for your pooja room.', 'a pooja room ceiling', 'Dining, pooja or hall ceiling'],
    office: ['Office False Ceiling Contractors', 'Grid, cassette, baffle and wooden false ceilings for offices, clinics and shops, with lighting and AC planned in. Get a quote.', 'an office false ceiling', 'Office / retail ceiling'],
    cost: ['False Ceiling Cost & Quote', 'Share your room size and ceiling idea. We measure, show 3D options and give an itemised quote, so you see exactly what you pay for.', 'a false ceiling quote', '']
  };
  var svc = (new URLSearchParams(location.search).get('svc') || '').toLowerCase();
  var vr = VARIANTS[svc];
  if (vr) {
    var h1 = $('#h1-main'), sb = $('#hero-sub'); if (h1) h1.textContent = vr[0]; if (sb) sb.textContent = vr[1]; topic = vr[2];
    var hf = $('#hero-form [data-lead]'); if (hf && vr[3]) hf.setAttribute('data-interest', vr[3]);
    document.title = vr[0] + ' in Gurgaon & Delhi NCR | Get a Quote';
  }

  /* ---------- init ---------- */
  mountForms(document); wireContact(); retryPending();
})();
