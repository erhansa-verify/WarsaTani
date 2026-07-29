// =====================================================================
// DUMMY-REGIONS.JS — Dataset dummy rekomendasi tanam
//
// Dataset sementara untuk fitur analisa WarsaTani, sebelum terhubung ke
// data asli (BMKG/BPS/Kemendag). Mencakup 25 kecamatan di DI Yogyakarta
// & Jawa Tengah + 1 fallback "default" untuk daerah di luar daftar.
//
// Struktur tiap entri (key = nama kecamatan huruf kecil):
//   {
//     kecamatan, kabupaten, provinsi: string
//     crops: [ { name, icon, score (0-100), color, summary,
//                factors: [{icon,label,val,cls}, ...],  // cls: risk-low|risk-mid
//                plan: [{w,t}, ...],                     // 3 fase: persiapan/tanam/panen
//                market: string
//     }, ... ]  // 3 komoditas, diurutkan skor tertinggi ke terendah
//     local: string   // kutipan kearifan lokal petani senior daerah tsb
//   }
//
// Lihat README.md di folder yang sama untuk daftar lengkap kecamatan
// dan cara pakai/ganti ke data asli nanti.
// =====================================================================
export const DUMMY_REGIONS = {
  "pakem": {
    "kecamatan": "Pakem",
    "kabupaten": "Sleman",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Bawang Daun",
        "icon": "🌱",
        "score": 89,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "19 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Siapkan bedengan gembur, campur kompos matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit anakan, jarak 20x20cm, siram rutin tiap hari."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari dengan cara dicabut bersama akar."
          }
        ],
        "market": "24 pasar tradisional dalam radius 15 km · 13 pengepul aktif · Estimasi permintaan: 1.8 ton/bulan"
      },
      {
        "name": "Kentang",
        "icon": "🥔",
        "score": 76,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "22 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan dataran tinggi, buat bedengan, beri pupuk kandang dasar."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umbi bersertifikat, jarak 30x70cm, pemupukan NPK bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 90-110 hari saat daun mulai menguning, estimasi 15-20 ton/ha."
          }
        ],
        "market": "Dekat 19 pasar induk kabupaten · 14 distributor tetap · Estimasi permintaan: 2.6 ton/bulan"
      },
      {
        "name": "Tomat",
        "icon": "🍅",
        "score": 50,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "33 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan ajir bambu untuk rambatan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 21 hari, ikat ke ajir, pangkas tunas air rutin."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 65-75 hari, petik saat matang 70%."
          }
        ],
        "market": "32 pasar tradisional dalam radius 30 km · 9 pengepul aktif · Estimasi permintaan: 1.4 ton/bulan"
      }
    ],
    "local": "Pak Slamet (petani senior 38 tahun): \"Warga sini percaya kalau pohon randu mulai berbunga lebat, artinya musim kemarau tinggal 2 minggu lagi. Belum pernah salah selama saya tani di sini.\""
  },
  "turi": {
    "kecamatan": "Turi",
    "kabupaten": "Sleman",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Kentang",
        "icon": "🥔",
        "score": 86,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "29 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan dataran tinggi, buat bedengan, beri pupuk kandang dasar."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umbi bersertifikat, jarak 30x70cm, pemupukan NPK bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 90-110 hari saat daun mulai menguning, estimasi 15-20 ton/ha."
          }
        ],
        "market": "32 pasar tradisional dalam radius 15 km · 12 pengepul aktif · Estimasi permintaan: 1.5 ton/bulan"
      },
      {
        "name": "Kubis",
        "icon": "🥬",
        "score": 62,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "21 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit di persemaian, siapkan lahan dengan pupuk kandang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 25 hari, jarak 50x50cm, kontrol ulat daun rutin."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-90 hari saat krop sudah padat dan keras."
          }
        ],
        "market": "21 pasar tradisional dalam radius 25 km · 5 pengepul aktif · Estimasi permintaan: 3.1 ton/bulan"
      },
      {
        "name": "Tomat",
        "icon": "🍅",
        "score": 53,
        "color": "var(--gray)",
        "summary": "Cuaca cocok, harga cenderung turun, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "29 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan ajir bambu untuk rambatan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 21 hari, ikat ke ajir, pangkas tunas air rutin."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 65-75 hari, petik saat matang 70%."
          }
        ],
        "market": "31 pasar tradisional dalam radius 25 km · 7 pengepul aktif · Estimasi permintaan: 2.5 ton/bulan"
      }
    ],
    "local": "Bu Parti (petani senior 32 tahun): \"kunang-kunang muncul banyak di malam hari itu tandanya hujan deras akan turun dalam 3-4 hari. Bapak saya dulu juga pakai patokan ini, sekarang saya turunkan ke anak.\""
  },
  "cangkringan": {
    "kecamatan": "Cangkringan",
    "kabupaten": "Sleman",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Cabai Merah",
        "icon": "🌶️",
        "score": 78,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "41 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Persiapan lahan, olah tanah, buat bedengan, beri pupuk dasar kompos."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 25 hari, jarak tanam 50x60cm, pasang mulsa plastik."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 75-90 hari, estimasi 8-12 ton/ha."
          }
        ],
        "market": "44 pasar & tengkulak di sekitar kecamatan · 5 rumah makan/UMKM pengguna · Estimasi permintaan: 1.2 ton/bulan"
      },
      {
        "name": "Kubis",
        "icon": "🥬",
        "score": 75,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "35 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit di persemaian, siapkan lahan dengan pupuk kandang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 25 hari, jarak 50x50cm, kontrol ulat daun rutin."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-90 hari saat krop sudah padat dan keras."
          }
        ],
        "market": "39 pasar & tengkulak di sekitar kecamatan · 8 rumah makan/UMKM pengguna · Estimasi permintaan: 1.0 ton/bulan"
      },
      {
        "name": "Wortel",
        "icon": "🥕",
        "score": 55,
        "color": "var(--gray)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "33 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Gemburkan tanah dalam-dalam, bebas batu, buat bedengan tinggi."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Sebar benih langsung, tipiskan setelah 3 minggu, siram rutin pagi-sore."
          },
          {
            "w": "Panen",
            "t": "Panen umur 70-90 hari, cabut saat umbi sudah besar dan berwarna cerah."
          }
        ],
        "market": "Dekat 36 pasar induk kabupaten · 7 distributor tetap · Estimasi permintaan: 3.5 ton/bulan"
      }
    ],
    "local": "Pak Darto (petani senior 34 tahun): \"Orang tua dulu bilang, pohon randu mulai berbunga lebat tandanya musim kemarau tinggal 2 minggu lagi. Saya sudah buktikan sendiri 8 musim tanam.\""
  },
  "sanden": {
    "kecamatan": "Sanden",
    "kabupaten": "Bantul",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Cabai Rawit",
        "icon": "🌶️",
        "score": 87,
        "color": "var(--green)",
        "summary": "Cuaca kurang mendukung, harga naik 10-20%, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "27 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit, siapkan bedengan dengan mulsa plastik."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umur 25-30 hari, jarak 40x50cm, kontrol lalat buah."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 80 hari, bisa panen 15-20 kali."
          }
        ],
        "market": "32 pasar & tengkulak di sekitar kecamatan · 12 rumah makan/UMKM pengguna · Estimasi permintaan: 3.1 ton/bulan"
      },
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 77,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "43 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "45 pasar & tengkulak di sekitar kecamatan · 8 rumah makan/UMKM pengguna · Estimasi permintaan: 1.9 ton/bulan"
      },
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 50,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "43 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "Dekat 42 pasar induk kabupaten · 14 distributor tetap · Estimasi permintaan: 1.5 ton/bulan"
      }
    ],
    "local": "Mbah Surip (petani senior 38 tahun): \"daun jati mulai rontok serentak itu tandanya hujan deras akan turun dalam 3-4 hari. Bapak saya dulu juga pakai patokan ini, sekarang saya turunkan ke anak.\""
  },
  "pandak": {
    "kecamatan": "Pandak",
    "kabupaten": "Bantul",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 83,
        "color": "var(--green)",
        "summary": "Cuaca kurang mendukung, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "44 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "44 pasar & tengkulak di sekitar kecamatan · 7 rumah makan/UMKM pengguna · Estimasi permintaan: 3.1 ton/bulan"
      },
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 62,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "30 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "Dekat 29 pasar induk kabupaten · 14 distributor tetap · Estimasi permintaan: 2.0 ton/bulan"
      },
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 55,
        "color": "var(--gray)",
        "summary": "Cuaca kurang mendukung, harga stabil tinggi, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "31 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "36 pasar tradisional dalam radius 20 km · 8 pengepul aktif · Estimasi permintaan: 1.8 ton/bulan"
      }
    ],
    "local": "Pak Karto (petani senior 45 tahun): \"Orang tua dulu bilang, suara jangkrik terdengar lebih nyaring dari biasa tandanya musim kemarau tinggal 2 minggu lagi. Saya sudah buktikan sendiri 12 musim tanam.\""
  },
  "kretek": {
    "kecamatan": "Kretek",
    "kabupaten": "Bantul",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Cabai Rawit",
        "icon": "🌶️",
        "score": 78,
        "color": "var(--green)",
        "summary": "Cuaca sangat cocok, harga stabil tinggi, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Sangat Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "22 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit, siapkan bedengan dengan mulsa plastik."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umur 25-30 hari, jarak 40x50cm, kontrol lalat buah."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 80 hari, bisa panen 15-20 kali."
          }
        ],
        "market": "19 pasar tradisional dalam radius 20 km · 5 pengepul aktif · Estimasi permintaan: 3.2 ton/bulan"
      },
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 68,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "22 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "Dekat 26 pasar induk kabupaten · 12 distributor tetap · Estimasi permintaan: 1.0 ton/bulan"
      },
      {
        "name": "Semangka",
        "icon": "🍉",
        "score": 57,
        "color": "var(--gray)",
        "summary": "Cuaca kurang mendukung, harga cenderung turun, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "40 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat guludan lebar, campur pupuk kandang banyak."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 12 hari, jarak 60x200cm, pasang ajir arah rambat."
          },
          {
            "w": "Panen",
            "t": "Panen umur 65-75 hari saat tangkai buah mulai mengering."
          }
        ],
        "market": "40 pasar & tengkulak di sekitar kecamatan · 5 rumah makan/UMKM pengguna · Estimasi permintaan: 2.5 ton/bulan"
      }
    ],
    "local": "Bu Yem (petani senior 45 tahun): \"Orang tua dulu bilang, kabut turun sampai pagi hari lebih dari 3 hari tandanya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Saya sudah buktikan sendiri 30 musim tanam.\""
  },
  "kokap": {
    "kecamatan": "Kokap",
    "kabupaten": "Kulon Progo",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Kakao",
        "icon": "🍫",
        "score": 90,
        "color": "var(--green)",
        "summary": "Cuaca sangat cocok, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Sangat Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "25 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Siapkan lubang tanam di bawah naungan pohon pelindung (lamtoro/kelapa)."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit okulasi, pemupukan rutin, pangkas bentuk & produksi."
          },
          {
            "w": "Panen",
            "t": "Panen mulai tahun ke-2, petik buah kuning-oranye matang tiap 2 minggu."
          }
        ],
        "market": "25 pasar tradisional dalam radius 20 km · 7 pengepul aktif · Estimasi permintaan: 2.2 ton/bulan"
      },
      {
        "name": "Kopi Robusta",
        "icon": "☕",
        "score": 74,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga cenderung turun, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "23 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Siapkan lubang tanam, beri naungan sementara di awal."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit, pangkas bentuk rutin untuk produksi optimal."
          },
          {
            "w": "Panen",
            "t": "Panen mulai tahun ke-2.5, petik serentak saat buah merah merata."
          }
        ],
        "market": "21 pasar tradisional dalam radius 30 km · 12 pengepul aktif · Estimasi permintaan: 0.9 ton/bulan"
      },
      {
        "name": "Padi Gogo",
        "icon": "🌾",
        "score": 49,
        "color": "var(--gray)",
        "summary": "Cuaca kurang mendukung, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "44 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan kering/tegalan, buat larikan tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih langsung awal musim hujan, 3-4 biji per lubang."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-130 hari, estimasi 3-4 ton/ha (lebih rendah dari sawah)."
          }
        ],
        "market": "47 pasar tradisional dalam radius 30 km · 11 pengepul aktif · Estimasi permintaan: 1.2 ton/bulan"
      }
    ],
    "local": "Pak Wondo (petani senior 50 tahun): \"Kalau semut merah pindah sarang ke tempat tinggi, biasanya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Sudah 8 tahun jadi patokan, jarang meleset.\""
  },
  "temon": {
    "kecamatan": "Temon",
    "kabupaten": "Kulon Progo",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Kedelai",
        "icon": "🫘",
        "score": 89,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "45 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan setelah panen padi (tumpang gilir), buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2 biji per lubang jarak 40x15cm."
          },
          {
            "w": "Panen",
            "t": "Panen umur 80-90 hari saat polong coklat kering merata."
          }
        ],
        "market": "Dekat 49 pasar induk kabupaten · 7 distributor tetap · Estimasi permintaan: 1.5 ton/bulan"
      },
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 61,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "25 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "29 pasar tradisional dalam radius 20 km · 4 pengepul aktif · Estimasi permintaan: 3.4 ton/bulan"
      },
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 44,
        "color": "var(--gray)",
        "summary": "Cuaca cocok, harga stabil tinggi, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "34 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "Dekat 34 pasar induk kabupaten · 5 distributor tetap · Estimasi permintaan: 3.3 ton/bulan"
      }
    ],
    "local": "Bu Sriyati (petani senior 38 tahun): \"Kalau pohon randu mulai berbunga lebat, biasanya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Sudah 30 tahun jadi patokan, jarang meleset.\""
  },
  "playen": {
    "kecamatan": "Playen",
    "kabupaten": "Gunungkidul",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Ubi Jalar",
        "icon": "🍠",
        "score": 84,
        "color": "var(--green)",
        "summary": "Cuaca cocok, harga stabil, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "23 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat guludan tinggi 30cm, tanam stek batang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Perawatan ringan, balik batang tiap 3 minggu agar umbi tidak berakar liar."
          },
          {
            "w": "Panen",
            "t": "Panen umur 4-4.5 bulan, estimasi 15-25 ton/ha."
          }
        ],
        "market": "24 pasar tradisional dalam radius 30 km · 9 pengepul aktif · Estimasi permintaan: 3.3 ton/bulan"
      },
      {
        "name": "Kacang Tanah",
        "icon": "🥜",
        "score": 63,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga naik 10-20%, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "34 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan, buat larikan jarak 40x15cm."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 1-2 biji per lubang, jaga kelembapan tanah."
          },
          {
            "w": "Panen",
            "t": "Panen umur 90-100 hari saat daun mulai menguning dan rontok."
          }
        ],
        "market": "39 pasar tradisional dalam radius 20 km · 12 pengepul aktif · Estimasi permintaan: 1.4 ton/bulan"
      },
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 51,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "26 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "30 pasar tradisional dalam radius 25 km · 13 pengepul aktif · Estimasi permintaan: 3.5 ton/bulan"
      }
    ],
    "local": "Pak Marto (petani senior 28 tahun): \"Warga sini percaya kalau pohon randu mulai berbunga lebat, artinya hujan deras akan turun dalam 3-4 hari. Belum pernah salah selama saya tani di sini.\""
  },
  "semanu": {
    "kecamatan": "Semanu",
    "kabupaten": "Gunungkidul",
    "provinsi": "DI Yogyakarta",
    "crops": [
      {
        "name": "Singkong",
        "icon": "🍠",
        "score": 81,
        "color": "var(--green)",
        "summary": "Cuaca cocok, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "34 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan kering, buat guludan, tanam stek batang 20cm."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Perawatan minimal, tahan kering, tidak perlu banyak pupuk."
          },
          {
            "w": "Panen",
            "t": "Panen umbi umur 8-10 bulan, estimasi 20-30 ton/ha."
          }
        ],
        "market": "Dekat 36 pasar induk kabupaten · 14 distributor tetap · Estimasi permintaan: 2.4 ton/bulan"
      },
      {
        "name": "Ubi Jalar",
        "icon": "🍠",
        "score": 61,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga cenderung turun, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "43 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat guludan tinggi 30cm, tanam stek batang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Perawatan ringan, balik batang tiap 3 minggu agar umbi tidak berakar liar."
          },
          {
            "w": "Panen",
            "t": "Panen umur 4-4.5 bulan, estimasi 15-25 ton/ha."
          }
        ],
        "market": "46 pasar tradisional dalam radius 25 km · 4 pengepul aktif · Estimasi permintaan: 0.6 ton/bulan"
      },
      {
        "name": "Kacang Tanah",
        "icon": "🥜",
        "score": 56,
        "color": "var(--gray)",
        "summary": "Cuaca cocok, harga stabil, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "38 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan, buat larikan jarak 40x15cm."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 1-2 biji per lubang, jaga kelembapan tanah."
          },
          {
            "w": "Panen",
            "t": "Panen umur 90-100 hari saat daun mulai menguning dan rontok."
          }
        ],
        "market": "Dekat 41 pasar induk kabupaten · 5 distributor tetap · Estimasi permintaan: 0.8 ton/bulan"
      }
    ],
    "local": "Bu Painem (petani senior 34 tahun): \"Kalau daun jati mulai rontok serentak, biasanya saat yang tepat untuk panen sebelum cuaca berubah. Sudah 25 tahun jadi patokan, jarang meleset.\""
  },
  "cepogo": {
    "kecamatan": "Cepogo",
    "kabupaten": "Boyolali",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Wortel",
        "icon": "🥕",
        "score": 92,
        "color": "var(--green)",
        "summary": "Cuaca sangat cocok, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Sangat Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "43 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Gemburkan tanah dalam-dalam, bebas batu, buat bedengan tinggi."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Sebar benih langsung, tipiskan setelah 3 minggu, siram rutin pagi-sore."
          },
          {
            "w": "Panen",
            "t": "Panen umur 70-90 hari, cabut saat umbi sudah besar dan berwarna cerah."
          }
        ],
        "market": "45 pasar tradisional dalam radius 20 km · 14 pengepul aktif · Estimasi permintaan: 1.3 ton/bulan"
      },
      {
        "name": "Cabai Merah",
        "icon": "🌶️",
        "score": 73,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "43 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Persiapan lahan, olah tanah, buat bedengan, beri pupuk dasar kompos."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 25 hari, jarak tanam 50x60cm, pasang mulsa plastik."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 75-90 hari, estimasi 8-12 ton/ha."
          }
        ],
        "market": "Dekat 42 pasar induk kabupaten · 6 distributor tetap · Estimasi permintaan: 3.4 ton/bulan"
      },
      {
        "name": "Bawang Daun",
        "icon": "🌱",
        "score": 52,
        "color": "var(--gray)",
        "summary": "Cuaca cocok, harga cenderung turun, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "20 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Siapkan bedengan gembur, campur kompos matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit anakan, jarak 20x20cm, siram rutin tiap hari."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari dengan cara dicabut bersama akar."
          }
        ],
        "market": "20 pasar & tengkulak di sekitar kecamatan · 6 rumah makan/UMKM pengguna · Estimasi permintaan: 2.9 ton/bulan"
      }
    ],
    "local": "Pak Giyono (petani senior 32 tahun): \"Orang tua dulu bilang, burung kutilang mulai bersarang rendah tandanya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Saya sudah buktikan sendiri 12 musim tanam.\""
  },
  "selo": {
    "kecamatan": "Selo",
    "kabupaten": "Boyolali",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Wortel",
        "icon": "🥕",
        "score": 88,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "15 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Gemburkan tanah dalam-dalam, bebas batu, buat bedengan tinggi."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Sebar benih langsung, tipiskan setelah 3 minggu, siram rutin pagi-sore."
          },
          {
            "w": "Panen",
            "t": "Panen umur 70-90 hari, cabut saat umbi sudah besar dan berwarna cerah."
          }
        ],
        "market": "18 pasar tradisional dalam radius 25 km · 8 pengepul aktif · Estimasi permintaan: 3.1 ton/bulan"
      },
      {
        "name": "Cabai Merah",
        "icon": "🌶️",
        "score": 72,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "31 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Persiapan lahan, olah tanah, buat bedengan, beri pupuk dasar kompos."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 25 hari, jarak tanam 50x60cm, pasang mulsa plastik."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 75-90 hari, estimasi 8-12 ton/ha."
          }
        ],
        "market": "Dekat 36 pasar induk kabupaten · 4 distributor tetap · Estimasi permintaan: 0.9 ton/bulan"
      },
      {
        "name": "Kubis",
        "icon": "🥬",
        "score": 50,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "45 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit di persemaian, siapkan lahan dengan pupuk kandang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 25 hari, jarak 50x50cm, kontrol ulat daun rutin."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-90 hari saat krop sudah padat dan keras."
          }
        ],
        "market": "43 pasar tradisional dalam radius 30 km · 9 pengepul aktif · Estimasi permintaan: 2.7 ton/bulan"
      }
    ],
    "local": "Bu Kasmirah (petani senior 45 tahun): \"Orang tua dulu bilang, pohon randu mulai berbunga lebat tandanya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Saya sudah buktikan sendiri 25 musim tanam.\""
  },
  "delanggu": {
    "kecamatan": "Delanggu",
    "kabupaten": "Klaten",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 90,
        "color": "var(--green)",
        "summary": "Cuaca kurang mendukung, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "44 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "Dekat 44 pasar induk kabupaten · 10 distributor tetap · Estimasi permintaan: 0.8 ton/bulan"
      },
      {
        "name": "Kedelai",
        "icon": "🫘",
        "score": 63,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "25 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan setelah panen padi (tumpang gilir), buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2 biji per lubang jarak 40x15cm."
          },
          {
            "w": "Panen",
            "t": "Panen umur 80-90 hari saat polong coklat kering merata."
          }
        ],
        "market": "Dekat 26 pasar induk kabupaten · 14 distributor tetap · Estimasi permintaan: 1.8 ton/bulan"
      },
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 48,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "19 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "22 pasar & tengkulak di sekitar kecamatan · 13 rumah makan/UMKM pengguna · Estimasi permintaan: 2.3 ton/bulan"
      }
    ],
    "local": "Pak Sutrisno (petani senior 50 tahun): \"Kalau capung terbang rendah berkelompok, biasanya waktu yang pas untuk mulai olah lahan. Sudah 12 tahun jadi patokan, jarang meleset.\""
  },
  "pracimantoro": {
    "kecamatan": "Pracimantoro",
    "kabupaten": "Wonogiri",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Kacang Hijau",
        "icon": "🌰",
        "score": 86,
        "color": "var(--green)",
        "summary": "Cuaca kurang mendukung, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "21 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan minimal tillage, buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2-3 biji per lubang, cocok tumpang sari dengan jagung."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-65 hari, polong dipetik bertahap saat coklat kering."
          }
        ],
        "market": "20 pasar & tengkulak di sekitar kecamatan · 8 rumah makan/UMKM pengguna · Estimasi permintaan: 2.1 ton/bulan"
      },
      {
        "name": "Kacang Tanah",
        "icon": "🥜",
        "score": 67,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "41 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan, buat larikan jarak 40x15cm."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 1-2 biji per lubang, jaga kelembapan tanah."
          },
          {
            "w": "Panen",
            "t": "Panen umur 90-100 hari saat daun mulai menguning dan rontok."
          }
        ],
        "market": "Dekat 42 pasar induk kabupaten · 7 distributor tetap · Estimasi permintaan: 1.0 ton/bulan"
      },
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 44,
        "color": "var(--gray)",
        "summary": "Cuaca cocok, harga stabil tinggi, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "34 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "37 pasar & tengkulak di sekitar kecamatan · 10 rumah makan/UMKM pengguna · Estimasi permintaan: 2.0 ton/bulan"
      }
    ],
    "local": "Bu Wagiyem (petani senior 38 tahun): \"burung kutilang mulai bersarang rendah itu tandanya musim kemarau tinggal 2 minggu lagi. Bapak saya dulu juga pakai patokan ini, sekarang saya turunkan ke anak.\""
  },
  "gemolong": {
    "kecamatan": "Gemolong",
    "kabupaten": "Sragen",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 80,
        "color": "var(--green)",
        "summary": "Cuaca sangat cocok, harga stabil tinggi, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Sangat Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "29 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "34 pasar & tengkulak di sekitar kecamatan · 11 rumah makan/UMKM pengguna · Estimasi permintaan: 2.4 ton/bulan"
      },
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 65,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "29 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "Dekat 33 pasar induk kabupaten · 8 distributor tetap · Estimasi permintaan: 2.8 ton/bulan"
      },
      {
        "name": "Kedelai",
        "icon": "🫘",
        "score": 49,
        "color": "var(--gray)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "30 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan setelah panen padi (tumpang gilir), buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2 biji per lubang jarak 40x15cm."
          },
          {
            "w": "Panen",
            "t": "Panen umur 80-90 hari saat polong coklat kering merata."
          }
        ],
        "market": "34 pasar & tengkulak di sekitar kecamatan · 8 rumah makan/UMKM pengguna · Estimasi permintaan: 1.3 ton/bulan"
      }
    ],
    "local": "Pak Rebo (petani senior 45 tahun): \"Warga sini percaya kalau pohon randu mulai berbunga lebat, artinya hujan deras akan turun dalam 3-4 hari. Belum pernah salah selama saya tani di sini.\""
  },
  "sawangan": {
    "kecamatan": "Sawangan",
    "kabupaten": "Magelang",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Wortel",
        "icon": "🥕",
        "score": 83,
        "color": "var(--green)",
        "summary": "Cuaca cocok, harga naik 10-20%, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "28 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Gemburkan tanah dalam-dalam, bebas batu, buat bedengan tinggi."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Sebar benih langsung, tipiskan setelah 3 minggu, siram rutin pagi-sore."
          },
          {
            "w": "Panen",
            "t": "Panen umur 70-90 hari, cabut saat umbi sudah besar dan berwarna cerah."
          }
        ],
        "market": "Dekat 32 pasar induk kabupaten · 4 distributor tetap · Estimasi permintaan: 1.2 ton/bulan"
      },
      {
        "name": "Cabai Merah",
        "icon": "🌶️",
        "score": 60,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "45 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Persiapan lahan, olah tanah, buat bedengan, beri pupuk dasar kompos."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 25 hari, jarak tanam 50x60cm, pasang mulsa plastik."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 75-90 hari, estimasi 8-12 ton/ha."
          }
        ],
        "market": "Dekat 48 pasar induk kabupaten · 4 distributor tetap · Estimasi permintaan: 3.3 ton/bulan"
      },
      {
        "name": "Bawang Daun",
        "icon": "🌱",
        "score": 59,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga cenderung turun, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "32 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Siapkan bedengan gembur, campur kompos matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit anakan, jarak 20x20cm, siram rutin tiap hari."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari dengan cara dicabut bersama akar."
          }
        ],
        "market": "Dekat 32 pasar induk kabupaten · 7 distributor tetap · Estimasi permintaan: 1.4 ton/bulan"
      }
    ],
    "local": "Bu Tumini (petani senior 55 tahun): \"Kalau kabut turun sampai pagi hari lebih dari 3 hari, biasanya waktu yang pas untuk mulai olah lahan. Sudah 30 tahun jadi patokan, jarang meleset.\""
  },
  "ngablak": {
    "kecamatan": "Ngablak",
    "kabupaten": "Magelang",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Bawang Daun",
        "icon": "🌱",
        "score": 78,
        "color": "var(--green)",
        "summary": "Cuaca kurang mendukung, harga stabil tinggi, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "32 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Siapkan bedengan gembur, campur kompos matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit anakan, jarak 20x20cm, siram rutin tiap hari."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari dengan cara dicabut bersama akar."
          }
        ],
        "market": "29 pasar & tengkulak di sekitar kecamatan · 14 rumah makan/UMKM pengguna · Estimasi permintaan: 1.8 ton/bulan"
      },
      {
        "name": "Cabai Merah",
        "icon": "🌶️",
        "score": 72,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "23 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Persiapan lahan, olah tanah, buat bedengan, beri pupuk dasar kompos."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 25 hari, jarak tanam 50x60cm, pasang mulsa plastik."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 75-90 hari, estimasi 8-12 ton/ha."
          }
        ],
        "market": "23 pasar & tengkulak di sekitar kecamatan · 9 rumah makan/UMKM pengguna · Estimasi permintaan: 1.6 ton/bulan"
      },
      {
        "name": "Wortel",
        "icon": "🥕",
        "score": 44,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "23 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Gemburkan tanah dalam-dalam, bebas batu, buat bedengan tinggi."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Sebar benih langsung, tipiskan setelah 3 minggu, siram rutin pagi-sore."
          },
          {
            "w": "Panen",
            "t": "Panen umur 70-90 hari, cabut saat umbi sudah besar dan berwarna cerah."
          }
        ],
        "market": "20 pasar & tengkulak di sekitar kecamatan · 9 rumah makan/UMKM pengguna · Estimasi permintaan: 1.3 ton/bulan"
      }
    ],
    "local": "Pak Suparjo (petani senior 32 tahun): \"Kalau burung kutilang mulai bersarang rendah, biasanya hujan deras akan turun dalam 3-4 hari. Sudah 12 tahun jadi patokan, jarang meleset.\""
  },
  "kledung": {
    "kecamatan": "Kledung",
    "kabupaten": "Temanggung",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Tembakau",
        "icon": "🍂",
        "score": 79,
        "color": "var(--green)",
        "summary": "Cuaca cocok, harga stabil tinggi, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "36 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit di bedengan naungan, siapkan lahan kering berdrainase baik."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 35-40 hari, jarak 90x50cm, kurangi air jelang panen."
          },
          {
            "w": "Panen",
            "t": "Panen daun bertahap dari bawah umur 60-90 hari, jemur/oven segera."
          }
        ],
        "market": "Dekat 36 pasar induk kabupaten · 8 distributor tetap · Estimasi permintaan: 2.8 ton/bulan"
      },
      {
        "name": "Kubis",
        "icon": "🥬",
        "score": 69,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "45 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit di persemaian, siapkan lahan dengan pupuk kandang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 25 hari, jarak 50x50cm, kontrol ulat daun rutin."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-90 hari saat krop sudah padat dan keras."
          }
        ],
        "market": "42 pasar tradisional dalam radius 25 km · 13 pengepul aktif · Estimasi permintaan: 2.6 ton/bulan"
      },
      {
        "name": "Cabai Merah",
        "icon": "🌶️",
        "score": 44,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "21 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Persiapan lahan, olah tanah, buat bedengan, beri pupuk dasar kompos."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 25 hari, jarak tanam 50x60cm, pasang mulsa plastik."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 75-90 hari, estimasi 8-12 ton/ha."
          }
        ],
        "market": "Dekat 21 pasar induk kabupaten · 8 distributor tetap · Estimasi permintaan: 3.1 ton/bulan"
      }
    ],
    "local": "Bu Rukiyah (petani senior 32 tahun): \"Kalau daun jati mulai rontok serentak, biasanya saat yang tepat untuk panen sebelum cuaca berubah. Sudah 20 tahun jadi patokan, jarang meleset.\""
  },
  "kejajar": {
    "kecamatan": "Kejajar",
    "kabupaten": "Wonosobo",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Bawang Daun",
        "icon": "🌱",
        "score": 85,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "41 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Siapkan bedengan gembur, campur kompos matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit anakan, jarak 20x20cm, siram rutin tiap hari."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari dengan cara dicabut bersama akar."
          }
        ],
        "market": "44 pasar tradisional dalam radius 25 km · 14 pengepul aktif · Estimasi permintaan: 3.2 ton/bulan"
      },
      {
        "name": "Kubis",
        "icon": "🥬",
        "score": 76,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "20 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit di persemaian, siapkan lahan dengan pupuk kandang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Pindah tanam umur 25 hari, jarak 50x50cm, kontrol ulat daun rutin."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-90 hari saat krop sudah padat dan keras."
          }
        ],
        "market": "Dekat 21 pasar induk kabupaten · 11 distributor tetap · Estimasi permintaan: 1.9 ton/bulan"
      },
      {
        "name": "Kentang",
        "icon": "🥔",
        "score": 49,
        "color": "var(--gray)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "42 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan dataran tinggi, buat bedengan, beri pupuk kandang dasar."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umbi bersertifikat, jarak 30x70cm, pemupukan NPK bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 90-110 hari saat daun mulai menguning, estimasi 15-20 ton/ha."
          }
        ],
        "market": "43 pasar tradisional dalam radius 30 km · 7 pengepul aktif · Estimasi permintaan: 2.8 ton/bulan"
      }
    ],
    "local": "Pak Wagimin (petani senior 50 tahun): \"Warga sini percaya kalau burung kutilang mulai bersarang rendah, artinya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Belum pernah salah selama saya tani di sini.\""
  },
  "sumbang": {
    "kecamatan": "Sumbang",
    "kabupaten": "Banyumas",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 92,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "23 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "Dekat 24 pasar induk kabupaten · 12 distributor tetap · Estimasi permintaan: 3.3 ton/bulan"
      },
      {
        "name": "Kedelai",
        "icon": "🫘",
        "score": 75,
        "color": "var(--amber)",
        "summary": "Cuaca cocok, harga stabil tinggi, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "28 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan setelah panen padi (tumpang gilir), buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2 biji per lubang jarak 40x15cm."
          },
          {
            "w": "Panen",
            "t": "Panen umur 80-90 hari saat polong coklat kering merata."
          }
        ],
        "market": "Dekat 28 pasar induk kabupaten · 14 distributor tetap · Estimasi permintaan: 2.7 ton/bulan"
      },
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 49,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "24 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "24 pasar & tengkulak di sekitar kecamatan · 14 rumah makan/UMKM pengguna · Estimasi permintaan: 2.3 ton/bulan"
      }
    ],
    "local": "Pak Ngatijo (petani senior 55 tahun): \"Warga sini percaya kalau kabut turun sampai pagi hari lebih dari 3 hari, artinya hama akan mulai muncul, waktunya semprot pencegahan. Belum pernah salah selama saya tani di sini.\""
  },
  "kroya": {
    "kecamatan": "Kroya",
    "kabupaten": "Cilacap",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 79,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "22 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "Dekat 22 pasar induk kabupaten · 5 distributor tetap · Estimasi permintaan: 2.8 ton/bulan"
      },
      {
        "name": "Cabai Rawit",
        "icon": "🌶️",
        "score": 75,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga stabil tinggi, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "21 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai bibit, siapkan bedengan dengan mulsa plastik."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umur 25-30 hari, jarak 40x50cm, kontrol lalat buah."
          },
          {
            "w": "Panen",
            "t": "Panen bertahap mulai umur 80 hari, bisa panen 15-20 kali."
          }
        ],
        "market": "26 pasar & tengkulak di sekitar kecamatan · 5 rumah makan/UMKM pengguna · Estimasi permintaan: 3.0 ton/bulan"
      },
      {
        "name": "Semangka",
        "icon": "🍉",
        "score": 51,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "20 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat guludan lebar, campur pupuk kandang banyak."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 12 hari, jarak 60x200cm, pasang ajir arah rambat."
          },
          {
            "w": "Panen",
            "t": "Panen umur 65-75 hari saat tangkai buah mulai mengering."
          }
        ],
        "market": "25 pasar tradisional dalam radius 20 km · 8 pengepul aktif · Estimasi permintaan: 0.7 ton/bulan"
      }
    ],
    "local": "Bu Sukesi (petani senior 28 tahun): \"Warga sini percaya kalau semut merah pindah sarang ke tempat tinggi, artinya hama akan mulai muncul, waktunya semprot pencegahan. Belum pernah salah selama saya tani di sini.\""
  },
  "karanganyar": {
    "kecamatan": "Karanganyar",
    "kabupaten": "Kebumen",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 80,
        "color": "var(--green)",
        "summary": "Cuaca kurang mendukung, harga cenderung turun, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "25 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "26 pasar tradisional dalam radius 30 km · 5 pengepul aktif · Estimasi permintaan: 3.0 ton/bulan"
      },
      {
        "name": "Kedelai",
        "icon": "🫘",
        "score": 61,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga cenderung turun, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "33 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan setelah panen padi (tumpang gilir), buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2 biji per lubang jarak 40x15cm."
          },
          {
            "w": "Panen",
            "t": "Panen umur 80-90 hari saat polong coklat kering merata."
          }
        ],
        "market": "32 pasar tradisional dalam radius 25 km · 5 pengepul aktif · Estimasi permintaan: 3.5 ton/bulan"
      },
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 49,
        "color": "var(--gray)",
        "summary": "Cuaca cocok, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "34 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "Dekat 37 pasar induk kabupaten · 11 distributor tetap · Estimasi permintaan: 1.5 ton/bulan"
      }
    ],
    "local": "Pak Kasdi (petani senior 50 tahun): \"Warga sini percaya kalau burung kutilang mulai bersarang rendah, artinya saat yang tepat untuk panen sebelum cuaca berubah. Belum pernah salah selama saya tani di sini.\""
  },
  "larangan": {
    "kecamatan": "Larangan",
    "kabupaten": "Brebes",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 80,
        "color": "var(--green)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "22 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "Dekat 20 pasar induk kabupaten · 4 distributor tetap · Estimasi permintaan: 1.8 ton/bulan"
      },
      {
        "name": "Semangka",
        "icon": "🍉",
        "score": 67,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga cenderung turun, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "16 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat guludan lebar, campur pupuk kandang banyak."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 12 hari, jarak 60x200cm, pasang ajir arah rambat."
          },
          {
            "w": "Panen",
            "t": "Panen umur 65-75 hari saat tangkai buah mulai mengering."
          }
        ],
        "market": "17 pasar & tengkulak di sekitar kecamatan · 5 rumah makan/UMKM pengguna · Estimasi permintaan: 2.6 ton/bulan"
      },
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 59,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga stabil tinggi, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil Tinggi",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "18 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "17 pasar tradisional dalam radius 25 km · 6 pengepul aktif · Estimasi permintaan: 0.8 ton/bulan"
      }
    ],
    "local": "Bu Painah (petani senior 34 tahun): \"Warga sini percaya kalau capung terbang rendah berkelompok, artinya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Belum pernah salah selama saya tani di sini.\""
  },
  "wirosari": {
    "kecamatan": "Wirosari",
    "kabupaten": "Grobogan",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Kedelai",
        "icon": "🫘",
        "score": 85,
        "color": "var(--green)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "32 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan setelah panen padi (tumpang gilir), buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2 biji per lubang jarak 40x15cm."
          },
          {
            "w": "Panen",
            "t": "Panen umur 80-90 hari saat polong coklat kering merata."
          }
        ],
        "market": "30 pasar & tengkulak di sekitar kecamatan · 10 rumah makan/UMKM pengguna · Estimasi permintaan: 2.7 ton/bulan"
      },
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 67,
        "color": "var(--amber)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "17 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "Dekat 14 pasar induk kabupaten · 13 distributor tetap · Estimasi permintaan: 0.7 ton/bulan"
      },
      {
        "name": "Jagung",
        "icon": "🌽",
        "score": 56,
        "color": "var(--gray)",
        "summary": "Cuaca cocok, harga cenderung turun, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Cenderung Turun",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "35 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan, berikan pupuk NPK dasar, buat alur tanam."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih jarak 75x25cm, 2 biji per lubang, pupuk susulan Urea."
          },
          {
            "w": "Panen",
            "t": "Panen saat rambut jagung coklat kering, estimasi 6-8 ton/ha pipil kering."
          }
        ],
        "market": "34 pasar & tengkulak di sekitar kecamatan · 14 rumah makan/UMKM pengguna · Estimasi permintaan: 3.0 ton/bulan"
      }
    ],
    "local": "Pak Sarno (petani senior 32 tahun): \"Orang tua dulu bilang, daun jati mulai rontok serentak tandanya sebaiknya tunda tanam dulu, tanah masih terlalu basah. Saya sudah buktikan sendiri 15 musim tanam.\""
  },
  "margorejo": {
    "kecamatan": "Margorejo",
    "kabupaten": "Pati",
    "provinsi": "Jawa Tengah",
    "crops": [
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 85,
        "color": "var(--green)",
        "summary": "Cuaca cocok, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "37 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "40 pasar & tengkulak di sekitar kecamatan · 11 rumah makan/UMKM pengguna · Estimasi permintaan: 0.9 ton/bulan"
      },
      {
        "name": "Kedelai",
        "icon": "🫘",
        "score": 72,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga stabil, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "39 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan ringan setelah panen padi (tumpang gilir), buat larikan."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam benih 2 biji per lubang jarak 40x15cm."
          },
          {
            "w": "Panen",
            "t": "Panen umur 80-90 hari saat polong coklat kering merata."
          }
        ],
        "market": "Dekat 36 pasar induk kabupaten · 10 distributor tetap · Estimasi permintaan: 0.8 ton/bulan"
      },
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 57,
        "color": "var(--gray)",
        "summary": "Cuaca kurang mendukung, harga stabil, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Kurang Mendukung",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "39 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "Dekat 43 pasar induk kabupaten · 7 distributor tetap · Estimasi permintaan: 1.4 ton/bulan"
      }
    ],
    "local": "Bu Suratmi (petani senior 34 tahun): \"Warga sini percaya kalau suara jangkrik terdengar lebih nyaring dari biasa, artinya hama akan mulai muncul, waktunya semprot pencegahan. Belum pernah salah selama saya tani di sini.\""
  },
  "default": {
    "kecamatan": "Daerah Anda",
    "kabupaten": "-",
    "provinsi": "-",
    "crops": [
      {
        "name": "Padi Sawah",
        "icon": "🌾",
        "score": 90,
        "color": "var(--green)",
        "summary": "Cuaca sangat cocok, harga naik 10-20%, risiko hama waspada.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Sangat Cocok",
            "cls": "risk-low"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Waspada",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "34 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Semai benih, siapkan sawah dengan penggenangan dan pelumpuran."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam bibit umur 21 hari, sistem jajar legowo 2:1, pemupukan bertahap."
          },
          {
            "w": "Panen",
            "t": "Panen umur 110-120 hari, estimasi 6-8 ton/ha GKP."
          }
        ],
        "market": "33 pasar tradisional dalam radius 25 km · 12 pengepul aktif · Estimasi permintaan: 0.6 ton/bulan"
      },
      {
        "name": "Singkong",
        "icon": "🍠",
        "score": 63,
        "color": "var(--amber)",
        "summary": "Cuaca cukup, harga naik 10-20%, risiko hama rendah.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Naik 10-20%",
            "cls": "risk-low"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Rendah",
            "cls": "risk-low"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "41 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Olah lahan kering, buat guludan, tanam stek batang 20cm."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Perawatan minimal, tahan kering, tidak perlu banyak pupuk."
          },
          {
            "w": "Panen",
            "t": "Panen umbi umur 8-10 bulan, estimasi 20-30 ton/ha."
          }
        ],
        "market": "39 pasar & tengkulak di sekitar kecamatan · 11 rumah makan/UMKM pengguna · Estimasi permintaan: 3.3 ton/bulan"
      },
      {
        "name": "Bawang Merah",
        "icon": "🧅",
        "score": 57,
        "color": "var(--gray)",
        "summary": "Cuaca cukup, harga stabil, risiko hama sedang.",
        "factors": [
          {
            "icon": "🌤️",
            "label": "Cuaca",
            "val": "Cukup",
            "cls": "risk-mid"
          },
          {
            "icon": "💰",
            "label": "Harga",
            "val": "Stabil",
            "cls": "risk-mid"
          },
          {
            "icon": "🐛",
            "label": "Hama",
            "val": "Sedang",
            "cls": "risk-mid"
          },
          {
            "icon": "🏪",
            "label": "Pasar",
            "val": "41 pasar",
            "cls": "risk-low"
          }
        ],
        "plan": [
          {
            "w": "Persiapan (Minggu 1-2)",
            "t": "Buat bedengan tinggi, drainase baik, campur pupuk kandang matang."
          },
          {
            "w": "Tanam & Perawatan",
            "t": "Tanam umbi bibit jarak 15x15cm, siram rutin, kontrol penyakit daun."
          },
          {
            "w": "Panen",
            "t": "Panen umur 60-70 hari saat 60-80% daun rebah."
          }
        ],
        "market": "41 pasar & tengkulak di sekitar kecamatan · 12 rumah makan/UMKM pengguna · Estimasi permintaan: 1.0 ton/bulan"
      }
    ],
    "local": "Data kearifan lokal untuk daerah spesifik ini belum tersedia — coba salah satu dari 25 kecamatan contoh (lihat daftar di README dataset)."
  }
};

export function getDummyRegion(kecamatanName) {
  const key = (kecamatanName || '').toLowerCase().trim();
  return DUMMY_REGIONS[key] || DUMMY_REGIONS['default'];
}
