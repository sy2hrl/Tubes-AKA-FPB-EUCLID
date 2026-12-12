# FPB Euclid: jadwal kontrol bersama pasien

Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027.

Aplikasi Laravel dan React untuk menentukan jadwal kontrol bersama dua pasien melalui FPB/KPK, serta membandingkan waktu Euclid iteratif dan rekursif. Kode Python kelompok pada `fpb.py` tetap tersedia.

## Anggota kelompok

| NIM | Nama |
| --- | --- |
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## Menjalankan aplikasi

Gunakan PHP 8.4 atau lebih baru, Composer, serta Node.js yang memenuhi persyaratan Vite 8 (Node 20.19 atau Node 22.12 ke atas pada jalur yang didukung).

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
| Input ukuran | Halaman Perbandingan waktu, 2–12 ukuran N antara 1–10.000 |
| Tabel perbandingan waktu | Median durasi kedua metode, kesesuaian hasil, dan rasio waktu |
| Grafik waktu | Grafik SVG dengan pilihan sumbu N linear atau logaritmik |

Fitur pendukung: tanggal kontrol bersama, tiga kunjungan mendatang, langkah Euclid, pencarian dan halaman dataset, ekspor CSV/JSON/SVG, serta antarmuka responsif. Beranda memiliki hero dengan empat foto yang bergantian otomatis (crossfade dan zoom pelan, berhenti saat kursor di atas foto atau tab tidak aktif), smart navbar, smooth scrolling native, Bumi bertekstur NASA Blue Marble di tengah halaman dengan zoom mengikuti scroll dan latar orbit. Narasi GSAP menjelaskan interval kontrol, operasi Euclid saat zoom, serta KPK untuk menentukan pertemuan berikutnya. Rotasi berhenti ketika beranda tidak aktif, globe keluar layar, tab browser tersembunyi, atau sistem mengaktifkan pengurangan gerakan.

## Contoh penggunaan

Pilih pasien P001 dan P002. Gunakan interval 6 dan 8 hari, serta tanggal acuan 13 Desember 2026. Kedua metode menghasilkan FPB 2 dan KPK 24. Kontrol bersama berikutnya jatuh pada 6 Januari 2027.

Tanggal acuan adalah awal siklus bersama yang ditentukan pengguna, bukan tanggal masuk atau keluar rumah sakit. Interval kontrol adalah asumsi simulasi, bukan kolom asli dataset ataupun rekomendasi medis.

## Dataset dan pengukuran

Sampel berisi 100 baris pertama dari salinan [Healthcare Dataset](https://www.kaggle.com/datasets/prasad22/healthcare-dataset) yang dirujuk proyek. Nama pasien dan kapitalisasinya mengikuti CSV sumber. Rincian sumber, commit salinan, dan pemetaan interval ada di [data/README.md](data/README.md).

N berarti jumlah pasangan interval. Pasangan berasal dari interval pasien berurutan, lalu diulang deterministik setelah 100 pasangan. N besar tidak berarti jumlah pasien unik yang lebih banyak. Benchmark memakai operand yang sama untuk kedua metode dan mengukur FPB di PHP, bukan waktu HTTP atau tampilan.

Hasil berasal dari `hrtime(true)`, warm-up, urutan eksekusi bergantian, dan median beberapa pengulangan. Waktu kecil dinormalisasi dari batch. CSV, parsing dataset, KPK, dan render tidak masuk rentang waktu yang diukur; loop pengukuran dan checksum tetap ikut terukur.

## Struktur

```text
fpb.py
aplikasi/
  app/Services/
  app/Http/Controllers/
  resources/js/components/
  resources/css/
  routes/
  tests/
  scripts/ukur-waktu.php
data/
  healthcare_sample.csv
  sumber.json
laporan/
  Bagian-C-Studi-Kasus.md
  Sumber-Aset.md
  hasil-pengujian/
```

## Pengujian

```sh
cd aplikasi
composer test
npm run build
composer validate --strict
php scripts/ukur-waktu.php
```

Pengujian algoritma menggunakan pembanding pencarian pembagi independen, kasus nol dan Fibonacci, validasi API, kalender tahun kabisat, serta pengukuran hingga 10.000 pasangan. Skrip CLI menyimpan hasil pengukuran baru ke `aplikasi/storage/app/benchmark/` tanpa menimpa contoh hasil pada laporan.

## Laporan dan sumber visual

[Bagian C: deskripsi studi kasus dan kesimpulan](laporan/Bagian-C-Studi-Kasus.md) dilengkapi tabel, grafik, metode pengukuran, dan data mentah. Berkas ini merupakan kontribusi bagian C untuk digabungkan ke laporan kelompok.

Foto dan peta disimpan lokal. Kredit serta lisensinya dicatat di [Sumber Aset](laporan/Sumber-Aset.md).
