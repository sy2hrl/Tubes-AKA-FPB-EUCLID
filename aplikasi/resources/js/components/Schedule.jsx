import React, { useEffect, useState } from "react";
import { formatDate, request } from "../api";

export default function Schedule({ patients }) {
    const [form, setForm] = useState({
        patient_a: patients[0].id,
        patient_b: patients[1].id,
        interval_a: patients[0].interval_days,
        interval_b: patients[1].interval_days,
        method: "iterative",
        baseline: new Date().toLocaleDateString("en-CA"),
    });
    const [result, setResult] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const a = Number(form.interval_a);
        const b = Number(form.interval_b);
        const valid =
            Number.isInteger(a) &&
            Number.isInteger(b) &&
            a >= 1 &&
            a <= 365 &&
            b >= 1 &&
            b <= 365 &&
            /^\d{4}-\d{2}-\d{2}$/.test(form.baseline) &&
            form.patient_a !== form.patient_b;
        if (!valid) return undefined;
        let cancelled = false;
        const timer = setTimeout(async () => {
            setBusy(true);
            try {
                const next = await request("schedule", form);
                if (!cancelled) {
                    setResult(next);
                    setError("");
                }
            } catch (failure) {
                if (!cancelled) setError(failure.message);
            } finally {
                if (!cancelled) setBusy(false);
            }
        }, 250);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [form]);

    function change(key, value) {
        setError("");
        setForm((current) => ({ ...current, [key]: value }));
    }

    function selectPatient(key, intervalKey, value) {
        const patient = patients.find((item) => item.id === value);
        setForm((current) => ({
            ...current,
            [key]: value,
            [intervalKey]: patient.interval_days,
        }));
    }

    async function calculate(event) {
        event.preventDefault();
        setError("");
        setBusy(true);
        try {
            setResult(await request("schedule", form));
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <div className="section-intro">
                <div>
                    <span className="eyebrow">Studi kasus</span>
                    <h1>Tentukan jadwal kontrol bersama.</h1>
                </div>
                <p>
                    Tentukan interval kontrol masing-masing pasien. Euclid
                    menghitung FPB, lalu KPK menentukan kapan jadwal keduanya
                    bertemu.
                </p>
            </div>
            <div className="schedule-layout">
                <form className="panel schedule-form" onSubmit={calculate}>
                    <h3>Atur jadwal kontrol</h3>
                    <fieldset disabled={busy}>
                        {[
                            ["a", "Pasien pertama"],
                            ["b", "Pasien kedua"],
                        ].map(([key, label]) => (
                            <div className="patient-input" key={key}>
                                <label htmlFor={`patient-${key}`}>
                                    {label}
                                </label>
                                <select
                                    id={`patient-${key}`}
                                    value={form[`patient_${key}`]}
                                    onChange={(event) =>
                                        selectPatient(
                                            `patient_${key}`,
                                            `interval_${key}`,
                                            event.target.value,
                                        )
                                    }
                                >
                                    {patients.map((patient) => (
                                        <option
                                            key={patient.id}
                                            value={patient.id}
                                            disabled={
                                                patient.id ===
                                                form[
                                                    `patient_${key === "a" ? "b" : "a"}`
                                                ]
                                            }
                                        >
                                            {patient.id} · {patient.name}
                                        </option>
                                    ))}
                                </select>
                                <label
                                    className="interval-label"
                                    htmlFor={`interval-${key}`}
                                >
                                    Interval simulasi{" "}
                                    <span className="input-unit">
                                        <input
                                            id={`interval-${key}`}
                                            type="number"
                                            min="1"
                                            max="365"
                                            required
                                            value={form[`interval_${key}`]}
                                            onChange={(event) =>
                                                change(
                                                    `interval_${key}`,
                                                    event.target.value,
                                                )
                                            }
                                        />
                                        <span>hari</span>
                                    </span>
                                </label>
                            </div>
                        ))}
                        <div className="field">
                            <label htmlFor="baseline">
                                Tanggal acuan bersama
                            </label>
                            <input
                                id="baseline"
                                type="date"
                                required
                                min="2000-01-01"
                                max="2100-12-31"
                                value={form.baseline}
                                onChange={(event) =>
                                    change("baseline", event.target.value)
                                }
                            />
                            <small>
                                Kedua pasien diasumsikan kontrol pada tanggal
                                ini.
                            </small>
                        </div>
                        <div className="field">
                            <span id="method-label" className="field-label">
                                Algoritma FPB
                            </span>
                            <div
                                className="segmented"
                                role="group"
                                aria-labelledby="method-label"
                            >
                                {[
                                    ["iterative", "Iteratif"],
                                    ["recursive", "Rekursif"],
                                ].map(([value, label]) => (
                                    <label
                                        key={value}
                                        className={
                                            form.method === value
                                                ? "selected"
                                                : ""
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="method"
                                            value={value}
                                            checked={form.method === value}
                                            onChange={() =>
                                                change("method", value)
                                            }
                                        />
                                        <span>{label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <button
                            className="primary full"
                            disabled={busy}
                            type="submit"
                        >
                            {busy ? "Menghitung…" : "Hitung jadwal bersama"}
                            <span aria-hidden="true">→</span>
                        </button>
                    </fieldset>
                    {error && (
                        <p role="alert" className="error">
                            {error}
                        </p>
                    )}
                </form>
                <div
                    className={`panel schedule-result${busy && result ? " is-updating" : ""}`}
                    aria-live="polite"
                    aria-busy={busy}
                >
                    {result ? (
                        <>
                            <span className="eyebrow">
                                Kontrol bersama berikutnya
                            </span>
                            <h3 className="result-date" key={result.dates[0]}>
                                {formatDate(result.dates[0])}
                            </h3>
                            <p className="muted">
                                Setiap {result.lcm} hari setelah{" "}
                                {formatDate(result.baseline)}.
                            </p>
                            <div className="calculation">
                                <div>
                                    <span>FPB</span>
                                    <strong>{result.gcd}</strong>
                                </div>
                                <div>
                                    <span>KPK</span>
                                    <strong>
                                        {result.lcm}
                                        <small> hari</small>
                                    </strong>
                                </div>
                                <div>
                                    <span>Metode</span>
                                    <strong className="method-result">
                                        {result.method === "iterative"
                                            ? "Iteratif"
                                            : "Rekursif"}
                                    </strong>
                                </div>
                            </div>
                            <p className="formula">
                                KPK({result.intervals.join(", ")}) ={" "}
                                {result.intervals[0]} ÷ {result.gcd} ×{" "}
                                {result.intervals[1]} = {result.lcm}
                            </p>
                            <h4>Tiga pertemuan mendatang</h4>
                            <ol className="visit-list">
                                {result.dates.map((date, index) => (
                                    <li key={date}>
                                        <span className="visit-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span>{formatDate(date)}</span>
                                        <small>
                                            +{(index + 1) * result.lcm} hari
                                        </small>
                                    </li>
                                ))}
                            </ol>
                            <details className="trace">
                                <summary>
                                    Lihat langkah Euclid{" "}
                                    <span>
                                        {result.trace.length} operasi modulo
                                    </span>
                                </summary>
                                <div className="trace-lines">
                                    {result.trace.map((step, index) => (
                                        <p key={index}>
                                            {step.a} mod {step.b} ={" "}
                                            {step.remainder}
                                        </p>
                                    ))}
                                    <p>
                                        Basis: FPB({result.gcd}, 0) ={" "}
                                        {result.gcd}
                                    </p>
                                </div>
                            </details>
                        </>
                    ) : (
                        <div className="empty-schedule">
                            <div className="calendar-symbol" aria-hidden="true">
                                <span />
                                <b>6 : 8</b>
                                <span>24 hari</span>
                            </div>
                            <h3>Jadwal belum dihitung.</h3>
                            <p>
                                Pilih dua pasien dan hitung jadwalnya.
                                <br />
                                Contoh: interval 6 dan 8 hari bertemu setiap 24
                                hari.
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <aside className="case-story">
                <div>
                    <span className="eyebrow">Konteks studi kasus</span>
                    <h3>Data pasien. Interval yang bisa disimulasikan.</h3>
                    <p>
                        Nama dan data pasien mengikuti 100 sampel Healthcare
                        Dataset. Interval kontrol ditambahkan untuk simulasi
                        penjadwalan, bukan rekomendasi medis.
                    </p>
                    <p>
                        Kedua siklus dimulai pada tanggal acuan yang sama. FPB
                        menghubungkan kedua interval; KPK menentukan pertemuan
                        berikutnya.
                    </p>
                </div>
                <img
                    src="/images/koridor-rumah-sakit.png"
                    width="900"
                    height="900"
                    alt="Ruang tunggu fasilitas kesehatan yang terang"
                    loading="lazy"
                />
            </aside>
        </>
    );
}
