# Bagian C — Aplikasi dan Studi Kasus

## Penjadwalan Kontrol Bersama Pasien dengan Algoritma Euclid Iteratif dan Rekursif

Tugas Besar Analisis Kompleksitas Algoritma — Semester Ganjil 2026/2027

| NIM | Nama |
| --- | --- |
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## 1. Deskripsi studi kasus

Bayangkan dua pasien yang punya jadwal kontrol rutin dengan interval berbeda. Pasien pertama kontrol tiap 6 hari, pasien kedua tiap 8 hari, dan keduanya mulai dari tanggal yang sama. Petugas jadi perlu tahu kapan jadwal mereka bertemu lagi di hari yang sama. Kalau dihitung manual, pasien pertama datang di hari ke-6, 12, 18, 24, sedangkan pasien kedua di hari ke-8, 16, 24. Jadi mereka pertama kali bertemu di hari ke-24.

Cara manual itu masih gampang untuk dua angka kecil, tapi tidak enak kalau angkanya besar atau datanya banyak. Karena itu kami memodelkannya dengan Kelipatan Persekutuan Terkecil (KPK). Nah, KPK sendiri butuh Faktor Persekutuan Terbesar (FPB), dan FPB inilah yang dihitung dengan algoritma Euclid:

**KPK(a, b) = (a / FPB(a, b)) × b**, untuk a dan b bilangan bulat positif.

Perlu diingat bahwa hasil FPB bukan jarak ke kontrol bersama. FPB hanya dipakai sebagai pembagi di rumus KPK, sedangkan KPK-lah yang menjadi periode pertemuan kedua siklus. Model ini juga hanya berlaku untuk dua pasien yang mulai dari tanggal acuan yang sama. Kalau awal siklusnya beda, ceritanya jadi masalah kongruensi, dan itu di luar cakupan aplikasi kami.

Kami memilih studi kasus ini karena masukannya jelas berupa angka, hasilnya gampang dicek manual, dan ada dua versi Euclid (iteratif dan rekursif) yang menyelesaikan soal yang persis sama, jadi perbandingannya adil. Aplikasi ini murni simulasi akademik. Kondisi medis pasien tidak dipakai untuk menentukan interval kontrol sungguhan.

## 2. Data dan asumsi simulasi

