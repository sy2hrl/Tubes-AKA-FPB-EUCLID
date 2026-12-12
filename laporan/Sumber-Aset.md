# Sumber aset visual

Foto digunakan sebagai ilustrasi layanan kesehatan dan tidak mewakili identitas pasien dalam dataset, kemitraan rumah sakit, atau dukungan dari orang yang ditampilkan.

| Berkas lokal | Pembuat dan sumber | Lisensi |
| --- | --- | --- |
| `aplikasi/public/images/konsultasi-pasien.jpg` | Los Muertos Crew, [Doctor and Patient Sitting in an Examination Room](https://www.pexels.com/photo/doctor-and-patient-sitting-in-an-examination-room-8460083/) | [Pexels License](https://www.pexels.com/license/) |
| `aplikasi/public/images/catatan-kontrol.jpg` | cottonbro studio, [Hands of Doctor and Patient on Table](https://www.pexels.com/photo/hands-of-doctor-and-patient-on-table-7578798/) | [Pexels License](https://www.pexels.com/license/) |
| `aplikasi/public/images/koridor-rumah-sakit.png` | Tasha Kostyuk, [Empty hospital corridor with benches and doors](https://unsplash.com/photos/empty-hospital-corridor-with-benches-and-doors-Pk-KuizxQv8) | [Unsplash License](https://unsplash.com/license) |
| `aplikasi/public/images/hero-ruang-rawat.jpg` | RDNE Stock project, [Doctor talking to a Patient](https://www.pexels.com/photo/doctor-talking-to-a-patient-6129681/) | [Pexels License](https://www.pexels.com/license/) |
| `aplikasi/public/images/hero-perawat-tablet.jpg` | Laura James, [Focused woman with documents in hospital](https://www.pexels.com/photo/focused-woman-with-documents-in-hospital-6098051/) | [Pexels License](https://www.pexels.com/license/) |
| `aplikasi/public/images/hero-diskusi-lorong.jpg` | RDNE Stock project, [Healthcare Workers having a Discussion](https://www.pexels.com/photo/healthcare-workers-having-a-discussion-6129657/) | [Pexels License](https://www.pexels.com/license/) |
| `aplikasi/public/images/bumi-blue-marble.png` | NASA/Goddard Space Flight Center Scientific Visualization Studio; Reto Stöckli (NASA/GSFC), [Blue Marble — A Seamless Image Mosaic of the Earth](https://svs.gsfc.nasa.gov/2915/) | [Ketentuan penggunaan citra NASA](https://www.nasa.gov/nasa-brand-center/images-and-media/) |

`aplikasi/public/images/latar-globe.svg` merupakan ilustrasi prosedural yang dibuat untuk proyek ini, bukan foto atau gambar dari situs lain.

Aset diakses pada 13 Desember 2026. Tiga foto `hero-*` diunduh dengan lebar 1.800 piksel dan, bersama foto konsultasi, bergantian otomatis pada hero beranda. Foto konsultasi diunduh dengan lebar 1.800 piksel, foto catatan 1.000 piksel, dan koridor dalam PNG 900 × 900 piksel. Pemotongan tampilan dilakukan dengan CSS `object-fit`, bukan perubahan identitas subjek.

Bumi menggunakan citra komposit NASA Blue Marble beresolusi 2.048 × 1.024 piksel. Tekstur disimpan lokal dan dipasang pada permukaan bola 3D dengan pencahayaan.

Bumi dibuat dengan Three.js, menggunakan lisensi MIT yang disertakan pada dependensi. GSAP ScrollTrigger mengatur tiga tahap narasi: interval kontrol, operasi Euclid saat Bumi membesar, dan KPK saat Bumi mengecil. Render Bumi dibatasi 30 frame per detik dan rasio piksel 1,25. Saat scroll aktif, zoom menggunakan frame terakhir Bumi; rotasi dan gerakan latar dilanjutkan setelah scroll berhenti. Latar menggunakan SVG lokal dan animasi transform pada garis orbit. Animasi berhenti saat keluar layar, tab browser tidak terlihat, atau pengurangan gerakan aktif. Bumi hanya terdapat pada beranda sehingga tidak berjalan pada halaman benchmark.
