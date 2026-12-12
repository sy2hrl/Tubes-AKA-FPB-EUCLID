import { useCallback, useEffect, useRef, useState } from "react";

export default function useSmartNavbar() {
    const [hidden, setHidden] = useState(false);
    const hiddenRef = useRef(false);

    const reveal = useCallback(() => {
        hiddenRef.current = false;
        setHidden(false);
    }, []);

    useEffect(() => {
        let previous = Math.max(0, window.scrollY);
        let travel = 0;
        let direction = 0;
        let frame;

        function update() {
            const current = Math.max(0, window.scrollY);
            const difference = current - previous;
            const nextDirection = Math.sign(difference);

            if (nextDirection !== direction) travel = 0;
            travel += difference;
            direction = nextDirection;
            previous = current;
            frame = undefined;

            const shouldHide = current > 160 && travel > 12;
            const shouldReveal = current < 96 || travel < -8;

            if (shouldHide && !hiddenRef.current) {
                hiddenRef.current = true;
                setHidden(true);
            } else if (shouldReveal && hiddenRef.current) {
                hiddenRef.current = false;
                setHidden(false);
            }
        }

        function onScroll() {
            if (!frame) frame = requestAnimationFrame(update);
        }

        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return { hidden, reveal };
}
