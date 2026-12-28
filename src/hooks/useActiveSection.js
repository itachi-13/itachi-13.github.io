import { useEffect, useState } from "react";

export function useActiveSection(ids) {
    const [activeId, setActiveId] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const { isIntersecting, target } of entries) {
                    setActiveId((current) => {
                        if (isIntersecting) return target.id;
                        return current === target.id ? null : current;
                    });
                }
            },
            { rootMargin: "-35% 0px -65% 0px" },
        );

        for (const id of ids) observer.observe(document.getElementById(id));
        return () => observer.disconnect();
    }, [ids]);

    return activeId;
}
