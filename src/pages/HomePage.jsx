import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Experience from "../components/Experience.jsx";
import Footer from "../components/Footer.jsx";
import Hero from "../components/Hero.jsx";
import Navbar from "../components/Navbar.jsx";
import Projects from "../components/Projects.jsx";
import Testimonials from "../components/Testimonials.jsx";

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Testimonials />
                <Contact className="pt-[100px]" />
            </main>
            <Footer />
        </>
    );
}
