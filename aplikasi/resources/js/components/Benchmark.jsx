import React, { useEffect, useRef, useState } from "react";
import { download, formatTime, request } from "../api";
import TimeChart from "./TimeChart";

export default function Benchmark({ result, setResult }) {
    const [sizes, setSizes] = useState("1, 10, 100, 1000, 5000, 10000");
    const [repetitions, setRepetitions] = useState(7);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const autoStarted = useRef(false);

    useEffect(() => {
        if (result || autoStarted.current) return;
        autoStarted.current = true;
        run();
    }, []);

    async function run(event) {
        event?.preventDefault();
        const values = sizes.split(",").map((value) => value.trim());
        if (
            values.length < 2 ||
            values.length > 12 ||
            values.some(
                (value) =>
                    !/^\d+$/.test(value) ||
                    Number(value) < 1 ||
                    Number(value) > 10000,
            ) ||
            new Set(values.map(Number)).size !== values.length
        ) {
            setError(
                "Masukkan 2–12 ukuran berbeda, masing-masing bilangan bulat 1–10.000, dipisahkan koma.",
            );
            return;
        }
        setError("");
        setBusy(true);
        try {
            setResult(
                await request("benchmark", {
                    sizes: values.map(Number),
                    repetitions: Number(repetitions),
                }),
            );
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    function exportCsv() {
        const header =
            "jumlah_pasangan,iteratif_ms,rekursif_ms,hasil_sama,pengulangan,batch";
        const lines = result.rows.map((row) =>
            [
                row.size,
                row.iterative_ms,
                row.recursive_ms,
                row.equal_results,
                result.meta.repetitions,
                row.batch,
            ].join(","),
        );
        download(
            [header, ...lines].join("\n"),
            "perbandingan-waktu-euclid.csv",
            "text/csv;charset=utf-8",
        );
    }

    return (
        <>
            <div className="section-intro">
                <div>
                    <span className="eyebrow">Eksperimen</span>
                    <h1>Bandingkan iteratif dan rekursif.</h1>
                </div>
                <p>
                    Uji iteratif dan rekursif dengan masukan identik. Semua
                    waktu dihitung saat pengujian dijalankan di server.
                </p>
            </div>
            <form className="panel benchmark-form" onSubmit={run}>
                <fieldset disabled={busy}>
                    <div className="field">
                        <label htmlFor="sizes">
                            Ukuran masukan (N pasangan)
                        </label>
                        <input
                            id="sizes"
                            value={sizes}
                            onChange={(event) => setSizes(event.target.value)}
                            required
                        />
                        <small>
                            2–12 ukuran, maksimal 10.000 pasangan per ukuran.
                        </small>
                    </div>
                    <div className="field repeat-field">
                        <label htmlFor="repetitions">Pengulangan</label>
                        <input
                            id="repetitions"
                            type="number"
                            min="3"
                            max="21"
                            required
                            value={repetitions}
                            onChange={(event) =>
                                setRepetitions(event.target.value)
                            }
                        />
                        <small>Median dari 3–21 uji.</small>
                    </div>
                    <button className="primary" type="submit" disabled={busy}>
                        {busy ? "Mengukur waktu…" : "Jalankan pengujian"}
                        <span aria-hidden="true">→</span>
                    </button>
                </fieldset>
                {error && (
                    <p role="alert" className="error">
                        {error}
                    </p>
                )}
            </form>
            <p className="method-note">
                N adalah jumlah pasangan interval, bukan jumlah digit atau
                jumlah pasien unik. Sampel 100 pasien digunakan berulang secara
                deterministik; nilai interval tetap 6–30 hari.
            </p>
            <div aria-live="polite" aria-busy={busy}>
                {result ? (
                    <>
                        <div className="results-top">
                            <p>
                                <span className="status-dot" />
                                {result.rows.every((row) => row.equal_results)
                                    ? "Hasil kedua algoritma sesuai"
                                    : "Ada hasil yang berbeda"}
                                <span className="muted">
                                    {" "}
                                    · {result.meta.repetitions} pengulangan per
                                    ukuran
                                </span>
                            </p>
                            <div className="export-actions">
                                <button
                                    className="text-button"
                                    onClick={exportCsv}
                                >
                                    Unduh CSV ↓
                                </button>
                                <button
                                    className="text-button"
                                    onClick={() =>
                                        download(
                                            JSON.stringify(result, null, 2),
                                            "pengukuran-euclid.json",
                                            "application/json",
                                        )
                                    }
                                >
                                    Data mentah ↓
                                </button>
                            </div>
                        </div>
                        <TimeChart rows={result.rows} />
                        <section className="panel table-panel">
                            <div className="panel-heading">
                                <div>
                                    <span className="eyebrow">
                                        Hasil pengukuran
                                    </span>
                                    <h3>Perbandingan waktu eksekusi.</h3>
                                </div>
                                <span className="muted table-unit">
                                    Milidetik per N pasangan
                                </span>
                            </div>
                            <div className="table-scroll">
                                <table>
                                    <thead>
                                        <tr>
                                            <th scope="col">Ukuran N</th>
                                            <th scope="col" className="numeric">
                                                Iteratif (ms)
                                            </th>
                                            <th scope="col" className="numeric">
                                                Rekursif (ms)
                                            </th>
                                            <th scope="col" className="numeric">
                                                Rekursif / iteratif
                                            </th>
                                            <th scope="col">Hasil FPB</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {result.rows.map((row) => (
                                            <tr key={row.size}>
                                                <th scope="row">
                                                    {row.size.toLocaleString(
                                                        "id-ID",
                                                    )}
                                                </th>
                                                <td className="numeric">
                                                    {formatTime(
                                                        row.iterative_ms,
                                                    )}
                                                </td>
                                                <td className="numeric">
                                                    {formatTime(
                                                        row.recursive_ms,
                                                    )}
                                                </td>
                                                <td className="numeric">
                                                    {row.iterative_ms > 0
                                                        ? `${(row.recursive_ms / row.iterative_ms).toFixed(2)}×`
                                                        : "—"}
                                                </td>
                                                <td>
                                                    {row.equal_results
                                                        ? "Sama"
                                                        : "Berbeda"}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                        <details className="methodology">
                            <summary>
                                Metode pengukuran dan batas interpretasi
                            </summary>
                            <p>
                                Pengukuran menggunakan {result.meta.timer}, satu
                                warm-up per metode, urutan eksekusi bergantian,
                                dan median {result.meta.repetitions} sampel.
                                Ukuran kecil diulang dalam batch minimal 5.000
                                operasi; durasi dibagi jumlah batch agar tetap
                                mewakili satu N.
                            </p>
                            <p>
                                {result.meta.measured_scope} Kompleksitas satu
                                FPB adalah O(log M); untuk N pasangan menjadi
                                O(N log M). Karena M dibatasi 30, grafik ini
                                terutama menunjukkan pertumbuhan terhadap jumlah
                                pasangan, bukan pembuktian kurva logaritmik
                                Euclid.
                            </p>
                            <p>
                                PHP {result.meta.php_version} · {result.meta.os}{" "}
                                {result.meta.architecture} ·{" "}
                                {new Date(
                                    result.meta.measured_at,
                                ).toLocaleString("id-ID")}
                                . Waktu dapat berubah karena beban mesin;
                                selisih kecil belum membuktikan satu metode
                                selalu lebih cepat.
                            </p>
                        </details>
                    </>
                ) : (
                    <section
                        className="panel empty-benchmark is-measuring"
                        role="status"
                    >
                        <span className="eyebrow">
                            {busy ? "Sedang mengukur" : "Belum ada pengukuran"}
                        </span>
                        <h3>
                            {busy
                                ? "Menjalankan kedua algoritma…"
                                : "Tabel dan grafik akan muncul di sini."}
                        </h3>
                        <div className="measure-bars" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                        </div>
                        <p>
                            {busy
                                ? "Iteratif dan rekursif diuji dengan masukan yang sama."
                                : "Jalankan pengujian untuk membandingkan kedua algoritma."}
                        </p>
                    </section>
                )}
            </div>
        </>
    );
}
