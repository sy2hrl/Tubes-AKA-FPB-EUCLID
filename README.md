# FPB dan Algoritma Euclid: Iteratif vs Rekursif

Studi kasus: jadwal kontrol bersama pasien dengan siklus kunjungan berbeda.

Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027, Telkom University.

## Deskripsi

Setiap pasien punya siklus kunjungan (kontrol) yang berbeda. Proyek ini memakai FPB dan KPK dari siklus tersebut untuk menentukan jadwal kontrol bersama berikutnya, lalu membandingkan efisiensi algoritma Euclid versi iteratif dan rekursif.

Contoh: pasien A kontrol tiap 6 hari dan pasien B tiap 8 hari. FPB = 2, KPK = 24, sehingga kontrol bersama jatuh tiap 24 hari.

## Anggota kelompok

| NIM | Nama |
| --- | --- |
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## Algoritma

Algoritma Euclid: `FPB(a, b) = FPB(b, a mod b)`, berhenti saat `b = 0`. KPK dihitung dengan `KPK(a, b) = a / FPB(a, b) * b`.

| | Iteratif | Rekursif |
| --- | --- | --- |
| Cara kerja | Perulangan `while` | Fungsi memanggil dirinya sendiri |
| Kompleksitas waktu | O(log(min(a, b))) | O(log(min(a, b))) |
| Memori | O(1) | O(log(min(a, b))) |

Kode Python kelompok ada di `fpb.py` dan dijalankan dengan `python fpb.py`. Aplikasi pada folder `aplikasi/` memuat implementasi yang sama dalam PHP.

## Struktur repositori

| Lokasi | Isi |
| --- | --- |
| `fpb.py` | FPB iteratif, FPB rekursif, dan KPK dalam Python |
| `aplikasi/` | Aplikasi Laravel dan React untuk studi kasus (bagian C) |
| `data/` | Sampel 100 baris Healthcare Dataset, catatan sumber, dan pemetaan interval |
| `laporan/` | Laporan bagian C, kredit aset visual, dan contoh hasil pengukuran |

Bagian A (laporan algoritma) dan bagian B (pengukuran serta grafik terpisah) belum digabung ke repositori ini saat README ini ditulis. Aplikasi sudah memuat pengukuran waktu sendiri, dijelaskan pada bagian Dataset dan pengukuran.

## Menjalankan aplikasi

Prasyarat: PHP 8.4 atau lebih baru, Composer, dan Node.js yang memenuhi persyaratan Vite 8 (20.19 atau 22.12 ke atas).

```sh
cd aplikasi
composer install
cp .env.example .env
php artisan key:generate
npm ci
npm run build
php artisan serve --host=127.0.0.1 --port=8000
```

Buka http://127.0.0.1:8000. Aplikasi membaca CSV lokal, sehingga tidak memerlukan MySQL maupun migrasi database. Jika `.env` sudah ada, pertahankan file tersebut dan lewati perintah penyalinannya.

Untuk mengubah tampilan, jalankan `npm run dev` pada terminal kedua. Perintah ini membangun ulang aset saat berkas berubah; refresh browser setelah perubahan.

## Fitur wajib

| Syarat | Letak dan perilaku |
| --- | --- |
| Antarmuka utama | Beranda dengan akses jadwal, pengujian, dan dataset |
| Pilihan iteratif atau rekursif | Halaman Jadwal kontrol, pilihan Algoritma FPB |
| Input ukuran | Halaman Perbandingan waktu, 2 sampai 12 ukuran N antara 1 dan 10.000 |
| Tabel perbandingan waktu | Median durasi kedua metode, kesesuaian hasil, dan rasio waktu |
| Grafik waktu | Grafik SVG dengan sumbu N linear atau logaritmik |

Fitur pendukung: hasil jadwal dan pengukuran langsung tampil saat halaman dibuka, tanggal kontrol bersama, tiga kunjungan mendatang, langkah Euclid, pencarian dan halaman dataset, ekspor CSV, JSON, dan SVG, serta antarmuka responsif.

Beranda memiliki hero dengan empat foto yang bergantian otomatis (berhenti saat kursor di atas foto, tab tidak aktif, atau gerakan dikurangi), smart navbar, dan Bumi bertekstur NASA Blue Marble dengan zoom mengikuti scroll. Narasi GSAP menjelaskan interval kontrol, operasi Euclid, dan KPK untuk menentukan pertemuan berikutnya. Animasi berhenti saat scroll berjalan, ketika bagian tersebut keluar layar, tab tersembunyi, atau sistem mengaktifkan pengurangan gerakan.

## Contoh penggunaan

Pilih pasien P001 dan P002. Gunakan interval 6 dan 8 hari, serta tanggal acuan 13 Desember 2026. Kedua metode menghasilkan FPB 2 dan KPK 24. Kontrol bersama berikutnya jatuh pada 6 Januari 2027, disusul 30 Januari dan 23 Februari 2027.

Tanggal acuan adalah awal siklus bersama yang ditentukan pengguna, bukan tanggal masuk atau keluar rumah sakit. Interval kontrol adalah asumsi simulasi, bukan kolom asli dataset ataupun rekomendasi medis.

## Dataset dan pengukuran

Dataset: [Healthcare Dataset (Kaggle)](https://www.kaggle.com/datasets/prasad22/healthcare-dataset). Sampel berisi 100 baris pertama dari salinan yang dirujuk proyek. Nama pasien dan kapitalisasinya mengikuti CSV sumber. Rincian sumber, commit salinan, dan pemetaan interval ada di [data/README.md](data/README.md).

N berarti jumlah pasangan interval. Pasangan berasal dari interval pasien berurutan, lalu diulang deterministik setelah 100 pasangan. N besar tidak berarti jumlah pasien unik yang lebih banyak. Pengukuran memakai operand yang sama untuk kedua metode dan mengukur FPB di PHP, bukan waktu HTTP atau tampilan.

Hasil berasal dari `hrtime(true)`, satu warm-up per metode, urutan eksekusi bergantian, dan median beberapa pengulangan. Waktu kecil dinormalisasi dari batch. Pembacaan CSV, KPK, dan render tidak masuk rentang waktu yang diukur; loop pengukuran dan checksum tetap ikut terukur. Karena interval dibatasi 6 sampai 30 hari, total kerja tumbuh sebagai O(N log M) dengan M paling besar 30, jadi grafik terutama menunjukkan pertumbuhan terhadap jumlah pasangan, bukan kurva logaritmik Euclid itu sendiri. Waktu berubah antarpengujian mengikuti beban mesin.

## Pengujian

```sh
cd aplikasi
composer test
npm run build
composer validate --strict
php scripts/ukur-waktu.php
```

Pengujian mencakup pembanding pencarian pembagi independen, kasus nol dan bilangan Fibonacci, validasi API, kalender tahun kabisat, serta pengukuran hingga 10.000 pasangan. Skrip CLI menyimpan hasil pengukuran baru ke `aplikasi/storage/app/benchmark/` tanpa menimpa contoh hasil pada laporan.

## Laporan dan sumber visual

[Bagian C: deskripsi studi kasus dan kesimpulan](laporan/Bagian-C-Studi-Kasus.md) dilengkapi tabel, grafik, metode pengukuran, dan data mentah. Berkas ini merupakan kontribusi bagian C untuk digabungkan ke laporan kelompok.

Foto dan peta disimpan lokal. Pembuat, sumber, dan lisensinya dicatat di [Sumber Aset](laporan/Sumber-Aset.md).
