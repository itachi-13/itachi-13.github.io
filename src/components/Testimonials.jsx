import { useEffect, useRef, useState } from "react";
import avatar from "../assets/avatar.jpg";
import karimKhan from "../assets/karim-khan.jpg";
import mennoLanting from "../assets/menno-lanting.png";
import quotations from "../assets/quotations.svg";
import rightArrow from "../assets/right-arrow.svg";
import { LINKEDIN_URL } from "../links.js";
import ExternalLink from "./ExternalLink.jsx";
import SectionHeading from "./SectionHeading.jsx";

const TESTIMONIALS = [
    {
        quote: "Working with Ameer has been a great experience. His contributions have made a real impact on our projects' success.",
        author: "Menno Lanting",
        photo: mennoLanting,
        url: "https://www.linkedin.com/in/mclanting/",
    },
    {
        quote: "Ameer's expertise in React and Python, along with his understanding of modern web technologies, has greatly improved our development workflow.",
        author: "Karim Khan",
        photo: karimKhan,
        url: "https://www.linkedin.com/in/karim-khan-b44b55261/",
    },
    {
        quote: "I'm a hardworking, dedicated person who always strives to do my best and make a meaningful contribution in everything I do.",
        author: "Ameer Ibrahim",
        photo: avatar,
        url: LINKEDIN_URL,
    },
];

const POSITIONS = [
    "-translate-x-[1200px] opacity-0",
    "-translate-x-[600px] opacity-50",
    "translate-x-0",
    "translate-x-[600px] opacity-50",
    "translate-x-[1200px] opacity-0",
    "translate-x-[1800px] opacity-0",
];

// Each quote appears twice so one is always waiting off-screen on both sides.
const SLIDES = [...TESTIMONIALS, ...TESTIMONIALS];

const AUTOPLAY_MS = 5000;
const SWIPE_PX = 40;
const NEXT = 1;
const PREVIOUS = -1;

function Arrow({ label, className, onClick }) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            className={`absolute top-[300px] flex size-10 cursor-pointer items-center justify-center rounded-full border border-black max-sm:hidden ${className}`}
        >
            <img src={rightArrow} alt="" className="w-[18px]" />
        </button>
    );
}

export default function Testimonials() {
    const [{ offset, direction }, setSlider] = useState({
        offset: 0,
        direction: NEXT,
    });
    const swipeStartX = useRef(null);

    const slide = (step) =>
        setSlider((current) => ({
            offset: current.offset + step,
            direction: step,
        }));

    useEffect(() => {
        const timer = setTimeout(() => slide(direction), AUTOPLAY_MS);
        return () => clearTimeout(timer);
    }, [offset, direction]);

    function handleTouchMove(event) {
        if (swipeStartX.current === null) return;
        const distance = event.touches[0].pageX - swipeStartX.current;
        if (Math.abs(distance) <= SWIPE_PX) return;
        swipeStartX.current = null;
        slide(distance > 0 ? PREVIOUS : NEXT);
    }

    return (
        <section
            id="testimonials"
            className="relative h-[470px] overflow-hidden bg-[linear-gradient(white_50px,var(--color-mist)_50px)] pt-[100px] text-center text-black"
        >
            <SectionHeading className="text-[26px] md:text-[42px]">
                Testimonials
            </SectionHeading>
            <div className="mx-auto mt-5 h-[5px] w-10 rounded-[10px] bg-brand" />

            <Arrow
                label="Next testimonial"
                onClick={() => slide(NEXT)}
                className="left-[calc(50%+200px)] md:left-[calc(50%+260px)]"
            />
            <Arrow
                label="Previous testimonial"
                onClick={() => slide(PREVIOUS)}
                className="left-[calc(50%-240px)] rotate-180 md:left-[calc(50%-300px)]"
            />

            <div
                onTouchStart={(event) => {
                    swipeStartX.current = event.touches[0].pageX;
                }}
                onTouchMove={handleTouchMove}
            >
                {SLIDES.map(({ quote, author, photo, url }, index) => {
                    const position =
                        (((index - offset) % SLIDES.length) + SLIDES.length) %
                        SLIDES.length;

                    return (
                        <figure
                            key={index}
                            inert={position < 1 || position > 3}
                            className={`absolute top-[200px] left-[calc(50%-160px)] w-80 font-semibold transition duration-1000 sm:left-[calc(50%-200px)] sm:w-[400px] md:left-[calc(50%-250px)] md:w-[500px] ${POSITIONS[position]}`}
                        >
                            <img
                                src={quotations}
                                alt=""
                                className="mx-auto size-[100px] rotate-180"
                            />
                            <blockquote>{quote}</blockquote>
                            <figcaption className="mt-4">
                                <ExternalLink
                                    href={url}
                                    className="inline-flex items-center gap-[14.5px] hover:text-link-hover"
                                >
                                    <img
                                        src={photo}
                                        alt=""
                                        className="w-[60px] rounded-full"
                                    />
                                    {author}
                                </ExternalLink>
                            </figcaption>
                        </figure>
                    );
                })}
            </div>
        </section>
    );
}
