import { supabase } from './services/supabase.js';
import {
  getHeroContent, updateHeroContent,
  getAboutContent, updateAboutContent,
  getProblemContent, updateProblemContent,
  getHowContent, updateHowContent,
  getFeaturesContent, updateFeaturesContent,
  getLocalContent, updateLocalContent,
  getPricingContent, updatePricingContent,
  getCtaContent, updateCtaContent,
  getFooterContent, updateFooterContent,
  uploadImage,
  signIn,
  signOut,
  getSession,
} from './services/landingService.js';

/* ------------------------------------------------------------------ */
/* DOM REFERENCES                                                      */
/* ------------------------------------------------------------------ */
const loginScreen = document.getElementById('login-screen');
const dashboardShell = document.getElementById('dashboard-shell');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const loginBtn = document.getElementById('login-btn');
const sidebarUser = document.getElementById('sidebar-user');
const toastEl = document.getElementById('toast');

const HERO_FIELDS = [
  'badge_text', 'heading_line1', 'heading_line2', 'subtext',
  'cta_primary_text', 'cta_secondary_text', 'trust_text',
];

const ABOUT_FIELDS = [
  'tag_text', 'title', 'description', 'image_url',
  'badge_number', 'badge_label',
  'mission_1_title', 'mission_1_desc',
  'mission_2_title', 'mission_2_desc',
  'stat_1_value', 'stat_1_label',
  'stat_2_value', 'stat_2_label',
  'stat_3_value', 'stat_3_label',
];

let aboutImageUrl = '';

/* ------------------------------------------------------------------ */
/* GENERIC SECTION CONFIG — Problem, How, Features, Local, Pricing,     */
/* CTA, Footer. Setiap entri mendeskripsikan field flat + (opsional)    */
/* satu repeater (array item berulang: kartu/step/tier).                */
/* ------------------------------------------------------------------ */
const SECTIONS = {
  problem: {
    get: getProblemContent, update: updateProblemContent,
    flatFields: ['title_pre', 'title_highlight'],
    repeater: {
      key: 'cards', containerId: 'problem-cards',
      fields: [
        { key: 'icon', label: 'Icon (emoji)' },
        { key: 'title', label: 'Judul' },
        { key: 'desc', label: 'Deskripsi', type: 'textarea' },
      ],
      defaultItem: { icon: '🆕', title: 'Judul Baru', desc: '' },
    },
  },
  how: {
    get: getHowContent, update: updateHowContent,
    flatFields: ['tag', 'title', 'subtitle'],
    repeater: {
      key: 'steps', containerId: 'how-steps',
      fields: [
        { key: 'title', label: 'Judul Langkah' },
        { key: 'desc', label: 'Deskripsi', type: 'textarea' },
      ],
      defaultItem: { title: 'Langkah Baru', desc: '' },
    },
  },
  features: {
    get: getFeaturesContent, update: updateFeaturesContent,
    flatFields: ['tag', 'title', 'subtitle'],
    repeater: {
      key: 'items', containerId: 'features-items',
      fields: [
        { key: 'key', label: 'Key (penghubung ke modal detail)' },
        { key: 'icon', label: 'Icon (emoji)' },
        { key: 'title', label: 'Judul' },
        { key: 'desc', label: 'Deskripsi', type: 'textarea' },
      ],
      defaultItem: { key: '', icon: '✨', title: 'Fitur Baru', desc: '' },
    },
  },
  local: {
    get: getLocalContent, update: updateLocalContent,
    flatFields: ['tag', 'title', 'description', 'quote_text', 'quote_author', 'note_text', 'layers_title'],
    repeater: {
      key: 'layers', containerId: 'local-layers',
      fields: [
        { key: 'title', label: 'Judul Lapisan' },
        { key: 'desc', label: 'Deskripsi', type: 'textarea' },
      ],
      defaultItem: { title: 'Lapisan Baru', desc: '' },
    },
  },
  pricing: {
    get: getPricingContent, update: updatePricingContent,
    flatFields: ['tag', 'title', 'subtitle'],
    repeater: {
      key: 'tiers', containerId: 'pricing-tiers',
      fields: [
        { key: 'badge', label: 'Badge (kosongkan jika tidak ada)' },
        { key: 'name', label: 'Nama Paket' },
        { key: 'price', label: 'Harga' },
        { key: 'period', label: 'Periode (mis. / bulan)' },
        { key: 'desc', label: 'Deskripsi Singkat', type: 'textarea' },
        { key: 'features', label: 'Daftar Fitur (1 baris = 1 fitur)', type: 'list' },
        { key: 'button_text', label: 'Teks Tombol' },
        { key: 'featured', label: 'Tandai sebagai paket unggulan', type: 'checkbox' },
      ],
      defaultItem: { badge: '', name: 'PAKET BARU', price: 'Rp 0', period: '/ bulan', desc: '', features: [], button_text: 'Pilih Paket', featured: false },
    },
  },
  cta: {
    get: getCtaContent, update: updateCtaContent,
    flatFields: ['title', 'subtitle', 'button_text', 'footnote'],
  },
  footer: {
    get: getFooterContent, update: updateFooterContent,
    flatFields: ['text'],
  },
};

