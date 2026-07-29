-- =====================================================================
-- WARSATANI — SUPABASE SCHEMA (Full CMS — semua section landing page)
-- Jalankan di Supabase SQL Editor.
--
-- Pola: setiap section = 1 tabel, hanya 1 baris (id selalu = 1).
-- Field berulang (kartu, step, tier harga, dll) disimpan sebagai JSONB
-- array supaya admin bisa tambah/hapus item tanpa migrasi kolom baru.
-- =====================================================================

-- 1) HERO SECTION
create table if not exists landing_hero (
  id                integer primary key default 1,
  badge_text        text default '🌱 SaaS AgriTech Indonesia',
  heading_line1     text default 'Tanam yang tepat,',
  heading_line2     text default 'bulan yang tepat.',
  subtext           text default 'Masukkan nama daerah kamu. WarsaTani langsung analisa data cuaca, harga pasar, potensi pembeli, dan wawasan petani senior — dalam satu laporan siap pakai.',
  cta_primary_text  text default 'Coba Gratis Sekarang',
  cta_secondary_text text default 'Lihat Cara Kerja',
  trust_text        text default 'Gratis untuk 1 daerah · Tidak perlu kartu kredit',
  updated_at        timestamptz default now(),
  constraint single_row_hero check (id = 1)
);

-- 2) ABOUT SECTION
create table if not exists landing_about (
  id                integer primary key default 1,
  tag_text          text default '🌾 Tentang Kami',
  title             text default 'Dibangun untuk petani, bukan untuk laporan.',
  description       text default 'WarsaTani lahir dari keresahan sederhana: data cuaca, harga pasar, dan riwayat hama sebenarnya sudah tersedia — tapi tidak pernah sampai ke tangan petani dalam bentuk yang bisa dipakai.',
  image_url         text default '',
  badge_number      text default '100%',
  badge_label       text default 'Data Lokal Indonesia',
  mission_1_title   text default 'Misi Kami',
  mission_1_desc    text default 'Menurunkan risiko gagal panen dan rugi jual dengan rekomendasi berbasis data yang mudah dipahami.',
  mission_2_title   text default 'Cara Kami Bekerja',
  mission_2_desc    text default 'Menggabungkan data resmi pemerintah dengan wawancara langsung bersama petani senior di tiap daerah.',
  stat_1_value      text default '4',
  stat_1_label      text default 'Sumber Data Resmi',
  stat_2_value      text default '0–100',
  stat_2_label      text default 'Skala Skor Komoditas',
  stat_3_value      text default '7',
  stat_3_label      text default 'Hari Rencana Mingguan',
  updated_at        timestamptz default now(),
  constraint single_row_about check (id = 1)
);

-- 3) PROBLEM SECTION ("Kenapa petani masih sering rugi?")
create table if not exists landing_problem (
  id             integer primary key default 1,
  title_pre      text default 'Kenapa petani masih sering',
  title_highlight text default 'rugi?',
  cards          jsonb default '[
    {"icon":"📉","title":"Harga Anjlok Saat Panen","desc":"Semua nanam komoditas yang sama, pasar banjir stok, harga jatuh. Modal habis, untung nol."},
    {"icon":"🌧️","title":"Cuaca Makin Tak Terduga","desc":"Pola musim berubah. Keputusan tanam yang dulu aman, sekarang bisa jadi bencana."},
    {"icon":"🐛","title":"Serangan Hama Tak Terantisipasi","desc":"Riwayat hama daerah tidak pernah tercatat. Petani selalu bereaksi terlambat."},
    {"icon":"📵","title":"Data Tersebar, Sulit Diakses","desc":"Data BMKG, BPS, Kemendag ada — tapi tidak ada yang mengolahnya khusus untuk petani."}
  ]',
  updated_at     timestamptz default now(),
  constraint single_row_problem check (id = 1)
);

-- 4) HOW IT WORKS SECTION ("Cara Kerja")
create table if not exists landing_how (
  id         integer primary key default 1,
  tag        text default 'Cara Kerja',
  title      text default 'Sesederhana itu.',
  subtitle   text default 'Tidak perlu melek data. Tidak perlu baca laporan panjang.',
  steps      jsonb default '[
    {"title":"Masukkan Nama Daerah","desc":"Ketik nama kabupaten atau kecamatan dan pilih bulan target tanam. Hanya itu."},
    {"title":"AI Kerja Otomatis","desc":"Sistem kumpulkan data cuaca, harga pasar, potensi pembeli, hama, dan wawasan petani senior secara otomatis."},
    {"title":"Dapatkan Laporan Lengkap","desc":"Rekomendasi komoditas, jadwal tanam mingguan, prediksi panen, dan analisa pasar — siap digunakan."}
  ]',
  updated_at timestamptz default now(),
  constraint single_row_how check (id = 1)
);

