import React, { Suspense, lazy, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Globe = lazy(() => import("./Globe"));

export default function ScrollGlobe({ onNavigate }) {
    const section = useRef(null);
    const object = useRef(null);
    const introduction = useRef(null);
    const explanation = useRef(null);
    const calculation = useRef(null);

    useLayoutEffect(() => {
        const element = section.current;
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        const media = gsap.matchMedia();
        let visible = false;

        function measure() {
            const height =
                document.querySelector(".site-header")?.offsetHeight ?? 0;
            element.style.setProperty("--header-height", `${height}px`);
            return height;
        }

        function synchronizeBackground() {
            element.style.setProperty(
                "--globe-animation-state",
                visible && !document.hidden && !preference.matches
                    ? "running"
                    : "paused",
            );
        }

        measure();

        media.add(
            {
                mobile: "(max-width: 700px)",
                desktop: "(min-width: 701px)",
                reduced: "(prefers-reduced-motion: reduce)",
            },
            ({ conditions }) => {
                const { mobile, reduced } = conditions;

                if (reduced) {
                    gsap.set(object.current, { clearProps: "transform" });
                    gsap.set(
                        [
                            introduction.current,
                            calculation.current,
                            explanation.current,
                        ],
                        {
                            autoAlpha: 1,
                            clearProps: "transform",
                        },
                    );
                    return;
                }

                gsap.set(object.current, {
                    scale: 0.66,
                    xPercent: mobile ? 0 : 40,
                    yPercent: mobile ? 25 : 0,
                    force3D: true,
                });
                gsap.set(introduction.current, { autoAlpha: 1, y: 0 });
                gsap.set([calculation.current, explanation.current], {
                    autoAlpha: 0,
                    y: 36,
                });

                const timeline = gsap.timeline({
                    defaults: { ease: "none" },
                    scrollTrigger: {
                        trigger: element,
                        start: () => `top top+=${measure()}`,
                        end: () =>
                            `+=${Math.max(1, element.offsetHeight - (innerHeight - measure()))}`,
                        scrub: 0.7,
                        invalidateOnRefresh: true,
                        onRefreshInit: measure,
                    },
                });

                timeline
                    .to(
                        introduction.current,
                        { autoAlpha: 0, y: -36, duration: 0.1 },
                        0.12,
                    )
                    .to(
                        object.current,
                        {
                            scale: mobile ? 1.32 : 1.4,
                            xPercent: 0,
                            yPercent: 0,
                            duration: 0.36,
                            ease: "power1.inOut",
                        },
                        0,
                    )
                    .to(
                        object.current,
                        {
                            scale: mobile ? 0.68 : 0.64,
                            xPercent: mobile ? 0 : 40,
                            yPercent: mobile ? 32 : 0,
                            duration: 0.4,
                            ease: "power1.inOut",
                        },
                        0.6,
                    )
                    .to(
                        calculation.current,
                        { autoAlpha: 1, y: 0, duration: 0.12 },
                        0.22,
                    )
                    .to(
                        calculation.current,
                        { autoAlpha: 0, y: -28, duration: 0.1 },
                        0.62,
                    )
                    .to(
                        explanation.current,
                        { autoAlpha: 1, y: 0, duration: 0.18 },
                        0.72,
                    );
            },
            element,
        );

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            object.current.style.willChange =
                visible && !preference.matches ? "transform" : "auto";
            synchronizeBackground();
        });

        observer.observe(element);
        preference.addEventListener("change", synchronizeBackground);
        document.addEventListener("visibilitychange", synchronizeBackground);

        return () => {
            media.revert();
            observer.disconnect();
            preference.removeEventListener("change", synchronizeBackground);
            document.removeEventListener(
                "visibilitychange",
                synchronizeBackground,
            );
        };
    }, []);

    return (
        <section
            ref={section}
            className="globe-scroll-section"
            aria-labelledby="globe-story-title"
        >
            <div className="globe-sticky">
                <div
                    className="globe-background"
                    style={{
                        backgroundImage: "url('/images/latar-globe.svg')",
                    }}
                    aria-hidden="true"
                />
                <div className="orbit-plane orbit-one" aria-hidden="true" />
                <div className="orbit-plane orbit-two" aria-hidden="true" />
                <div
                    ref={introduction}
                    className="globe-copy globe-introduction"
                >
                    <p className="globe-eyebrow">01 · INTERVAL KONTROL</p>
                    <h2 id="globe-story-title">
                        Dua pasien.
                        <br />
                        <span>Dua interval kontrol.</span>
                    </h2>
                    <p className="globe-description">
                        Interval yang berbeda dapat bertemu pada tanggal yang
                        sama.
                    </p>
                </div>
                <div ref={object} className="globe-scroll-object">
                    <Suspense
                        fallback={
                            <div className="globe-loading" aria-hidden="true" />
                        }
                    >
                        <Globe suspended={false} />
                    </Suspense>
                </div>
                <div ref={calculation} className="globe-copy globe-calculation">
                    <div className="note-toolbar">
                        <div
                            className="note-window-controls"
                            aria-hidden="true"
                        >
                            <i />
                            <i />
                            <i />
                        </div>
                        <span>Catatan Euclid</span>
                    </div>
                    <div className="note-content">
                        <p className="note-label">
                            Faktor persekutuan terbesar
                        </p>
                        <h3>
                            FPB(6, 8) <span>= 2</span>
                        </h3>
                        <ol
                            className="globe-equations"
                            aria-label="Langkah perhitungan Euclid"
                        >
                            <li>
                                <span>6 mod 8</span>
                                <strong>= 6</strong>
                            </li>
                            <li>
                                <span>8 mod 6</span>
                                <strong>= 2</strong>
                            </li>
                            <li>
                                <span>6 mod 2</span>
                                <strong>= 0</strong>
                            </li>
                        </ol>
                        <p className="globe-description">
                            Berhenti saat sisa pembagian menjadi 0. Pembagi
                            terakhir, 2, adalah FPB kedua interval.
                        </p>
                    </div>
                </div>
                <div ref={explanation} className="globe-copy globe-explanation">
                    <p className="globe-eyebrow">03 · JADWAL BERSAMA</p>
                    <h3>
                        6 hari dan 8 hari.
                        <br />
                        <span>Bertemu setiap 24 hari.</span>
                    </h3>
                    <p className="globe-description">
                        Euclid menghasilkan FPB 2. Dari sana, KPK 24 menentukan
                        periode kontrol bersama berikutnya.
                    </p>
                    <button
                        type="button"
                        className="globe-story-action"
                        onClick={() => onNavigate("schedule")}
                    >
                        Coba perhitungannya <span aria-hidden="true">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
