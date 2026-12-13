# Analisis Perbandingan dan Kesimpulan (Bagian A + B + C)

Tugas Besar Analisis Kompleksitas Algoritma — Semester Ganjil 2026/2027

| NIM | Nama |
| --- | --- |
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## 1. Intinya dulu

Kami punya tiga sumber informasi tentang Euclid iteratif dan rekursif: teori kompleksitas dari bagian A, benchmark Python dari bagian B, dan aplikasi PHP dari bagian C. Sebelum disimpulkan, ketiganya kami samakan dulu (dikalibrasi) supaya tidak membandingkan hal yang tidak sebanding. Hasilnya:

- Secara teori, keduanya sama-sama **O(log(min(a, b)))** untuk satu pasangan. Bedanya ada di memori: iteratif O(1), rekursif O(log(min(a, b))) karena stack.
- Secara pengukuran, **iteratif lebih cepat di semua hasil**, sekitar **1,4 sampai 1,7 kali** lebih cepat dari rekursif. Arahnya sama di PHP (aplikasi) maupun Python (benchmark), dan sama untuk dua sumber pasangan angka yang berbeda.
- Jadi selisihnya soal konstanta (biaya memanggil fungsi), bukan soal kelas kompleksitas. Untuk N pasangan, waktu tumbuh kira-kira linear terhadap N, sesuai **O(N log M)** dengan M kecil.

## 2. Tiga sumber hasil

| Bagian | Apa yang dikerjakan | Bahasa | Bentuk hasil |
| --- | --- | --- | --- |
| A | Algoritma Euclid iteratif, rekursif, dan KPK (`fpb.py`), plus tabel kompleksitas di README | Python | Teori O(log) dan kebutuhan memori |
| B | Benchmark pada pasangan dari dataset (`benchmark.py`) | Python | Grafik waktu `grafik_perbandingan.png` |
| C | Aplikasi jadwal kontrol dan benchmark dalam aplikasi | PHP | Tabel dan grafik di laporan bagian C |

## 3. Kalibrasi: apa yang kami samakan

Waktu mentah dari tiga sumber itu tidak boleh dijejerkan begitu saja. Ada empat hal yang beda, dan tiap-tiapnya kami cek.

**Satuan dan definisi N.** B memakai detik, C memakai milidetik. Keduanya mendefinisikan N sebagai jumlah pasangan angka yang diproses. Jadi tinggal disamakan satuannya, dan itu tidak mengubah apa-apa.

**Asal pasangan angka.** B mengambil pasangan dari selisih tanggal keluar dan masuk di dataset (lama rawat), sedangkan C memakai interval kontrol simulasi 6 sampai 30 hari yang diulang. Kalau dua sumber ini punya sebaran angka yang jauh beda, hasil waktunya bisa tidak sebanding. Jadi kami cek dulu: pada 55.500 baris dataset, lama rawat berada di rentang **1 sampai 30 hari** dengan rata-rata **15,51** hari. Rentang itu hampir sama dengan interval simulasi C (6 sampai 30 hari), jadi operand kedua sumber sama-sama kecil dan setara.

**Cara mengukur.** B mengukur sekali per ukuran memakai `time.time()`, tanpa pemanasan dan tanpa median. C memakai `hrtime(true)`, satu kali pemanasan, tujuh pengulangan dengan urutan dibalik, lalu median. Untuk menyamakan, kami menjalankan metode C di Python (skrip [kalibrasi.py](hasil-pengujian/kalibrasi.py)) pada **kedua** sumber pasangan, memakai fungsi `fpb_interatif` dan `fpb_rekursif` yang sama dari `fpb.py`. Dari situ ada pembanding yang adil: bahasa yang sama (Python), pengukuran yang sama (median), dan sumber pasangan yang berbeda.

