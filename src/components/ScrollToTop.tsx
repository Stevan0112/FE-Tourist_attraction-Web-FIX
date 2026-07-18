import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!show) return null;

    return (
        <button
            onClick={() =>
                window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                })
            }
            className="
            fixed
            bottom-6
            right-6
            z-50
            border-2
            border-black
            bg-orange-400
            p-3
            shadow-[4px_4px_0_black]
            hover:-translate-x-1
            hover:-translate-y-1
            transition
            "
        >
            <ChevronUp size={22} />
        </button>
    );
}