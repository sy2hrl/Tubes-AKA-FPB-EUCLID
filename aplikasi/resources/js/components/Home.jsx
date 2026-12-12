import React from "react";
import ScrollGlobe from "./ScrollGlobe";

export default function Home({ onNavigate, patientCount }) {
    return (
        <>
            <section className="home-hero" aria-labelledby="home-title">
                <img
                    className="home-hero-photo"
                    src="/images/konsultasi-pasien.jpg"
                    width="1800"
                    height="1200"
                    alt="Dokter dan pasien saat konsultasi di ruang pemeriksaan"
                    fetchPriority="high"
                />
                <div className="home-hero-inner">
                    <div className="home-hero-copy">
                        <p className="home-kicker">
                            STUDI KASUS PENJADWALAN PASIEN
                        </p>
                        <h1 id="home-title">
                            Jadwal kontrol.
                            <br />
                            <span>
                                Temukan waktu
                                <br className="hero-line" /> bertemunya.
                            </span>
                        </h1>
                        <p>
                            Setiap pasien punya interval kontrol berbeda.
                            Gunakan Euclid untuk menghitung jadwal bersama, lalu
                            bandingkan dua cara kerjanya.
                        </p>
                        <button
                            className="primary hero-cta"
                            onClick={() => onNavigate("schedule")}
                        >
                            Susun jadwal kontrol{" "}
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>
            </section>
            <section className="home-actions" aria-label="Fitur aplikasi">
                <div className="wide-container home-actions-inner">
                    <button onClick={() => onNavigate("schedule")}>
                        <span>Jadwal kontrol</span>
                        <span aria-hidden="true">↗</span>
                    </button>
                    <button onClick={() => onNavigate("benchmark")}>
                        <span>Bandingkan waktu</span>
                        <span aria-hidden="true">↗</span>
                    </button>
                    <button onClick={() => onNavigate("dataset")}>
                        <span>Jelajahi dataset</span>
                        <span aria-hidden="true">↗</span>
                    </button>
                </div>
            </section>
            <ScrollGlobe onNavigate={onNavigate} />
            <section
                className="home-stories wide-container"
                aria-labelledby="stories-title"
            >
                <div className="home-section-heading">
                    <div>
                        <p className="home-kicker">DATA & PERHITUNGAN</p>
                        <h2 id="stories-title">
                            Dari catatan pasien
                            <br />
                            ke jadwal kontrol bersama.
                        </h2>
                    </div>
                    <p>
                        Mulai dari data, tentukan dua interval, dan lihat
                        bagaimana algoritma menyelesaikannya.
                    </p>
                </div>
                <div className="story-grid">
                    <article className="story">
                        <div className="story-photo">
                            <img
                                src="/images/catatan-kontrol.jpg"
                                width="1000"
                                height="667"
                                alt="Dokter dan pasien mendiskusikan catatan pemeriksaan"
                                loading="lazy"
                            />
                        </div>
                        <div className="story-content">
                            <p className="home-kicker">DATASET PASIEN</p>
                            <h3>
                                {patientCount} sampel.
                                <br />
                                Satu studi kasus yang bisa dicoba.
                            </h3>
                            <p>
                                Telusuri nama, usia, dan kondisi dari Healthcare
                                Dataset. Interval kontrol ditambahkan untuk
                                simulasi, dengan data sumber tetap
                                dipertahankan.
                            </p>
                            <button
                                className="story-link"
                                onClick={() => onNavigate("dataset")}
                            >
                                Lihat data pasien{" "}
                                <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </article>
                    <article className="story">
                        <div className="story-photo">
                            <img
                                src="/images/koridor-rumah-sakit.png"
                                width="900"
                                height="900"
                                alt="Ruang tunggu dan koridor fasilitas kesehatan"
                                loading="lazy"
                            />
                        </div>
                        <div className="story-content">
                            <p className="home-kicker">ITERATIF & REKURSIF</p>
                            <h3>
                                Hasil yang sama.
                                <br />
                                Waktu eksekusi yang bisa diuji.
                            </h3>
                            <p>
                                Atur jumlah pasangan interval. Kedua metode
                                diuji dengan masukan identik, lalu waktunya
                                ditampilkan dalam tabel dan grafik.
                            </p>
                            <button
                                className="story-link"
                                onClick={() => onNavigate("benchmark")}
                            >
                                Jalankan perbandingan{" "}
                                <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </article>
                </div>
            </section>
        </>
    );
}
