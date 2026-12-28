import { useState } from "react";
import { useActiveSection } from "../hooks/useActiveSection.js";
import Header from "./Header.jsx";

const NAV_ITEMS = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
];
const SECTION_IDS = NAV_ITEMS.map(({ id }) => id);

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const activeId = useActiveSection(SECTION_IDS);

    return (
        <Header>
            <button
                type="button"
                aria-label="Toggle navigation"
                aria-expanded={open}
                aria-controls="main-nav"
                onClick={() => setOpen(!open)}
                className="cursor-pointer px-3 py-1 text-black/55 lg:hidden"
            >
                <svg
                    viewBox="0 0 30 30"
                    className="size-[30px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeMiterlimit="10"
                >
                    <path d="M4 7h22M4 15h22M4 23h22" />
                </svg>
            </button>

            <nav
                id="main-nav"
                className={`grid grow basis-full transition-[grid-template-rows,visibility] duration-350 lg:visible lg:basis-0 lg:grid-rows-[1fr] ${
                    open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                }`}
            >
                <ul className="flex flex-col overflow-hidden lg:flex-row">
                    {NAV_ITEMS.map(({ id, label }) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={
                                    activeId === id ? "location" : undefined
                                }
                                className={`relative m-2 block text-lg/[1.6] text-black transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-brand after:transition-transform after:duration-300 hover:text-black/70 max-lg:after:hidden lg:hover:after:scale-x-100 ${
                                    activeId === id
                                        ? "after:scale-x-100"
                                        : "after:scale-x-0"
                                }`}
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </Header>
    );
}