**Kebenaran hasil.** Semua pasangan yang dipakai pada pengukuran Python (sampai 10.000 pasangan per sumber) menghasilkan FPB yang sama antara iteratif, rekursif, dan `math.gcd`. Di aplikasi, kebenaran dicek lewat unit test dengan pembanding independen.

## 4. Hasil setelah kalibrasi

Tabel berikut membandingkan **rasio** waktu rekursif terhadap iteratif (rekursif dibagi iteratif). Rasio dipakai karena tidak bergantung pada satuan maupun kecepatan mesin.

| N pasangan | PHP, aplikasi (C) | Python, pasangan lama rawat | Python, pasangan interval simulasi |
| ---: | ---: | ---: | ---: |
| 1 | 1,56 | 1,20 | 1,29 |
| 10 | 1,58 | 1,49 | 1,50 |
| 100 | 1,47 | 1,63 | 1,51 |
| 1.000 | 1,52 | 1,49 | 1,45 |
| 5.000 | 1,74 | 1,49 | 1,58 |
| 10.000 | 1,56 | 1,49 | 1,45 |

Sumber: PHP dari [pengukuran.csv](hasil-pengujian/pengukuran.csv), Python dari [kalibrasi-python.csv](hasil-pengujian/kalibrasi-python.csv). Untuk Python, ukuran N = 1 punya rasio paling rendah kemungkinan karena waktunya hanya beberapa ratus nanodetik, sehingga overhead pembacaan jam ikut besar pengaruhnya.

Beberapa hal yang kelihatan dari tabel itu:

1. **Sumber pasangan tidak banyak berpengaruh.** Kolom lama rawat dan kolom interval simulasi hampir sama di Python (sekitar 1,45 sampai 1,63 untuk N dari 10 ke atas). Jadi pilihan C memakai interval simulasi, dan pilihan B memakai lama rawat, tidak mengubah kesimpulan.
2. **Arahnya sama di dua bahasa.** PHP menghasilkan 1,47 sampai 1,74 dan Python 1,45 sampai 1,63 (N dari 10 ke atas). Rekursif konsisten lebih lambat, dengan selisih sekitar satu setengah kali.
3. **Benchmark B lolos pengecekan silang.** Grafik B menunjukkan rasio sekitar 1,4 pada N = 10.000 (dari label 0,0018 detik dan 0,0025 detik). Kami mengukur ulang metode B (sekali ukur) sebanyak delapan kali pada N yang sama dan rasionya berkisar **1,41 sampai 1,67**. Jadi angka 1,4 itu masih di dalam rentang gangguan biasa. Grafik B tidak salah, hanya satu kali ukur yang tidak cukup untuk menentukan angka tepatnya.
4. **Pertumbuhan terhadap N hampir linear.** Biaya per pasangan hampir konstan saat N naik: di PHP sekitar 115 sampai 134 nanodetik untuk iteratif, dan di Python sekitar 155 sampai 170 nanodetik (pasangan lama rawat, N dari 10 ke atas). Itu cocok dengan **O(N log M)** dengan M dibatasi 30. Karena operand kecil, kurva ini mencerminkan banyaknya pasangan, bukan kurva logaritmik dari Euclid itu sendiri.

Waktu mentah antar bahasa tidak kami jejerkan sebagai klaim "PHP lebih cepat dari Python" atau sebaliknya. Implementasinya berbeda, runtime-nya berbeda, dan mesin ukurnya juga bisa berbeda.

## 5. Kenapa iteratif lebih cepat padahal kompleksitasnya sama

Satu pasangan angka memerlukan jumlah langkah modulo yang sama di kedua versi, karena rumusnya sama: `FPB(a, b) = FPB(b, a mod b)`. Bedanya hanya pada cara mengulang. Versi iteratif cukup memakai satu perulangan dan menukar dua variabel. Versi rekursif membuat pemanggilan fungsi baru di setiap langkah, dan tiap pemanggilan itu butuh alokasi bingkai (frame) di stack serta pengembalian nilai. Biaya tambahan ini konstan per langkah, jadi tidak mengubah O(log), tetapi cukup terukur sebagai selisih sekitar 1,5 kali.

