(function () {
'use strict';

const CFG = window.COMED_CONFIG || {}, SOC = window.COMED_SOCIALS || [], ABOUT = window.COMED_ABOUT || {},
      ORG = window.COMED_ORG || {}, NEWS = window.COMED_NEWS || [], SERV = window.COMED_SERVICES || [], PROJ = window.COMED_PROJECTS || [],
      SW = window.COMED_SOFTWARE || [];

/* ---------- teks antarmuka ---------- */
const TEXT = {
  en: {
    home:'Home', about:'About Us', services:'Research Areas', projects:'Our Projects', news:'Information & Media', contact:'Contact',
    community:'Our Community', structure:'Organizational Structure', menu:'Menu', skip:'Skip to content', language:'Language',
    heroLead:'A community of students and researchers who learn, share and work on numerical ocean modelling projects in Indonesian waters.',
    motto:'Making the ocean simple to understand', discover:'Explore Our Research', more:'Learn more', readMore:'Read more',
    hAbout:'Who we are', hDivisions:'Our Divisions', pDivisions:'Who does what inside the organisation.', seeStructure:'See the structure', hProjects:'Where we work', hNews:'News and activities',
    pProjects:'Explore study areas on a map of Indonesia, with the tasks and outputs of each project.',
    pNews:'The latest from the COMED community.', pContact:'Follow our work, ask a question, or talk to us about joining and collaborating.',
    servicesLead:'Seven areas of study, one shared modelling workflow.',
    whatIs:'What is COMED?', founded:'Established', focus:'Focus', basedAt:'Based at', vision:'Vision', mission:'Mission',
    history:'Our history', logoMeaning:'About our logo', activities:'What we do together', join:'Join COMED',
    orgLead:'Leadership and divisions of the community.', photo:'Photo', board:'Leadership', divisions:'Divisions', duty:'Responsibilities', programs:'Work programmes', head:'Head of division', teamPhoto:'[COMED activity photo]', viewDetail:'View project', here:n=>n+' projects here', mapHint:'Select a point to see the project.',
    definition:'Definition', scope:'Scope of work', stages:'How the work proceeds', related:'Related projects', allServices:'All research areas',
    noRelated:'No projects listed for this area yet.',
    date:'[date]', image:'[news image]', backNews:'All news', noNews:'No news yet.', sampleNews:'These entries are templates. Add real news in data.js.',
    open:'Open profile', send:'Send email', chat:'Start chat', unavailable:'Link not added yet',
    emailDesc:'Questions, partnerships and invitations.', waDesc:'A quick conversation with our team.',
    emailPh:'[COMED email]', waPh:'[COMED WhatsApp number]',
    talk:'Talk To Us', ctaTitle:'Have a question about the sea?', getTouch:'Get In Touch', rights:'Universitas Diponegoro.',
    sample:'Sample data', sampleNote:'The projects shown here are sample data, not completed COMED work.',
    all:'All', search:'Search project or location', anyStatus:'All statuses', ongoing:'Ongoing', done:'Completed',
    reset:'Show all of Indonesia', list:'Projects', count:n=>n+(n===1?' project':' projects'), empty:'No projects match. Change the search or filters.', clear:'Clear filters',
    back:'All projects', year:'Year', grid:'Grid resolution', outputs:'Outputs', files:n=>n+(n===1?' file':' files'), summary:'Summary', tasks:'Tasks', software:'Software',
    legPin:'Project location', legBox:'Model domain and mesh', mapNote:'The yellow lines on the map show the model domain with an illustrative mesh.',
    noMap:'The map could not load. The project list is still available.', openOut:'Open',
    notFound:'Page not found', notFoundText:'The page you asked for does not exist.', toHome:'Back to Home',
    swTitle:'Software We Use', swLead:'The tools behind our models, from simulation to data processing.', visit:'Visit', visitSite:n=>'Official website of '+n,
    openProf:n=>'Open '+n+' profile', expertise:'Expertise', prev:'Previous photo', next:'Next photo', slide:n=>'Go to photo '+n, address:'Address'
  },
  id: {
    home:'Beranda', about:'Tentang Kami', services:'Bidang Kajian', projects:'Proyek', news:'Informasi & Media', contact:'Kontak',
    community:'Komunitas Kami', structure:'Struktur Organisasi', menu:'Menu', skip:'Lewati ke isi', language:'Bahasa',
    heroLead:'Komunitas mahasiswa dan peneliti yang belajar, berbagi, dan mengerjakan proyek pemodelan numerik oseanografi di perairan Indonesia.',
    motto:'Membuat laut lebih mudah dipahami', discover:'Jelajahi Riset Kami', more:'Selengkapnya', readMore:'Baca selengkapnya',
    hAbout:'Siapa kami', hDivisions:'Divisi Kami', pDivisions:'Siapa mengerjakan apa di dalam organisasi.', seeStructure:'Lihat struktur', hProjects:'Wilayah kerja kami', hNews:'Berita dan kegiatan',
    pProjects:'Jelajahi wilayah kajian di peta Indonesia, lengkap dengan tugas dan output setiap proyek.',
    pNews:'Kabar terbaru dari komunitas COMED.', pContact:'Ikuti kegiatan kami, ajukan pertanyaan, atau bicarakan keanggotaan dan kolaborasi.',
    servicesLead:'Tujuh bidang kajian dengan satu alur kerja pemodelan.',
    whatIs:'Apa itu COMED?', founded:'Tahun berdiri', focus:'Fokus', basedAt:'Berbasis di', vision:'Visi', mission:'Misi',
    history:'Sejarah singkat', logoMeaning:'Makna logo', activities:'Kegiatan kami', join:'Gabung COMED',
    orgLead:'Pengurus dan divisi komunitas.', photo:'Foto', board:'Pengurus', divisions:'Divisi', duty:'Tugas', programs:'Program kerja', head:'Ketua divisi', teamPhoto:'[foto kegiatan COMED]', viewDetail:'Lihat proyek', here:n=>n+' proyek di sini', mapHint:'Pilih titik untuk melihat proyek.',
    definition:'Pengertian', scope:'Lingkup pekerjaan', stages:'Tahapan pengerjaan', related:'Proyek terkait', allServices:'Semua bidang kajian',
    noRelated:'Belum ada proyek pada bidang ini.',
    date:'[tanggal]', image:'[gambar berita]', backNews:'Semua berita', noNews:'Belum ada berita.', sampleNews:'Entri ini masih templat. Tambahkan berita asli di data.js.',
    open:'Buka profil', send:'Kirim email', chat:'Mulai obrolan', unavailable:'Tautan belum diisi',
    emailDesc:'Pertanyaan, kemitraan, dan undangan.', waDesc:'Obrolan singkat dengan tim kami.',
    emailPh:'[isi email COMED]', waPh:'[isi nomor WhatsApp]',
    talk:'Hubungi Kami', ctaTitle:'Punya pertanyaan tentang laut?', getTouch:'Kontak Kami', rights:'Universitas Diponegoro.',
    sample:'Data contoh', sampleNote:'Proyek yang tampil saat ini adalah data contoh, bukan pekerjaan COMED yang sudah dilakukan.',
    all:'Semua', search:'Cari proyek atau lokasi', anyStatus:'Semua status', ongoing:'Berjalan', done:'Selesai',
    reset:'Tampilkan seluruh Indonesia', list:'Daftar proyek', count:n=>n+' proyek', empty:'Tidak ada proyek yang cocok. Ubah pencarian atau filter.', clear:'Hapus filter',
    back:'Semua proyek', year:'Tahun', grid:'Resolusi grid', outputs:'Output', files:n=>n+' berkas', summary:'Ringkasan', tasks:'Tugas', software:'Perangkat lunak',
    legPin:'Lokasi proyek', legBox:'Domain model dan mesh', mapNote:'Garis kuning pada peta menunjukkan domain model beserta mesh ilustrasinya.',
    noMap:'Peta gagal dimuat. Daftar proyek tetap bisa dilihat.', openOut:'Buka',
    notFound:'Halaman tidak ditemukan', notFoundText:'Halaman yang Anda tuju tidak ada.', toHome:'Kembali ke Beranda',
    swTitle:'Software yang Kami Gunakan', swLead:'Perangkat di balik model kami, dari simulasi hingga pengolahan data.', visit:'Kunjungi', visitSite:n=>'Situs resmi '+n,
    openProf:n=>'Buka Profil '+n, expertise:'Keahlian', prev:'Foto sebelumnya', next:'Foto berikutnya', slide:n=>'Ke foto '+n, address:'Alamat'
  }
};

/* ---------- utilitas ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const store = { get(){ try { return localStorage.getItem('comed-lang'); } catch (e) { return null; } },
                set(v){ try { localStorage.setItem('comed-lang', v); } catch (e) {} } };
let lang = store.get() === 'id' ? 'id' : 'en';
const t = k => TEXT[lang][k];
const L = v => v == null ? '' : typeof v === 'object' ? (v[lang] || v.en || '') : String(v);
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// teks + tandai penanda [..]
const x = v => esc(L(v)).replace(/\[[^\]]*\]/g, m => `<span class="ph">${m}</span>`).replace(/\n/g, '<br>');
const ext = (href, cls, inner, label) => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</a>`;
const fa = c => `<i class="${c}" aria-hidden="true"></i>`;
const ICON = { waves:'fa-solid fa-water', flask:'fa-solid fa-flask', oil:'fa-solid fa-oil-can', breakwater:'fa-solid fa-house-tsunami', layers:'fa-solid fa-layer-group', bolt:'fa-solid fa-bolt', drop:'fa-solid fa-droplet' };
// ikon garis seragam untuk divisi (stroke 1.6, tanpa isian)
const DIV_SVG = {
  admin:'<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8.5h6M9 12h6M9 15.5h3.5"/>',
  edu:'<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.8V16c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.2"/><path d="M21.5 9.5V14"/>',
  rnd:'<path d="M9.5 3.5h5"/><path d="M10.5 3.5v5.6L5 18.5a1.6 1.6 0 0 0 1.4 2.4h11.2a1.6 1.6 0 0 0 1.4-2.4l-5.5-9.4V3.5"/><path d="M7.8 14.5h8.4"/>',
  biz:'<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V5.8a1.8 1.8 0 0 1 1.8-1.8h2.4A1.8 1.8 0 0 1 15 5.8v1.7"/><path d="M3 13h18"/>',
  comm:'<path d="M4 9.5v5h3l6 4v-13l-6 4z"/><path d="M16.5 9a4.2 4.2 0 0 1 0 6"/><path d="M19 6.5a8 8 0 0 1 0 11"/>'
};
const dicon = k => `<span class="dico"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DIV_SVG[k] || DIV_SVG.admin}</svg></span>`;
const phone = n => { const d = String(n || '').replace(/\D/g, ''); return d ? '+' + d.replace(/^62(\d{3})(\d{4})(\d+)$/, '62 $1-$2-$3') : ''; };
const BRAND = { instagram:'fa-brands fa-instagram', linkedin:'fa-brands fa-linkedin-in', youtube:'fa-brands fa-youtube', facebook:'fa-brands fa-facebook-f', tiktok:'fa-brands fa-tiktok', x:'fa-brands fa-x-twitter' };
const servById = id => SERV.find(s => s.id === id) || { id, name:id, icon:'waves' };
const waUrl = () => { const n = String(CFG.whatsapp || '').replace(/\D/g, ''); return n ? 'https://wa.me/' + n : ''; };
const mailUrl = () => CFG.email ? 'mailto:' + CFG.email : '';
const fmtDate = d => { const v = new Date(d + 'T00:00:00'); return d && !isNaN(v) ? v.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { day:'numeric', month:'long', year:'numeric' }) : ''; };
const news = () => NEWS.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

const FLAG = {
  en:'<svg class="flag" viewBox="0 0 60 36" aria-hidden="true"><path fill="#012169" d="M0 0h60v36H0z"/><path stroke="#fff" stroke-width="7" d="M0 0l60 36M60 0L0 36"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 36M60 0L0 36"/><path stroke="#fff" stroke-width="12" d="M30 0v36M0 18h60"/><path stroke="#c8102e" stroke-width="7" d="M30 0v36M0 18h60"/></svg>',
  id:'<svg class="flag" viewBox="0 0 60 36" aria-hidden="true"><path fill="#fff" d="M0 0h60v36H0z"/><path fill="#e0162b" d="M0 0h60v18H0z"/></svg>'
};

/* ---------- navigasi ---------- */
const NAV = () => [
  { key:'home', href:'#/', label:t('home') },
  { key:'about', href:'#/about/community', label:t('about'), sub:[['#/about/community', t('community')], ['#/about/structure', t('structure')]] },
  { key:'research', href:'#/research', label:t('services'), sub:SERV.map(s => ['#/research/' + s.id, L(s.name)]) },
  { key:'projects', href:'#/projects', label:t('projects') },
  { key:'news', href:'#/news', label:t('news') },
  { key:'contact', href:'#/contact', label:t('contact') }
];

function renderNav() {
  const chev = fa('fa-solid fa-chevron-down');
  $('#nav').innerHTML = `
    <a class="brand" href="#/"><img src="logo.png" alt="" width="46" height="46"><span><b>COMED</b><small>Community of Ocean Modelling</small></span></a>
    <button class="burger" id="burger" aria-expanded="false" aria-controls="menu" aria-label="${t('menu')}">${fa('fa-solid fa-bars')}</button>
    <nav class="menu" id="menu" aria-label="${t('menu')}">
      <ul>${NAV().map(n => `<li class="item${n.sub ? ' has-sub' : ''}">
        <div class="row"><a class="top" data-key="${n.key}" href="${n.href}">${esc(n.label)}</a>${n.sub ? `<button class="toggle" aria-expanded="false" aria-label="${esc(n.label)}">${chev}</button>` : ''}</div>
        ${n.sub ? `<ul class="drop">${n.sub.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}
        <li class="item has-sub lang">
          <button class="toggle langbtn" aria-expanded="false" aria-label="${t('language')}: ${lang.toUpperCase()}">${FLAG[lang]}<span>${lang.toUpperCase()}</span>${chev}</button>
          <ul class="drop">
            <li><button data-lang="en" ${lang === 'en' ? 'aria-current="true"' : ''}>${FLAG.en}<span>EN · English</span></button></li>
            <li><button data-lang="id" ${lang === 'id' ? 'aria-current="true"' : ''}>${FLAG.id}<span>ID · Indonesia</span></button></li>
          </ul>
        </li>
      </ul>
    </nav>`;
  $$('#nav .has-sub').forEach(li => {
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide()) openItem(li, true); });
    li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide()) openItem(li, false); });
    li.addEventListener('focusout', e => { if (wide() && !li.contains(e.relatedTarget)) openItem(li, false); });
  });
}
const wide = () => matchMedia('(min-width:1121px)').matches;
function openItem(li, on) {
  if (on) $$('#nav .has-sub.open').forEach(o => o !== li && openItem(o, false));
  li.classList.toggle('open', on);
  const b = $('.toggle', li); if (b) b.setAttribute('aria-expanded', on);
}
function closeMenu() {
  $('#nav').classList.remove('expanded');
  const b = $('#burger'); if (b) b.setAttribute('aria-expanded', 'false');
  $$('#nav .has-sub.open').forEach(li => openItem(li, false));
}
function setActive(key, path) {
  $$('#menu a.top').forEach(a => a.classList.toggle('active', a.dataset.key === key));
  $$('#menu .drop a').forEach(a => a.getAttribute('href') === '#/' + path ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}

/* ---------- footer ---------- */
function renderFooter() {
  const socials = SOC.filter(s => s.show);
  const row = (icon, text, href) => `<li>${fa(icon)}${href ? ext(href, '', text) : `<span>${text}</span>`}</li>`;
  const f = $('#footer');
  if (CFG.footerImage) f.style.setProperty('--foot-img', `url("${encodeURI(CFG.footerImage)}")`);
  f.innerHTML = `<div class="wrap">
    <div class="glass cta">
      <div><h2>${t('ctaTitle')}</h2><p>${x(CFG.tagline)}</p></div>
      <a class="btn btn-sun" href="${waUrl() || '#/contact'}"${waUrl() ? ' target="_blank" rel="noopener"' : ''}>${t('talk')}</a>
    </div>
    <div class="glass touch">
      <div class="touch-head"><h2>${t('getTouch')}</h2><img src="logo.png" alt="COMED" width="64" height="64"></div>
      <div class="touch-grid">
        <div><h3>${x(CFG.secretariat)}</h3><ul>${row('fa-solid fa-location-dot', x(CFG.address))}</ul></div>
        <ul>${row('fa-solid fa-envelope', CFG.email ? esc(CFG.email) : x(t('emailPh')), mailUrl())}${row('fa-brands fa-whatsapp', CFG.whatsapp ? esc(phone(CFG.whatsapp)) : x(t('waPh')), waUrl())}</ul>
        <div class="socials">${socials.map(s => s.url ? ext(s.url, '', fa(BRAND[s.id]), s.name) : `<span title="${esc(s.name)}: ${t('unavailable')}">${fa(BRAND[s.id])}</span>`).join('')}</div>
      </div>
    </div>
    <p class="copy">© ${new Date().getFullYear()} COMED – Community of Ocean Modelling. ${t('rights')}</p>
  </div>`;
  const fab = $('#fab');
  fab.hidden = !waUrl();
  if (waUrl()) { fab.href = waUrl(); fab.innerHTML = fa('fa-brands fa-whatsapp') + `<span>${t('talk')}</span>`; }
}

/* ---------- slider foto (Who we are) ---------- */
function slider(photos) {
  const list = (photos || []).filter(p => p && p.src);
  if (!list.length) return `<div class="teamphoto empty-photo">${fa('fa-solid fa-image')}<span class="ph">${t('teamPhoto')}</span></div>`;
  return `<div class="slider" id="slider" role="region" aria-roledescription="carousel" aria-label="${esc(t('hAbout'))}" tabindex="0">
    <ul class="track">${list.map((p, i) => `<li class="slide" role="group" aria-label="${i + 1} / ${list.length}"${i ? ' aria-hidden="true"' : ''}><img src="${esc(p.src)}" alt="${esc(L(p.alt))}" draggable="false"${i ? ' loading="lazy"' : ''}></li>`).join('')}</ul>
    ${list.length > 1 ? `<button class="sl-btn prev" data-dir="-1" aria-label="${t('prev')}">${fa('fa-solid fa-angle-left')}</button>
    <button class="sl-btn next" data-dir="1" aria-label="${t('next')}">${fa('fa-solid fa-angle-right')}</button>
    <div class="dots">${list.map((_, i) => `<button class="dot${i ? '' : ' on'}" data-i="${i}" aria-label="${esc(t('slide')(i + 1))}"></button>`).join('')}</div>` : ''}
  </div>`;
}
// geser dengan jari/mouse, tombol panah, titik; berganti otomatis tiap 5 detik (berhenti saat disentuh/di-hover)
function initSlider() {
  const root = $('#slider'); if (!root) return null;
  const track = $('.track', root), slides = $$('.slide', root), dots = $$('.dot', root), n = slides.length;
  if (n < 2) return null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = 0, paused = false, startX = 0, dx = 0, drag = false;
  const go = k => {
    i = (k + n) % n;
    track.style.transform = `translateX(${-i * 100}%)`;
    slides.forEach((s, j) => s.setAttribute('aria-hidden', j === i ? 'false' : 'true'));
    dots.forEach((d, j) => { d.classList.toggle('on', j === i); j === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'); });
    const img = slides[(i + 1) % n].querySelector('img'); if (img) img.loading = 'eager';
  };
  const stop = () => { clearInterval(timer); timer = 0; };
  const play = () => { stop(); if (!still && !paused && !document.hidden) timer = setInterval(() => go(i + 1), 5000); };
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.dir) go(i + Number(b.dataset.dir)); else if (b.dataset.i) go(Number(b.dataset.i));
    play();
  });
  root.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { go(i - 1); play(); } if (e.key === 'ArrowRight') { go(i + 1); play(); } });
  root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { paused = true; stop(); } });
  root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { paused = false; play(); } });
  root.addEventListener('focusin', () => { paused = true; stop(); });
  root.addEventListener('focusout', () => { paused = false; play(); });
  root.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; drag = true; startX = e.clientX; dx = 0; stop(); });
  root.addEventListener('pointermove', e => { if (drag) dx = e.clientX - startX; });
  const end = () => { if (!drag) return; drag = false; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); dx = 0; play(); };
  root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
  const vis = () => (document.hidden ? stop() : play());
  document.addEventListener('visibilitychange', vis);
  play();
  return () => { stop(); document.removeEventListener('visibilitychange', vis); };
}

