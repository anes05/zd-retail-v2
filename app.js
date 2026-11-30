/* ===================== DATA ===================== */
const WA = 'https://wa.me/21653823826';
const FB = 'https://www.facebook.com/profile.php?id=61585360307325';
const WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
const waIcon = size => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}"/></svg>`;

/* ===================== I18N ===================== */
let LANG = 'fr';

const T = {
  nav: {
    home:   {fr:'Accueil',ar:'الرئيسية',en:'Home'},
    about:  {fr:'À propos',ar:'شكون نحنا',en:'About'},
    concept:{fr:'Notre concept',ar:'كيفاش نخدمو',en:'Our concept'},
    collections:{fr:'Collections',ar:'المنتوجات',en:'Collections'},
    amb:    {fr:'Ambassadrices',ar:'السفيرات',en:'Ambassadors'},
    partner:{fr:'Partenaires',ar:'الشركاء',en:'Partners'},
    videos: {fr:'Vidéos',ar:'الفيديوهات',en:'Videos'},
    contact:{fr:'Contact',ar:'اتصل بينا',en:'Contact'}
  },
  intro:    {fr:'ZD RETAIL rapproche les producteurs tunisiens des consommateurs à travers un réseau d’ambassadrices indépendantes.',ar:'ZD RETAIL تقرّب المنتوج التونسي للحرفاء عن طريق شبكة من السفيرات المستقلات.',en:'ZD RETAIL connects Tunisian producers with consumers through a network of independent ambassadors.'},
  headline: {fr:'Valoriser le savoir-faire tunisien. Créer de nouvelles opportunités.',ar:'نثمّنوا المنتوج التونسي ونخلقوا فرص جديدة.',en:'Celebrating Tunisian craftsmanship. Creating new opportunities.'},
  model:    {fr:'Notre modèle de distribution',ar:'كيفاش نخدمو',en:'Our distribution model'},
  oneModel: {fr:'Un modèle, deux opportunités',ar:'فكرة واحدة، فرصتين',en:'One model, two opportunities'},
  producers:{fr:'Producteurs tunisiens',ar:'المصنّعين التوانسة',en:'Tunisian producers'},
  ambassadors:{fr:'Ambassadrices',ar:'السفيرات',en:'Ambassadors'},
  consumers:{fr:'Consommateurs',ar:'الحرفاء',en:'Consumers'},
  amb:      {fr:'Devenir ambassadrice',ar:'ولّي سفيرة معانا',en:'Become an ambassador'},
  partner:  {fr:'Devenir partenaire',ar:'ولّي شريك معانا',en:'Become a partner'},
  coll:     {fr:'Découvrez nos collections',ar:'اكتشف منتوجاتنا',en:'Discover our collections'},
  viewAll:  {fr:'Voir tout',ar:'شوف الكل',en:'View all'},
  videos:   {fr:'ZD RETAIL en vidéo',ar:'اكتشفنا بالفيديو',en:'ZD RETAIL on video'},
  seeAll:   {fr:'Voir toutes les vidéos',ar:'شوف كل الفيديوهات',en:'See all videos'},
  details:  {fr:'Caractéristiques et photos',ar:'التفاصيل والتصاور',en:'Details and photos'},
  viewPhotos:{fr:'Voir les photos',ar:'شوف التصاور',en:'View photos'},
  infoWa:   {fr:'Infos sur WhatsApp',ar:'معلومات على واتساب',en:'Info on WhatsApp'},
  waProduct:{fr:'Bonjour, je souhaite des informations sur ',ar:'عسلامة، نحب نعرف أكثر على ',en:'Hello, I would like information about '},
  ambDesc:  {fr:'Développez votre activité depuis chez vous, découvrez nos collections et bénéficiez d’un accompagnement commercial.',ar:'ابدئي مشروعك من دارك واكتشفي منتوجاتنا مع مرافقة تجارية.',en:'Build your business from home, discover our collections and receive commercial support.'},
  partDesc: {fr:'Valorisez vos productions et explorez de nouveaux canaux de distribution.',ar:'ثمّن منتوجاتك واكتشف طرق توزيع جديدة.',en:'Showcase your products and explore new distribution channels.'},
  ambLong:  {fr:'Contactez-nous, découvrez le concept avec une conseillère, puis développez votre activité à votre rythme.',ar:'اتصل بينا، اكتشف الفكرة مع مستشارة وابدأ مشروعك على راحتك.',en:'Contact us, learn about the concept with an adviser and build your business at your own pace.'},
  partLong: {fr:'Vous êtes producteur ou importateur ? Rejoignez notre réseau de distribution et atteignez de nouveaux marchés.',ar:'إنت مصنّع ولّا مورّد؟ ادخل لشبكة التوزيع متاعنا واكتشف أسواق جديدة.',en:'Are you a producer or importer? Join our distribution network and reach new markets.'},
  contactTitle:{fr:'Contact',ar:'اتصل بينا',en:'Contact'},
  privacy:  {fr:'Confidentialité',ar:'الخصوصية',en:'Privacy'},
  privacyText:{fr:'Les données du formulaire sont utilisées pour répondre à votre demande. Pour toute question ou demande de suppression, contactez-nous à l’adresse ci-dessous.',ar:'نستعملوا معلومات المطلب باش نجاوبوك. لأي سؤال أو طلب فسخ للمعلومات، اتصل بينا على العنوان التالي.',en:'Form data is used to respond to your request. For any question or deletion request, contact us at the address below.'},
  cats: {
    all:      {fr:'Tout',ar:'الكل',en:'All'},
    socks:    {fr:'Chaussettes',ar:'كلاست',en:'Socks'},
    underwear:{fr:'Sous-vêtements',ar:'ملابس داخلية',en:'Underwear'},
    bath:     {fr:'Linge de bain',ar:'حاجات الحمام',en:'Bath linen'},
    home:     {fr:'Maison',ar:'حاجات الدار',en:'Home textiles'},
    fashion:  {fr:'Accessoires mode',ar:'إكسسوارات',en:'Fashion accessories'}
  },
  fields: {
    name:    {fr:'Nom et prénom',ar:'الاسم واللقب',en:'Full name'},
    phone:   {fr:'Téléphone',ar:'التليفون',en:'Phone'},
    email:   {fr:'Email',ar:'الإيميل',en:'Email'},
    city:    {fr:'Ville / Gouvernorat',ar:'المدينة والولاية',en:'City / Region'},
    company: {fr:'Raison sociale',ar:'اسم الشركة',en:'Company'},
    time:    {fr:'Créneau de rappel',ar:'وقت الاتصال',en:'Preferred callback time'},
    message: {fr:'Message',ar:'رسالتك',en:'Message'},
    send:    {fr:'Envoyer',ar:'ابعث',en:'Send'},
    consent: {fr:'J’accepte le traitement de mes données pour répondre à ma demande.',ar:'نوافق على استعمال معلوماتي للإجابة على مطلبي.',en:'I agree to the processing of my data to respond to my request.'},
    required:{fr:'Ce champ est requis.',ar:'هذي الخانة مطلوبة.',en:'This field is required.'},
    invalidEmail:{fr:'Adresse email invalide.',ar:'الإيميل موش صحيح.',en:'Invalid email address.'},
    waIntro: {fr:'Bonjour, voici ma demande',ar:'عسلامة، هاو مطلبي',en:'Hello, here is my request'}
  },
  formOk:   {fr:'Votre message va s’ouvrir dans WhatsApp. Merci !',ar:'باش تتحلّ رسالتك في واتساب. يعطيك الصحة!',en:'Your message will open in WhatsApp. Thank you!'},
  sending:  {fr:'Envoi en cours…',ar:'نبعثو في رسالتك…',en:'Sending…'},
  formSent: {fr:'Votre demande a bien été envoyée. Nous vous répondrons rapidement. Merci !',ar:'مطلبك تبعث. باش نجاوبوك في أقرب وقت. يعطيك الصحة!',en:'Your request has been sent. We will get back to you shortly. Thank you!'},
  formFail: {fr:'L’envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.',ar:'ما تمّش الإرسال. عاود جرّب ولّا ابعثلنا على واتساب.',en:'Sending failed. Please try again or write to us on WhatsApp.'},
  sendEmail:{fr:'Envoyer par email',ar:'ابعث بالإيميل',en:'Send by email'},
  sendWa:   {fr:'Envoyer via WhatsApp',ar:'ابعث على واتساب',en:'Send via WhatsApp'},
  formErr:  {fr:'Veuillez remplir les champs obligatoires.',ar:'عمّر الخانات المطلوبة من فضلك.',en:'Please fill in the required fields.'},
  feats: {
    fr:['Des produits issus de producteurs tunisiens','Un réseau d’ambassadrices indépendantes','Un accompagnement commercial','De nouveaux canaux de distribution pour les producteurs'],
    ar:['منتوجات المصنّعين التوانسة','شبكة من السفيرات المستقلات','مرافقة تجارية','طرق توزيع جديدة للمصنّعين'],
    en:['Products from Tunisian producers','A network of independent ambassadors','Commercial support','New distribution channels for producers']
  },
  navTitle:   {fr:'Navigation',ar:'التنقل',en:'Navigation'},
  contactInfo:{fr:'Contact',ar:'اتصل بينا',en:'Contact'},
  close:      {fr:'Fermer',ar:'سكّر',en:'Close'},
  navAria:    {fr:'Navigation principale',ar:'القائمة الرئيسية',en:'Main navigation'},
  menu:       {fr:'Menu',ar:'القائمة',en:'Menu'},
  themeToDark: {fr:'Activer le mode sombre',ar:'فعّل الوضع الداكن',en:'Switch to dark mode'},
  themeToLight:{fr:'Activer le mode clair',ar:'فعّل الوضع الفاتح',en:'Switch to light mode'}
};

