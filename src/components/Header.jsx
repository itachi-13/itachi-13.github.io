import logo from "../assets/logo.svg";
import Container from "./Container.jsx";

export default function Header({ children }) {
    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-white pb-2 shadow-[0_2px_5px_0_rgb(0_0_0/0.16),0_2px_10px_0_rgb(0_0_0/0.12)]">
            <Container className="flex flex-wrap items-center justify-between">
                <a href="/">
                    <img src={logo} alt="Logo" className="h-20 w-[100px]" />
                </a>
                {children}
            </Container>
        </header>
    );
}
