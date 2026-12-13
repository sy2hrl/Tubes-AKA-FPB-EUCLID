# Sampel Healthcare Dataset

`healthcare_sample.csv` berisi header dan 100 baris data pertama dari salinan Healthcare Dataset. Nilai kolom, termasuk nama dengan kapitalisasi tidak seragam, mengikuti CSV sumber. Pemisah baris dinormalisasi menjadi LF.

- Sumber asal: https://www.kaggle.com/datasets/prasad22/healthcare-dataset
- Pembuat dataset: Prasad Patil (`prasad22`).
- Salinan pengambilan: https://github.com/Marvan-IT/Healthcare-Data-Analysis/blob/020b4a0f975ad08427ef36e0f9501e7eb72aaf74/data/healthcare_dataset.csv
- Commit salinan: `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`.
- Tanggal akses: 13 Desember 2026, Asia/Jakarta.
- Baris CSV yang diambil: header dan baris 2–101.
- Dataset sintetis; foto aplikasi tidak menunjukkan identitas dalam CSV.

## Kolom yang dipakai

Aplikasi membaca Name, Age, Gender, Medical Condition, Date of Admission, dan Discharge Date. Data lain tetap tersimpan dalam sampel untuk menjaga keterlacakan baris asal. Usia dikonversi menjadi integer saat dikirim ke antarmuka. Label gender dan kondisi diterjemahkan di tampilan tanpa mengubah CSV.

ID P001–P100 ditambahkan berdasarkan urutan baris. Interval kontrol tidak terdapat di sumber. Aplikasi menambahkan interval simulasi dengan daftar `[6, 8, 10, 12, 14, 15, 18, 21, 24, 28, 30]` hari secara berulang. Untuk pasien ke-i, indeks daftar adalah `(i - 1) mod 11`. Kondisi pasien tidak digunakan untuk menentukan interval medis.

Tanggal acuan bersama adalah input tersendiri; tanggal masuk/keluar rumah sakit bukan otomatis awal siklus. Interval dapat diubah pada formulir, namun perubahan tersebut hanya berlaku pada perhitungan jadwal dan tidak mengubah CSV atau operand benchmark.

## Pasangan untuk benchmark

Pasangan memakai interval pasien berurutan: P001–P002, P002–P003, sampai P100–P001. Setelah itu urutan diulang. Dengan demikian, N menyatakan jumlah perhitungan pasangan, bukan jumlah pasien unik. Data disiapkan sebelum timer dijalankan.

## Dataset lengkap untuk benchmark Python

`benchmark.py` dan `laporan/hasil-pengujian/kalibrasi.py` membaca `healthcare_dataset.csv` lengkap (55.500 baris) dari salinan yang sama, bukan sampel 100 baris di folder ini. Berkas lengkap tidak disimpan di repositori. SHA-256 salinan yang dipakai untuk kalibrasi: `68d5c3c9cf7bc752fb6beb73d9990eb80284773935be08bf8d9e9eb760cf6d4f`. Salinan ini memakai format tanggal `M/D/YYYY`, dan kedua skrip menerima format itu maupun `YYYY-MM-DD`.