/* ---------- potongan halaman ---------- */
const head =(title, lead, crumbs = []) => `<header class="phead"><div class="wrap">
  <p class="crumbs"><a href="#/">${t('home')}</a>${crumbs.map(([l, h]) => fa('fa-solid fa-angle-right') + (h ? `<a href="${h}">${l}</a>` : `<span>${l}</span>`)).join('')}</p>
  <h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></header>`;
const sideLayout = (title, items, current, body) => `<div class="wrap side">
  <aside><h2>${title}</h2><nav aria-label="${title}">${items.map(([h, l, k]) => `<a href="${h}"${k === current ? ' class="on" aria-current="page"' : ''}>${l}</a>`).join('')}</nav></aside>
  <article>${body}</article></div>`;
const learn = href => `<a class="btn btn-navy" href="${href}">${t('more')}</a>`;
const newsCard = n => `<article class="ncard">
  <div class="nimg">${n.image ? `<img src="${esc(n.image)}" alt="" loading="lazy">` : `<span class="ph">${t('image')}</span>`}</div>
  <div class="nbody"><time${n.date ? ` datetime="${esc(n.date)}"` : ''}>${fmtDate(n.date) || x(t('date'))}</time>
    <h3>${x(n.title)}</h3><p>${x(n.summary)}</p>
    ${n.url ? ext(n.url, 'textlink', t('readMore')) : `<a class="textlink" href="#/news/${esc(n.id)}">${t('readMore')}</a>`}</div></article>`;

