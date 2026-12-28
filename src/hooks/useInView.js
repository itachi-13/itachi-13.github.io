import { useEffect, useState } from "react";

export function useInView(ref, threshold) {
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setInView(true);
                observer.disconnect();
            },
            { threshold },
        );

        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref, threshold]);

    return inView;
}