function t(key) {
  const obj = key.split('.').reduce((o, k) => o && o[k], T);
  if (!obj) return key;
  return obj[LANG] || obj['fr'] || key;
}

function tObj(obj) {
  if (!obj) return '';
  return obj[LANG] || obj['fr'] || '';
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function waLink(msg) {
  return WA + '?text=' + encodeURIComponent(msg);
}

function productWaMsg(p) {
  return t('waProduct') + p.ref + ' — ' + tObj(p);
}

/* ===================== THEME ===================== */
function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncTheme() {
  const dark = getTheme() === 'dark';
  const label = t(dark ? 'themeToLight' : 'themeToDark');
  const btn = document.getElementById('themeBtn');
  btn.setAttribute('aria-label', label);
  btn.title = label;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? '#0b1c28' : '#ffffff';
}

function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('zd-theme', next); } catch (e) {}
  syncTheme();
}

/* ===================== PAGES ===================== */
const PAGE = document.body.dataset.page || 'home';
const pageUrl = k => (k === 'home' ? 'index.html' : k + '.html');
let currentCat = new URLSearchParams(location.search).get('cat') || 'all';
const $ = id => document.getElementById(id);

/* ===================== MOBILE MENU ===================== */
function toggleMobile() {
  const open = $('mobileNav').classList.toggle('open');
  $('hamburgerBtn').setAttribute('aria-expanded', open);
}

