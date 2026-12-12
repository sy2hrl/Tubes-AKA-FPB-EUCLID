# Sumber aset visual

Foto digunakan sebagai ilustrasi layanan kesehatan dan tidak mewakili identitas pasien dalam dataset, kemitraan rumah sakit, atau dukungan dari orang yang ditampilkan.

| Berkas lokal | Pembuat dan sumber | Lisensi |
| --- | --- | --- |
| `aplikasi/public/images/konsultasi-pasien.jpg` | Los Muertos Crew, [Doctor and Patient Sitting in an Examination Room](https://www.pexels.com/photo/doctor-and-patient-sitting-in-an-examination-room-8460083/) | [Pexels License](https://www.pexels.com/license/) |
| `aplikasi/public/images/catatan-kontrol.jpg` | cottonbro studio, [Hands of Doctor and Patient on Table](https://www.pexels.com/photo/hands-of-doctor-and-patient-on-table-7578798/) | [Pexels License](https://www.pexels.com/license/) |
| `aplikasi/public/images/koridor-rumah-sakit.png` | Tasha Kostyuk, [Empty hospital corridor with benches and doors](https://unsplash.com/photos/empty-hospital-corridor-with-benches-and-doors-Pk-KuizxQv8) | [Unsplash License](https://unsplash.com/license) |
| `aplikasi/public/data/world-countries.geojson` | [Natural Earth — 110m Admin 0 Countries](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson) | [Public domain](https://www.naturalearthdata.com/about/terms-of-use/) |

`aplikasi/public/images/latar-globe.svg` merupakan ilustrasi prosedural yang dibuat untuk proyek ini, bukan foto atau gambar dari situs lain.

Aset diakses pada 13 Desember 2026. Foto konsultasi diunduh dengan lebar 1.800 piksel, foto catatan 1.000 piksel, dan koridor dalam PNG 900 × 900 piksel. Pemotongan tampilan dilakukan dengan CSS `object-fit`, bukan perubahan identitas subjek.

Data peta disederhanakan untuk aplikasi dengan menghapus properti yang tidak digunakan dan membulatkan koordinat menjadi tiga angka desimal. Geometri digunakan untuk membuat tekstur globe secara lokal. Marker merupakan koordinat ilustratif kota dan tidak dihubungkan ke CSV pasien.

Globe dibuat dengan Three.js, menggunakan lisensi MIT yang disertakan pada dependensi. Jalur antartitik memakai kurva di atas permukaan bola; partikel bergerak sepanjang jalur tersebut sebagai ilustrasi konektivitas. Zoom mengikuti scroll menggunakan transform, dengan batas render globe 30 frame per detik dan batas rasio piksel 1,4. Latar menggunakan SVG lokal dan animasi transform pada garis orbit. Globe dimuat sebagai bagian terpisah dan dihentikan saat keluar layar, tab browser tidak terlihat, atau pengguna mengaktifkan pengurangan gerakan. Globe hanya terdapat pada beranda sehingga tidak berjalan pada halaman benchmark.
