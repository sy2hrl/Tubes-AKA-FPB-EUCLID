# Perbandingan Algoritma Euclid Iteratif dan Rekursif pada Penjadwalan Kontrol Bersama Pasien

Tugas Besar Analisis Kompleksitas Algoritma — Semester Ganjil 2026/2027, Telkom University

Repositori: https://github.com/sy2hrl/Tubes-AKA-FPB-EUCLID

## 1. Judul

**Perbandingan Algoritma Euclid Iteratif dan Rekursif pada Penjadwalan Kontrol Bersama Pasien.**

Ringkasan singkat: kami membandingkan dua cara menghitung Faktor Persekutuan Terbesar (FPB) dengan algoritma Euclid, yaitu iteratif dan rekursif, lewat studi kasus jadwal kontrol dua pasien yang interval kunjungannya berbeda. FPB dipakai untuk menghitung Kelipatan Persekutuan Terkecil (KPK), yaitu selang hari saat kedua pasien kembali jatuh pada tanggal yang sama. Dari sisi teori, keduanya sama-sama O(log(min(a, b))). Dari sisi pengukuran di Python dan PHP, versi iteratif konsisten lebih cepat sekitar 1,4 sampai 1,7 kali, dan juga lebih hemat memori.

## 2. Anggota Kelompok

| NIM | Nama |
| --- | --- |
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## 3. Deskripsi Studi Kasus

### 3.1 Masalah

Bayangkan dua pasien yang punya jadwal kontrol rutin dengan interval berbeda. Pasien pertama kontrol tiap 6 hari, pasien kedua tiap 8 hari, dan keduanya mulai dari tanggal yang sama. Petugas perlu tahu kapan jadwal mereka bertemu lagi di hari yang sama. Kalau dihitung manual, pasien pertama datang di hari ke-6, 12, 18, 24, sedangkan pasien kedua di hari ke-8, 16, 24. Jadi mereka pertama kali bertemu di hari ke-24.

Cara manual itu gampang untuk dua angka kecil, tapi tidak enak kalau angkanya besar atau datanya banyak. Karena itu kami memodelkannya dengan KPK:

**KPK(a, b) = (a / FPB(a, b)) × b**, untuk a dan b bilangan bulat positif.

Hasil FPB bukan jarak ke kontrol bersama. FPB hanya dipakai sebagai pembagi di rumus KPK, sedangkan KPK-lah yang menjadi periode pertemuan kedua siklus. Model ini hanya berlaku untuk dua pasien yang mulai dari tanggal acuan yang sama. Kalau awal siklusnya beda, persoalannya berubah menjadi masalah kongruensi, dan itu di luar cakupan aplikasi kami.

Studi kasus ini dipilih karena masukannya berupa angka yang jelas, hasilnya gampang dicek manual, dan ada dua versi Euclid yang menyelesaikan soal yang persis sama, jadi perbandingannya adil. Aplikasi ini murni simulasi akademik. Kondisi medis pasien tidak dipakai untuk menentukan interval kontrol sungguhan.

### 3.2 Data dan asumsi

