// =====================================================================
// MAIN.JS — Render dinamis landing page WarsaTani dari Supabase
//
// Cara kerja:
// 1. Tiap section landing page punya elemen root yang bisa dicari lewat
//    querySelector (mis. `.hero`, `#tentang`, `.problem`, dst).
// 2. Di dalam root itu, elemen dengan atribut [data-cms-key="..."] akan
//    diisi otomatis dengan value dari kolom database yang namanya sama.
// 3. Section dengan data berulang (kartu Problem, step Cara Kerja, item
//    Fitur, lapisan Kearifan Lokal, tier Harga) di-render ulang penuh
//    dari array JSONB — karena jumlah kartu bisa berubah-ubah sesuai
//    yang diatur admin, tidak cukup hanya "isi teks" ke elemen statis.
//
// Jika Supabase belum dikonfigurasi (lihat assets/js/services/supabase.js)
// atau fetch gagal, setiap render*() akan gagal secara diam-diam dan
// konten statis bawaan index.html tetap tampil — halaman tidak pernah
// rusak/kosong hanya karena backend belum siap.
// =====================================================================
import {
  getHeroContent,
  getAboutContent,
  getProblemContent,
  getHowContent,
  getFeaturesContent,
  getLocalContent,
  getPricingContent,
  getCtaContent,
  getFooterContent,
} from './services/landingService.js';

/* ------------------------------------------------------------------ */
/* HELPERS                                                              */
/* ------------------------------------------------------------------ */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Isi semua elemen [data-cms-key] di dalam `root` dengan value dari `data`
// yang key-nya cocok dengan nama kolom database.
function applyFields(root, data) {
  if (!root || !data) return;
  root.querySelectorAll('[data-cms-key]').forEach((el) => {
    const key = el.dataset.cmsKey;
    if (!(key in data)) return;
    const value = data[key];

    if (el.dataset.cmsBg === 'true') {
      // Elemen background-image (mis. foto About Section) — jangan
      // ditimpa kalau kosong, supaya fallback ilustrasi tetap tampil.
      if (value) el.style.backgroundImage = `url('${value}')`;
      return;
    }
    if (el.tagName === 'IMG') {
      if (value) el.src = value;
      return;
    }
    el.textContent = value ?? '';
  });
}

/* ------------------------------------------------------------------ */
/* HERO SECTION                                                        */
/* ------------------------------------------------------------------ */
async function renderHero() {
  const data = await getHeroContent();
  applyFields(document.querySelector('.hero'), data);
}

/* ------------------------------------------------------------------ */
/* ABOUT SECTION                                                       */
/* ------------------------------------------------------------------ */
async function renderAbout() {
  const data = await getAboutContent();
  applyFields(document.querySelector('#tentang'), data);
}

/* ------------------------------------------------------------------ */
/* PROBLEM SECTION                                                     */
/* ------------------------------------------------------------------ */
async function renderProblem() {
  const data = await getProblemContent();
  const root = document.querySelector('.problem');
  applyFields(root, data);

  const grid = document.getElementById('problem-cards-grid');
  if (grid && Array.isArray(data?.cards)) {
    grid.innerHTML = data.cards.map((c) => `
      <div class="prob-card">
        <div class="prob-icon">${escapeHtml(c.icon)}</div>
        <div class="prob-title">${escapeHtml(c.title)}</div>
        <div class="prob-desc">${escapeHtml(c.desc)}</div>
      </div>
    `).join('');
  }
}

/* ------------------------------------------------------------------ */
/* HOW IT WORKS SECTION                                                */
/* ------------------------------------------------------------------ */
async function renderHow() {
  const data = await getHowContent();
  const root = document.querySelector('#cara-kerja');
  applyFields(root, data);

  const grid = document.getElementById('how-steps-grid');
  if (grid && Array.isArray(data?.steps)) {
    grid.innerHTML = data.steps.map((s, i) => `
      <div class="step">
        <div class="step-num">${i + 1}</div>
        <div class="step-title">${escapeHtml(s.title)}</div>
        <div class="step-desc">${escapeHtml(s.desc)}</div>
      </div>
    `).join('');
  }
}