/* ------------------------------------------------------------------ */
/* TOAST                                                               */
/* ------------------------------------------------------------------ */
function showToast(message, isError = false) {
  toastEl.textContent = message;
  toastEl.classList.toggle('error', isError);
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 3000);
}

/* ------------------------------------------------------------------ */
/* REPEATER ENGINE — render & collect kartu/step/tier berulang          */
/* ------------------------------------------------------------------ */
function escapeAttr(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}
function escapeHtml(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildRepeaterCard(item, fields, index) {
  const card = document.createElement('div');
  card.className = 'repeater-card';

  const fieldsHtml = fields.map((f) => {
    const val = item[f.key];
    if (f.type === 'textarea') {
      return `<label class="field-label">${escapeHtml(f.label)}</label>
        <textarea class="field-textarea repeater-field" data-key="${f.key}" rows="2">${escapeHtml(val)}</textarea>`;
    }
    if (f.type === 'list') {
      const listVal = Array.isArray(val) ? val.join('\n') : (val || '');
      return `<label class="field-label">${escapeHtml(f.label)}</label>
        <textarea class="field-textarea repeater-field" data-key="${f.key}" data-list="true" rows="4">${escapeHtml(listVal)}</textarea>`;
    }
    if (f.type === 'checkbox') {
      return `<label class="field-checkbox">
        <input type="checkbox" class="repeater-field" data-key="${f.key}" ${val ? 'checked' : ''}/> ${escapeHtml(f.label)}
      </label>`;
    }
    return `<label class="field-label">${escapeHtml(f.label)}</label>
      <input class="field-input repeater-field" data-key="${f.key}" value="${escapeAttr(val)}"/>`;
  }).join('');

  card.innerHTML = `
    <div class="repeater-card-header">
      <span class="repeater-card-num">#${index + 1}</span>
      <button type="button" class="btn-remove-item">🗑️ Hapus</button>
    </div>
    ${fieldsHtml}
  `;

  card.querySelector('.btn-remove-item').addEventListener('click', () => {
    card.remove();
    renumberRepeaterCards(card.parentElement);
  });

  return card;
}

function renumberRepeaterCards(container) {
  container.querySelectorAll('.repeater-card').forEach((card, i) => {
    card.querySelector('.repeater-card-num').textContent = `#${i + 1}`;
  });
}

function renderRepeater(containerId, items, fields) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  (items || []).forEach((item, i) => container.appendChild(buildRepeaterCard(item, fields, i)));
}

function collectRepeater(containerId, fields) {
  const container = document.getElementById(containerId);
  return Array.from(container.querySelectorAll('.repeater-card')).map((card) => {
    const obj = {};
    fields.forEach((f) => {
      const el = card.querySelector(`[data-key="${f.key}"]`);
      if (!el) return;
      if (f.type === 'checkbox') obj[f.key] = el.checked;
      else if (f.type === 'list') obj[f.key] = el.value.split('\n').map((s) => s.trim()).filter(Boolean);
      else obj[f.key] = el.value;
    });
    return obj;
  });
}

// Tombol "+ Tambah ..." — event delegation, berlaku untuk semua repeater
document.querySelectorAll('.btn-add-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    const template = btn.dataset.template;
    const config = SECTIONS[template]?.repeater;
    if (!config) return;
    const container = document.getElementById(config.containerId);
    const index = container.querySelectorAll('.repeater-card').length;
    container.appendChild(buildRepeaterCard({ ...config.defaultItem }, config.fields, index));
  });
});

/* ------------------------------------------------------------------ */
/* GENERIC SECTION LOAD / SAVE — dipakai Problem, How, Features, Local, */
/* Pricing, CTA, Footer                                                 */
/* ------------------------------------------------------------------ */
async function loadSection(name) {
  const cfg = SECTIONS[name];
  try {
    const data = await cfg.get();
    if (!data) return;
    cfg.flatFields.forEach((key) => {
      const el = document.getElementById(`${name}-${key}`);
      if (el) el.value = data[key] ?? '';
    });
    if (cfg.repeater) {
      renderRepeater(cfg.repeater.containerId, data[cfg.repeater.key], cfg.repeater.fields);
    }
  } catch (err) {
    showToast(`Gagal memuat section "${name}"`, true);
  }
}

async function saveSection(name) {
  const cfg = SECTIONS[name];
  const payload = {};
  cfg.flatFields.forEach((key) => {
    payload[key] = document.getElementById(`${name}-${key}`).value;
  });
  if (cfg.repeater) {
    payload[cfg.repeater.key] = collectRepeater(cfg.repeater.containerId, cfg.repeater.fields);
  }

  const status = document.getElementById(`${name}-status`);
  status.textContent = 'Menyimpan...';
  try {
    await cfg.update(payload);
    status.textContent = `Tersimpan · ${new Date().toLocaleTimeString('id-ID')}`;
    showToast('Perubahan berhasil disimpan ✅');
  } catch (err) {
    status.textContent = '';
    showToast('Gagal menyimpan perubahan', true);
  }
}

