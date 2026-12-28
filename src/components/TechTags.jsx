const VARIANTS = {
    neutral: "rounded bg-slate-200 text-slate-500",
    accent: "rounded-full bg-[rgb(13_148_136/0.1)] text-accent",
};

export default function TechTags({ tags, variant = "neutral" }) {
    return (
        <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
                <li
                    key={tag}
                    className={`px-3 py-1 text-xs font-medium ${VARIANTS[variant]}`}
                >
                    {tag}
                </li>
            ))}
        </ul>
    );
}
