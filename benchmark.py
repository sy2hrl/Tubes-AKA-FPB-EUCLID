import csv
import sys
import time
from datetime import datetime
import matplotlib.pyplot as plt
from fpb import fpb_interatif, fpb_rekursif, kpk

FORMAT_TANGGAL = ('%Y-%m-%d', '%m/%d/%Y')

def baca_tanggal(teks):
    for format_tanggal in FORMAT_TANGGAL:
        try:
            return datetime.strptime(teks, format_tanggal)
        except ValueError:
            continue
    raise ValueError(f"Format tanggal tidak dikenali: {teks}")

def baca_dataset(filepath):

    siklus_list = []

    with open(filepath, 'r') as file:
        reader = csv.DictReader(file)
        for row in reader:
            try:
                admission = baca_tanggal(row['Date of Admission'])
                discharge = baca_tanggal(row['Discharge Date'])
            except (KeyError, ValueError):
                continue
            selisih = abs((discharge - admission).days)
            siklus = max(selisih, 1)
            siklus_list.append(siklus)

    if not siklus_list:
        raise SystemExit(f"Tidak ada baris yang bisa dibaca dari {filepath}. Periksa nama kolom dan format tanggal.")

    return siklus_list

def buat_pasangan(siklus_list, jumlah):
    pasangan = []
    for i in range(0, min(jumlah * 2, len(siklus_list) - 1), 2):
        pasangan.append((siklus_list[i], siklus_list[i + 1]))
    return pasangan[:jumlah]

def ukur_waktu(fungsi_fpb, data):
    """
    Hitung FPB untuk semua pasangan di 'data' pakai 'fungsi_fpb',
    lalu return berapa detik waktu yang dibutuhkan.
    """
    mulai = time.time()
    for siklus_a, siklus_b in data:
        fungsi_fpb(siklus_a, siklus_b)
    selesai = time.time()
    return selesai - mulai

print("Membaca dataset...")
siklus_list = baca_dataset(sys.argv[1] if len(sys.argv) > 1 else 'healthcare_dataset.csv')
print(f"Total data pasien: {len(siklus_list)}")
print(f"Contoh siklus (5 pertama): {siklus_list[:5]} hari")
print(f"Maksimal pasangan yang bisa dibuat: {len(siklus_list) // 2}")
print()

ukuran_input = [10, 50, 100, 500, 1000, 2000, 5000, 7500, 10000]

waktu_iteratif = []
waktu_rekursif = []

print("=" * 55)
print("  BENCHMARK FPB: ITERATIF vs REKURSIF")
print("=" * 55)
print(f"{'Ukuran Input':<15} {'Iteratif (s)':<18} {'Rekursif (s)':<18}")
print("-" * 55)

for n in ukuran_input:
    data = buat_pasangan(siklus_list, n)

    t_iter = ukur_waktu(fpb_interatif, data)
    waktu_iteratif.append(t_iter)

    t_rekur = ukur_waktu(fpb_rekursif, data)
    waktu_rekursif.append(t_rekur)

    print(f"{n:<15} {t_iter:<18.6f} {t_rekur:<18.6f}")

print("-" * 55)

print("\n--- CONTOH STUDI KASUS ---")
contoh = buat_pasangan(siklus_list, 3)
for i, (a, b) in enumerate(contoh):
    fpb = fpb_interatif(a, b)
    lcm = kpk(a, b)
    print(f"Pasangan {i+1}: Pasien A (siklus {a} hari) & Pasien B (siklus {b} hari)")
    print(f"  -> FPB = {fpb}, KPK = {lcm} -> Kontrol bersama tiap {lcm} hari\n")

plt.style.use('seaborn-v0_8-whitegrid')

fig, ax = plt.subplots(figsize=(10, 6))

warna_iter = "#6A91DF"
warna_rekur = "#E56F6F"

ax.plot(ukuran_input, waktu_iteratif, '-o', color=warna_iter,
        label='Iteratif', linewidth=2.5, markersize=7, zorder=3)
ax.plot(ukuran_input, waktu_rekursif, '-s', color=warna_rekur,
        label='Rekursif', linewidth=2.5, markersize=7, zorder=3)

ax.fill_between(ukuran_input, waktu_iteratif, alpha=0.08, color=warna_iter)
ax.fill_between(ukuran_input, waktu_rekursif, alpha=0.08, color=warna_rekur)

ax.set_xlabel('Jumlah Pasangan Data Pasien (ukuran input)', fontsize=12, fontweight='bold')
ax.set_ylabel('Waktu Eksekusi (detik)', fontsize=12, fontweight='bold')
ax.set_title('Perbandingan Running Time FPB Euclid\nIteratif vs Rekursif (Healthcare Dataset)',
             fontsize=14, fontweight='bold', pad=15)

ax.legend(fontsize=11, loc='upper left', frameon=True, fancybox=True, shadow=True)

ax.grid(True, alpha=0.3, linestyle='--')
ax.set_axisbelow(True)

ax.annotate(f'{waktu_iteratif[-1]:.4f}s',
            xy=(ukuran_input[-1], waktu_iteratif[-1]),
            xytext=(10, -15), textcoords='offset points',
            fontsize=9, color=warna_iter, fontweight='bold')
ax.annotate(f'{waktu_rekursif[-1]:.4f}s',
            xy=(ukuran_input[-1], waktu_rekursif[-1]),
            xytext=(10, 10), textcoords='offset points',
            fontsize=9, color=warna_rekur, fontweight='bold')

fig.tight_layout()

fig.savefig('grafik_perbandingan.png', dpi=150, bbox_inches='tight')
print("Grafik disimpan sebagai 'grafik_perbandingan.png'")
plt.show()