Object.keys(SECTIONS).forEach((name) => {
  const btn = document.getElementById(`save-${name}-btn`);
  if (btn) btn.addEventListener('click', () => saveSection(name));
});

/* ------------------------------------------------------------------ */
/* AUTH                                                                 */
/* ------------------------------------------------------------------ */
async function checkAuth() {
  const session = await getSession();
  if (session) {
    showDashboard(session);
  } else {
    showLogin();
  }
}

function showLogin() {
  loginScreen.style.display = 'flex';
  dashboardShell.style.display = 'none';
}

async function showDashboard(session) {
  loginScreen.style.display = 'none';
  dashboardShell.style.display = 'grid';
  sidebarUser.textContent = session.user.email;
  await Promise.all([
    loadHero(),
    loadAbout(),
    ...Object.keys(SECTIONS).map((name) => loadSection(name)),
  ]);
}

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.classList.remove('show');
  loginBtn.disabled = true;
  loginBtn.textContent = 'Memproses...';

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  try {
    const { session } = await signIn(email, password);
    await showDashboard(session);
  } catch (err) {
    loginError.textContent = 'Email atau password salah.';
    loginError.classList.add('show');
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = 'Masuk';
  }
});

document.getElementById('logout-btn').addEventListener('click', async () => {
  await signOut();
  showLogin();
});

supabase.auth.onAuthStateChange((_event, session) => {
  if (!session) showLogin();
});

/* ------------------------------------------------------------------ */
/* SIDEBAR TAB SWITCHING                                               */
/* ------------------------------------------------------------------ */
document.querySelectorAll('.sidebar-link').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-link').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

/* ------------------------------------------------------------------ */
/* HERO SECTION — LOAD & SAVE                                          */
/* ------------------------------------------------------------------ */
async function loadHero() {
  try {
    const hero = await getHeroContent();
    if (!hero) return;
    HERO_FIELDS.forEach((key) => {
      const el = document.getElementById(`hero-${key}`);
      if (el) el.value = hero[key] ?? '';
    });
  } catch (err) {
    showToast('Gagal memuat Hero Section', true);
  }
}

document.getElementById('save-hero-btn').addEventListener('click', async () => {
  const payload = {};
  HERO_FIELDS.forEach((key) => {
    payload[key] = document.getElementById(`hero-${key}`).value;
  });

  const status = document.getElementById('hero-status');
  status.textContent = 'Menyimpan...';
  try {
    await updateHeroContent(payload);
    status.textContent = `Tersimpan · ${new Date().toLocaleTimeString('id-ID')}`;
    showToast('Hero Section berhasil diperbarui ✅');
  } catch (err) {
    status.textContent = '';
    showToast('Gagal menyimpan Hero Section', true);
  }
});

/* ------------------------------------------------------------------ */
/* ABOUT SECTION — LOAD & SAVE                                         */
/* ------------------------------------------------------------------ */
async function loadAbout() {
  try {
    const about = await getAboutContent();
    if (!about) return;
    ABOUT_FIELDS.forEach((key) => {
      const el = document.getElementById(`about-${key}`);
      if (el) el.value = about[key] ?? '';
    });
    aboutImageUrl = about.image_url || '';
    updateImagePreview(aboutImageUrl);
  } catch (err) {
    showToast('Gagal memuat About Section', true);
  }
}

function updateImagePreview(url) {
  const preview = document.getElementById('about-image-preview');
  preview.src = url || 'https://placehold.co/96x96/EAF3DE/3B6D11?text=WT';
}

document.getElementById('about-image-input').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const statusEl = document.getElementById('about-upload-status');
  statusEl.textContent = 'Mengunggah...';
  try {
    const publicUrl = await uploadImage(file, 'about');
    aboutImageUrl = publicUrl;
    document.getElementById('about-image_url').value = publicUrl;
    updateImagePreview(publicUrl);
    statusEl.textContent = 'Berhasil diunggah ✅';
  } catch (err) {
    statusEl.textContent = 'Gagal mengunggah gambar';
  }
});

document.getElementById('save-about-btn').addEventListener('click', async () => {
  const payload = {};
  ABOUT_FIELDS.forEach((key) => {
    payload[key] = document.getElementById(`about-${key}`).value;
  });
  payload.image_url = aboutImageUrl || payload.image_url;

  const status = document.getElementById('about-status');
  status.textContent = 'Menyimpan...';
  try {
    await updateAboutContent(payload);
    status.textContent = `Tersimpan · ${new Date().toLocaleTimeString('id-ID')}`;
    showToast('About Section berhasil diperbarui ✅');
  } catch (err) {
    status.textContent = '';
    showToast('Gagal menyimpan About Section', true);
  }
});

/* ------------------------------------------------------------------ */
/* INIT                                                                 */
/* ------------------------------------------------------------------ */
checkAuth();