-- 5) FEATURES SECTION ("Fitur Unggulan")
-- Catatan: field "key" dipakai untuk menghubungkan kartu ke modal detail
-- fitur (showFeatureInfo) yang isinya masih statis di index.html.
create table if not exists landing_features (
  id         integer primary key default 1,
  tag        text default 'Fitur Unggulan',
  title      text default 'Satu platform, semua yang kamu butuhkan.',
  subtitle   text default 'Dirancang untuk petani, penyuluh, dan koperasi tani.',
  items      jsonb default '[
    {"key":"score","icon":"🎯","title":"Crop Opportunity Score","desc":"Setiap komoditas diberi skor 0–100 berdasarkan analisa multi-faktor: cuaca, pasar, hama, dan populasi."},
    {"key":"plan","icon":"📅","title":"Rencana Tanam Mingguan","desc":"Jadwal dari persiapan lahan, tanam, perawatan, hingga prediksi waktu dan volume panen."},
    {"key":"market","icon":"🏪","title":"Analisa Pasar Lokal","desc":"Mapping pasar, restoran, dan catering di sekitar wilayah kamu dengan estimasi permintaan."},
    {"key":"alert","icon":"⚠️","title":"Alert Risiko Hama","desc":"Notifikasi dini berdasarkan riwayat hama daerah dan kondisi cuaca pemicu."},
    {"key":"pdf","icon":"📄","title":"Laporan PDF Siap Unduh","desc":"Laporan lengkap untuk dokumentasi, dibagikan ke poktan, atau dilampirkan ke pengajuan KUR."},
    {"key":"local","icon":"🧓","title":"Kearifan Lokal Terintegrasi","desc":"Wawasan petani senior dari wilayah kamu diintegrasikan langsung ke dalam analisa AI."}
  ]',
  updated_at timestamptz default now(),
  constraint single_row_features check (id = 1)
);

-- 6) LOCAL WISDOM SECTION ("Kearifan Lokal")
create table if not exists landing_local (
  id            integer primary key default 1,
  tag           text default 'Pembeda Kami',
  title         text default 'AI yang belajar dari petani senior.',
  description   text default 'Data dari server saja tidak cukup. Petani senior punya pengetahuan yang tidak ada di internet mana pun — dan kami pastikan pengetahuan itu tidak ikut hilang.',
  quote_text    text default 'Kalau pohon asem sudah mulai mrontok daunnya, itu tandanya musim kemarau tinggal seminggu lagi. Sudah puluhan tahun tidak pernah meleset.',
  quote_author  text default '— Pak Slamet, petani senior 34 tahun, Gunung Kidul',
  note_text     text default 'Pengetahuan seperti ini kami kumpulkan lewat wawancara langsung, digitalisasi, dan integrasikan ke sistem analisa WarsaTani.',
  layers_title  text default 'Lapisan Data WarsaTani',
  layers        jsonb default '[
    {"title":"Data Digital (AI)","desc":"BMKG · BPS · Kemendag · Google Places · OSM"},
    {"title":"Kearifan Lokal (Wawancara)","desc":"Tanda alam · Siklus tanam tradisional · Varietas lokal unggul"},
    {"title":"Validasi Silang AI","desc":"AI menggabungkan keduanya — hasilkan rekomendasi lebih akurat dari data mana pun secara terpisah"}
  ]',
  updated_at    timestamptz default now(),
  constraint single_row_local check (id = 1)
);

