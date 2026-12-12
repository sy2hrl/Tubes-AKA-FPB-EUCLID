# Bagian C — Aplikasi dan Studi Kasus

## Penjadwalan Kontrol Bersama Pasien dengan Algoritma Euclid Iteratif dan Rekursif

Tugas Besar Analisis Kompleksitas Algoritma — Semester Ganjil 2026/2027

| NIM | Nama |
| --- | --- |
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## 1. Deskripsi studi kasus

Pasien dapat memiliki interval kontrol yang berbeda. Apabila dua pasien mulai dari tanggal acuan yang sama, petugas perlu menentukan kapan kunjungan berkala keduanya kembali jatuh pada tanggal yang sama. Contohnya, pasien pertama memiliki interval 6 hari dan pasien kedua 8 hari. Mencari kelipatan satu per satu menghasilkan 6, 12, 18, 24 untuk pasien pertama dan 8, 16, 24 untuk pasien kedua. Pertemuan berikutnya terjadi setelah 24 hari.

Persoalan tersebut dimodelkan menggunakan Kelipatan Persekutuan Terkecil (KPK). Algoritma Euclid menghitung Faktor Persekutuan Terbesar (FPB) sebagai bagian dari perhitungan KPK:

**KPK(a, b) = (a / FPB(a, b)) × b**, untuk a dan b bilangan bulat positif.

Dengan demikian, keluaran FPB bukan langsung jarak menuju kontrol bersama. FPB menjadi pembagi dalam rumus KPK, sedangkan KPK merupakan periode pertemuan kedua siklus. Model ini hanya mencakup dua pasien yang berbagi awal siklus. Apabila awal siklus berbeda, diperlukan penanganan kongruensi jadwal yang tidak dicakup aplikasi ini.

Studi kasus dipilih karena mempunyai masukan numerik yang jelas, hasil yang dapat diperiksa secara manual, dan dua implementasi Euclid yang menyelesaikan persoalan identik. Aplikasi digunakan sebagai simulasi akademik; kondisi medis pasien tidak digunakan untuk menentukan interval kontrol klinis.

## 2. Data dan asumsi simulasi