/* ===================== LANGUAGE ===================== */
function setLang(lang) {
  LANG = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  try { localStorage.setItem('zd-lang', lang); } catch (e) {}
  renderAll();
}

/* ===================== RENDER HELPERS ===================== */
function setVideo(el, videoData) {
  if (!el || !videoData) return;
  el.src = 'assets/' + videoData.file;
  if (videoData.poster) el.poster = 'assets/' + videoData.poster;
  el.setAttribute('aria-label', tObj(videoData));
}

function renderDetails(p) {
  const lines = p.d[LANG] || p.d.fr;
  const colon = LANG === 'fr' ? ' :' : ':';
  const isChip = l => !l.includes(':') && !l.includes('|') && l.length <= 32;
  let html = '';
  let i = 0;
  while (i < lines.length) {
    if (isChip(lines[i])) {
      let j = i;
      while (j < lines.length && isChip(lines[j])) j++;
      if (j - i >= 2) {
        html += '<div class="chips">' + lines.slice(i, j).map(l => `<span class="chip">${esc(l)}</span>`).join('') + '</div>';
        i = j;
        continue;
      }
    }
    const l = lines[i++];
    const k = l.indexOf(':');
    html += k > 0
      ? `<div class="dl-row"><b>${esc(l.slice(0, k).trim())}${colon}</b> ${esc(l.slice(k + 1).trim())}</div>`
      : `<div class="dl-row">${esc(l)}</div>`;
  }
  return html;
}