-- 7) PRICING SECTION ("Harga")
create table if not exists landing_pricing (
  id         integer primary key default 1,
  tag        text default 'Harga',
  title      text default 'Mulai gratis. Bayar kalau sudah merasakan manfaatnya.',
  subtitle   text default 'Tanpa kontrak. Bisa upgrade atau cancel kapan saja.',
  tiers      jsonb default '[
    {"badge":"","name":"GRATIS","price":"Rp 0","period":"/ bulan","desc":"Untuk petani yang baru mau coba.","features":["1 daerah per bulan","3 rekomendasi komoditas","Analisa cuaca & harga dasar"],"button_text":"Mulai Gratis","featured":false},
    {"badge":"PALING POPULER","name":"PRO","price":"Rp 79.000","period":"/ bulan","desc":"Untuk petani yang serius tingkatkan hasil panen.","features":["Semua daerah, tidak terbatas","Laporan PDF siap unduh","Alert hama real-time","Kearifan lokal terintegrasi"],"button_text":"Mulai Pro","featured":true},
    {"badge":"","name":"KOPERASI / DINAS","price":"Custom","period":"/ tahun","desc":"Untuk koperasi tani, PPL, dan Dinas Pertanian.","features":["Multi-pengguna tak terbatas","Dashboard wilayah","Laporan agregat kabupaten","Dedicated support"],"button_text":"Hubungi Kami","featured":false}
  ]',
  updated_at timestamptz default now(),
  constraint single_row_pricing check (id = 1)
);

-- 8) CTA SECTION (banner ajakan di bawah pricing)
create table if not exists landing_cta (
  id          integer primary key default 1,
  title       text default 'Bertani bukan soal keberuntungan lagi.',
  subtitle    text default 'Sekarang soal informasi. Dan informasinya ada di WarsaTani.',
  button_text text default 'Coba WarsaTani Gratis →',
  footnote    text default 'Gratis · Tanpa kartu kredit · Bisa langsung dipakai',
  updated_at  timestamptz default now(),
  constraint single_row_cta check (id = 1)
);

-- 9) FOOTER
create table if not exists landing_footer (
  id         integer primary key default 1,
  text       text default '© 2025 WarsaTani · Platform SaaS AgriTech Indonesia · Dibuat oleh Mahasiswa Informatika',
  updated_at timestamptz default now(),
  constraint single_row_footer check (id = 1)
);

-- =====================================================================
-- SEED baris awal (id = 1) untuk semua tabel supaya getXxxContent()
-- tidak pernah null di admin dashboard.
-- =====================================================================
insert into landing_hero     (id) values (1) on conflict (id) do nothing;
insert into landing_about    (id) values (1) on conflict (id) do nothing;
insert into landing_problem  (id) values (1) on conflict (id) do nothing;
insert into landing_how      (id) values (1) on conflict (id) do nothing;
insert into landing_features (id) values (1) on conflict (id) do nothing;
insert into landing_local    (id) values (1) on conflict (id) do nothing;
insert into landing_pricing  (id) values (1) on conflict (id) do nothing;
insert into landing_cta      (id) values (1) on conflict (id) do nothing;
insert into landing_footer   (id) values (1) on conflict (id) do nothing;

-- =====================================================================
-- ROW LEVEL SECURITY — publik boleh baca, hanya admin (authenticated)
-- boleh tulis. Berlaku sama untuk semua tabel landing_*.
-- =====================================================================
do $$
declare
  t text;
begin
  foreach t in array array[
    'landing_hero','landing_about','landing_problem','landing_how',
    'landing_features','landing_local','landing_pricing','landing_cta','landing_footer'
  ]
  loop
    execute format('alter table %I enable row level security;', t);
    execute format('drop policy if exists "Public read %1$s" on %1$I;', t);
    execute format('create policy "Public read %1$s" on %1$I for select using (true);', t);
    execute format('drop policy if exists "Authenticated write %1$s" on %1$I;', t);
    execute format('create policy "Authenticated write %1$s" on %1$I for all using (auth.role() = ''authenticated'') with check (auth.role() = ''authenticated'');', t);
  end loop;
end $$;

-- =====================================================================
-- STORAGE BUCKET untuk gambar landing page (About Section, dll)
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('landing-assets', 'landing-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public read landing-assets" on storage.objects;
create policy "Public read landing-assets" on storage.objects
  for select using (bucket_id = 'landing-assets');
drop policy if exists "Authenticated upload landing-assets" on storage.objects;
create policy "Authenticated upload landing-assets" on storage.objects
  for insert with check (bucket_id = 'landing-assets' and auth.role() = 'authenticated');
drop policy if exists "Authenticated update landing-assets" on storage.objects;
create policy "Authenticated update landing-assets" on storage.objects
  for update using (bucket_id = 'landing-assets' and auth.role() = 'authenticated');

-- =====================================================================
-- Buat admin user lewat Supabase Dashboard → Authentication → Add user
-- (Email + Password), lalu login lewat admin/dashboard.html
-- =====================================================================
