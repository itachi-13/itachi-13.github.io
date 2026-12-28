import mailIcon from "../assets/mail.svg";
import phoneIcon from "../assets/phone.svg";
import { EMAIL, PHONE, PHONE_HREF } from "../links.js";
import Container from "./Container.jsx";

function FooterLink({ icon, href, children }) {
    return (
        <a
            href={href}
            className="inline-flex items-end gap-[4.5px] hover:text-link-hover"
        >
            <img src={icon} alt="" className="w-5" />
            {children}
        </a>
    );
}

export default function Footer() {
    return (
        <footer className="bg-midnight pt-[50px] pb-[30px] text-white sm:py-[75px]">
            <Container>
                <div className="-mx-3 grid sm:grid-cols-2">
                    <div className="flex px-3 sm:justify-end sm:border-r sm:border-[#aaa]">
                        <FooterLink icon={phoneIcon} href={PHONE_HREF}>
                            {PHONE}
                        </FooterLink>
                    </div>
                    <div className="flex px-3">
                        <FooterLink icon={mailIcon} href={`mailto:${EMAIL}`}>
                            {EMAIL}
                        </FooterLink>
                    </div>
                </div>
                <p className="mt-[30px] text-center">© 2026 to Ameer Ibrahim</p>
            </Container>
        </footer>
    );
}