function renderProductCard(p) {
  const name = esc(tObj(p));
  const img = p.images[0] ? 'assets/' + p.images[0] : '';
  const idx = PRODUCTS.indexOf(p);
  const galleryHtml = p.images.slice(1, 5).map((im, i) =>
    `<img loading="lazy" src="assets/${im}" alt="${name}" onclick="openModal(${idx},${i+1})">`
  ).join('');
  return `
  <article class="tile">
    <div class="tile-imgwrap" onclick="openModal(${idx},0)">
      ${img ? `<img class="cover" loading="lazy" src="${img}" alt="${name}">` : ''}
    </div>
    <div class="tile-body">
      <h3>${name}</h3>
      <p class="ref ltr">${esc(p.ref)}</p>
      <details>
        <summary>${t('details')}</summary>
        <div class="dl">${renderDetails(p)}</div>
        ${galleryHtml ? `<div class="tile-gallery">${galleryHtml}</div>` : ''}
      </details>
      <div class="tile-actions">
        <a class="btn wa-btn sm" href="${waLink(productWaMsg(p))}" target="_blank" rel="noopener">${waIcon(15)} ${t('infoWa')}</a>
        <button type="button" class="btn alt sm" onclick="openModal(${idx},0)">${t('viewPhotos')}</button>
      </div>
    </div>
  </article>`;
}

function renderChain(container) {
  const steps = [t('producers'), 'ZD RETAIL', t('ambassadors'), t('consumers')];
  container.innerHTML = steps.map((s, i) => `
    <div class="chain-item">
      <div class="chain-step">
        <span class="num">0${i+1}</span>
        ${s}
      </div>
      ${i < steps.length - 1 ? '<span class="chain-arrow" aria-hidden="true">→</span>' : ''}
    </div>`).join('');
}

function renderOpps(container) {
  container.innerHTML = `
    <article class="opp-card">
      <h3>${t('amb')}</h3>
      <p>${t('ambDesc')}</p>
      <a class="btn" href="amb.html">${t('amb')}</a>
    </article>
    <article class="opp-card">
      <h3>${t('partner')}</h3>
      <p>${t('partDesc')}</p>
      <a class="btn alt" href="partner.html">${t('partner')}</a>
    </article>`;
}

function renderActions(container) {
  container.innerHTML = `
    <a class="btn" href="amb.html">${t('amb')}</a>
    <a class="btn alt" href="partner.html">${t('partner')}</a>`;
}

function renderContactChips(container) {
  container.innerHTML = `
    <div class="contact-chip">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
      <a class="ltr" href="tel:+21653823826">+216 53 823 826</a>
    </div>
    <div class="contact-chip">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
      <a class="ltr" href="mailto:commercial@zd-retail.com">commercial@zd-retail.com</a>
    </div>`;
}

/* Email sending (static site) through EmailJS; IDs live in config.js */
const CFG = window.ZD_CONFIG || {};
const EJ = CFG.emailjs || {};
const EJ_ON = !!(EJ.serviceId && EJ.templateId && EJ.publicKey);
const EMAIL_ON = EJ_ON;
if (EJ_ON && window.emailjs) emailjs.init({publicKey: EJ.publicKey});

const SEND_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>';

const AUTOCOMPLETE = {name:'name', phone:'tel', email:'email', city:'address-level2', company:'organization'};

