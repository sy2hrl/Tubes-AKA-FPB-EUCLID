import React, { useState } from "react";

const conditions = {
    Cancer: "Kanker",
    Obesity: "Obesitas",
    Diabetes: "Diabetes",
    Asthma: "Asma",
    Hypertension: "Hipertensi",
    Arthritis: "Artritis",
};

export default function Dataset({ patients }) {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(0);
    const filtered = patients.filter((patient) =>
        `${patient.id} ${patient.name} ${patient.condition} ${conditions[patient.condition] ?? ""}`
            .toLowerCase()
            .includes(query.toLowerCase()),
    );
    const pages = Math.max(1, Math.ceil(filtered.length / 10));
    const currentPage = Math.min(page, pages - 1);

    return (
        <>
            <div className="section-intro">
                <div>
                    <span className="eyebrow">Healthcare Dataset</span>
                    <h1>Data di balik studi kasus.</h1>
                </div>
                <p>
                    100 baris pertama dari salinan dataset Kaggle. Nama sumber
                    dipertahankan; interval kontrol ditambahkan sebagai asumsi
                    simulasi.
                </p>
            </div>
            <section className="panel table-panel">
                <div className="dataset-toolbar">
                    <div>
                        <h3>Sampel pasien</h3>
                        <p className="muted">
                            {filtered.length} dari {patients.length} pasien
                        </p>
                    </div>
                    <label className="search-label">
                        <span className="sr-only">
                            Cari pasien atau kondisi
                        </span>
                        <input
                            type="search"
                            placeholder="Cari nama atau kondisi"
                            value={query}
                            onChange={(event) => {
                                setQuery(event.target.value);
                                setPage(0);
                            }}
                        />
                    </label>
                </div>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">ID</th>
                                <th scope="col">Nama pasien</th>
                                <th scope="col">Usia</th>
                                <th scope="col">Jenis kelamin</th>
                                <th scope="col">Kondisi</th>
                                <th scope="col">Interval simulasi</th>
                                <th scope="col">Baris sumber</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered
                                .slice(currentPage * 10, currentPage * 10 + 10)
                                .map((patient) => (
                                    <tr key={patient.id}>
                                        <td className="muted">{patient.id}</td>
                                        <th scope="row">{patient.name}</th>
                                        <td>{patient.age}</td>
                                        <td>
                                            {patient.gender === "Male"
                                                ? "Laki-laki"
                                                : patient.gender === "Female"
                                                  ? "Perempuan"
                                                  : patient.gender}
                                        </td>
                                        <td>
                                            {conditions[patient.condition] ??
                                                patient.condition}
                                        </td>
                                        <td>{patient.interval_days} hari</td>
                                        <td>{patient.source_row}</td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                    {!filtered.length && (
                        <p className="no-results">
                            Tidak ada pasien yang cocok dengan pencarian.
                        </p>
                    )}
                </div>
                <div className="pagination">
                    <span>
                        Halaman {currentPage + 1} dari {pages}
                    </span>
                    <div>
                        <button
                            className="secondary"
                            disabled={currentPage === 0}
                            onClick={() => setPage(currentPage - 1)}
                        >
                            Sebelumnya
                        </button>
                        <button
                            className="secondary"
                            disabled={currentPage === pages - 1}
                            onClick={() => setPage(currentPage + 1)}
                        >
                            Berikutnya
                        </button>
                    </div>
                </div>
            </section>
            <aside className="footnote">
                <strong>Sumber dan pengolahan.</strong>{" "}
                <a
                    href="https://www.kaggle.com/datasets/prasad22/healthcare-dataset"
                    target="_blank"
                    rel="noreferrer"
                >
                    Healthcare Dataset — Prasad Patil
                </a>
                , melalui{" "}
                <a
                    href="https://github.com/Marvan-IT/Healthcare-Data-Analysis/blob/020b4a0f975ad08427ef36e0f9501e7eb72aaf74/data/healthcare_dataset.csv"
                    target="_blank"
                    rel="noreferrer"
                >
                    salinan CSV di GitHub
                </a>
                . Dataset bersifat sintetis. Nama, usia, dan kondisi mengikuti
                CSV sumber. ID dan interval simulasi ditambahkan oleh aplikasi,
                bukan kolom asli Kaggle.
            </aside>
        </>
    );
}
