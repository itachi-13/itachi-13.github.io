import { useRef } from "react";
import diagonalLines from "../assets/diagonal-lines.svg";
import githubIcon from "../assets/github-icon.svg";
import letsTalkIcon from "../assets/lets-talk.svg";
import linkedinIcon from "../assets/linkedin-icon.svg";
import pattern1 from "../assets/pattern-1.svg";
import pattern2 from "../assets/pattern-2.svg";
import personalPhoto from "../assets/personal-photo.png";
import { useScrollShrink } from "../hooks/useScrollShrink.js";
import { GITHUB_URL, LINKEDIN_URL } from "../links.js";
import Container from "./Container.jsx";
import ExternalLink from "./ExternalLink.jsx";

const SOCIAL_LINKS = [
    { label: "GitHub", href: GITHUB_URL, icon: githubIcon },
    { label: "LinkedIn", href: LINKEDIN_URL, icon: linkedinIcon },
];

function Pattern({ src, className }) {
    return (
        <div
            className={`absolute z-10 grid grid-cols-[repeat(5,20px)] gap-x-[4.5px] gap-y-[3px] ${className}`}
        >
            {Array.from({ length: 10 }, (_, index) => (
                <img key={index} src={src} alt="" />
            ))}
        </div>
    );
}

function Portrait() {
    return (
        <div className="relative h-[300px] w-[350px] bg-linear-to-r/srgb from-[#fadbff] to-[#38033d] shadow-[5px_10px_#670ce63f]">
            <img
                src={personalPhoto}
                alt=""
                className="absolute bottom-0 left-[30px] w-[300px]"
            />
            <Pattern src={pattern1} className="top-[6.5px] left-3" />
            <Pattern src={pattern2} className="-top-[33.5px] -left-[35px]" />
            <div
                className="absolute -bottom-2.5 -left-5 h-[50px] w-[150px] rounded-l-[30px]"
                style={{ backgroundImage: `url("${diagonalLines}")` }}
            />
        </div>
    );
}

export default function Hero() {
    const contentRef = useRef(null);
    useScrollShrink(contentRef);

    return (
        <section
            id="home"
            className="bg-lavender pt-[200px] pb-[50px] md:fixed md:inset-x-0 md:top-0 md:-z-1 md:pb-[70px] lg:h-[658px] lg:pb-[50px]"
        >
            <Container ref={contentRef}>
                <div className="-mx-3 flex flex-wrap justify-center gap-[50px] lg:flex-nowrap lg:justify-start lg:gap-0">
                    <Portrait />

                    <div className="w-[400px] max-w-full text-center max-sm:px-5 lg:w-auto lg:flex-1 lg:pr-3 lg:pl-[100px] lg:text-left">
                        <h1 className="mb-5 font-serif text-[32px] leading-[1.2] font-semibold text-ink sm:text-[46px] lg:mb-2">
                            Ameer Ibrahim
                        </h1>
                        <h2 className="mb-9 bg-linear-to-r/srgb from-[rgb(142_10_10/0.994)] to-[blue] bg-clip-text font-serif text-2xl/[1.2] font-semibold text-transparent sm:text-[32px] md:w-[400px] xl:w-[600px]">
                            Transforming ideas into interactive websites
                        </h2>

                        <div className="flex justify-center gap-5 lg:justify-start">
                            <a
                                href="/contact.html"
                                className="flex items-center gap-[18px] rounded-[15px] bg-[#996ec5] py-[13px] pr-[19px] pl-[15px] text-white transition-colors duration-1000 hover:bg-[#634383]"
                            >
                                Let&apos;s Talk
                                <img
                                    src={letsTalkIcon}
                                    alt=""
                                    className="w-[18px]"
                                />
                            </a>
                            <a
                                href="/ameer-ibrahim-cv.pdf"
                                download="Ameer Ibrahim CV.pdf"
                                target="_blank"
                                className="rounded-[15px] px-[15px] py-[13px] text-black shadow-[2px_2px_#ccc] transition-colors duration-1000 hover:bg-[#a08da2] hover:text-white"
                            >
                                Download CV
                            </a>
                        </div>

                        <div className="mt-[38px] grid grid-cols-[100px_100px_repeat(3,40px)] items-center gap-2.5 max-md:justify-center max-[361px]:grid-cols-[100px_80px_repeat(3,30px)] md:mt-[43px]">
                            <p>Check Out My</p>
                            <div className="h-0.5 bg-[#ccc]" />
                            {SOCIAL_LINKS.map(({ label, href, icon }) => (
                                <ExternalLink
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="flex h-10 items-center justify-center rounded-full bg-[#ccc] transition-colors duration-1000 hover:bg-[#ddd] max-[361px]:h-[30px]"
                                >
                                    <img
                                        src={icon}
                                        alt=""
                                        className="size-6 max-[361px]:size-5"
                                    />
                                </ExternalLink>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