function renderForm(formEl, kind, hasCompany) {
  const baseFields = [
    {key:'name', type:'text', required:true},
    {key:'phone', type:'tel', required:true},
    {key:'email', type:'email', required:false},
    {key:'city', type:'text', required:false},
    ...(hasCompany ? [{key:'company', type:'text', required:true}] : []),
    {key:'time', type:'text', required:false}
  ];
  formEl.innerHTML = baseFields.map(f => `
    <label>
      <span>${t('fields.'+f.key)}${f.required ? ' *' : ''}</span>
      <input name="${f.key}" type="${f.type}" maxlength="200" id="${kind}-${f.key}" ${f.required ? 'required' : ''} ${AUTOCOMPLETE[f.key] ? `autocomplete="${AUTOCOMPLETE[f.key]}"` : ''}>
      <span class="field-err" hidden></span>
    </label>`).join('') + `
    <label>
      <span>${t('fields.message')}</span>
      <textarea name="message" rows="4" maxlength="2000"></textarea>
    </label>
    <div class="hp"><input name="website" tabindex="-1" autocomplete="off"></div>
    <label class="check-row">
      <input type="checkbox" name="consent" required>
      <span>${t('fields.consent')}<span class="field-err" hidden></span></span>
    </label>
    <div class="form-actions">
      <button type="submit" class="btn send-btn">${SEND_ICON} ${t(EMAIL_ON ? 'sendEmail' : 'fields.send')}</button>
      ${EMAIL_ON ? `<button type="button" class="btn wa-btn" data-wa>${waIcon(16)} ${t('sendWa')}</button>` : ''}
    </div>`;

  const msgEl = formEl.previousElementSibling;
  msgEl.className = 'form-msg';
  msgEl.textContent = '';

  const setErr = (input, text) => {
    const err = input.closest('label').querySelector('.field-err');
    err.textContent = text || '';
    err.hidden = !text;
    if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  };

  formEl.oninput = e => { if (e.target.name !== 'website') setErr(e.target, ''); };

  const validate = () => {
    let firstBad = null;
    formEl.querySelectorAll('input:not([name="website"])').forEach(inp => {
      let text = '';
      if (inp.type === 'checkbox') {
        if (inp.required && !inp.checked) text = t('fields.required');
      } else {
        const v = inp.value.trim();
        if (inp.required && !v) text = t('fields.required');
        else if (v && inp.type === 'email' && !inp.checkValidity()) text = t('fields.invalidEmail');
      }
      setErr(inp, text);
      if (text && !firstBad) firstBad = inp;
    });
    if (firstBad) {
      showMsg(esc(t('formErr')), 'err');
      firstBad.focus();
      return false;
    }
    return true;
  };

  const showMsg = (html, cls) => { msgEl.innerHTML = html; msgEl.className = 'form-msg ' + cls; };
  const kindLabel = kind === 'amb' ? t('amb') : kind === 'partner' ? t('partner') : t('contactTitle');
  const collect = () => {
    const data = new FormData(formEl);
    const out = {};
    ['name','phone','email','city','company','time','message'].forEach(k => {
      const v = (data.get(k) || '').toString().trim();
      if (v) out[k] = v;
    });
    return out;
  };
  const waUrl = fields => waLink([`${t('fields.waIntro')} — ${kindLabel}`,
    ...Object.entries(fields).map(([k, v]) => `${t('fields.' + k)} : ${v}`)].join('\n'));

  const sendWhatsApp = () => {
    if (!validate()) return;
    const url = waUrl(collect());
    const w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
    showMsg(esc(t('formOk')), 'ok');
    formEl.reset();
  };

  const sendEmail = async () => {
    if (!validate()) return;
    const fields = collect();
    const btn = formEl.querySelector('button[type="submit"]');
    btn.disabled = true;
    showMsg(esc(t('sending')), 'ok');
    try {
      if (!window.emailjs) throw new Error('EmailJS SDK not loaded');
      await emailjs.send(EJ.serviceId, EJ.templateId, {
        kind: kindLabel,
        name: fields.name || '',
        phone: fields.phone || '',
        email: fields.email || '',
        reply_to: fields.email || '',
        city: fields.city || '',
        company: fields.company || '',
        time: fields.time || '',
        message: fields.message || '',
        date: new Date().toLocaleString('fr-TN'),
        page: location.pathname.split('/').pop() || 'index.html',
        lang: LANG
      });
      showMsg(esc(t('formSent')), 'ok');
      formEl.reset();
    } catch (err) {
      console.error('EmailJS send failed:', err);
      showMsg(`${esc(t('formFail'))} <a href="${waUrl(fields)}" target="_blank" rel="noopener">${esc(t('sendWa'))}</a>`, 'err');
    } finally {
      btn.disabled = false;
    }
  };

  formEl.onsubmit = e => {
    e.preventDefault();
    if (formEl.querySelector('[name="website"]').value) return;
    if (EMAIL_ON) sendEmail(); else sendWhatsApp();
  };
  const waBtn = formEl.querySelector('[data-wa]');
  if (waBtn) waBtn.onclick = () => { if (!formEl.querySelector('[name="website"]').value) sendWhatsApp(); };
}

