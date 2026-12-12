<div align="center">

# 🧮 FPB / GCD (Algoritma Euclid)
### Perbandingan Iteratif vs Rekursif
**Studi Kasus: Jadwal Kontrol Bersama Pasien**

![Python](https://img.shields.io/badge/Python-3.x-blue?logo=python&logoColor=white)
![Mata Kuliah](https://img.shields.io/badge/Mata%20Kuliah-AKA-orange)
![Kompleksitas](https://img.shields.io/badge/Kompleksitas-O(log%20min(a%2Cb))-green)

*Tugas Besar Analisis Kompleksitas Algoritma*

</div>

---

## 📌 Deskripsi
Pasien memiliki siklus kunjungan (kontrol) yang berbeda-beda. Proyek ini
memakai **FPB** dan **KPK** dari siklus kunjungan untuk menentukan jadwal
kontrol bersama berikutnya, lalu membandingkan efisiensi algoritma Euclid
versi **iteratif** dan **rekursif**.

**Contoh:** pasien A kontrol tiap 6 hari, pasien B tiap 8 hari
→ FPB = 2, KPK = 24 → kontrol bersama tiap **24 hari**.

## 👥 Anggota Kelompok
| NIM | Nama |
|---|---|
| 108072500063 | Sattvika Sanika Vyshalani |
| 108072500152 | Sa'ad Syahrul Adhim Iswanto |
| 108072530015 | Drajat Akbar Dzakwan |

## 📊 Dataset
[Healthcare Dataset (Kaggle)](https://www.kaggle.com/datasets/prasad22/healthcare-dataset)

## ⚙️ Algoritma
Algoritma Euclid: **FPB(a, b) = FPB(b, a mod b)**, berhenti saat **b = 0**.

| | Iteratif | Rekursif |
|---|---|---|
| Cara kerja | Perulangan `while` | Fungsi memanggil dirinya sendiri |
| Kompleksitas waktu | O(log(min(a, b))) | O(log(min(a, b))) |
| Memori | O(1) | O(log(min(a, b))) |

## 📁 Struktur Repo
| File | Fungsi |
|---|---|
| `fpb.py` | Algoritma FPB iteratif, rekursif, dan KPK |
| `benchmark.py` | Pengukuran running time |
| `app.py` | Aplikasi |

## ▶️ Cara Menjalankan
```
python fpb.py
```

---
<div align="center">Telkom University · Analisis Kompleksitas Algoritma</div>