/* ------------------------------------------------------------------ */
/* FEATURES SECTION                                                     */
/* Catatan: klik kartu memanggil showFeatureInfo(key) yang sudah ada di  */
/* index.html — modal detail per fitur masih statis, jadi kartu dengan   */
/* "key" baru (di luar score/plan/market/alert/pdf/local) belum akan     */
/* punya isi modal sampai showFeatureInfo() ikut diperluas.              */
/* ------------------------------------------------------------------ */
async function renderFeatures() {
  const data = await getFeaturesContent();
  const root = document.querySelector('#fitur');
  applyFields(root, data);

  const grid = document.getElementById('features-grid');
  if (grid && Array.isArray(data?.items)) {
    grid.innerHTML = data.items.map((f) => `
      <div class="feat-card" onclick="showFeatureInfo('${escapeHtml(f.key)}')">
        <div class="feat-icon-wrap"><span style="font-size:22px">${escapeHtml(f.icon)}</span></div>
        <div class="feat-title">${escapeHtml(f.title)}</div>
        <div class="feat-desc">${escapeHtml(f.desc)}</div>
        <div class="feat-link">Pelajari lebih lanjut →</div>
      </div>
    `).join('');
  }
}

/* ------------------------------------------------------------------ */
/* LOCAL WISDOM SECTION                                                 */
/* ------------------------------------------------------------------ */
async function renderLocal() {
  const data = await getLocalContent();
  const root = document.querySelector('#kearifan');
  applyFields(root, data);

  const grid = document.getElementById('local-layers-grid');
  if (grid && Array.isArray(data?.layers)) {
    grid.innerHTML = data.layers.map((l, i) => `
      <div class="local-item">
        <div class="local-num">${i + 1}</div>
        <div>
          <div class="local-text-title">${escapeHtml(l.title)}</div>
          <div class="local-text-desc">${escapeHtml(l.desc)}</div>
        </div>
      </div>
    `).join('');
  }
}

/* ------------------------------------------------------------------ */
/* PRICING SECTION                                                      */
/* ------------------------------------------------------------------ */
async function renderPricing() {
  const data = await getPricingContent();
  const root = document.querySelector('#harga');
  applyFields(root, data);

  const grid = document.getElementById('pricing-grid');
  if (grid && Array.isArray(data?.tiers)) {
    grid.innerHTML = data.tiers.map((t) => `
      <div class="price-card ${t.featured ? 'featured' : ''}">
        ${t.badge ? `<div class="price-badge">${escapeHtml(t.badge)}</div>` : ''}
        <div class="price-tier">${escapeHtml(t.name)}</div>
        <div class="price-amount">${escapeHtml(t.price)} <span>${escapeHtml(t.period)}</span></div>
        <div class="price-desc">${escapeHtml(t.desc)}</div>
        <div class="price-divider"></div>
        ${(t.features || []).map((f) => `<div class="price-feature"><div class="price-check">✓</div>${escapeHtml(f)}</div>`).join('')}
        <button class="price-btn ${t.featured ? 'price-btn-fill' : 'price-btn-outline'}"
          onclick="showToast('Permintaan diterima! Tim kami akan segera memproses.')">
          ${escapeHtml(t.button_text)}
        </button>
      </div>
    `).join('');
  }
}

/* ------------------------------------------------------------------ */
/* CTA SECTION                                                          */
/* ------------------------------------------------------------------ */
async function renderCta() {
  const data = await getCtaContent();
  applyFields(document.querySelector('.cta-section'), data);
}

/* ------------------------------------------------------------------ */
/* FOOTER                                                               */
/* Catatan: footer asli punya <span>WarsaTani</span> berwarna di tengah  */
/* teks. Karena kolom "text" di database cuma plain text, render ulang   */
/* ini akan menghilangkan warna span tsb — trade-off sederhana supaya    */
/* footer tetap bisa diedit penuh dari admin.                            */
/* ------------------------------------------------------------------ */
async function renderFooter() {
  const data = await getFooterContent();
  applyFields(document.querySelector('footer'), data);
}

/* ------------------------------------------------------------------ */
/* INIT — jalankan semua render secara paralel, tiap section independen */
/* (satu section gagal tidak menjatuhkan section lain)                   */
/* ------------------------------------------------------------------ */
function safeRender(fn, label) {
  return fn().catch((err) => {
    console.warn(`[main.js] Gagal memuat "${label}" dari Supabase, konten statis dipertahankan.`, err.message);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  Promise.all([
    safeRender(renderHero, 'Hero Section'),
    safeRender(renderAbout, 'About Section'),
    safeRender(renderProblem, 'Problem Section'),
    safeRender(renderHow, 'Cara Kerja'),
    safeRender(renderFeatures, 'Fitur Unggulan'),
    safeRender(renderLocal, 'Kearifan Lokal'),
    safeRender(renderPricing, 'Harga'),
    safeRender(renderCta, 'CTA Banner'),
    safeRender(renderFooter, 'Footer'),
  ]);
});
