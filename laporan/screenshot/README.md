# Screenshot aplikasi untuk laporan

Seluruh gambar diambil dari aplikasi yang berjalan lokal di http://127.0.0.1:8000 menggunakan Playwright, pada 13 Desember 2026. Tampilan desktop berukuran 1440 x 900 piksel dan tampilan HP berukuran 390 x 844 piksel.

## Daftar gambar

| Berkas | Halaman | Yang diperlihatkan | Cocok untuk |
| --- | --- | --- | --- |
| `01-beranda-antarmuka-utama.png` | Beranda | Hero dengan foto bergantian, navigasi, dan tiga akses fitur | Fitur A: antarmuka utama |
| `02-beranda-bumi-interval-kontrol.png` | Beranda | Tahap pertama narasi: dua pasien dengan dua interval kontrol | Deskripsi studi kasus |
| `03-beranda-bumi-langkah-euclid.png` | Beranda | Langkah Euclid FPB(6, 8) = 2, catatan modulo, dan garis waktu 24 hari | Deskripsi algoritma dan contoh |
| `04-beranda-bumi-jadwal-bersama.png` | Beranda | Kesimpulan narasi: FPB 2 dan KPK 24, pertemuan setiap 24 hari | Contoh penyelesaian jadwal |
| `05-beranda-dataset-dan-perbandingan.png` | Beranda | Kartu akses ke dataset pasien dan perbandingan waktu | Fitur A: antarmuka utama |
| `06-jadwal-kontrol-iteratif.png` | Jadwal kontrol | Pasien P001 dan P002, interval 6 dan 8 hari, metode iteratif, hasil FPB, KPK, dan tiga kunjungan | Fitur B: pilihan iteratif atau rekursif |
| `07-jadwal-kontrol-rekursif-langkah-euclid.png` | Jadwal kontrol | Data yang sama dengan metode rekursif dan rincian operasi modulo | Fitur B: pilihan iteratif atau rekursif |
| `08-perbandingan-waktu-input-tabel-grafik.png` | Perbandingan waktu | Input ukuran N, tabel median waktu dan rasio, serta grafik waktu | Fitur C: input ukuran, D: tabel, E: grafik |
| `09-dataset-pasien.png` | Dataset pasien | Sampel 100 pasien dengan pencarian dan interval simulasi | Studi kasus dan data pasien |
| `10-hp-jadwal-kontrol.png` | Jadwal kontrol (HP) | Tata letak responsif pada layar 390 piksel | Implementasi aplikasi |
| `11-hp-beranda.png` | Beranda (HP) | Hero pada layar 390 piksel | Implementasi aplikasi |

## Catatan penggunaan

- Angka waktu pada `08-perbandingan-waktu-input-tabel-grafik.png` berasal dari satu eksekusi saat gambar diambil dan akan berbeda pada eksekusi lain. Tabel dan grafik di `Bagian-C-Studi-Kasus.md` memakai data yang direkam pada `hasil-pengujian/pengukuran.csv`. Jangan mencampur angka kedua sumber dalam satu tabel atau paragraf analisis. Pada ukuran N kecil, rasio rekursif terhadap iteratif dapat mendekati atau sedikit di bawah 1 (misalnya 0,97 pada satu eksekusi) karena derau pengukuran; jangan menyimpulkan satu metode lebih cepat dari satu baris tabel.
- Foto pada hero dan kartu hanya ilustrasi layanan kesehatan. Pembuat dan lisensinya tercatat di `../Sumber-Aset.md`.
- Nama pasien pada tabel dan formulir mengikuti kapitalisasi CSV sumber, termasuk huruf besar dan kecil yang tidak beraturan.
- Gambar beranda tahap Bumi (02 sampai 04) bergantung pada posisi scroll. Jika diambil ulang, gulir hingga tahap yang sesuai dan tunggu sekitar 5 detik agar baris langkah Euclid menyala seluruhnya.

## Mengambil ulang

```sh
cd aplikasi
php artisan serve --host=127.0.0.1 --port=8000
```

Buka alamat di atas pada jendela berukuran 1440 x 900 (desktop) atau 390 x 844 (HP), lalu ambil gambar halaman penuh untuk halaman Jadwal, Perbandingan, dan Dataset, serta gambar satu layar untuk Beranda.
