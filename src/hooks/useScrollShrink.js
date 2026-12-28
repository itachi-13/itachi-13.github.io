import { useEffect } from "react";

const START = 100;

function getShrink() {
    if (window.innerWidth >= 992) return { end: 470, divisor: 1850 };
    if (window.innerWidth >= 768) return { end: 800, divisor: 3500 };
    return { end: START, divisor: 1 };
}

export function useScrollShrink(ref) {
    useEffect(() => {
        const element = ref.current;

        function update() {
            const { end, divisor } = getShrink();
            const travelled =
                Math.min(Math.max(window.scrollY, START), end) - START;
            element.style.transform = `scale(${1 - travelled / divisor})`;
        }

        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [ref]);
}