Sumber data adalah Healthcare Dataset oleh Prasad Patil pada Kaggle, sesuai rujukan repositori kelompok. Sampel lokal mengambil 100 baris data pertama dari salinan CSV di repositori Marvan-IT/Healthcare-Data-Analysis, commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`. Data diakses pada 13 Desember 2026 waktu Indonesia. Dataset tersebut bersifat sintetis; foto pada aplikasi merupakan ilustrasi terpisah dan tidak menggambarkan orang dalam CSV.

Aplikasi mempertahankan nilai nama, usia, jenis kelamin, dan kondisi dari sampel. Kapitalisasi nama yang tidak seragam tetap mengikuti sumber. ID P001–P100 dan interval kontrol ditambahkan oleh aplikasi. Dataset asli tidak menyediakan interval kontrol, sehingga interval simulasi tidak boleh ditafsirkan sebagai jadwal medis yang berasal dari Kaggle.

Interval diberikan menurut urutan baris menggunakan daftar berulang **[6, 8, 10, 12, 14, 15, 18, 21, 24, 28, 30]** hari. Pasien ke-i menggunakan nilai pada indeks `(i - 1) mod 11`. Interval dapat diubah pada formulir menjadi 1–365 hari untuk mencoba skenario lain.

| ID aplikasi | Nama sesuai sumber | Usia | Kondisi sumber | Interval simulasi |
| --- | --- | ---: | --- | ---: |
| P001 | Bobby JacksOn | 30 | Cancer | 6 hari |
| P002 | LesLie TErRy | 62 | Obesity | 8 hari |
| P003 | DaNnY sMitH | 76 | Obesity | 10 hari |

Tanggal acuan bersama dimasukkan pengguna secara terpisah. Tanggal masuk dan keluar rumah sakit dari CSV tidak otomatis dijadikan awal siklus. Untuk pengujian N pasangan, pasangan pertama memakai interval P001 dan P002, pasangan berikutnya P002 dan P003, hingga P100 dan P001. Urutan tersebut diulang ketika N melebihi 100, sehingga 10.000 pasangan merupakan beban pengujian berulang, bukan 10.000 pasien unik.

## 3. Implementasi aplikasi

Aplikasi menggunakan Laravel 13 untuk validasi, pembacaan CSV, perhitungan jadwal, dan benchmark; React untuk antarmuka; serta Vite untuk membangun aset. Seluruh perhitungan yang dibandingkan berlangsung pada PHP di sisi server. Data berasal dari CSV lokal sehingga demonstrasi tidak membutuhkan database maupun koneksi Kaggle pada saat dijalankan.

| Fitur wajib | Implementasi |
| --- | --- |
| Antarmuka utama | Beranda dengan akses ke jadwal kontrol, perbandingan waktu, dan dataset pasien |
| Pilihan iteratif/rekursif | Pilihan metode pada perhitungan FPB untuk jadwal bersama |
| Input ukuran | Daftar 2–12 ukuran N; setiap ukuran 1–10.000 pasangan dan tidak boleh duplikat |
| Tabel perbandingan waktu | Median waktu iteratif dan rekursif dalam milidetik, rasio, serta pemeriksaan kesesuaian checksum |
| Grafik waktu | Dua seri waktu dengan label, sumbu linear/logaritmik, serta unduhan SVG |

Formulir jadwal menampilkan FPB, KPK, tanggal pertemuan berikutnya, tiga kunjungan mendatang, serta urutan operasi modulo. Halaman dataset menyediakan pencarian dan pagination. Hasil benchmark dapat diekspor sebagai CSV untuk tabel, JSON untuk sampel mentah dan metadata, serta SVG untuk grafik laporan.

Kode Python kelompok tetap tersedia pada `fpb.py`. Implementasi PHP menambahkan jalur perhitungan untuk aplikasi web tanpa mengubah antarmuka fungsi Python yang telah ada. Bumi 3D menggunakan citra NASA Blue Marble untuk menyertai penjelasan FPB dan KPK pada beranda.

## 4. Contoh penyelesaian jadwal

Pilih P001 dan P002, dengan interval 6 dan 8 hari dan tanggal acuan 13 Desember 2026. Operasi Euclid berjalan sebagai berikut:

1. 6 mod 8 = 6.
2. 8 mod 6 = 2.
3. 6 mod 2 = 0.
4. Basis FPB(2, 0) menghasilkan 2.

KPK = (6 / 2) × 8 = **24 hari**. Kedua metode memberi hasil yang sama. Tiga kontrol bersama setelah tanggal acuan adalah **6 Januari 2027**, **30 Januari 2027**, dan **23 Februari 2027**.

## 5. Metode pengukuran

Ukuran masukan N didefinisikan sebagai jumlah pasangan interval, dengan nilai operand tetap 6–30 hari. Ukuran yang digunakan adalah 1, 10, 100, 1.000, 5.000, dan 10.000 pasangan. Untuk setiap ukuran, array pasangan disiapkan sebelum penghitung waktu dimulai dan digunakan kembali untuk kedua metode.

Pengukuran menggunakan penghitung monotonik `hrtime(true)`. Setiap metode dijalankan sekali sebagai warm-up pada setiap ukuran. Selanjutnya dilakukan tujuh pengulangan, dengan urutan metode dibalik pada pengulangan berikutnya untuk mengurangi pengaruh urutan eksekusi. Nilai yang dilaporkan adalah median, bukan hasil satu kali pengukuran.

Untuk ukuran kecil, satu pengukuran mengulangi pekerjaan N pasangan sebanyak `ceil(5000 / N)` batch, minimal satu batch. Durasi dibagi jumlah batch sehingga satuan tetap milidetik per N pasangan. Loop batch, pemanggilan fungsi, pembacaan pasangan, dan penjumlahan checksum ikut terukur. Pembacaan/parsing CSV, persiapan data, HTTP, KPK, dan render antarmuka berada di luar rentang timer. Kesamaan checksum diperiksa sebagai indikator kesesuaian keluaran batch; kebenaran tiap metode juga diperiksa melalui unit test dengan pembanding independen.

Contoh pengukuran berikut direkam pada **13 Desember 2026, 03:57:33 WIB** (2026-12-12T20:57:33+00:00), PHP **8.5.7**, sistem **Darwin**, arsitektur **x86_64**. Angka merupakan hasil eksekusi implementasi ini pada lingkungan tersebut, bukan nilai teoretis atau angka contoh yang dibuat manual.

## 6. Hasil pengukuran

| N pasangan | Iteratif (ms) | Rekursif (ms) | Hasil FPB batch |
| ---: | ---: | ---: | --- |
| 1 | 0.000134 | 0.000208 | Sama |
| 10 | 0.001185 | 0.001872 | Sama |
| 100 | 0.012176 | 0.017845 | Sama |
| 1,000 | 0.115370 | 0.174856 | Sama |
| 5,000 | 0.593336 | 1.032648 | Sama |
| 10,000 | 1.317997 | 2.062048 | Sama |

![Grafik perbandingan waktu Euclid](hasil-pengujian/grafik-waktu.svg)

Grafik di atas memakai sumbu N linear dan sumbu waktu dalam milidetik. Pada aplikasi pengguna juga dapat memilih sumbu N logaritmik untuk melihat ukuran kecil dengan lebih jelas; pilihan skala tersebut tidak mengubah nilai hasil pengukuran.

Data lengkap tersedia dalam [pengukuran.json](hasil-pengujian/pengukuran.json), termasuk ketujuh sampel waktu per metode, jumlah batch, checksum, dan metadata lingkungan. Tabel juga tersedia dalam [pengukuran.csv](hasil-pengujian/pengukuran.csv).

Pada eksekusi ini, iteratif lebih cepat pada semua ukuran yang dicoba. Untuk N = 10.000, median iteratif adalah **1.317997 ms** dan median rekursif **2.062048 ms**, sehingga waktu rekursif sekitar **1.56 kali** waktu iteratif. Perbedaan tersebut berlaku untuk implementasi dan lingkungan pengujian ini. Hasil dipengaruhi biaya pemanggilan fungsi, struktur loop, runtime PHP, dan beban mesin; tidak cukup untuk menyatakan satu implementasi selalu lebih cepat di semua bahasa atau perangkat.

## 7. Kompleksitas dan batas interpretasi

Euclid iteratif maupun rekursif melakukan reduksi operand yang sama. Untuk satu pasangan bilangan positif, batas waktu terburuk keduanya adalah **O(log(min(a, b)))**, dengan asumsi operasi aritmetika pada integer mesin berbiaya konstan. Kasus operand sudah membagi habis dapat selesai lebih cepat. Iteratif menggunakan memori tambahan **O(1)** untuk inti perhitungan; rekursif membutuhkan stack hingga **O(log(min(a, b)))**.

Untuk N pasangan independen dan M sebagai batas nilai operand, total waktunya **O(N log M)**. Pada dataset simulasi M dibatasi 30, sehingga pertumbuhan terhadap N terutama menyerupai linear. Grafik ini menunjukkan skala beban jumlah pasangan dan tidak membuktikan sendiri pertumbuhan logaritmik terhadap besar operand. Percobaan khusus variasi besar operand, misalnya pasangan Fibonacci berurutan, dapat dilakukan sebagai analisis tambahan bagian algoritma.

Penyimpanan pasangan benchmark membutuhkan **O(N)** memori untuk kedua versi. Karena itu, penggunaan O(1) pada versi iteratif hanya merujuk pada inti fungsi FPB, bukan keseluruhan aplikasi. Dataset berulang juga tidak mengukur keragaman klinis, biaya basis data, maupun efisiensi sistem penjadwalan rumah sakit yang sebenarnya.

## 8. Kesimpulan

Aplikasi memenuhi lima fitur wajib dan dapat memperagakan perhitungan jadwal kontrol bersama melalui FPB dan KPK. Contoh interval 6 dan 8 hari menghasilkan periode pertemuan 24 hari dengan keluaran yang konsisten untuk Euclid iteratif maupun rekursif.

Hasil pengukuran menunjukkan bahwa pertambahan jumlah pasangan meningkatkan waktu kedua metode. Pada contoh eksekusi yang direkam, implementasi iteratif mempunyai median waktu lebih rendah dan kebutuhan stack yang lebih kecil. Kedua algoritma tetap berada pada kelas kompleksitas asimtotik yang sama untuk satu pasangan; perbedaan waktu terukur terutama berkaitan dengan konstanta implementasi dan kondisi eksekusi.

Dataset membantu menyediakan konteks pasien untuk demonstrasi, sedangkan interval kontrol merupakan asumsi simulasi yang dinyatakan secara terpisah. Kesimpulan penelitian dibatasi pada penghitungan dua siklus dengan tanggal awal yang sama serta beban benchmark berupa interval kecil yang diulang, sehingga hasilnya tidak dijadikan rekomendasi jadwal medis maupun klaim kinerja seluruh sistem rumah sakit.

## Referensi

1. Deskripsi Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027, dokumen tugas yang diberikan dosen.
2. Prasad Patil. [Healthcare Dataset](https://www.kaggle.com/datasets/prasad22/healthcare-dataset). Kaggle.
3. Marvan-IT. [Salinan healthcare_dataset.csv](https://github.com/Marvan-IT/Healthcare-Data-Analysis/blob/020b4a0f975ad08427ef36e0f9501e7eb72aaf74/data/healthcare_dataset.csv), commit `020b4a0f975ad08427ef36e0f9501e7eb72aaf74`.
4. Kelompok FPB. [Tubes-AKA-FPB-EUCLID](https://github.com/sy2hrl/Tubes-AKA-FPB-EUCLID), implementasi `fpb.py` dan aplikasi web pada proyek ini.
5. PHP. [hrtime](https://www.php.net/manual/en/function.hrtime.php), dokumentasi penghitung waktu resolusi tinggi.
