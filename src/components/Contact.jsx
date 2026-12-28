import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";

const CONTROL_CLASSES =
    "mt-1 block w-full rounded-[10px] border-2 border-white bg-[#f9f9fb] px-3 py-1.5 text-base/normal tracking-normal text-[#212529] transition-colors duration-150 ease-in-out outline-none hover:cursor-pointer hover:border-brand focus:border-[#e2e2ea] focus:bg-white focus:text-[#161650] lg:rounded-[5px]";

function Field({ id, label, as: Control = "input", className = "", ...props }) {
    return (
        <div>
            <label htmlFor={id} className="text-[#292963]">
                {label}
            </label>
            <Control
                id={id}
                className={`${CONTROL_CLASSES} ${className}`}
                {...props}
            />
        </div>
    );
}

export default function Contact({ className = "" }) {
    return (
        <section
            id="contact"
            className={`bg-[linear-gradient(var(--color-mist)_50px,white_50px)] pb-[100px] ${className}`}
        >
            <Container>
                <SectionHeading className="text-[26px] md:text-[42px]">
                    Get In Touch
                </SectionHeading>

                <form className="mx-auto mt-12 md:w-[calc(66.6667%-8px)]">
                    <div className="flex flex-col gap-x-6 gap-y-4 py-4 lg:flex-row">
                        <div className="flex-1 space-y-4">
                            <Field
                                id="name"
                                name="name"
                                label="Your Name"
                                type="text"
                                autoComplete="name"
                                required
                            />
                            <Field
                                id="email"
                                name="email"
                                label="Email"
                                type="email"
                                autoComplete="email"
                                required
                            />
                            <Field
                                id="phone-number"
                                name="phone-number"
                                label="Phone"
                                type="tel"
                                autoComplete="tel"
                            />
                        </div>
                        <div className="flex-1 max-lg:mt-4">
                            <Field
                                as="textarea"
                                id="message"
                                name="text"
                                label="Message"
                                className="h-[193px] resize-none"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="mx-auto mt-4 block w-full cursor-pointer rounded-[10px] bg-brand-strong p-[11px] text-base/normal tracking-normal text-white transition-colors duration-500 hover:bg-brand-deep lg:w-1/4"
                    >
                        Send Message
                    </button>
                </form>
            </Container>
        </section>
    );
}
