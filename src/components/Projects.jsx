import Container from "./Container.jsx";
import ExternalLink from "./ExternalLink.jsx";
import SectionHeading from "./SectionHeading.jsx";
import TechTags from "./TechTags.jsx";

function ProjectLink(props) {
    return <ExternalLink className="font-medium" {...props} />;
}

const PROJECTS = [
    {
        title: "Full-Stack Web Apps",
        description: (
            <>
                Building custom platforms from the ground up with robust
                backends and dynamic, scalable frontends. Projects like{" "}
                <ProjectLink href="https://amritanutrition.com">
                    Amrita Nutrition
                </ProjectLink>
                , a comprehensive e-commerce and healthcare platform, showcase
                performance, and real-world business logic.
            </>
        ),
        tags: [
            "React",
            "TypeScript",
            "Tailwind",
            "Python",
            "Flask",
            "PostgreSQL",
            "Docker",
        ],
    },
    {
        title: "Shopify Ecosystem",
        description:
            "Extending Shopify functionality through API integrations, custom app development, and optimized store builds. From conversion-focused features to operational tools — check out Hotshop and CRO apps built to scale with merchants.",
        tags: [
            "Liquid",
            "Next.js",
            "TypeScript",
            "Tailwind",
            "GraphQL",
            "PostgreSQL",
        ],
    },
    {
        title: "Corporate & Landing Websites",
        description: (
            <>
                Designing and developing corporate websites with clean UX and
                admin dashboards for easy content management. A good example is
                the <ProjectLink href="https://zinzo.com">Zinzo</ProjectLink>{" "}
                website, built to be fast, maintainable, and aligned with brand
                identity.
            </>
        ),
        tags: ["Next.js", "TypeScript", "Tailwind", "i18next", "PostgreSQL"],
    },
    {
        title: "Side Projects & Experiments",
        description: (
            <>
                Continuously building useful applications in my free time to
                explore ideas and solve real problems. One example is the{" "}
                <ProjectLink href="https://duhok-electricity-price.netlify.app">
                    Duhok electricity
                </ProjectLink>{" "}
                web app, created to help users track electricity pricing clearly
                and efficiently.
            </>
        ),
        tags: [
            "Next.js",
            "TypeScript",
            "Tailwind",
            "i18next",
            "Node.js",
            "MongoDB",
        ],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="bg-white pt-[100px] pb-[50px]">
            <Container>
                <SectionHeading className="mb-[50px] text-[42px]">
                    Projects
                </SectionHeading>
                <div className="grid gap-6 md:grid-cols-2">
                    {PROJECTS.map(({ title, description, tags }) => (
                        <article
                            key={title}
                            className="group rounded-lg border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-accent hover:bg-slate-100"
                        >
                            <h3 className="font-serif text-lg/[1.2] font-semibold transition-colors duration-200 group-hover:text-accent">
                                {title}
                            </h3>
                            <p className="mt-6 leading-[1.7] text-slate-600">
                                {description}
                            </p>
                            <TechTags tags={tags} />
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