Soal kedalaman rekursi, kasus terburuk Euclid adalah dua bilangan Fibonacci berurutan (teorema Lamé), dengan jumlah langkah sekitar logaritma basis rasio emas dari bilangan yang lebih kecil. Untuk bilangan sampai 64 bit, itu sekitar 90 langkah, jauh di bawah batas rekursi bawaan Python (1.000), jadi rekursif aman dipakai pada skala ini.

## 6. Kesimpulan

1. **Kelas kompleksitas sama.** Iteratif dan rekursif sama-sama O(log(min(a, b))) per pasangan. Untuk N pasangan dengan operand dibatasi, totalnya O(N log M).
2. **Iteratif lebih hemat.** Dari sisi memori, iteratif O(1) sedangkan rekursif O(log(min(a, b))). Dari sisi waktu, iteratif lebih cepat sekitar 1,4 sampai 1,7 kali di PHP dan Python, dan temuan ini bertahan saat sumber pasangan diganti.
3. **Rekomendasi.** Untuk aplikasi nyata, kami memilih iteratif karena lebih cepat dan memorinya tetap. Rekursif tetap bagus untuk menjelaskan ide algoritma karena bentuknya mengikuti rumus matematikanya langsung, dan pada skala ini kedalaman rekursinya aman.
4. **Aplikasi studi kasus.** Contoh interval 6 dan 8 hari menghasilkan FPB 2 dan KPK 24, dan kedua metode memberi hasil yang sama pada semua pasangan yang diuji.

## 7. Keterbatasan dan catatan untuk kelompok

- **`benchmark.py` hanya bisa membaca CSV dengan format tanggal `YYYY-MM-DD`.** Salinan dataset yang dirujuk proyek ini (Marvan-IT, commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`) memakai format `M/D/YYYY`. Saat kami mencobanya, `benchmark.py` membaca **0 baris** tanpa pesan kesalahan karena ada `except` yang melewati semua baris yang gagal diurai. Jadi untuk mereproduksi hasil B, perlu CSV dengan format tanggal ISO (misalnya versi asli di Kaggle) atau format tanggal pada skrip disesuaikan. Selain itu, file `healthcare_dataset.csv` lengkap tidak disertakan di repositori (hanya 100 baris di `data/`).
- **Operand kecil.** Semua pasangan bernilai 1 sampai 30. Kasus terburuk Euclid (Fibonacci besar) tidak diuji, jadi kurva logaritmik terhadap besar operand belum terlihat di grafik.
- **Satu mesin.** Semua pengukuran berasal dari satu komputer tanpa interval kepercayaan. Rasio berfluktuasi antar eksekusi (misalnya 1,41 sampai 1,67 pada pengukuran sekali ukur), sehingga satu angka rasio sebaiknya dibaca sebagai kisaran.
- **Dataset sintetis.** Data pasien dan interval hanya konteks simulasi, bukan rekomendasi medis.

## Referensi

1. Deskripsi Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027, dokumen tugas dari dosen.
2. Kelompok FPB. [Tubes-AKA-FPB-EUCLID](https://github.com/sy2hrl/Tubes-AKA-FPB-EUCLID): `fpb.py`, `benchmark.py`, `grafik_perbandingan.png`, dan aplikasi web.
3. Prasad Patil. [Healthcare Dataset](https://www.kaggle.com/datasets/prasad22/healthcare-dataset). Kaggle.
4. Marvan-IT. [Salinan healthcare_dataset.csv](https://github.com/Marvan-IT/Healthcare-Data-Analysis/blob/020b4a0f975ad08427ef36e0f9501e7eb72aaf74/data/healthcare_dataset.csv), commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`.
5. Laporan bagian C: [Bagian-C-Studi-Kasus.md](Bagian-C-Studi-Kasus.md).