/* ===================== MODAL ===================== */
let modalImages = [];
let modalIdx = 0;
let lastFocus = null;

function openModal(productIdx, imgIdx) {
  const p = PRODUCTS[productIdx];
  modalImages = p.images;
  modalIdx = imgIdx || 0;
  lastFocus = document.activeElement;
  document.getElementById('modalName').textContent = tObj(p);
  document.getElementById('modalRef').textContent = p.ref;
  document.getElementById('modalDetails').innerHTML = `<div class="dl">${renderDetails(p)}</div>`;
  renderModalThumbs(p);
  setModalMain(modalIdx);
  document.getElementById('modalActions').innerHTML = `
    <a class="btn wa-btn" href="${waLink(productWaMsg(p))}" target="_blank" rel="noopener">${waIcon(16)} ${t('infoWa')}</a>`;
  const close = document.getElementById('modalClose');
  close.setAttribute('aria-label', t('close'));
  document.getElementById('modalBg').classList.add('open');
  document.body.style.overflow = 'hidden';
  close.focus();
}

function renderModalThumbs(p) {
  const container = document.getElementById('modalThumbs');
  if (p.images.length <= 1) { container.hidden = true; return; }
  container.hidden = false;
  container.innerHTML = p.images.map((im, i) =>
    `<img loading="lazy" src="assets/${im}" alt="${esc(tObj(p))}" class="${i===modalIdx?'active':''}" onclick="setModalMain(${i})">`
  ).join('');
}

function setModalMain(i) {
  modalIdx = i;
  const img = document.getElementById('modalMainImg');
  img.src = 'assets/' + modalImages[i];
  img.alt = document.getElementById('modalName').textContent;
  document.querySelectorAll('.modal-thumbs img').forEach((el, j) =>
    el.classList.toggle('active', j === i)
  );
}

