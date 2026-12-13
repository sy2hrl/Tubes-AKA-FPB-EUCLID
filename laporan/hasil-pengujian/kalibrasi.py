import csv
import hashlib
import json
import math
import platform
import statistics
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

FOLDER = Path(__file__).resolve().parent
sys.path.insert(0, str(FOLDER.parent.parent))

from fpb import fpb_interatif, fpb_rekursif

UKURAN = [1, 10, 100, 1000, 5000, 10000]
INTERVAL = [6, 8, 10, 12, 14, 15, 18, 21, 24, 28, 30]
PENGULANGAN = 7
TARGET_BATCH = 5000


def baca_lama_rawat(path):
    hasil = []
    with open(path, newline="") as f:
        for baris in csv.DictReader(f):
            masuk = datetime.strptime(baris["Date of Admission"], "%m/%d/%Y")
            keluar = datetime.strptime(baris["Discharge Date"], "%m/%d/%Y")
            hasil.append(max(abs((keluar - masuk).days), 1))
    return hasil


def pasangan_lama_rawat(daftar, n):
    p = [(daftar[i], daftar[i + 1]) for i in range(0, min(n * 2, len(daftar) - 1), 2)]
    return p[:n]


def pasangan_interval(n):
    iv = [INTERVAL[i % len(INTERVAL)] for i in range(100)]
    return [(iv[i % 100], iv[(i + 1) % 100]) for i in range(n)]


def jalankan(fungsi, data):
    total = 0
    for a, b in data:
        total += fungsi(a, b)
    return total


def median_ms(data):
    batch = max(1, math.ceil(TARGET_BATCH / len(data)))
    sampel = {"iteratif": [], "rekursif": []}
    jalankan(fpb_interatif, data)
    jalankan(fpb_rekursif, data)
    for k in range(PENGULANGAN):
        urutan = [("iteratif", fpb_interatif), ("rekursif", fpb_rekursif)]
        if k % 2:
            urutan.reverse()
        for nama, fungsi in urutan:
            mulai = time.perf_counter_ns()
            for _ in range(batch):
                jalankan(fungsi, data)
            sampel[nama].append((time.perf_counter_ns() - mulai) / 1e6 / batch)
    return statistics.median(sampel["iteratif"]), statistics.median(sampel["rekursif"])


def ukur_sekali(data):
    mulai = time.time()
    jalankan(fpb_interatif, data)
    a = time.time() - mulai
    mulai = time.time()
    jalankan(fpb_rekursif, data)
    b = time.time() - mulai
    return a, b


def main():
    if len(sys.argv) < 2:
        print("Pemakaian: python kalibrasi.py <healthcare_dataset.csv>")
        sys.exit(1)
    path = Path(sys.argv[1])
    sha = hashlib.sha256(path.read_bytes()).hexdigest()
    daftar = baca_lama_rawat(path)

    baris = []
    cocok = True
    for n in UKURAN:
        pb = pasangan_lama_rawat(daftar, n)
        pc = pasangan_interval(n)
        ib, rb = median_ms(pb)
        ic, rc = median_ms(pc)
        for a, b in pb + pc:
            if not (fpb_interatif(a, b) == fpb_rekursif(a, b) == math.gcd(a, b)):
                cocok = False
        baris.append([n, ib, rb, rb / ib, ic, rc, rc / ic])

    with open(FOLDER / "kalibrasi-python.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["jumlah_pasangan", "lama_rawat_iteratif_ms", "lama_rawat_rekursif_ms", "lama_rawat_rasio",
                    "interval_iteratif_ms", "interval_rekursif_ms", "interval_rasio"])
        for r in baris:
            w.writerow([r[0]] + ["%.6f" % x for x in r[1:]])

    data = pasangan_lama_rawat(daftar, 10000)
    sekali = [ukur_sekali(data) for _ in range(8)]
    rasio_sekali = [b / a for a, b in sekali]

    ringkasan = {
        "direkam": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "python": platform.python_version(),
        "sistem": platform.system(),
        "arsitektur": platform.machine(),
        "berkas_data": path.name,
        "sha256_data": sha,
        "baris_terbaca": len(daftar),
        "lama_rawat_min": min(daftar),
        "lama_rawat_maks": max(daftar),
        "lama_rawat_rata_rata": round(statistics.mean(daftar), 2),
        "semua_hasil_cocok_dengan_math_gcd": cocok,
        "pengulangan": PENGULANGAN,
        "ukur_sekali_n10000": [{"iteratif_s": a, "rekursif_s": b, "rasio": b / a} for a, b in sekali],
        "ukur_sekali_rasio_min": min(rasio_sekali),
        "ukur_sekali_rasio_maks": max(rasio_sekali),
    }
    with open(FOLDER / "kalibrasi-python.json", "w") as f:
        json.dump(ringkasan, f, indent=2)

    print("baris terbaca:", len(daftar), "| cocok dengan math.gcd:", cocok)
    for r in baris:
        print("N=%-6d lama rawat %.4f/%.4f ms (%.2fx) | interval %.4f/%.4f ms (%.2fx)" % tuple(r))
    print("ukur sekali N=10000: rasio %.2f sampai %.2f" % (min(rasio_sekali), max(rasio_sekali)))


main()
