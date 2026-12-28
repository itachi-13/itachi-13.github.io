import closeIcon from "../assets/close-icon.svg";
import Contact from "../components/Contact.jsx";
import Header from "../components/Header.jsx";

export default function ContactPage() {
    return (
        <>
            <Header>
                <a href="/" aria-label="Back to home" className="mr-3">
                    <img src={closeIcon} alt="" className="size-5" />
                </a>
            </Header>
            <main>
                <Contact className="mb-[100px] pt-[150px]" />
            </main>
        </>
    );
}