/* ---------- halaman ---------- */
function pageHome() {
  const top = news().slice(0, 3);
  return `
  <section class="hero">
    <canvas id="mesh" aria-hidden="true"></canvas>
    <div class="wrap hero-in">
      <p class="motto">“${t('motto')}”</p>
      <h1>Community of<br>Ocean Modelling</h1>
      <p class="lead">${t('heroLead')}</p>
      <a class="btn btn-sun" href="#/research">${t('discover')}</a>
    </div>
  </section>
  <section class="band"><div class="wrap split">
    <div><h2>${t('hAbout')}</h2><p>${x(ABOUT.definition)}</p>${learn('#/about/community')}</div>
    ${slider(ABOUT.photos)}
  </div></section>
  <section class="band tint"><div class="wrap">
    <div class="band-head"><div><h2>${t('hDivisions')}</h2><p>${t('pDivisions')}</p></div><a class="btn btn-navy" href="#/about/structure">${t('seeStructure')}</a></div>
    <ul class="dgrid">${(ORG.divisions || []).map(d => `<li>${dicon(d.icon)}<h3>${x(d.name)}</h3><p>${x(d.summary)}</p></li>`).join('')}</ul>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>${t('services')}</h2><p>${t('servicesLead')}</p>
    <ul class="rgrid">${SERV.map(s => `<li><a href="#/research/${s.id}"><span class="ico">${fa(ICON[s.icon])}</span><h3>${x(s.name)}</h3><p>${x(s.summary)}</p><span class="textlink">${t('more')}</span></a></li>`).join('')}</ul>
  </div></section>
  <section class="band tint"><div class="wrap">
    <h2>${t('swTitle')}</h2><p>${t('swLead')}</p>
    <ul class="swgrid">${SW.map(s => `<li><a class="swtile" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(t('visitSite')(s.name))}">${s.logo ? `<img src="${esc(s.logo)}" alt="" loading="lazy">` : ''}<b>${esc(s.name)}</b></a></li>`).join('')}</ul>
  </div></section>
  <section class="band navy mapband">
    <div class="wrap band-head">
      <div><h2>${t('hProjects')}</h2><p>${t('pProjects')} ${t('mapHint')}</p>${PROJ.some(p => p.contoh) ? `<p class="samplenote">${fa('fa-solid fa-circle-info')} <b>${t('sample')}.</b> ${t('sampleNote')}</p>` : ''}</div>
      <a class="btn btn-sun" href="#/projects">${t('more')}</a>
    </div>
    <div id="homemap" role="region" aria-label="${t('hProjects')}"></div>
  </section>
  <section class="band tint"><div class="wrap">
    <div class="band-head"><h2>${t('hNews')}</h2>${learn('#/news')}</div>
    <div class="ngrid">${top.map(newsCard).join('') || `<p>${t('noNews')}</p>`}</div>
  </div></section>`;
}

/* ---------- peta ringkas di Home ---------- */
function initHomeMap() {
  const el = $('#homemap');
  if (!window.L) { el.innerHTML = `<p class="empty">${t('noMap')}</p>`; return; }
  const G = window.L, touch = matchMedia('(hover: none)').matches;
  // di layar sentuh, geser satu jari dibiarkan untuk menggulir halaman
  const m = homeMap = G.map(el, { scrollWheelZoom:false, dragging:!touch, zoomControl:false, minZoom:2, maxZoom:12, zoomSnap:.25 });
  G.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=cb1_5v60_1_e40730bf6e94f5580ecc3e2f', { subdomains:'abcd', maxZoom:19, attribution:'© OpenStreetMap contributors © CARTO' }).addTo(m);
  m.fitBounds(INDO);
  G.control.zoom({ position:'bottomleft' }).addTo(m);
  const layer = G.layerGroup().addTo(m);
  const link = p => `<a href="#/projects/${esc(p.id)}"><b>${x(p.title)}</b><small>${x(p.region)}${p.contoh ? ' · ' + t('sample') : ''}</small></a>`;

  function draw() {
    layer.clearLayers();
    // satukan titik yang jaraknya kurang dari 40 px pada zoom saat ini
    let groups = PROJ.map(p => ({ items:[p], pt:m.project([p.lat, p.lng]) }));
    for (let merged = true; merged;) {
      merged = false;
      for (let i = 0; i < groups.length && !merged; i++) for (let j = i + 1; j < groups.length; j++) {
        const a = groups[i], b = groups[j];
        if (a.pt.distanceTo(b.pt) < 40) {
          const n = a.items.length, k = b.items.length;
          a.pt = a.pt.multiplyBy(n).add(b.pt.multiplyBy(k)).divideBy(n + k);
          a.items = a.items.concat(b.items); groups.splice(j, 1); merged = true; break;
        }
      }
    }
    groups.forEach(g => {
      const one = g.items.length === 1, p = g.items[0];
      const name = one ? L(p.title) : t('here')(g.items.length);
      const marker = G.marker(m.unproject(g.pt), { title:'', alt:name, icon:G.divIcon({ className:'pinwrap hit',
        html:one ? '<span class="pin"></span>' : `<span class="cluster">${g.items.length}</span>`, iconSize:[40, 40], iconAnchor:[20, 20] }) }).addTo(layer);
      if (!touch) marker.bindTooltip(one ? esc(name) : g.items.map(v => esc(L(v.title))).join('<br>'), { direction:'top', offset:[0, -14] });
      if (one && !touch) marker.on('click', () => { location.hash = '#/projects/' + p.id; });
      else {
        marker.bindPopup(`<div class="plist">${one ? '' : `<p>${esc(name)}</p>`}${g.items.map(link).join('')}${one ? `<a class="go" href="#/projects/${esc(p.id)}">${t('viewDetail')}</a>` : ''}</div>`, { maxWidth:260, minWidth:200, maxHeight:210, autoPanPadding:[12, 12], offset:[0, -10] });
        marker.on('popupopen', () => marker.closeTooltip());
      }
    });
  }
  m.on('zoomend', draw);
  m.on('resize', () => { m.fitBounds(INDO); draw(); });
  draw();
}

const aboutMenu = () => [['#/about/community', t('community'), 'community'], ['#/about/structure', t('structure'), 'structure']];

function pageCommunity() {
  const body = `
    <h2>${t('whatIs')}</h2><p>${x(ABOUT.definition)}</p>
    <dl class="facts"><div><dt>${t('founded')}</dt><dd>${x(ABOUT.founded)}</dd></div><div><dt>${t('focus')}</dt><dd>${x(ABOUT.focus)}</dd></div><div><dt>${t('basedAt')}</dt><dd>Universitas Diponegoro</dd></div></dl>
    <h3>${t('vision')}</h3><p class="vision">${x(ABOUT.vision)}</p>
    <h3>${t('mission')}</h3><ol class="num">${(ABOUT.mission || []).map(m => `<li>${x(m)}</li>`).join('')}</ol>
    ${advisor(ABOUT.advisor)}
    <h3>${t('history')}</h3><p>${x(ABOUT.history)}</p>
    <h3>${t('logoMeaning')}</h3><div class="logo-note"><img src="logo.png" alt="COMED" width="150" height="150"><p>${x(ABOUT.logo)}</p></div>
    <h3>${t('activities')}</h3><ul class="defs">${(ABOUT.activities || []).map(a => `<li><b>${x(a.title)}</b><span>${x(a.text)}</span></li>`).join('')}</ul>
    ${CFG.joinLink ? ext(CFG.joinLink, 'btn btn-sun', t('join')) : `<a class="btn btn-sun" href="#/contact">${t('join')}</a>`}`;
  return head(t('community'), '', [[t('about')], [t('community')]]) + sideLayout(t('about'), aboutMenu(), 'community', body);
}

function advisor(a) {
  if (!a || !a.name) return '';
  return `<h3>${x(a.title)}</h3>
    <section class="advisor" aria-label="${esc(L(a.title))}">
      ${a.photo ? `<img src="${esc(a.photo)}" alt="${esc(a.name)}" width="272" height="374" loading="lazy">` : `<div class="avatar">${fa('fa-solid fa-user')}<small>${t('photo')}</small></div>`}
      <div><h4>${x(a.name)}</h4><h5>${t('expertise')}</h5>
        <ul>${(a.expertise || []).map(v => `<li>${x(v)}</li>`).join('')}</ul></div>
    </section>`;
}

function person(p, extra = '') {
  return `<figure class="person">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(L(p.name))}">` : `<div class="avatar">${fa('fa-solid fa-user')}<small>${t('photo')}</small></div>`}
    <figcaption>${extra}<b>${x(p.name)}</b><span>${x(p.role)}</span></figcaption></figure>`;
}
function pageStructure() {
  const divs = ORG.divisions || [];
  const body = `<h2>${t('board')}</h2><p>${t('orgLead')}</p>
    <div class="org">
      <div class="org-top">${person(ORG.chair || {})}</div>
      <div class="org-top">${person(ORG.vice || {})}</div>
      <ul class="org-divs">${divs.map(d => `<li>${x(d.name)}</li>`).join('')}</ul>
    </div>
    <h3>${t('divisions')}</h3>
    <div class="dcards">${divs.map(d => `<section class="dcard">
      ${dicon(d.icon)}
      <h4>${x(d.name)}</h4>
      <h5>${t('duty')}</h5><p>${x(d.task)}</p>
      <h5>${t('programs')}</h5><ul>${(d.programs || []).map(v => `<li>${x(v)}</li>`).join('')}</ul>
      <div class="dhead">${d.photo ? `<img src="${esc(d.photo)}" alt="">` : `<span class="avatar" role="img" aria-label="${t('photo')}">${fa('fa-solid fa-user')}</span>`}<span><small>${t('head')}</small><b>${x(d.head)}</b></span></div>
    </section>`).join('')}</div>`;
  return head(t('structure'), '', [[t('about')], [t('structure')]]) + sideLayout(t('about'), aboutMenu(), 'structure', body);
}

function pageServices() {
  return head(t('services'), t('servicesLead'), [[t('services')]]) + `<section class="band"><div class="wrap">
    <ul class="slist">${SERV.map(s => `<li><span class="ico">${fa(ICON[s.icon])}</span><div><h2>${x(s.name)}</h2><p>${x(s.summary)}</p></div>${learn('#/research/' + s.id)}</li>`).join('')}</ul>
  </div></section>`;
}
// kartu "Software We Use" di bagian bawah halaman bidang
function serviceSoftware(s) {
  const list = (s.software || []).map(v => { const d = SW.find(z => z.id === v.id); return d ? { d, use:v.use } : null; }).filter(Boolean);
  if (!list.length) return '';
  return `<h3>${t('swTitle')}</h3><ul class="swcards">${list.map(({ d, use }) => `<li class="swcard">
    <div class="ctop">${d.logo ? `<span class="swlogo"><img src="${esc(d.logo)}" alt="" loading="lazy"></span>` : '<span></span>'}<span class="visit">${t('visit')} ${fa('fa-solid fa-arrow-up-right-from-square')}</span></div>
    <h4>${esc(d.name)}</h4><p>${x(use)}</p>
    <a class="cardlink" href="${esc(d.url)}" target="_blank" rel="noopener"><span>${esc(t('visitSite')(d.name))}</span>${fa('fa-solid fa-arrow-right')}</a></li>`).join('')}</ul>`;
}
function pageService(s) {
  const rel = PROJ.filter(p => p.service === s.id);
  const body = `
    <h2>${t('definition')}</h2><p>${x(s.definition)}</p>
    <h3>${t('scope')}</h3><ul class="checks">${s.scope.map(v => `<li>${fa('fa-solid fa-check')}${x(v)}</li>`).join('')}</ul>
    <h3>${t('stages')}</h3><ol class="steps">${s.stages.map(v => `<li><b>${x(v.title)}</b><span>${x(v.text)}</span></li>`).join('')}</ol>
    <h3>${t('related')}</h3>${rel.length ? `<ul class="rows">${rel.map(p => `<li><a href="#/projects/${esc(p.id)}">${fa('fa-solid fa-location-dot')}<span>${x(p.title)}${p.contoh ? ` <em class="tag ex">${t('sample')}</em>` : ''}</span>${fa('fa-solid fa-angle-right')}</a></li>`).join('')}</ul>` : `<p>${t('noRelated')}</p>`}
    ${serviceSoftware(s)}`;
  return head(x(s.name), x(s.summary), [[t('services'), '#/research'], [x(s.name)]]) +
    sideLayout(t('services'), SERV.map(v => ['#/research/' + v.id, x(v.name), v.id]), s.id, body);
}

function pageNews() {
  const list = news();
  return head(t('news'), t('pNews'), [[t('news')]]) + `<section class="band tint"><div class="wrap">
    ${list.some(n => String(n.title.en).startsWith('[')) ? `<p class="notice">${t('sampleNews')}</p>` : ''}
    <div class="ngrid">${list.map(newsCard).join('') || `<p>${t('noNews')}</p>`}</div></div></section>`;
}
function pageArticle(n) {
  return head(x(n.title), fmtDate(n.date) || x(t('date')), [[t('news'), '#/news'], [x(n.title)]]) +
    `<section class="band"><div class="wrap narrow">${n.image ? `<img class="cover" src="${esc(n.image)}" alt="">` : ''}
    <p class="article">${x(n.body || n.summary)}</p><a class="btn btn-navy" href="#/news">${t('backNews')}</a></div></section>`;
}

function pageContact() {
  const cards = SOC.filter(s => s.show).map(s => ({ cls:s.id, icon:BRAND[s.id], name:s.name, handle:s.handle, desc:s.desc, url:s.url, cta:t('openProf')(s.name) }));
  cards.push({ cls:'mail', icon:'fa-solid fa-envelope', name:'Email', handle:CFG.email || t('emailPh'), desc:t('emailDesc'), url:mailUrl(), cta:t('send') });
  cards.push({ cls:'whatsapp', icon:'fa-brands fa-whatsapp', name:'WhatsApp', handle:CFG.whatsapp ? phone(CFG.whatsapp) : t('waPh'), desc:t('waDesc'), url:waUrl(), cta:t('chat') });
  // kartu tanpa URL tidak menjadi tautan (tidak mengarah ke mana pun)
  return head(t('contact'), t('pContact'), [[t('contact')]]) + `<section class="band tint"><div class="wrap"><ul class="cards">
    ${cards.map(c => `<li class="ccard${c.url ? '' : ' off'}"><div class="ctop"><span class="ico ${c.cls}">${fa(c.icon)}</span>${c.url ? `<span class="visit">${t('visit')} ${fa('fa-solid fa-arrow-up-right-from-square')}</span>` : ''}</div>
      <h2>${esc(c.name)}</h2><p class="handle">${x(c.handle)}</p><p class="cdesc">${x(c.desc)}</p>
      ${c.url ? ext(c.url, 'cardlink', `<span>${esc(c.cta)}</span>${fa('fa-solid fa-arrow-right')}`) : `<span class="cardlink off">${t('unavailable')}</span>`}</li>`).join('')}
  </ul>
  <div class="addrcard">${fa('fa-solid fa-location-dot')}<div><h2>${x(CFG.secretariat)}</h2><p>${x(CFG.address)}</p></div></div>
  </div></section>`;
}

const pageMissing = () => head(t('notFound'), t('notFoundText')) + `<section class="band"><div class="wrap"><a class="btn btn-navy" href="#/">${t('toHome')}</a></div></section>`;

/* ---------- halaman proyek ---------- */
const INDO = [[-11.2, 95], [6.2, 141]];
const filt = { service:'', status:'', q:'' };
let homeMap = null, map = null, pins, domain, markers = {}, selected = null;

const matches = () => PROJ.filter(p => (!filt.service || p.service === filt.service) && (!filt.status || p.status === filt.status) &&
  (!filt.q || [p.title, p.region, p.province].map(L).join(' ').toLowerCase().includes(filt.q.toLowerCase())));
const statusTag = p => `<em class="tag ${p.status === 'done' ? 'ok' : 'run'}">${t(p.status)}</em>`;

function pageProjects() {
  return head(t('projects'), t('pProjects'), [[t('projects')]]) + `
  ${PROJ.some(p => p.contoh) ? `<div class="demo"><div class="wrap">${fa('fa-solid fa-circle-info')}<span>${t('sampleNote')}</span></div></div>` : ''}
  <section class="pbody"><div class="wrap">
    <div class="tools">
      <label class="search">${fa('fa-solid fa-magnifying-glass')}<input id="q" type="search" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(filt.q)}"></label>
      <select id="status" aria-label="${t('anyStatus')}"><option value="">${t('anyStatus')}</option>${['ongoing', 'done'].map(v => `<option value="${v}"${filt.status === v ? ' selected' : ''}>${t(v)}</option>`).join('')}</select>
    </div>
    <div class="chips" id="chips"></div>
    <div class="explorer">
      <div class="mapcard"><div id="map"></div>
        <button class="resetview" id="resetview">${fa('fa-solid fa-expand')} ${t('reset')}</button>
        <div class="legend"><span><i class="d1"></i>${t('legPin')}</span><span><i class="d2"></i>${t('legBox')}</span></div>
      </div>
      <aside class="panel" id="panel" aria-live="polite"></aside>
    </div>
  </div></section>`;
}
function renderChips() {
  const all = [['', t('all'), PROJ.length]].concat(SERV.map(s => [s.id, L(s.name), PROJ.filter(p => p.service === s.id).length]));
  $('#chips').innerHTML = all.map(([id, n, c]) => `<button class="chip${filt.service === id ? ' on' : ''}" aria-pressed="${filt.service === id}" data-service="${id}">${esc(n)} <em>${c}</em></button>`).join('');
}
function renderList() {
  const list = matches();
  $('#panel').innerHTML = `<div class="lhead"><h2>${t('list')}</h2><small>${t('count')(list.length)}</small></div>` +
    (list.length ? list.map(p => `<a class="pcard" data-id="${esc(p.id)}" href="#/projects/${esc(p.id)}"><span class="ico">${fa(ICON[servById(p.service).icon])}</span>
      <span><b>${x(p.title)}</b><small>${x(p.region)}, ${x(p.province)}</small><span class="tags">${statusTag(p)}<em class="tag">${esc(p.year)}</em>${p.contoh ? `<em class="tag ex">${t('sample')}</em>` : ''}</span></span></a>`).join('')
    : `<p class="empty">${t('empty')}</p><button class="btn btn-navy" data-clear>${t('clear')}</button>`);
}
function renderDetail(p) {
  const s = servById(p.service);
  $('#panel').innerHTML = `<a class="textlink" href="#/projects">${fa('fa-solid fa-arrow-left')} ${t('back')}</a>
    <div class="tags">${statusTag(p)}${p.contoh ? `<em class="tag ex">${t('sample')}</em>` : ''}</div>
    <h2>${x(p.title)}</h2><p class="loc">${fa('fa-solid fa-location-dot')} ${x(p.region)}, ${x(p.province)}</p>
    <p><a class="textlink" href="#/research/${s.id}">${x(s.name)}</a></p>
    <dl class="meta"><div><dt>${t('year')}</dt><dd>${esc(p.year)}</dd></div><div><dt>${t('grid')}</dt><dd>${x(p.grid)}</dd></div><div><dt>${t('outputs')}</dt><dd>${t('files')((p.outputs || []).length)}</dd></div></dl>
    <h3>${t('summary')}</h3><p>${x(p.summary)}</p>
    <h3>${t('tasks')}</h3><ol class="num">${(p.tasks || []).map(v => `<li>${x(v)}</li>`).join('')}</ol>
    <h3>${t('outputs')}</h3><ul class="outs">${(p.outputs || []).map(o => `<li><em class="tag run">${x(o.type)}</em><span>${x(o.name)}</span>${o.href ? ext(o.href, '', fa('fa-solid fa-arrow-up-right-from-square'), t('openOut')) : ''}</li>`).join('')}</ul>
    <h3>${t('software')}</h3><div class="tags">${(p.tools || []).map(v => `<em class="tag dark">${esc(v)}</em>`).join('')}</div>
    <p class="note">${t('mapNote')}</p>`;
  $('#panel').scrollTop = 0;
}

function initMap() {
  if (!window.L) { $('#map').innerHTML = `<p class="empty">${t('noMap')}</p>`; return; }
  const G = window.L;
  map = G.map('map', { scrollWheelZoom:false, minZoom:3, maxZoom:12, zoomSnap:.25, maxBounds:[[-25, 80], [20, 156]] });
  G.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=cb1_5v60_1_e40730bf6e94f5580ecc3e2f', { subdomains:'abcd', maxZoom:19, attribution:'© OpenStreetMap contributors © CARTO' }).addTo(map);
  map.fitBounds(INDO);
  pins = G.layerGroup().addTo(map); markers = {};
  PROJ.forEach(p => {
    markers[p.id] = G.marker([p.lat, p.lng], { icon:G.divIcon({ className:'pinwrap', html:'<span class="pin"></span>', iconSize:[20, 20], iconAnchor:[10, 10] }), title:L(p.title), alt:L(p.title) })
      .bindTooltip(esc(L(p.title)), { direction:'top', offset:[0, -12] })
      .on('click', () => { location.hash = '#/projects/' + p.id; });
  });
}
function syncPins() {
  if (!map) return;
  pins.clearLayers();
  matches().forEach(p => pins.addLayer(markers[p.id]));
  if (selected && !pins.hasLayer(markers[selected])) pins.addLayer(markers[selected]);
  Object.entries(markers).forEach(([id, m]) => { const el = m.getElement(); if (el) el.firstChild.classList.toggle('sel', id === selected); });
}
function selectProject(id, animate) {
  const p = PROJ.find(v => v.id === id);
  selected = p ? p.id : null;
  p ? renderDetail(p) : renderList();
  if (!map) return;
  if (domain) { map.removeLayer(domain); domain = null; }
  syncPins();
  if (!p) { animate ? map.flyToBounds(INDO, { duration:.8 }) : map.fitBounds(INDO); return; }
  const G = window.L, [[s, w], [n, e]] = p.bounds, nx = 12, ny = 8, lines = [];
  const lat = j => s + (n - s) * j / ny, lng = i => w + (e - w) * i / nx;
  for (let i = 0; i <= nx; i++) lines.push([[s, lng(i)], [n, lng(i)]]);
  for (let j = 0; j <= ny; j++) lines.push([[lat(j), w], [lat(j), e]]);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) lines.push([[lat(j), lng(i)], [lat(j + 1), lng(i + 1)]]);
  domain = G.layerGroup([
    G.polyline(lines, { color:'#e8aa0a', weight:1, opacity:.75, interactive:false }),
    G.rectangle(p.bounds, { color:'#0a2a5e', weight:2, dashArray:'7 6', fillColor:'#1fa0e0', fillOpacity:.1, interactive:false })
  ]).addTo(map);
  const o = { padding:[36, 36], maxZoom:9 };
  animate ? map.flyToBounds(p.bounds, { ...o, duration:.9 }) : map.fitBounds(p.bounds, o);
}
function refilter() {
  renderChips();
  const keep = selected && matches().some(p => p.id === selected);
  if (selected && !keep) { selected = null; history.replaceState(null, '', '#/projects'); currentHash = location.hash; selectProject(null, true); return; }
  if (!selected) renderList();
  syncPins();
}

/* ---------- router ---------- */
// tautan lama (versi sebelumnya) diarahkan ke halaman baru
const LEGACY = { tentang:'about/community', fokus:'research', kegiatan:'about/community', kontak:'contact', proyek:'projects', about:'about/community' };
let destroyMesh = null, destroySlider = null, currentView = '', currentHash = '';

function route(opts = {}) {
  let raw = location.hash.replace(/^#\/?/, '');
  if (raw === 'main') return;
  let [path, qs] = raw.split('?');
  let seg = path.split('/').filter(Boolean);
  if (LEGACY[seg[0]] && (seg.length === 1)) { seg = LEGACY[seg[0]].split('/'); }
  else if (seg[0] === 'proyek') seg[0] = 'projects';
  if (seg[0] === 'services') seg[0] = 'research';
  const [a = 'home', b] = seg;
  currentHash = location.hash;
  closeMenu();

  // di dalam halaman proyek, cukup perbarui panel & peta
  if (a === 'projects' && currentView === 'projects' && !opts.force) {
    selectProject(b, true); title();
    if (!wide()) $('#panel').scrollIntoView({ block:'start' });
    return;
  }
  if (destroyMesh) { destroyMesh(); destroyMesh = null; }
  if (destroySlider) { destroySlider(); destroySlider = null; }
  if (map) { map.remove(); map = null; domain = null; }
  if (homeMap) { homeMap.remove(); homeMap = null; }

  let html, key = a;
  if (a === 'home' && !b) html = pageHome();
  else if (a === 'about' && b === 'community') html = pageCommunity();
  else if (a === 'about' && b === 'structure') html = pageStructure();
  else if (a === 'research') { const s = SERV.find(v => v.id === b); html = !b ? pageServices() : s ? pageService(s) : pageMissing(); }
  else if (a === 'projects') html = pageProjects();
  else if (a === 'news') { const n = NEWS.find(v => v.id === b); html = !b ? pageNews() : n ? pageArticle(n) : pageMissing(); }
  else if (a === 'contact' && !b) html = pageContact();
  else { html = pageMissing(); key = ''; }

  currentView = a;
  document.body.dataset.view = a;
  $('#main').innerHTML = html;
  setActive(key, seg.join('/'));
  title();

  if (a === 'home') { destroyMesh = window.ComedMesh($('#mesh')); destroySlider = initSlider(); initHomeMap(); }
  if (a === 'projects') {
    const k = new URLSearchParams(qs || '').get('k');
    if (!opts.force) Object.assign(filt, { service:SERV.some(s => s.id === k) ? k : '', status:'', q:'' });
    selected = null;
    renderChips(); initMap(); selectProject(b, false);
  }
  if (!opts.keepScroll) { window.scrollTo(0, 0); if (opts.focus) $('#main').focus({ preventScroll:true }); }
}
function title() {
  const h = $('#main h1');
  document.title = document.body.dataset.view === 'home' || !h ? 'COMED – Community of Ocean Modelling' : h.textContent + ' | COMED';
}

function setLang(v) {
  if (v === lang) return closeMenu();
  lang = v; store.set(v);
  document.documentElement.lang = v;
  renderNav(); renderFooter(); $('#skip').textContent = t('skip');
  route({ force:true, keepScroll:true });
}

/* ---------- interaksi ---------- */
let pointer = 'mouse';
document.addEventListener('pointerdown', e => { pointer = e.pointerType; });
document.addEventListener('click', e => {
  const el = e.target.closest('a,button');
  if (e.target.closest('#skip')) { e.preventDefault(); $('#main').focus(); return; }
  if (!e.target.closest('#nav')) closeMenu();
  if (!el) return;
  if (el.id === 'burger') { const on = !$('#nav').classList.contains('expanded'); $('#nav').classList.toggle('expanded', on); el.setAttribute('aria-expanded', on); return; }
  if (el.dataset.lang) return setLang(el.dataset.lang);
  if (el.classList.contains('toggle')) {
    const li = el.closest('.has-sub');
    // dengan mouse di layar lebar, hover sudah membuka; klik tidak boleh langsung menutup
    openItem(li, wide() && pointer === 'mouse' && e.detail ? true : !li.classList.contains('open'));
    return;
  }
  // layar sentuh lebar: sentuhan pertama membuka dropdown, sentuhan kedua membuka halaman
  if (el.classList.contains('top') && wide() && pointer !== 'mouse' && e.detail) {
    const li = el.closest('.has-sub');
    if (li && !li.classList.contains('open')) { e.preventDefault(); openItem(li, true); return; }
  }
  if (el.matches('#menu a') && el.getAttribute('href') === location.hash) closeMenu();
  if (el.dataset.service !== undefined) { filt.service = el.dataset.service; refilter(); }
  if (el.hasAttribute('data-clear')) { Object.assign(filt, { service:'', status:'', q:'' }); $('#q').value = ''; $('#status').value = ''; refilter(); }
  if (el.id === 'resetview') { if (selected) location.hash = '#/projects'; else if (map) map.flyToBounds(INDO, { duration:.8 }); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') { filt.q = e.target.value; refilter(); }
  if (e.target.id === 'status') { filt.status = e.target.value; refilter(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('mouseover', e => {
  const c = e.target.closest('.pcard');
  if (c && map && markers[c.dataset.id] && !c.contains(e.relatedTarget)) markers[c.dataset.id].openTooltip();
});
document.addEventListener('mouseout', e => {
  const c = e.target.closest('.pcard');
  if (c && map && markers[c.dataset.id] && !c.contains(e.relatedTarget)) markers[c.dataset.id].closeTooltip();
});
addEventListener('hashchange', () => { if (location.hash !== currentHash) route({ focus:true }); });

document.documentElement.lang = lang;
$('#skip').textContent = t('skip');
renderNav(); renderFooter(); route();
})();
