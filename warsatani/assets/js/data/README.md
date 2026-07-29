# Dataset Dummy — Rekomendasi Tanam WarsaTani

Dataset sementara (bukan data asli BMKG/BPS/Kemendag) untuk fitur analisa
di landing page, sebelum diganti sumber data sungguhan. Dipakai lewat
`dummy-regions.js` di folder yang sama.

## Cara pakai

```js
import { getDummyRegion } from './data/dummy-regions.js';

const region = getDummyRegion('Pakem'); // case-insensitive
console.log(region.crops); // array 3 rekomendasi komoditas, sudah diurutkan skor
```

Kalau nama kecamatan tidak ada di daftar, otomatis fallback ke key `"default"`.

## Daftar 25 Kecamatan yang Tersedia

### DI Yogyakarta

| Kecamatan | Kabupaten | Top Komoditas |
|---|---|---|
| Kretek | Bantul | Cabai Rawit |
| Pandak | Bantul | Padi Sawah |
| Sanden | Bantul | Cabai Rawit |
| Playen | Gunungkidul | Ubi Jalar |
| Semanu | Gunungkidul | Singkong |
| Kokap | Kulon Progo | Kakao |
| Temon | Kulon Progo | Kedelai |
| Cangkringan | Sleman | Cabai Merah |
| Pakem | Sleman | Bawang Daun |
| Turi | Sleman | Kentang |

### Jawa Tengah

| Kecamatan | Kabupaten | Top Komoditas |
|---|---|---|
| Sumbang | Banyumas | Jagung |
| Cepogo | Boyolali | Wortel |
| Selo | Boyolali | Wortel |
| Larangan | Brebes | Bawang Merah |
| Kroya | Cilacap | Padi Sawah |
| Wirosari | Grobogan | Kedelai |
| Karanganyar | Kebumen | Padi Sawah |
| Delanggu | Klaten | Jagung |
| Ngablak | Magelang | Bawang Daun |
| Sawangan | Magelang | Wortel |
| Margorejo | Pati | Bawang Merah |
| Gemolong | Sragen | Jagung |
| Kledung | Temanggung | Tembakau |
| Pracimantoro | Wonogiri | Kacang Hijau |
| Kejajar | Wonosobo | Bawang Daun |

## Batasan yang perlu diketahui

- **Ini data karangan/dummy**, bukan hasil analisa BMKG/BPS/Kemendag asli.
  Skor, harga, dan kutipan petani semua digenerate dengan pola acak (seeded,
  jadi hasilnya konsisten tiap kali file ini di-generate ulang), bukan fakta.
- Nama kecamatan & kabupaten itu nyata (real), tapi angka-angkanya karangan.
- Ketik nama kecamatan **di luar** 25 daftar ini akan selalu jatuh ke data
  `"default"` yang generik — bukan bug, itu memang fallback yang disengaja.
- Kalau nanti mau ganti ke data asli: struktur objeknya sudah dirancang mengikuti
  bentuk yang dipakai `runDemo()` di index.html, jadi tinggal ganti sumber
  data-nya (fetch API / query Supabase table baru), struktur konsumsi di
  frontend tidak perlu berubah banyak.
