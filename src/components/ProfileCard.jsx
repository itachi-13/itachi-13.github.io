import { useRef } from "react";
import facebookIcon from "../assets/facebook-icon.svg";
import instagramIcon from "../assets/instagram-icon.svg";
import linkedinIcon from "../assets/linkedin-icon.svg";
import locationIcon from "../assets/location-icon.svg";
import mailIcon from "../assets/mail.svg";
import phoneIcon from "../assets/phone.svg";
import cardBottom from "../assets/profile-card-bottom.png";
import profilePicture from "../assets/profile-picture.jpg";
import xIcon from "../assets/x-icon.svg";
import { useInView } from "../hooks/useInView.js";
import { EMAIL, LINKEDIN_URL, PHONE, PHONE_HREF } from "../links.js";
import ExternalLink from "./ExternalLink.jsx";

const CONTACT_ITEMS = [
    { icon: mailIcon, href: `mailto:${EMAIL}`, text: EMAIL },
    { icon: phoneIcon, href: PHONE_HREF, text: PHONE },
    {
        icon: locationIcon,
        href: "https://goo.gl/maps/m7cCRA7y5SVR2wq76",
        text: "Duhok",
    },
];

const SOCIAL_LINKS = [
    { label: "X", href: "https://x.com", icon: xIcon },
    {
        label: "Facebook",
        href: "https://www.facebook.com",
        icon: facebookIcon,
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com",
        icon: instagramIcon,
    },
    { label: "LinkedIn", href: LINKEDIN_URL, icon: linkedinIcon },
];

export default function ProfileCard() {
    const cardRef = useRef(null);
    const inView = useInView(cardRef, 0.25);

    return (
        <div
            ref={cardRef}
            className={`relative mx-auto h-[500px] w-[300px] overflow-hidden rounded-[18px] p-5 pt-[50px] text-center shadow-[0_4px_8px_0_rgb(0_0_0/0.2)] transition duration-500 ease-out ${
                inView ? "" : "translate-y-1/4 opacity-0"
            }`}
        >
            <img
                src={cardBottom}
                alt=""
                className="absolute bottom-0 left-0 w-full"
            />
            <div className="absolute top-0 -right-[80%] z-1 h-[200px] w-[180%] bg-wave" />

            <div className="relative z-10">
                <img
                    src={profilePicture}
                    alt="Ameer Ibrahim"
                    className="peer relative z-10 mx-auto size-[100px] rounded-full border-2 border-[#232057]"
                />
                <div className="absolute -top-[5px] left-1/2 h-[120px] w-[86px] -translate-x-[30px] overflow-hidden transition-transform duration-1000 peer-hover:-translate-x-[55px] peer-hover:*:translate-x-0">
                    <div className="size-[110px] -translate-x-[25px] rounded-full border-2 border-brand transition-transform duration-1000" />
                </div>
            </div>

            <h3 className="mt-5 font-serif text-lg/[1.2] font-medium text-ink">
                Ameer Ibrahim
            </h3>

            <ul className="mt-[30px] flex flex-col gap-[15px] text-left">
                {CONTACT_ITEMS.map(({ icon, href, text }) => (
                    <li
                        key={href}
                        className="group relative flex items-end gap-[9.5px] transition-transform duration-300 ease-in-out before:absolute before:-inset-[5px] before:-z-1 before:hidden before:rounded-[10px] before:bg-brand before:shadow-[0_0_20px_rgb(0_0_0/0.4)] hover:scale-105 hover:before:block"
                    >
                        <img src={icon} alt="" className="w-5" />
                        <ExternalLink
                            href={href}
                            className="text-[#333] group-hover:text-white"
                        >
                            {text}
                        </ExternalLink>
                    </li>
                ))}
            </ul>

            <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-[30px]">
                {SOCIAL_LINKS.map(({ label, href, icon }) => (
                    <ExternalLink
                        key={label}
                        href={href}
                        aria-label={label}
                        className="hover:animate-shake"
                    >
                        <img src={icon} alt="" className="w-5 max-w-none" />
                    </ExternalLink>
                ))}
            </div>
        </div>
    );
}
