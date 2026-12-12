import React, { Suspense, lazy, useEffect, useRef } from "react";

const Globe = lazy(() => import("./Globe"));

const clamp = (value) => Math.max(0, Math.min(1, value));

export default function ScrollGlobe() {
    const section = useRef(null);
    const object = useRef(null);

    useEffect(() => {
        const element = section.current;
        const visual = object.current;
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        let start = 0;
        let distance = 1;
        let target = 0;
        let progress = 0;
        let visible = false;
        let frame;

        function paint() {
            progress += (target - progress) * 0.14;
            const scale = preference.matches
                ? 1
                : 0.66 + Math.sin(progress * Math.PI) * 0.76;
            visual.style.transform = `translateZ(0) scale(${scale})`;

            if (
                visible &&
                !document.hidden &&
                Math.abs(target - progress) > 0.0002
            ) {
                frame = requestAnimationFrame(paint);
            } else {
                frame = undefined;
            }
        }

        function update() {
            if (!visible) return;
            target = clamp((window.scrollY - start) / distance);
            if (!frame) frame = requestAnimationFrame(paint);
        }

        function measure() {
            const headerHeight =
                document.querySelector(".site-header")?.offsetHeight ?? 0;
            element.style.setProperty("--header-height", `${headerHeight}px`);
            element.style.setProperty(
                "--globe-animation-state",
                visible && !document.hidden && !preference.matches
                    ? "running"
                    : "paused",
            );
            const viewportHeight = window.innerHeight - headerHeight;
            start =
                element.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;
            distance = Math.max(1, element.offsetHeight - viewportHeight);
            update();
        }

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            visual.style.willChange =
                visible && !preference.matches ? "transform" : "auto";
            if (visible) measure();
            else {
                cancelAnimationFrame(frame);
                frame = undefined;
                element.style.setProperty("--globe-animation-state", "paused");
            }
        });

        observer.observe(element);
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", measure, { passive: true });
        preference.addEventListener("change", measure);
        document.addEventListener("visibilitychange", measure);
        measure();

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", measure);
            preference.removeEventListener("change", measure);
            document.removeEventListener("visibilitychange", measure);
        };
    }, []);

    return (
        <section
            ref={section}
            className="globe-scroll-section"
            aria-label="Globe layanan kesehatan"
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
                <div ref={object} className="globe-scroll-object">
                    <Suspense
                        fallback={
                            <div className="globe-loading" aria-hidden="true" />
                        }
                    >
                        <Globe suspended={false} />
                    </Suspense>
                </div>
            </div>
        </section>
    );
}
