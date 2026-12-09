# Latihan TKA SD

Kumpulan aplikasi latihan Tes Kemampuan Akademik (TKA) Kelas 6 SD, lengkap dengan kunci jawaban dan pembahasan. Bisa dibuka di HP, laptop, atau tablet lewat GitHub Pages.

## Latihan Harian
`sim/index.html?p=harian` · 30 soal per hari (10 MTK, 10 B. Indonesia, 10 B. Inggris), diambil dari semua paket `sim/data` dan bank Latihan Per Bagian. Soal tiap tanggal tetap dan tidak berulang sampai bank habis. Paket simulasi baru: tambahkan id-nya di `SUMBER` pada `sim/data/harian.js`.

## Daftar latihan
| Mapel | Latihan | Lokasi |
|---|---|---|
| Matematika | Latihan Per Bagian (10 topik, 160 soal, 4 level; termasuk 16 soal mean/median/modus data ganjil di `statistik.js`) | `matematika/latihan-per-bagian/` |
| Matematika | Simulasi Paket 2 (dari PDF prediksi) | `matematika/paket-2/` |
| Matematika | Simulasi Paket 3 & 4 (soal orisinal) | `sim/data/mtk-3.js`, `mtk-4.js` |
| Bahasa Indonesia | Latihan Per Bagian (8 topik termasuk Peribahasa, 145 soal, 4 level) | `bahasa-indonesia/latihan-per-bagian/` |
| Bahasa Indonesia | Simulasi Paket 1, 2 & 5 (teks & soal orisinal) | `sim/data/bi-1.js`, `bi-2.js`, `bi-5.js` |
| Bahasa Indonesia | Simulasi Paket 3 & 4 (adaptasi pola soal PDF TO DKI & Prediksi; teks ditulis ulang) | `sim/data/bi-3.js`, `bi-4.js` |
| Matematika | Simulasi Paket 5 & 6 (adaptasi Prediksi TKA Al Azhar 20 Cibubur) | `sim/data/mtk-5.js`, `mtk-6.js` |
| Bahasa Indonesia | Simulasi Paket 6, 7 & 8 (adaptasi Prediksi TKA Al Azhar 20 Cibubur) | `sim/data/bi-6.js`, `bi-7.js`, `bi-8.js` |
| Bahasa Inggris | Latihan per Unit Super Minds 6 (10 unit, 120 soal, 4 level) | `bahasa-inggris/latihan-per-bagian/` |
| Bahasa Inggris | Simulasi ASAS Semester 1 & 2 (Super Minds 6, 40 soal per paket) | `sim/data/en-1.js`, `en-2.js` |
| Matematika | Simulasi ASAS Semester 1 & 2 (40 soal per paket) | `sim/data/mtk-asas-1.js`, `mtk-asas-2.js` |
| Bahasa Indonesia | Simulasi ASAS Semester 1 & 2 (40 soal per paket) | `sim/data/bi-asas-1.js`, `bi-asas-2.js` |
| Pengayaan | IPA (80 soal) & Matematika (80 soal) · level TKA / SMP Favorit / Olimpiade | `pengayaan/ipa/`, `pengayaan/matematika/` |

## Menambah paket simulasi
Buat file baru di `sim/data/<id>.js` (contoh format: `mtk-3.js` atau `bi-1.js`), lalu tambahkan link `sim/index.html?p=<id>` di halaman depan `index.html`.

## Struktur
```
index.html              ← halaman depan (daftar semua latihan)
matematika/paket-2/     ← satu folder per paket
```
Tambah paket baru: buat folder `<mapel>/paket-N/index.html`, lalu tambahkan link-nya di `index.html` depan.

## Menambah soal latihan per bagian
Soal ada di `matematika/latihan-per-bagian/soal.js` (soal awal) dan `tambah.js` (sub-bagian, versi mudah, dan soal tambahan).
Soal baru cukup ditambahkan di **paling bawah** daftar `BARU.<topik>` di `tambah.js`, supaya soal yang sudah disimpan anak tidak bergeser.
