import Container from "./Container.jsx";
import ExternalLink from "./ExternalLink.jsx";
import SectionHeading from "./SectionHeading.jsx";
import TechTags from "./TechTags.jsx";

const JOBS = [
    {
        period: "Nov 2023 — Present",
        title: "Full Stack Developer",
        company: "Zinzo",
        url: "https://www.linkedin.com/company/zinzo-international",
        description:
            "Contribute to the development of an E-commerce & Healthcare web platform from the ground up, focusing on fast performance. Design and optimize database schemas, develop backend REST APIs with Flask (Python), and implement frontend UIs with React. Work on Shopify-related applications and integrations.",
        tags: [
            "React",
            "TypeScript",
            "Tailwind",
            "Python",
            "Flask",
            "PostgreSQL",
            "Docker",
            "Shopify",
        ],
    },
    {
        period: "Jun 2021 — Nov 2023",
        title: "Full Stack Developer",
        company: "Freelancer",
        description:
            "Delivered custom websites for multiple clients. Designed and implemented UI/UX layouts, handling both frontend and backend development to create complete, polished web solutions.",
        tags: ["React", "JavaScript", "CSS", "Node.js", "MongoDB"],
    },
];

function Company({ name, url }) {
    if (!url) return <span className="text-accent">{name}</span>;

    return (
        <ExternalLink
            href={url}
            className="inline-flex items-center gap-1 text-accent hover:text-link-hover hover:underline"
        >
            {name}
            <svg
                viewBox="0 0 24 24"
                className="size-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
            </svg>
        </ExternalLink>
    );
}

export default function Experience() {
    return (
        <section
            id="experience"
            className="bg-[linear-gradient(white_50px,var(--color-mist)_50px)] pt-[100px] pb-[50px]"
        >
            <Container>
                <SectionHeading className="mb-[50px] text-[42px]">
                    Experience
                </SectionHeading>
                <div className="flex flex-col gap-12">
                    {JOBS.map((job) => (
                        <article
                            key={job.period}
                            className="grid gap-4 rounded-lg p-6 transition-colors duration-200 hover:bg-white md:grid-cols-[200px_1fr] md:gap-8"
                        >
                            <span className="font-mono text-slate-500">
                                {job.period}
                            </span>
                            <div>
                                <h3 className="flex flex-wrap items-center gap-2 font-serif text-lg/[1.2] font-semibold">
                                    {job.title} ·
                                    <Company name={job.company} url={job.url} />
                                </h3>
                                <p className="mt-3 leading-[1.7] text-slate-600">
                                    {job.description}
                                </p>
                                <TechTags tags={job.tags} variant="accent" />
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
