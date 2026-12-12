import React, { useEffect, useState } from "react";

const slides = [
    {
        src: "/images/konsultasi-pasien.jpg",
        alt: "Dokter dan pasien saat konsultasi di ruang pemeriksaan",
        position: "center 42%",
    },
    {
        src: "/images/hero-ruang-rawat.jpg",
        alt: "Dokter dan perawat membahas catatan pasien di ruang rawat",
        position: "center 40%",
    },
    {
        src: "/images/hero-perawat-tablet.jpg",
        alt: "Perawat mencatat data pasien pada tablet",
        position: "center 35%",
    },
    {
        src: "/images/hero-diskusi-lorong.jpg",
        alt: "Dokter dan perawat berdiskusi di lorong rumah sakit",
        position: "center 38%",
    },
];

const interval = 6500;

export default function HeroSlides() {
    const [index, setIndex] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [hidden, setHidden] = useState(document.hidden);
    const [still, setStill] = useState(
        matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    const paused = hovered || hidden || still;

    useEffect(() => {
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        const onPreference = () => setStill(preference.matches);
        const onVisibility = () => setHidden(document.hidden);
        preference.addEventListener("change", onPreference);
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
            preference.removeEventListener("change", onPreference);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, []);

    useEffect(() => {
        if (paused) return undefined;
        const timer = setTimeout(
            () => setIndex((current) => (current + 1) % slides.length),
            interval,
        );
        return () => clearTimeout(timer);
    }, [index, paused]);

    return (
        <div
            className="home-hero-photo hero-slides"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {slides.map((slide, position) => (
                <img
                    key={slide.src}
                    className={position === index ? "is-active" : ""}
                    src={slide.src}
                    alt={slide.alt}
                    width="1800"
                    height="1200"
                    style={{ objectPosition: slide.position }}
                    loading={position === 0 ? "eager" : "lazy"}
                    fetchPriority={position === 0 ? "high" : "auto"}
                    aria-hidden={position === index ? undefined : "true"}
                />
            ))}
            <div className="hero-slide-controls" role="group" aria-label="Foto beranda">
                {slides.map((slide, position) => (
                    <button
                        key={slide.src}
                        type="button"
                        className={position === index ? "is-active" : ""}
                        aria-label={`Tampilkan foto ${position + 1} dari ${slides.length}`}
                        aria-current={position === index ? "true" : undefined}
                        onClick={() => setIndex(position)}
                    >
                        <span
                            key={position === index ? `${index}-${paused}` : "idle"}
                            style={{
                                animationDuration: `${interval}ms`,
                                animationPlayState: paused ? "paused" : "running",
                            }}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
