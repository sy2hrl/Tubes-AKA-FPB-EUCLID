import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import useSmartNavbar from "./hooks/useSmartNavbar";
import Home from "./components/Home";
import Schedule from "./components/Schedule";
import Benchmark from "./components/Benchmark";
import Dataset from "./components/Dataset";
import "../css/app.css";
import "../css/site.css";

const tabs = [
    ["home", "Beranda"],
    ["schedule", "Jadwal kontrol"],
    ["benchmark", "Perbandingan waktu"],
    ["dataset", "Dataset pasien"],
];

function App() {
    const [tab, setTab] = useState("home");
    const navbar = useSmartNavbar();
    const [patients, setPatients] = useState([]);
    const [error, setError] = useState("");
    const [benchmark, setBenchmark] = useState(null);

    function loadPatients() {
        setError("");
        request("patients")
            .then((result) => setPatients(result.patients))
            .catch((failure) => setError(failure.message));
    }

    function navigate(nextTab) {
        navbar.reveal();
        setTab(nextTab);
        window.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
        });
    }

    useEffect(loadPatients, []);
    useEffect(() => {
        document.title = `Euclid — ${tabs.find(([key]) => key === tab)[1]}`;
    }, [tab]);

    return (
        <>
            <a className="skip-link" href="#main">
                Lewati navigasi
            </a>
            <div className="utility-bar">
                <div className="wide-container">
                    <span>
                        Tugas Besar Analisis Kompleksitas Algoritma · 2026/2027
                    </span>
                    <a
                        href="https://github.com/sy2hrl/Tubes-AKA-FPB-EUCLID"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Repositori kelompok ↗
                    </a>
                </div>
            </div>
            <header
                className={`site-header${navbar.hidden ? " is-hidden" : ""}`}
                onFocusCapture={navbar.reveal}
            >
                <div className="wide-container site-header-inner">
                    <a
                        className="wordmark"
                        href="/"
                        aria-label="Euclid, halaman utama"
                        onClick={(event) => {
                            event.preventDefault();
                            navigate("home");
                        }}
                    >
                        euclid<span className="wordmark-dot">.</span>
                        <small>Penjadwalan pasien</small>
                    </a>
                    <nav
                        className="site-navigation"
                        aria-label="Halaman aplikasi"
                    >
                        {tabs.map(([key, label]) => (
                            <button
                                key={key}
                                type="button"
                                aria-current={tab === key ? "page" : undefined}
                                className={tab === key ? "active" : ""}
                                onClick={() => navigate(key)}
                            >
                                {label}
                            </button>
                        ))}
                    </nav>
                </div>
            </header>
            <main
                id="main"
                key={tab}
                className={
                    tab === "home"
                        ? "homepage"
                        : "container main-content tool-page"
                }
            >
                {error ? (
                    <div className="panel loading-state">
                        <h2>Dataset belum dapat dimuat.</h2>
                        <p role="alert" className="error">
                            {error}
                        </p>
                        <button className="primary" onClick={loadPatients}>
                            Coba lagi
                        </button>
                    </div>
                ) : patients.length === 0 ? (
                    <p role="status" className="loading-state">
                        Memuat dataset pasien…
                    </p>
                ) : (
                    <>
                        {tab === "home" && (
                            <Home
                                onNavigate={navigate}
                                patientCount={patients.length}
                            />
                        )}
                        {tab === "schedule" && <Schedule patients={patients} />}
                        {tab === "benchmark" && (
                            <Benchmark
                                result={benchmark}
                                setResult={setBenchmark}
                            />
                        )}
                        {tab === "dataset" && <Dataset patients={patients} />}
                    </>
                )}
            </main>
            <footer className="site-footer">
                <div className="wide-container footer-inner">
                    <div>
                        <span className="footer-brand">euclid.</span>
                        <p>
                            Studi kasus penjadwalan kontrol pasien
                            <br />
                            dengan algoritma Euclid iteratif dan rekursif.
                        </p>
                    </div>
                    <div>
                        <span>Tugas Besar AKA 2026/2027</span>
                        <p>
                            Telkom University
                            <br />
                            Kelompok FPB
                        </p>
                    </div>
                    <div>
                        <span>Anggota kelompok</span>
                        <p>
                            Sattvika Sanika Vyshalani
                            <br />
                            Sa'ad Syahrul Adhim Iswanto
                            <br />
                            Drajat Akbar Dzakwan
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}

createRoot(document.getElementById("root")).render(<App />);
