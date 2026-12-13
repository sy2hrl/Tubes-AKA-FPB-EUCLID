<div align="center">

# Euclid

**Jadwal kontrol bersama pasien dengan FPB dan KPK, lalu bandingkan algoritma Euclid iteratif dan rekursif.**

Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027, Telkom University.

![PHP](https://img.shields.io/badge/PHP-8.4%2B-000000?style=flat-square&logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-13-000000?style=flat-square&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-19-000000?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-000000?style=flat-square&logo=vite&logoColor=white)
![Python](https://img.shields.io/badge/Python-fpb.py-000000?style=flat-square&logo=python&logoColor=white)

[Demo](#demo) ·
[Contoh](#contoh-kasus) ·
[Fitur](#fitur) ·
[Algoritma](#algoritma) ·
[Menjalankan](#menjalankan-aplikasi) ·
[Dataset](#dataset-dan-pengukuran) ·
[Anggota](#anggota-kelompok)

<br>

<img src="docs/media/demo-aplikasi.gif" alt="Demo aplikasi: mengubah interval dua pasien, beralih ke metode rekursif, lalu membandingkan waktu eksekusi" width="900">

</div>

## Demo

Interval pasien diubah dan hasil jadwal langsung diperbarui. Metode FPB dipilih iteratif atau rekursif, langkah modulo Euclid dapat dibuka, lalu halaman perbandingan menjalankan kedua metode dan menampilkan tabel serta grafik.

<div align="center">
<img src="docs/media/demo-beranda.gif" alt="Beranda: foto hero bergantian, lalu Bumi yang membesar mengikuti scroll sambil menjelaskan langkah Euclid dan garis waktu pertemuan" width="720">
</div>

Beranda menjelaskan ide dasarnya lewat scroll: dua interval kontrol, langkah `mod` Euclid, lalu garis waktu yang bertemu pada hari ke-24.

## Contoh kasus

Pasien A kontrol setiap 6 hari dan pasien B setiap 8 hari. Kapan keduanya bisa dijadwalkan bersama?

| Langkah | Perhitungan | Hasil |
| --- | --- | --- |
| 1 | `6 mod 8` | 6 |
| 2 | `8 mod 6` | 2 |
| 3 | `6 mod 2` | 0, berhenti |
| FPB | pembagi terakhir yang tidak nol | **2** |
| KPK | `6 / 2 * 8` | **24** |

Kontrol bersama jatuh setiap 24 hari. Dengan tanggal acuan 13 Desember 2026, pertemuan berikutnya adalah 6 Januari 2027, lalu 30 Januari dan 23 Februari 2027.

## Tampilan

<table>
<tr>
<td width="50%"><img src="laporan/screenshot/06-jadwal-kontrol-iteratif.png" alt="Halaman jadwal kontrol dengan metode iteratif"></td>
<td width="50%"><img src="laporan/screenshot/08-perbandingan-waktu-input-tabel-grafik.png" alt="Halaman perbandingan waktu dengan tabel dan grafik"></td>
</tr>
<tr>
<td align="center">Jadwal kontrol bersama</td>
<td align="center">Perbandingan waktu iteratif dan rekursif</td>
</tr>
</table>

Seluruh tangkapan layar (desktop dan HP) ada di [laporan/screenshot](laporan/screenshot/README.md).

## Fitur

| Syarat tugas | Letak dan perilaku |
| --- | --- |
| Antarmuka utama | Beranda dengan akses ke jadwal, pengujian, dan dataset |
| Pilihan iteratif atau rekursif | Halaman Jadwal kontrol, pilihan Algoritma FPB |
| Input ukuran | Halaman Perbandingan waktu, 2 sampai 12 ukuran N antara 1 dan 10.000 |
| Tabel perbandingan waktu | Median durasi kedua metode, kesesuaian hasil, dan rasio waktu |
| Grafik waktu | Grafik SVG dengan sumbu N linear atau logaritmik |

Fitur pendukung:

- Hasil jadwal dan pengukuran tampil langsung saat halaman dibuka, tanpa menekan tombol hitung.
- Tanggal kontrol bersama, tiga kunjungan mendatang, dan rincian langkah Euclid.
- Pencarian dan halaman pada dataset pasien.
- Ekspor hasil pengukuran sebagai CSV, JSON, dan SVG.
- Antarmuka responsif untuk HP.
- Beranda dengan hero empat foto yang bergantian otomatis (berhenti saat kursor di atas foto, tab tidak aktif, atau gerakan dikurangi) dan Bumi NASA Blue Marble yang membesar mengikuti scroll. Animasi berhenti saat scroll berjalan, bagian keluar layar, tab tersembunyi, atau sistem meminta gerakan dikurangi.

## Algoritma

Algoritma Euclid: `FPB(a, b) = FPB(b, a mod b)`, berhenti saat `b = 0`. KPK dihitung dengan `KPK(a, b) = a / FPB(a, b) * b`.

```python
def fpb_interatif(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def fpb_rekursif(a, b):
    if b == 0:
        return a
    return fpb_rekursif(b, a % b)
```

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
| `benchmark.py` | Benchmark Python kelompok yang menghasilkan `grafik_perbandingan.png`; jalankan dengan `python benchmark.py path/ke/healthcare_dataset.csv` |
| `aplikasi/` | Aplikasi Laravel dan React untuk studi kasus (bagian C) |
| `data/` | Sampel 100 baris Healthcare Dataset, catatan sumber, dan pemetaan interval |
| `laporan/` | Laporan akhir, laporan bagian C, analisis perbandingan, screenshot, kredit aset, dan hasil pengukuran |
| `docs/media/` | GIF demo yang dipakai pada README ini |

Laporan akhir tujuh bagian ada di [laporan/Laporan-Akhir.md](laporan/Laporan-Akhir.md) (juga dalam [PDF](laporan/Laporan-Akhir.pdf)). Bagian lainnya di folder `laporan/` adalah sumber penyusunnya: [Bagian-C-Studi-Kasus](laporan/Bagian-C-Studi-Kasus.md) dan [Analisis-Perbandingan](laporan/Analisis-Perbandingan.md).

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

## Dataset dan pengukuran

Dataset: [Healthcare Dataset (Kaggle)](https://www.kaggle.com/datasets/prasad22/healthcare-dataset). Sampel berisi 100 baris pertama dari salinan yang dirujuk proyek. Nama pasien dan kapitalisasinya mengikuti CSV sumber. Rincian sumber, commit salinan, dan pemetaan interval ada di [data/README.md](data/README.md).

Interval kontrol adalah asumsi simulasi, bukan kolom asli dataset ataupun rekomendasi medis. Tanggal acuan adalah awal siklus bersama yang ditentukan pengguna, bukan tanggal masuk atau keluar rumah sakit.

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

## Anggota kelompok

| NIM | Nama |
| --- | --- |
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## Laporan dan sumber visual

[Bagian C: deskripsi studi kasus dan kesimpulan](laporan/Bagian-C-Studi-Kasus.md) dilengkapi tabel, grafik, metode pengukuran, dan data mentah (tersedia juga dalam [PDF](laporan/Bagian-C-Studi-Kasus.pdf)). Berkas ini merupakan kontribusi bagian C untuk digabungkan ke laporan kelompok.

[Analisis perbandingan A, B, dan C](laporan/Analisis-Perbandingan.md) menyamakan (mengkalibrasi) hasil teori, benchmark Python, dan aplikasi PHP sebelum menarik kesimpulan (tersedia juga dalam [PDF](laporan/Analisis-Perbandingan.pdf)). Skrip pengecekan silangnya ada di [laporan/hasil-pengujian/kalibrasi.py](laporan/hasil-pengujian/kalibrasi.py).

Foto dan peta disimpan lokal. Pembuat, sumber, dan lisensinya dicatat di [Sumber Aset](laporan/Sumber-Aset.md).