Sumber datanya Healthcare Dataset buatan Prasad Patil di Kaggle. Sampel di aplikasi kami ambil dari 100 baris pertama salinan CSV di repositori Marvan-IT/Healthcare-Data-Analysis, commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`, diakses pada 13 Desember 2026. Dataset ini sintetis, dan foto di aplikasi hanya ilustrasi, bukan foto orang yang ada di CSV.

Nama, usia, jenis kelamin, dan kondisi kami pertahankan apa adanya dari sampel, termasuk kapitalisasi nama yang acak (memang begitu dari sumbernya). Yang kami tambahkan hanya ID P001 sampai P100 dan interval kontrol. Dataset aslinya tidak punya kolom interval kontrol, jadi interval di aplikasi adalah asumsi simulasi dan bukan jadwal medis dari Kaggle.

Interval dibagikan menurut urutan baris dengan daftar berulang **[6, 8, 10, 12, 14, 15, 18, 21, 24, 28, 30]** hari. Pasien ke-i memakai nilai di indeks `(i - 1) mod 11`. Di formulir, interval bisa diubah ke 1 sampai 365 hari.

| ID aplikasi | Nama sesuai sumber | Usia | Kondisi sumber | Interval simulasi |
| --- | --- | ---: | --- | ---: |
| P001 | Bobby JacksOn | 30 | Cancer | 6 hari |
| P002 | LesLie TErRy | 62 | Obesity | 8 hari |
| P003 | DaNnY sMitH | 76 | Obesity | 10 hari |

Ada dua cara dataset dipakai dalam proyek ini, dan penting dibedakan:

- **Aplikasi (bagian C)** memakai interval simulasi di atas. Untuk pengujian N pasangan, pasangan pertama memakai interval P001 dan P002, berikutnya P002 dan P003, sampai P100 dan P001, lalu diulang. Jadi 10.000 pasangan adalah beban uji yang diulang, bukan 10.000 pasien berbeda.
- **Benchmark Python (bagian B)** memakai dataset lengkap (55.500 baris) dan menjadikan lama rawat (selisih tanggal keluar dan masuk) sebagai siklus. Nilainya berkisar 1 sampai 30 hari dengan rata-rata 15,51 hari.

### 3.3 Aplikasi

Aplikasi dibuat dengan Laravel 13 (validasi, baca CSV, hitung jadwal, benchmark), React untuk antarmuka, dan Vite untuk membangun aset. Semua perhitungan yang dibandingkan berjalan di PHP pada sisi server. Datanya dibaca dari CSV lokal, jadi tidak perlu database ataupun koneksi ke Kaggle.

| Fitur wajib | Implementasi |
| --- | --- |
| Antarmuka utama | Beranda dengan akses ke jadwal kontrol, perbandingan waktu, dan dataset pasien |
| Pilihan iteratif/rekursif | Pilihan metode pada perhitungan FPB untuk jadwal bersama |
| Input ukuran | Daftar 2 sampai 12 ukuran N; tiap ukuran 1 sampai 10.000 pasangan dan tidak boleh kembar |
| Tabel perbandingan waktu | Median waktu iteratif dan rekursif dalam milidetik, rasio, dan pemeriksaan kesesuaian checksum |
| Grafik waktu | Dua seri waktu dengan label, sumbu linear atau logaritmik, dan unduhan SVG |

Halaman jadwal menampilkan FPB, KPK, tanggal pertemuan berikutnya, tiga kunjungan mendatang, dan urutan operasi modulo. Hasilnya langsung berubah begitu interval, pasien, tanggal, atau metode diganti, tanpa menekan tombol hitung. Halaman perbandingan menjalankan pengukuran otomatis saat pertama dibuka. Hasil benchmark bisa diekspor sebagai CSV, JSON, dan SVG. Tangkapan layarnya ada di Lampiran.

### 3.4 Contoh penyelesaian

Ambil P001 dan P002 dengan interval 6 dan 8 hari, tanggal acuan 13 Desember 2026. Euclid berjalan seperti ini:

1. 6 mod 8 = 6.
2. 8 mod 6 = 2.
3. 6 mod 2 = 0.
4. Berhenti di FPB(2, 0), hasilnya 2.

KPK = (6 / 2) × 8 = **24 hari**. Iteratif dan rekursif memberi hasil yang sama. Tiga kontrol bersama setelah tanggal acuan jatuh pada **6 Januari 2027**, **30 Januari 2027**, dan **23 Februari 2027**.

## 4. Deskripsi Algoritma

### 4.1 Ide dasar

FPB dua bilangan bulat adalah bilangan terbesar yang membagi habis keduanya. Algoritma Euclid memanfaatkan dua sifat:

- `FPB(a, 0) = a`.
- `FPB(a, b) = FPB(b, a mod b)` untuk `b > 0`.

Sifat kedua benar karena setiap pembagi persekutuan a dan b juga membagi `a - q·b = a mod b`, dan sebaliknya setiap pembagi persekutuan b dan `a mod b` juga membagi `a = q·b + (a mod b)`. Jadi kedua pasangan punya himpunan pembagi persekutuan yang sama, termasuk yang terbesar. Pasangan angkanya terus mengecil sampai salah satunya 0, dan saat itu jawabannya adalah angka yang tersisa.

### 4.2 Dua implementasi

Kode kelompok ada di `fpb.py`. Nama fungsi iteratif di kode terlanjur ditulis `fpb_interatif` (ada huruf "n" ekstra dibanding "iteratif"). Supaya tidak merusak impor di `benchmark.py`, nama itu tidak kami ubah, dan di laporan ini kami menyebutnya iteratif.

```python
def fpb_interatif(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def fpb_rekursif(a, b):
    if b == 0:
        return a
    return fpb_rekursif(b, a % b)

def kpk(a, b, fpb=fpb_interatif):
    return a // fpb(a, b) * b
```

Pada versi iteratif, satu perulangan `while` menukar pasangan angka sampai `b` menjadi 0. Pada versi rekursif, fungsi memanggil dirinya sendiri dengan pasangan `(b, a mod b)`, dan kasus dasarnya adalah `b == 0`. Untuk KPK, pembagian dilakukan lebih dulu (`a // fpb * b`) supaya angka antara tidak membesar tanpa perlu.

Contoh jejak FPB(48, 36): 48 mod 36 = 12, lalu 36 mod 12 = 0, sehingga hasilnya 12. Contoh studi kasus FPB(6, 8) ada di bagian 3.4. Kami juga membandingkan hasil kedua fungsi dengan `math.gcd` pada semua pasangan yang dipakai pengukuran, dan tidak ada yang berbeda.

### 4.3 Analisis kompleksitas

**Waktu.** Untuk `a ≥ b`, nilai `a mod b` selalu lebih kecil dari `a/2`: kalau `b ≤ a/2`, sisa baginya lebih kecil dari `b`, dan kalau `b > a/2`, sisanya `a - b < a/2`. Akibatnya, setiap dua langkah, operand terbesar paling tidak menyusut setengahnya. Jumlah langkah karena itu tidak lebih dari sekitar `2·log2(min(a, b))`, jadi waktunya **O(log(min(a, b)))**. Kasus terbaiknya O(1), yaitu saat `b` sudah membagi habis `a`. Kasus terburuknya adalah dua bilangan Fibonacci berurutan (teorema Lamé). Untuk bilangan yang masih muat di 64 bit, itu sekitar 90 langkah (kami cek: FPB(F92, F91) membutuhkan 90 langkah).

**Memori.** Versi iteratif hanya memakai dua variabel, jadi **O(1)**. Versi rekursif membuat satu bingkai (frame) di stack untuk setiap langkah, dan Python maupun PHP tidak mengoptimalkan rekursi ekor, sehingga kedalaman rekursinya sama dengan jumlah langkah: **O(log(min(a, b)))**.

**Untuk N pasangan.** Kalau ada N pasangan dengan operand paling besar M, totalnya **O(N log M)**.

| | Iteratif | Rekursif |
| --- | --- | --- |
| Cara kerja | Perulangan `while` | Fungsi memanggil dirinya sendiri |
| Waktu, satu pasangan | O(log(min(a, b))) | O(log(min(a, b))) |
| Memori tambahan | O(1) | O(log(min(a, b))) |
| Waktu, N pasangan | O(N log M) | O(N log M) |

Dengan kata lain, secara teori keduanya tidak berbeda di kelas waktu, dan perbedaannya baru terlihat di memori dan konstanta. Itulah yang kami uji lewat pengukuran.

## 5. Grafik Hasil Pengukuran

Ada dua pengukuran yang dikerjakan terpisah: benchmark Python (bagian B) dan benchmark pada aplikasi PHP (bagian C). Keduanya ditampilkan di bawah, dan perbandingannya dibahas di bagian 6.

### 5.1 Benchmark Python

Skrip `benchmark.py` mengambil pasangan lama rawat dari dataset lengkap (55.500 baris), lalu mengukur `fpb_interatif` dan `fpb_rekursif` untuk sembilan ukuran N antara 10 dan 10.000 pasangan. Pengukurannya satu kali per ukuran memakai `time.time()`.

![Grafik 1. Perbandingan running time FPB Euclid iteratif dan rekursif (benchmark Python)](../grafik_perbandingan.png)

*Grafik 1. Hasil benchmark Python dari grafik kelompok. Pada N = 10.000, iteratif sekitar 0,0018 detik dan rekursif sekitar 0,0025 detik (dibaca dari label grafik).*

Skrip yang sama kami jalankan ulang setelah memperbaiki pembacaan tanggal (lihat bagian 6.5). Hasilnya di mesin kami:

| N pasangan | Iteratif (detik) | Rekursif (detik) | Rekursif / iteratif |
| ---: | ---: | ---: | ---: |
| 10 | 0,000005 | 0,000005 | 1,00 |
| 50 | 0,000012 | 0,000022 | 1,83 |
| 100 | 0,000024 | 0,000043 | 1,79 |
| 500 | 0,000124 | 0,000202 | 1,63 |
| 1.000 | 0,000231 | 0,000404 | 1,75 |
| 2.000 | 0,000471 | 0,000791 | 1,68 |
| 5.000 | 0,001180 | 0,001979 | 1,68 |
| 7.500 | 0,001743 | 0,002974 | 1,71 |
| 10.000 | 0,002338 | 0,003971 | 1,70 |

Keluaran lengkapnya tersimpan di [benchmark-python-ulang.txt](hasil-pengujian/benchmark-python-ulang.txt). Untuk N = 10 sampai 50, angkanya hanya beberapa mikrodetik dan dibulatkan sampai enam desimal, sehingga rasionya kurang bisa dipercaya.

### 5.2 Benchmark aplikasi (PHP)

Aplikasi memakai `hrtime(true)`, satu kali pemanasan, tujuh pengulangan dengan urutan metode dibalik tiap pengulangan, lalu mengambil median. Untuk ukuran kecil, pekerjaan diulang sebanyak `ceil(5000 / N)` batch dan durasinya dibagi jumlah batch. Pembacaan CSV, persiapan data, HTTP, KPK, dan render tidak ikut terukur. Hasil di bawah direkam pada 13 Desember 2026 pukul 03:57:33 WIB dengan PHP 8.5.7 di Darwin x86_64.

| N pasangan | Iteratif (ms) | Rekursif (ms) | Rekursif / iteratif | Hasil FPB batch |
| ---: | ---: | ---: | ---: | --- |
| 1 | 0,000134 | 0,000208 | 1,56 | Sama |
| 10 | 0,001185 | 0,001872 | 1,58 | Sama |
| 100 | 0,012176 | 0,017845 | 1,47 | Sama |
| 1.000 | 0,115370 | 0,174856 | 1,52 | Sama |
| 5.000 | 0,593336 | 1,032648 | 1,74 | Sama |
| 10.000 | 1,317997 | 2,062048 | 1,56 | Sama |

![Grafik 2. Perbandingan waktu Euclid iteratif dan rekursif (aplikasi PHP)](hasil-pengujian/grafik-waktu.svg)

*Grafik 2. Median waktu eksekusi di aplikasi PHP dengan sumbu N linear.*

Data lengkapnya ada di [pengukuran.csv](hasil-pengujian/pengukuran.csv) dan [pengukuran.json](hasil-pengujian/pengukuran.json), termasuk ketujuh sampel waktu per metode, jumlah batch, checksum, dan metadata lingkungan.

## 6. Analisis Perbandingan (A + B + C)

### 6.1 Tiga sumber hasil

| Bagian | Isi | Bahasa | Bentuk hasil |
| --- | --- | --- | --- |
| A | Algoritma iteratif, rekursif, KPK, dan analisis kompleksitas (bagian 4) | Python | Teori O(log) dan kebutuhan memori |
| B | Benchmark pasangan lama rawat dari dataset lengkap (bagian 5.1) | Python | Grafik 1 dan tabel waktu |
| C | Aplikasi jadwal kontrol dan benchmark di dalamnya (bagian 3 dan 5.2) | PHP | Grafik 2 dan tabel waktu |

### 6.2 Kalibrasi: apa yang kami samakan

Waktu mentah dari B dan C tidak boleh dijejerkan begitu saja, jadi kami cek empat hal.

**Satuan dan definisi N.** B memakai detik, C memakai milidetik, dan keduanya mendefinisikan N sebagai jumlah pasangan angka. Satuannya tinggal disamakan.

**Asal pasangan angka.** B memakai lama rawat, C memakai interval simulasi. Kalau sebaran angkanya jauh berbeda, waktunya tidak sebanding. Ternyata lama rawat di 55.500 baris berkisar 1 sampai 30 hari (rata-rata 15,51), hampir sama dengan interval simulasi C (6 sampai 30 hari). Operand keduanya sama-sama kecil.

**Cara mengukur.** B mengukur sekali per ukuran dengan `time.time()` tanpa pemanasan dan median, sedangkan C memakai pemanasan, tujuh pengulangan, dan median. Untuk menyamakan, kami menjalankan metode C di Python (skrip [kalibrasi.py](hasil-pengujian/kalibrasi.py)) pada kedua sumber pasangan, dengan fungsi `fpb.py` yang sama. Dari situ didapat pembanding yang adil: bahasa sama, pengukuran sama, sumber pasangan berbeda.

**Kebenaran hasil.** Semua pasangan yang dipakai pada pengukuran Python (sampai 10.000 pasangan per sumber) menghasilkan FPB yang sama antara iteratif, rekursif, dan `math.gcd`. Di aplikasi, kebenaran dicek lewat unit test dengan pembanding independen.

### 6.3 Hasil setelah kalibrasi

Tabel ini membandingkan rasio waktu rekursif terhadap iteratif. Rasio dipakai karena tidak bergantung pada satuan maupun kecepatan mesin.

| N pasangan | PHP, aplikasi (C) | Python, pasangan lama rawat | Python, pasangan interval simulasi |
| ---: | ---: | ---: | ---: |
| 1 | 1,56 | 1,20 | 1,29 |
| 10 | 1,58 | 1,49 | 1,50 |
| 100 | 1,47 | 1,63 | 1,51 |
| 1.000 | 1,52 | 1,49 | 1,45 |
| 5.000 | 1,74 | 1,49 | 1,58 |
| 10.000 | 1,56 | 1,49 | 1,45 |

Sumber: [pengukuran.csv](hasil-pengujian/pengukuran.csv) untuk PHP dan [kalibrasi-python.csv](hasil-pengujian/kalibrasi-python.csv) untuk Python. Pada N = 1 di Python, rasionya paling rendah, kemungkinan karena waktunya hanya beberapa ratus nanodetik sehingga overhead pembacaan jam ikut besar pengaruhnya.

Hal yang terlihat dari tabel dan hasil sebelumnya:

1. **Sumber pasangan tidak banyak berpengaruh.** Kolom lama rawat dan interval simulasi hampir sama di Python (sekitar 1,45 sampai 1,63 untuk N dari 10 ke atas). Pilihan C memakai interval simulasi dan pilihan B memakai lama rawat tidak mengubah kesimpulan.
2. **Arahnya sama di dua bahasa.** PHP menghasilkan 1,47 sampai 1,74 dan Python 1,45 sampai 1,63 (N dari 10 ke atas). Rekursif konsisten lebih lambat, selisihnya sekitar satu setengah kali.
3. **Grafik B konsisten dengan pengecekan silang.** Grafik 1 menunjukkan rasio sekitar 1,4 pada N = 10.000, sedangkan menjalankan ulang `benchmark.py` memberi 1,70. Kami juga mengulang metode "sekali ukur" milik B delapan kali pada N yang sama, dan rasionya berkisar 1,41 sampai 1,67. Jadi perbedaan 1,4 dan 1,7 masih wajar sebagai gangguan pengukuran. Grafiknya tidak salah, hanya satu kali ukur tidak cukup untuk menentukan angka tepatnya.
4. **Pertumbuhan terhadap N hampir linear.** Biaya per pasangan hampir konstan saat N naik: di PHP sekitar 115 sampai 134 nanodetik untuk iteratif, dan di Python sekitar 155 sampai 170 nanodetik (pasangan lama rawat, N dari 10 ke atas). Itu cocok dengan O(N log M) dengan M dibatasi 30. Karena operand kecil, kurva ini mencerminkan jumlah pasangan, bukan kurva logaritmik dari Euclid itu sendiri.

Waktu mentah antar bahasa tidak kami adu sebagai klaim "PHP lebih cepat dari Python" atau sebaliknya. Implementasi dan runtime-nya berbeda, dan itu bukan tujuan perbandingan ini.

### 6.4 Kenapa iteratif lebih cepat padahal kompleksitasnya sama

Satu pasangan angka memerlukan jumlah langkah modulo yang sama di kedua versi, karena rumusnya sama. Bedanya hanya cara mengulang. Versi iteratif memakai satu perulangan dan menukar dua variabel. Versi rekursif membuat pemanggilan fungsi baru di setiap langkah, dan tiap pemanggilan membutuhkan alokasi bingkai di stack serta pengembalian nilai. Biaya tambahan ini konstan per langkah, jadi tidak mengubah O(log), tetapi cukup terukur sebagai selisih sekitar 1,5 kali. Soal kedalaman rekursi, pada skala bilangan 64 bit paling banyak sekitar 90 langkah, jauh di bawah batas rekursi bawaan Python (1.000), jadi rekursif aman dipakai pada skala ini.

### 6.5 Keterbatasan dan perbaikan

- **Pembacaan tanggal di `benchmark.py` kami perbaiki.** Versi awal hanya mengenali format `YYYY-MM-DD`, padahal salinan dataset yang dirujuk proyek ini (Marvan-IT) memakai `M/D/YYYY`. Skrip lama membaca 0 baris tanpa pesan kesalahan karena `except` kosong menelan semua kegagalan. Sekarang skrip menerima dua format tanggal, mengabaikan baris yang rusak hanya untuk kesalahan yang memang diharapkan, dan berhenti dengan pesan jelas kalau tidak ada baris yang terbaca. Skrip juga menerima lokasi CSV lewat argumen: `python benchmark.py path/ke/healthcare_dataset.csv`. File CSV lengkap tidak disertakan di repositori (di `data/` hanya ada sampel 100 baris), jadi harus diunduh sendiri dari tautan di referensi.
- **Operand kecil.** Semua pasangan bernilai 1 sampai 30. Kasus terburuk Euclid (bilangan Fibonacci besar) tidak diuji, sehingga kurva logaritmik terhadap besar operand belum terlihat di grafik. Pengujian itu bisa menjadi pengembangan lanjutan.
- **Satu mesin, tanpa interval kepercayaan.** Rasio berfluktuasi antar eksekusi, jadi satu angka rasio sebaiknya dibaca sebagai kisaran.
- **Dataset sintetis.** Data pasien dan interval hanya konteks simulasi, bukan rekomendasi medis.
- **Dua tafsir "siklus".** B menafsirkan siklus sebagai lama rawat, C sebagai interval kontrol simulasi. Keduanya valid untuk menguji algoritma, tetapi hanya C yang memodelkan jadwal kontrol.

### 6.6 Kesimpulan

1. **Kelas kompleksitas sama.** Iteratif dan rekursif sama-sama O(log(min(a, b))) per pasangan. Untuk N pasangan dengan operand terbatas, totalnya O(N log M).
2. **Iteratif lebih hemat.** Dari sisi memori, iteratif O(1) dan rekursif O(log(min(a, b))). Dari sisi waktu, iteratif lebih cepat sekitar 1,4 sampai 1,7 kali di PHP dan Python, dan temuan ini bertahan saat sumber pasangan diganti.
3. **Rekomendasi.** Untuk aplikasi nyata kami memilih iteratif karena lebih cepat dan memorinya tetap. Rekursif tetap bagus untuk menjelaskan ide algoritma karena bentuknya mengikuti rumus matematikanya langsung, dan pada skala ini kedalaman rekursinya aman.
4. **Studi kasus.** Interval 6 dan 8 hari menghasilkan FPB 2 dan KPK 24, sehingga kontrol bersama jatuh tiap 24 hari. Kedua metode memberi hasil yang sama pada semua pasangan yang diuji.
5. **Batas klaim.** Kesimpulan ini berlaku untuk implementasi dan lingkungan pengujian kami, dengan operand kecil. Hasilnya tidak dimaksudkan sebagai rekomendasi jadwal medis ataupun klaim kinerja seluruh sistem rumah sakit.

## 7. Referensi

1. Deskripsi Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027, dokumen tugas dari dosen.
2. Kelompok FPB. [Tubes-AKA-FPB-EUCLID](https://github.com/sy2hrl/Tubes-AKA-FPB-EUCLID): `fpb.py`, `benchmark.py`, `grafik_perbandingan.png`, dan aplikasi web.
3. Prasad Patil. [Healthcare Dataset](https://www.kaggle.com/datasets/prasad22/healthcare-dataset). Kaggle.
4. Marvan-IT. [Salinan healthcare_dataset.csv](https://github.com/Marvan-IT/Healthcare-Data-Analysis/blob/020b4a0f975ad08427ef36e0f9501e7eb72aaf74/data/healthcare_dataset.csv), commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`.
5. PHP. [hrtime](https://www.php.net/manual/en/function.hrtime.php), dokumentasi penghitung waktu resolusi tinggi.
6. Cormen, T. H., Leiserson, C. E., Rivest, R. L., dan Stein, C. *Introduction to Algorithms*. Bab 31.2, analisis waktu algoritma Euclid dan teorema Lamé.
7. Lamé, G. (1844). Note sur la limite du nombre des divisions dans la recherche du plus grand commun diviseur entre deux nombres entiers. *Comptes Rendus de l'Académie des Sciences*, 19, 867–870.

## Lampiran: Tangkapan layar aplikasi

Semua gambar diambil dari aplikasi yang berjalan lokal pada 13 Desember 2026.

![Gambar 1. Beranda aplikasi](screenshot/01-beranda-antarmuka-utama.png)

*Gambar 1. Beranda: akses ke jadwal kontrol, perbandingan waktu, dan dataset.*

![Gambar 2. Halaman jadwal kontrol dengan metode rekursif](screenshot/07-jadwal-kontrol-rekursif-langkah-euclid.png)

*Gambar 2. Jadwal kontrol P001 dan P002 (interval 6 dan 8 hari) dengan metode rekursif. FPB = 2, KPK = 24 hari, tiga kunjungan mendatang, dan langkah modulo Euclid.*

![Gambar 3. Halaman perbandingan waktu](screenshot/08-perbandingan-waktu-input-tabel-grafik.png)

*Gambar 3. Perbandingan waktu: input ukuran N, grafik, dan tabel. Angka di gambar ini berasal dari satu kali eksekusi saat tangkapan layar diambil, jadi tidak sama dengan tabel di bagian 5.2.*

![Gambar 4. Halaman dataset pasien](screenshot/09-dataset-pasien.png)

*Gambar 4. Dataset pasien: 100 sampel dengan pencarian dan interval simulasi.*