Sumber datanya Healthcare Dataset buatan Prasad Patil di Kaggle, sesuai rujukan di repositori kelompok. Sampel lokalnya kami ambil dari 100 baris pertama salinan CSV di repositori Marvan-IT/Healthcare-Data-Analysis, commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`, diakses pada 13 Desember 2026 waktu Indonesia. Dataset ini sintetis, dan foto-foto di aplikasi hanya ilustrasi terpisah, bukan foto orang yang ada di CSV.

Nama, usia, jenis kelamin, dan kondisi kami pertahankan apa adanya dari sampel, termasuk kapitalisasi nama yang acak-acakan (itu memang dari sumbernya). Yang kami tambahkan hanya ID P001 sampai P100 dan interval kontrol. Dataset aslinya tidak punya kolom interval kontrol, jadi interval di aplikasi ini murni asumsi simulasi dan jangan dianggap sebagai jadwal medis dari Kaggle.

Interval dibagikan menurut urutan baris, memakai daftar berulang **[6, 8, 10, 12, 14, 15, 18, 21, 24, 28, 30]** hari. Pasien ke-i memakai nilai di indeks `(i - 1) mod 11`. Di formulir, interval ini bisa diubah ke 1 sampai 365 hari kalau mau mencoba skenario lain.

| ID aplikasi | Nama sesuai sumber | Usia | Kondisi sumber | Interval simulasi |
| --- | --- | ---: | --- | ---: |
| P001 | Bobby JacksOn | 30 | Cancer | 6 hari |
| P002 | LesLie TErRy | 62 | Obesity | 8 hari |
| P003 | DaNnY sMitH | 76 | Obesity | 10 hari |

Tanggal acuan bersama diisi sendiri oleh pengguna. Tanggal masuk dan keluar rumah sakit di CSV tidak otomatis dipakai sebagai awal siklus. Untuk pengujian N pasangan, pasangan pertama memakai interval P001 dan P002, pasangan berikutnya P002 dan P003, terus sampai P100 dan P001. Urutan itu diulang kalau N lebih dari 100, jadi 10.000 pasangan artinya beban uji yang diulang-ulang, bukan 10.000 pasien yang berbeda.

## 3. Implementasi aplikasi

Aplikasi dibuat dengan Laravel 13 untuk validasi, baca CSV, hitung jadwal, dan benchmark. Antarmukanya memakai React, dan Vite dipakai untuk membangun asetnya. Semua perhitungan yang dibandingkan berjalan di PHP pada sisi server. Datanya dibaca dari CSV lokal, jadi saat demo tidak perlu database ataupun koneksi ke Kaggle.

| Fitur wajib | Implementasi |
| --- | --- |
| Antarmuka utama | Beranda dengan akses ke jadwal kontrol, perbandingan waktu, dan dataset pasien |
| Pilihan iteratif/rekursif | Pilihan metode pada perhitungan FPB untuk jadwal bersama |
| Input ukuran | Daftar 2 sampai 12 ukuran N; tiap ukuran 1 sampai 10.000 pasangan dan tidak boleh kembar |
| Tabel perbandingan waktu | Median waktu iteratif dan rekursif dalam milidetik, rasio, dan pemeriksaan kesesuaian checksum |
| Grafik waktu | Dua seri waktu dengan label, sumbu linear atau logaritmik, dan unduhan SVG |

Halaman jadwal menampilkan FPB, KPK, tanggal pertemuan berikutnya, tiga kunjungan mendatang, dan urutan operasi modulo. Hasilnya langsung ikut berubah begitu interval, pasien, tanggal, atau metode diganti, jadi tidak perlu menekan tombol hitung dulu. Begitu juga halaman perbandingan, yang menjalankan pengukuran otomatis saat pertama kali dibuka. Halaman dataset punya pencarian dan pagination. Hasil benchmark bisa diekspor: CSV untuk tabel, JSON untuk sampel mentah beserta metadata, dan SVG untuk grafik.

Kode Python kelompok tetap ada di `fpb.py`. Versi PHP kami tambahkan khusus untuk aplikasi web, tanpa mengubah fungsi Python yang sudah ada. Di beranda ada foto yang bergantian otomatis dan Bumi 3D bertekstur NASA Blue Marble yang membesar saat di-scroll, sambil menjelaskan langkah FPB dan KPK. Tangkapan layar halaman-halamannya ada di Lampiran (Gambar 1 sampai 4).

## 4. Contoh penyelesaian jadwal

Ambil P001 dan P002 dengan interval 6 dan 8 hari, tanggal acuan 13 Desember 2026. Euclid berjalan seperti ini:

1. 6 mod 8 = 6.
2. 8 mod 6 = 2.
3. 6 mod 2 = 0.
4. Berhenti di FPB(2, 0), hasilnya 2.

KPK = (6 / 2) × 8 = **24 hari**. Iteratif dan rekursif memberi hasil yang sama. Tiga kontrol bersama setelah tanggal acuan jatuh pada **6 Januari 2027**, **30 Januari 2027**, dan **23 Februari 2027**.

## 5. Metode pengukuran

Ukuran masukan N kami definisikan sebagai jumlah pasangan interval, dengan nilai operand tetap di rentang 6 sampai 30 hari. Ukuran yang diuji: 1, 10, 100, 1.000, 5.000, dan 10.000 pasangan. Untuk tiap ukuran, array pasangan disiapkan dulu sebelum timer jalan, lalu dipakai ulang untuk kedua metode supaya masukannya benar-benar sama.

Waktu diukur dengan penghitung monotonik `hrtime(true)`. Tiap metode dijalankan sekali sebagai pemanasan (warm-up) di setiap ukuran, lalu diulang tujuh kali dengan urutan metode dibalik di pengulangan berikutnya, supaya urutan eksekusi tidak memihak salah satu metode. Angka yang dilaporkan adalah median, bukan hasil satu kali ukur.

Untuk ukuran kecil, satu pengukuran mengulang pekerjaan N pasangan sebanyak `ceil(5000 / N)` batch (minimal satu batch), lalu durasinya dibagi jumlah batch sehingga satuannya tetap milidetik per N pasangan. Yang ikut terukur adalah loop batch, pemanggilan fungsi, pembacaan pasangan, dan penjumlahan checksum. Yang tidak ikut: parsing CSV, persiapan data, HTTP, KPK, dan render antarmuka. Kesamaan checksum dipakai sebagai tanda bahwa keluaran kedua metode cocok. Kebenaran tiap metode juga dicek lewat unit test dengan pembanding independen.

Contoh pengukuran di bawah direkam pada **13 Desember 2026, 03:57:33 WIB** (2026-12-12T20:57:33+00:00), PHP **8.5.7**, sistem **Darwin**, arsitektur **x86_64**. Angkanya hasil menjalankan implementasi ini di lingkungan tersebut, bukan angka teori dan bukan angka contoh yang dibuat manual.

## 6. Hasil pengukuran

| N pasangan | Iteratif (ms) | Rekursif (ms) | Hasil FPB batch |
| ---: | ---: | ---: | --- |
| 1 | 0,000134 | 0,000208 | Sama |
| 10 | 0,001185 | 0,001872 | Sama |
| 100 | 0,012176 | 0,017845 | Sama |
| 1.000 | 0,115370 | 0,174856 | Sama |
| 5.000 | 0,593336 | 1,032648 | Sama |
| 10.000 | 1,317997 | 2,062048 | Sama |

![Grafik perbandingan waktu Euclid](hasil-pengujian/grafik-waktu.svg)

Grafik ini memakai sumbu N linear dan sumbu waktu dalam milidetik. Di aplikasi, pengguna juga bisa memilih sumbu N logaritmik supaya ukuran kecil terlihat lebih jelas. Ganti skala tidak mengubah nilai hasil ukur sama sekali.

Data lengkapnya ada di [pengukuran.json](hasil-pengujian/pengukuran.json), termasuk ketujuh sampel waktu per metode, jumlah batch, checksum, dan metadata lingkungan. Tabelnya juga tersedia di [pengukuran.csv](hasil-pengujian/pengukuran.csv).

Di eksekusi ini, iteratif lebih cepat di semua ukuran yang dicoba. Pada N = 10.000, median iteratif **1,317997 ms** dan median rekursif **2,062048 ms**, jadi rekursif sekitar **1,56 kali** lebih lama. Angka ini berlaku untuk implementasi dan lingkungan pengujian kami. Hasilnya dipengaruhi biaya pemanggilan fungsi, struktur loop, runtime PHP, dan beban mesin, jadi belum cukup untuk bilang satu implementasi selalu lebih cepat di semua bahasa atau perangkat.

### Pembanding: benchmark Python kelompok

Selain aplikasi, kelompok juga punya skrip `benchmark.py` (Python) yang mengukur `fpb_interatif` dan `fpb_rekursif` dari `fpb.py`, hasilnya berupa grafik di [grafik_perbandingan.png](../grafik_perbandingan.png). Pada N = 10.000 pasangan, grafik itu menunjukkan iteratif sekitar 0,0018 detik dan rekursif sekitar 0,0025 detik, jadi rekursif kira-kira 1,4 kali lebih lama. Angka tersebut dibaca dari label grafik, jadi pembulatannya mengikuti tampilan di gambar.

Arahnya sama dengan hasil aplikasi: rekursif lebih lambat, dan selisihnya kecil di kisaran satu setengah kali. Dua hasil ini cocok sebagai pengecekan silang, tapi kami tidak menggabungkan angkanya dalam satu tabel karena setupnya berbeda:

| Aspek | Aplikasi (PHP) | `benchmark.py` (Python) |
| --- | --- | --- |
| Sumber pasangan | Interval simulasi 6 sampai 30 hari yang diulang | Selisih tanggal keluar dan masuk dari kolom dataset |
| Pengukuran | `hrtime(true)`, warm-up, 7 pengulangan, median | `time.time()`, satu kali ukur per ukuran |
| Satuan | Milidetik | Detik |

Karena `benchmark.py` hanya mengukur sekali per ukuran dan tanpa warm-up, grafiknya lebih mudah terpengaruh gangguan sesaat (misalnya titik-titik kecil yang sempat naik-turun). Untuk kesimpulan, kami lebih mengandalkan hasil median dari aplikasi, dan memakai `benchmark.py` sebagai pembanding arah.

## 7. Kompleksitas dan batas interpretasi

Euclid iteratif maupun rekursif melakukan pengurangan operand yang sama. Untuk satu pasangan bilangan positif, waktu terburuk keduanya **O(log(min(a, b)))**, dengan asumsi operasi aritmetika pada integer mesin berbiaya konstan. Kalau operand kebetulan sudah habis dibagi, prosesnya bisa selesai lebih cepat. Soal memori, iteratif cukup **O(1)** tambahan untuk inti perhitungan, sedangkan rekursif butuh stack sampai **O(log(min(a, b)))**.

Untuk N pasangan independen dengan M sebagai batas nilai operand, total waktunya **O(N log M)**. Di dataset simulasi, M dibatasi 30, jadi pertumbuhan terhadap N kelihatan hampir linear. Artinya grafik kami menunjukkan skala beban jumlah pasangan, bukan membuktikan pertumbuhan logaritmik terhadap besar operand. Untuk itu perlu percobaan lain, misalnya pasangan Fibonacci berurutan, yang cocok dibahas di bagian analisis algoritma.

Penyimpanan pasangan di benchmark butuh **O(N)** memori untuk kedua versi. Jadi O(1) pada iteratif hanya berlaku untuk inti fungsi FPB, bukan seluruh aplikasi. Dataset yang berulang juga tidak mengukur keragaman kondisi klinis, biaya basis data, ataupun efisiensi sistem penjadwalan rumah sakit yang sebenarnya.

## 8. Kesimpulan

Aplikasi sudah memenuhi lima fitur wajib dan bisa memperagakan perhitungan jadwal kontrol bersama lewat FPB dan KPK. Contoh interval 6 dan 8 hari menghasilkan periode pertemuan 24 hari, dan hasilnya konsisten untuk Euclid iteratif maupun rekursif.

Dari pengukuran, makin banyak pasangan, makin lama waktu kedua metode. Pada eksekusi yang kami rekam, iteratif punya median waktu lebih rendah dan butuh stack lebih kecil. Benchmark Python kelompok menunjukkan arah yang sama. Kedua algoritma tetap sama-sama berada di kelas kompleksitas asimtotik yang sama untuk satu pasangan, jadi selisih waktunya terutama soal konstanta implementasi dan kondisi eksekusi, bukan soal kelas kompleksitas.

Dataset berguna sebagai konteks pasien untuk demo, sedangkan interval kontrol adalah asumsi simulasi yang kami nyatakan terpisah. Kesimpulan ini dibatasi pada dua siklus dengan tanggal awal yang sama dan beban benchmark berupa interval kecil yang diulang, jadi tidak dimaksudkan sebagai rekomendasi jadwal medis ataupun klaim kinerja seluruh sistem rumah sakit.

## Referensi

1. Deskripsi Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027, dokumen tugas dari dosen.
2. Prasad Patil. [Healthcare Dataset](https://www.kaggle.com/datasets/prasad22/healthcare-dataset). Kaggle.
3. Marvan-IT. [Salinan healthcare_dataset.csv](https://github.com/Marvan-IT/Healthcare-Data-Analysis/blob/020b4a0f975ad08427ef36e0f9501e7eb72aaf74/data/healthcare_dataset.csv), commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`.
4. Kelompok FPB. [Tubes-AKA-FPB-EUCLID](https://github.com/sy2hrl/Tubes-AKA-FPB-EUCLID), berisi `fpb.py`, `benchmark.py`, dan aplikasi web proyek ini.
5. PHP. [hrtime](https://www.php.net/manual/en/function.hrtime.php), dokumentasi penghitung waktu resolusi tinggi.

## Lampiran: Tangkapan layar aplikasi

Semua gambar diambil dari aplikasi yang berjalan lokal pada 13 Desember 2026.

![Gambar 1. Beranda aplikasi](screenshot/01-beranda-antarmuka-utama.png)

*Gambar 1. Beranda: akses ke jadwal kontrol, perbandingan waktu, dan dataset.*

![Gambar 2. Halaman jadwal kontrol dengan metode rekursif](screenshot/07-jadwal-kontrol-rekursif-langkah-euclid.png)

*Gambar 2. Jadwal kontrol P001 dan P002 (interval 6 dan 8 hari) dengan metode rekursif. FPB = 2, KPK = 24 hari, tiga kunjungan mendatang, dan langkah modulo Euclid.*

![Gambar 3. Halaman perbandingan waktu](screenshot/08-perbandingan-waktu-input-tabel-grafik.png)

*Gambar 3. Perbandingan waktu: input ukuran N, grafik, dan tabel. Angka di gambar ini berasal dari satu kali eksekusi saat tangkapan layar diambil, jadi tidak sama dengan tabel di bagian 6.*

![Gambar 4. Halaman dataset pasien](screenshot/09-dataset-pasien.png)

*Gambar 4. Dataset pasien: 100 sampel dengan pencarian dan interval simulasi.*
