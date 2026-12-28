export default function SectionHeading({ className = "", ...props }) {
    return (
        <h2
            className={`text-center font-serif leading-[1.2] font-semibold text-navy ${className}`}
            {...props}
        />
    );
}
