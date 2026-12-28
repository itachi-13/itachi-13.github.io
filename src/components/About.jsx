import Container from "./Container.jsx";
import ProfileCard from "./ProfileCard.jsx";

export default function About() {
    return (
        <section
            id="about"
            className="bg-mist pt-[50px] md:mt-[950px] md:pt-[100px] lg:mt-[658px] lg:bg-white"
        >
            <Container>
                <div className="-mx-3 flex flex-wrap gap-y-5">
                    <div className="w-full px-3 md:w-7/12 lg:w-1/2">
                        <h2 className="font-serif text-xl/[1.2] font-semibold text-ink sm:text-2xl/[1.2] md:text-xl/[1.2] lg:text-[28px]/[0.9]">
                            Hi! I&apos;m a Full-Stack Developer who is{" "}
                            <span className="font-script text-[46px]/[0.4] text-brand sm:leading-[0.7] lg:text-[54px]/[0.9]">
                                passionate
                            </span>{" "}
                            about creating visually stunning websites.
                        </h2>
                        <div className="my-5 h-[5px] w-10 rounded-[10px] bg-brand" />
                        <div className="space-y-4 font-semibold max-md:mb-4">
                            <p>
                                I believe that great web developer requires
                                attention to detail, careful planning, and a
                                deep understanding of the user&apos;s needs.
                            </p>
                            <p>
                                I strive to provide exceptional user experiences
                                by combining my technical skills with a keen eye
                                for design and usability.
                            </p>
                            <p>
                                I enjoy taking on new challenges and learning
                                new technologies to stay ahead of the curve.
                            </p>
                            <p>
                                My experience has taught me the importance of
                                creating websites that are responsive,
                                accessible, and optimized for search engines.
                            </p>
                        </div>
                    </div>

                    <div className="w-full px-3 md:w-5/12 lg:w-1/2">
                        <ProfileCard />
                    </div>
                </div>
            </Container>
        </section>
    );
}
