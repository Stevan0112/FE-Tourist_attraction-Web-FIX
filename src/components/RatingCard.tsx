import type { RatingSummary } from "../types/rating";

interface Props {
    data: RatingSummary;
    active: boolean;
    onClick: () => void;
}

export default function RatingCard({
    data,
    active,
    onClick,
}: Props) {
    return (
        <button
            onClick={onClick}
            className={`
            w-full
            text-left
            border-2
            border-black
            p-4
            rounded-xl
            transition

            ${
                active
                    ? "bg-orange-300"
                    : "bg-white hover:bg-orange-100"
            }
            `}
        >
            <h3 className="font-black text-lg">
                {data.nama_tempat}
            </h3>

            <p>
                ⭐ {data.avg_rating}
            </p>

            <p>
                {data.jumlah_review} Review
            </p>
        </button>
    );
}