function closeModal(e) {
  const bg = document.getElementById('modalBg');
  if (e && e.target !== bg && !e.target.classList.contains('modal-close')) return;
  if (!bg.classList.contains('open')) return;
  bg.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

document.addEventListener('keydown', e => {
  const bg = document.getElementById('modalBg');
  if (!bg.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal({target: bg});
  const step = LANG === 'ar' ? -1 : 1;
  if (e.key === 'ArrowRight') setModalMain((modalIdx + step + modalImages.length) % modalImages.length);
  if (e.key === 'ArrowLeft') setModalMain((modalIdx - step + modalImages.length) % modalImages.length);
  if (e.key === 'Tab') {
    const f = [...bg.querySelectorAll('button, a[href]')].filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ===================== SHARED SHELL (header, footer, modal) ===================== */
const MOON = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const SUN = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

function buildShell() {
  const main = document.querySelector('main');
  main.id = 'main';
  main.insertAdjacentHTML('beforebegin', `
<header>
  <nav class="wrap" id="mainNav">
    <a class="logo" href="index.html"><img src="assets/logo.jpg" alt="ZD RETAIL"></a>
    <div class="nav-links" id="navLinks"></div>
    <div class="nav-right">
      <div class="lang-sw" id="langSw"></div>
      <button class="theme-btn" id="themeBtn" type="button" onclick="toggleTheme()">${MOON}${SUN}</button>
    </div>
    <button class="hamburger" id="hamburgerBtn" type="button" aria-expanded="false" aria-controls="mobileNav" onclick="toggleMobile()">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
  </nav>
  <div class="mobile-nav" id="mobileNav">
    <div class="mobile-langs" id="mobileLangs"></div>
    <div id="mobileLinks"></div>
  </div>
</header>`);
  main.insertAdjacentHTML('afterend', `
<footer>
  <div class="wrap">
    <div class="footer-inner">
      <div class="footer-brand">
        <img src="assets/brand.png" alt="دوّر الدولاب">
        <p>ZD RETAIL · دوّر الدولاب</p>
        <p id="f-desc" style="margin-top:8px"></p>
      </div>
      <div><h4 id="f-nav-title"></h4><div id="f-nav"></div></div>
      <div>
        <h4 id="f-contact-title"></h4>
        <a class="ltr" href="tel:+21653823826">+216 53 823 826</a>
        <a class="ltr" href="mailto:commercial@zd-retail.com">commercial@zd-retail.com</a>
        <a href="${FB}" target="_blank" rel="noopener">Facebook</a>
        <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span id="f-year"></span> ZD RETAIL</span>
      <a href="privacy.html" id="f-privacy"></a>
    </div>
  </div>
</footer>
<a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${waIcon(21)} WhatsApp</a>
<div class="modal-bg" id="modalBg" onclick="closeModal(event)">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalName">
    <button class="modal-close" id="modalClose" type="button" onclick="closeModal()">✕</button>
    <img class="modal-main-img" id="modalMainImg" src="" alt="">
    <div class="modal-thumbs" id="modalThumbs"></div>
    <div class="modal-body">
      <h2 id="modalName"></h2>
      <div class="modal-ref ltr" id="modalRef"></div>
      <div class="modal-details" id="modalDetails"></div>
      <div class="modal-actions" id="modalActions"></div>
    </div>
  </div>
</div>`);
}

function updateNavActive() {
  document.querySelectorAll('[data-nav]').forEach(a => {
    const on = a.dataset.nav === PAGE;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function updateMeta() {
  const name = PAGE === 'privacy' ? t('privacy') : t('nav.' + PAGE);
  document.title = PAGE === 'home' ? 'ZD RETAIL · دوّر الدولاب' : name + ' · ZD RETAIL';
  const m = document.querySelector('meta[name="description"]');
  if (m) m.content = t('intro');
}

/* ===================== RENDER PAGES ===================== */
function renderNav() {
  $('mainNav').setAttribute('aria-label', t('navAria'));
  $('hamburgerBtn').setAttribute('aria-label', t('menu'));
  const linksHtml = Object.entries(T.nav).map(([k, v]) =>
    `<a href="${pageUrl(k)}" data-nav="${k}">${v[LANG] || v.fr}</a>`
  ).join('');
  $('navLinks').innerHTML = linksHtml;
  $('mobileLinks').innerHTML = linksHtml;
  const langs = {fr:'FR', ar:'عربي', en:'EN'};
  const langHtml = Object.entries(langs).map(([k, v]) =>
    `<button type="button" lang="${k}" aria-pressed="${LANG===k}" class="${LANG===k?'active':''}" onclick="setLang('${k}')">${v}</button>`
  ).join('');
  $('langSw').innerHTML = langHtml;
  $('mobileLangs').innerHTML = langHtml;
}

function renderFooter() {
  $('f-desc').textContent = t('intro');
  $('f-nav-title').textContent = t('navTitle');
  $('f-contact-title').textContent = t('contactInfo');
  $('f-nav').innerHTML = Object.entries(T.nav).map(([k, v]) =>
    `<a href="${pageUrl(k)}">${v[LANG] || v.fr}</a>`
  ).join('');
  $('f-year').textContent = new Date().getFullYear();
  $('f-privacy').textContent = t('privacy');
}

function renderVideoTile(v) {
  return `
    <article class="vtile">
      <video controls playsinline preload="none" src="assets/${v.file}" poster="assets/${v.poster}" aria-label="${esc(tObj(v))}"></video>
      <div class="vtile-title">${esc(tObj(v))}</div>
    </article>`;
}

function pageHead(titleKey, leadKey) {
  $('pg-title').textContent = t(titleKey);
  const lead = $('pg-lead');
  if (lead) lead.textContent = leadKey ? t(leadKey) : '';
}

function renderFeats() {
  $('feats').innerHTML = T.feats[LANG].map(f => `<li>${f}</li>`).join('');
}

function contactCard(icon, label, value, href, ltr, external) {
  return `<a class="contact-card" href="${href}" ${external ? 'target="_blank" rel="noopener"' : ''}>
    <span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></span>
    <span><small>${label}</small><span ${ltr ? 'class="ltr"' : ''}>${value}</span></span></a>`;
}

const ICONS = {
  phone: '<path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>',
  mail: '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
  fb: '<path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/>',
  wa: '<path d="' + WA_PATH + '"/>'
};

const RENDER = {
  home() {
    $('h-eyebrow').textContent = 'ZD RETAIL · دوّر الدولاب';
    $('h-headline').textContent = t('headline');
    $('h-intro').textContent = t('intro');
    renderActions($('h-actions'));
    setVideo($('heroVideo'), VIDEOS[0]);
    $('h-model-title').textContent = t('oneModel');
    renderChain($('h-chain'));
    renderOpps($('h-opps'));
    $('h-coll-title').textContent = t('coll');
    $('h-coll-link').textContent = t('viewAll');
    $('h-products').innerHTML = [0,1,5,11,14,23].map(i => PRODUCTS[i] ? renderProductCard(PRODUCTS[i]) : '').join('');
    $('h-vid-title').textContent = t('videos');
    $('h-vid-link').textContent = t('seeAll');
    $('h-videos').innerHTML = VIDEOS.slice(0, 3).map(renderVideoTile).join('');
  },
  about() {
    pageHead('nav.about', 'intro');
    $('chain-title').textContent = t('model');
    renderChain($('chain'));
    renderFeats();
    renderActions($('actions'));
    setVideo($('pageVideo'), VIDEOS[0]);
    $('opp-title').textContent = t('oneModel');
    renderOpps($('opps'));
  },
  concept() {
    pageHead('nav.concept', 'intro');
    renderFeats();
    renderActions($('actions'));
    setVideo($('pageVideo'), VIDEOS[2]);
    $('chain-title').textContent = t('model');
    renderChain($('chain'));
    $('opp-title').textContent = t('oneModel');
    renderOpps($('opps'));
  },
  collections() {
    pageHead('coll');
    $('cl-filter').innerHTML = Object.entries(T.cats).map(([k, v]) =>
      `<button type="button" data-cat="${k}" aria-pressed="${currentCat===k}" class="fpill ${currentCat===k?'active':''}" onclick="filterCat('${k}')">${v[LANG] || v.fr}</button>`
    ).join('');
    renderFilteredProducts();
  },
  amb() {
    pageHead('amb', 'ambLong');
    renderContactChips($('chips'));
    renderForm($('pgForm'), 'amb', false);
    setVideo($('pageVideo'), VIDEOS[1]);
  },
  partner() {
    pageHead('partner', 'partLong');
    renderContactChips($('chips'));
    renderForm($('pgForm'), 'partner', true);
    setVideo($('pageVideo'), VIDEOS[2]);
  },
  videos() {
    pageHead('videos');
    $('vi-grid').innerHTML = VIDEOS.map(renderVideoTile).join('');
  },
  contact() {
    pageHead('contactTitle');
    $('contact-cards').innerHTML =
      contactCard(ICONS.phone, t('fields.phone'), '+216 53 823 826', 'tel:+21653823826', true) +
      contactCard(ICONS.mail, t('fields.email'), 'commercial@zd-retail.com', 'mailto:commercial@zd-retail.com', true) +
      contactCard(ICONS.wa, 'WhatsApp', '+216 53 823 826', WA, true, true) +
      contactCard(ICONS.fb, 'Facebook', 'دوّر الدولاب', FB, false, true);
    renderForm($('pgForm'), 'contact', false);
  },
  privacy() {
    pageHead('privacy');
    $('pr-text').textContent = t('privacyText');
  }
};

function filterCat(cat) {
  currentCat = cat;
  const u = new URL(location.href);
  if (cat === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', cat);
  history.replaceState(null, '', u);
  document.querySelectorAll('.fpill').forEach(el => {
    const on = el.dataset.cat === cat;
    el.classList.toggle('active', on);
    el.setAttribute('aria-pressed', on);
  });
  renderFilteredProducts();
}

function renderFilteredProducts() {
  const filtered = currentCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === currentCat);
  $('cl-grid').innerHTML = filtered.map(renderProductCard).join('');
}

function renderAll() {
  renderNav();
  if (RENDER[PAGE]) RENDER[PAGE]();
  renderFooter();
  updateNavActive();
  updateMeta();
  syncTheme();
}

/* ===================== INIT ===================== */
(function init() {
  try {
    const saved = localStorage.getItem('zd-lang');
    if (['fr','ar','en'].includes(saved)) LANG = saved;
  } catch (e) {}
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  if (!T.cats[currentCat]) currentCat = 'all';
  buildShell();
  renderAll();
})();
