import React, {
    Suspense,
    lazy,
    useLayoutEffect,
    useRef,
    useState,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Globe = lazy(() => import("./Globe"));

export default function ScrollGlobe({ onNavigate }) {
    const section = useRef(null);
    const [scrollActive, setScrollActive] = useState(false);
    const object = useRef(null);
    const introduction = useRef(null);
    const explanation = useRef(null);
    const calculation = useRef(null);
    const timelineCard = useRef(null);
    const stepsCopy = useRef(null);

    useLayoutEffect(() => {
        const element = section.current;
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        const media = gsap.matchMedia();
        let visible = false;
        let scrolling = false;
        let resumeTimer;

        function measure() {
            const height =
                document.querySelector(".site-header")?.offsetHeight ?? 0;
            element.style.setProperty("--header-height", `${height}px`);
            return height;
        }

        function synchronizeBackground() {
            element.style.setProperty(
                "--globe-animation-state",
                visible && !scrolling && !document.hidden && !preference.matches
                    ? "running"
                    : "paused",
            );
        }

        function startScrolling() {
            clearTimeout(resumeTimer);
            scrolling = true;
            if (visible) setScrollActive(true);
            synchronizeBackground();
        }

        function finishScrolling() {
            clearTimeout(resumeTimer);
            resumeTimer = setTimeout(() => {
                scrolling = false;
                setScrollActive(false);
                synchronizeBackground();
            }, 250);
        }

        measure();
        ScrollTrigger.addEventListener("scrollStart", startScrolling);
        ScrollTrigger.addEventListener("scrollEnd", finishScrolling);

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
                            timelineCard.current,
                            stepsCopy.current,
                        ],
                        {
                            autoAlpha: 1,
                            clearProps: "transform",
                        },
                    );
                    return;
                }

                const stage = element.querySelector(".globe-sticky");
                const gutter = mobile ? 16 : 24;

                function fittedScale(limit) {
                    return Math.min(
                        limit,
                        (stage.clientWidth - gutter * 2) /
                            object.current.offsetWidth,
                        (stage.clientHeight - gutter * 2) /
                            object.current.offsetHeight,
                    );
                }

                function fittedOffset(axis, percent, scaleLimit) {
                    const size =
                        axis === "x"
                            ? object.current.offsetWidth
                            : object.current.offsetHeight;
                    const available =
                        axis === "x" ? stage.clientWidth : stage.clientHeight;
                    const travel = Math.max(
                        0,
                        (available - size * fittedScale(scaleLimit)) / 2 -
                            gutter,
                    );
                    return Math.min(percent, (travel / size) * 100);
                }
                gsap.set(introduction.current, { autoAlpha: 1, y: 0 });
                gsap.set(
                    [
                        calculation.current,
                        explanation.current,
                        timelineCard.current,
                        stepsCopy.current,
                    ],
                    {
                        autoAlpha: 0,
                        y: 36,
                    },
                );

                const timeline = gsap.timeline({
                    defaults: { ease: "none" },
                    scrollTrigger: {
                        trigger: element,
                        start: () => `top top+=${measure()}`,
                        end: () =>
                            `+=${Math.max(1, element.offsetHeight - (innerHeight - measure()))}`,
                        scrub: 0.3,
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
                    .fromTo(
                        object.current,
                        {
                            scale: () => fittedScale(0.66),
                            xPercent: () =>
                                mobile ? 0 : fittedOffset("x", 40, 0.66),
                            yPercent: () =>
                                mobile ? fittedOffset("y", 25, 0.66) : 0,
                            force3D: true,
                        },
                        {
                            scale: () => fittedScale(mobile ? 1.32 : 1.4),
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
                            scale: () => fittedScale(mobile ? 0.68 : 0.64),
                            xPercent: () =>
                                mobile ? 0 : fittedOffset("x", 40, 0.64),
                            yPercent: () =>
                                mobile ? fittedOffset("y", 32, 0.68) : 0,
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
                        timelineCard.current,
                        { autoAlpha: 1, y: 0, duration: 0.12 },
                        0.26,
                    )
                    .to(
                        timelineCard.current,
                        { autoAlpha: 0, y: -28, duration: 0.1 },
                        0.62,
                    )
                    .to(
                        stepsCopy.current,
                        { autoAlpha: 1, y: 0, duration: 0.12 },
                        0.24,
                    )
                    .to(
                        stepsCopy.current,
                        { autoAlpha: 0, y: -20, duration: 0.1 },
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
            setScrollActive(visible && scrolling);
            object.current.style.willChange =
                visible && !preference.matches ? "transform" : "auto";
            synchronizeBackground();
        });

        observer.observe(element);
        preference.addEventListener("change", synchronizeBackground);
        document.addEventListener("visibilitychange", synchronizeBackground);

        return () => {
            clearTimeout(resumeTimer);
            ScrollTrigger.removeEventListener("scrollStart", startScrolling);
            ScrollTrigger.removeEventListener("scrollEnd", finishScrolling);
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
                        <Globe suspended={scrollActive} />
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
                <div ref={stepsCopy} className="globe-steps" aria-hidden="true">
                    <p className="globe-eyebrow">02 · LANGKAH EUCLID</p>
                    <p className="globe-steps-line">
                        <span>FPB(6, 8)</span>
                        <i>→</i>
                        <span>FPB(8, 6)</span>
                        <i>→</i>
                        <span>FPB(6, 2)</span>
                        <i>→</i>
                        <span>
                            FPB(2, 0) <b>= 2</b>
                        </span>
                    </p>
                </div>
                <div
                    ref={timelineCard}
                    className="globe-timeline"
                    aria-hidden="true"
                >
                    <p className="globe-timeline-title">Garis waktu, 24 hari pertama</p>
                    {[
                        ["a", "Pasien A", 6, [6, 12, 18, 24]],
                        ["b", "Pasien B", 8, [8, 16, 24]],
                    ].map(([key, label, step, days]) => (
                        <div className={`tl-track tl-${key}`} key={key}>
                            <span className="tl-label">
                                {label}
                                <b>tiap {step} hari</b>
                            </span>
                            <div className="tl-line">
                                {days.map((day) => (
                                    <i
                                        key={day}
                                        className={day === 24 ? "tl-meet-dot" : ""}
                                        style={{
                                            "--p": day / 24,
                                            "--d": `${(day / 24) * 5.4}s`,
                                        }}
                                    >
                                        <em>{day}</em>
                                    </i>
                                ))}
                            </div>
                        </div>
                    ))}
                    <p className="tl-meet">Bertemu di hari ke-24</p>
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
