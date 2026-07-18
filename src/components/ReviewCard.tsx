import type { RatingDetail } from "../types/rating";

interface Props {
    data: RatingDetail;
}

export default function ReviewCard({
    data,
}: Props) {
    const avg =
        (
            data.wahana +
            data.kebersihan +
            data.spot_foto +
            data.popularitas
        ) / 4;

    const renderStars = (value: number) => {
        const rounded = Math.round(value);

        return (
            <span className="text-yellow-500">
                {"★".repeat(rounded)}
                {"☆".repeat(5 - rounded)}
            </span>
        );
    };

    const avgColor =
    avg >= 4.5
        ? "text-green-600"
        : avg >= 3
        ? "text-orange-500"
        : "text-red-500";

    return (
        <div className="border-2 border-black rounded-xl bg-white p-5 shadow-[6px_6px_0_black]">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-black">
                        {data.nama_penilai}
                    </h3>

                    <p className="text-sm opacity-70">
                        {new Date(data.date).toLocaleDateString("id-ID")}
                    </p>
                </div>
                
                <div className="text-right">
                    {renderStars(avg)}
                    <p className={`font-black ${avgColor}`}>
                        {avg.toFixed(1)}/5
                    </p>
                </div>
            </div>

            <p className="mt-4 leading-relaxed">
                {
                    data.review.trim()
                        ? data.review
                        : (
                            <span className="italic opacity-60">
                                Tidak ada komentar.
                            </span>
                        )
                }
            </p>

            <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
                <div>
                    Wahana
                    <br />
                    {renderStars(data.wahana)}
                </div>

                <div>
                    Kebersihan
                    <br />
                    {renderStars(data.kebersihan)}
                </div>

                <div>
                    Spot Foto
                    <br />
                    {renderStars(data.spot_foto)}
                </div>

                <div>
                    Popularitas
                    <br />
                    {renderStars(data.popularitas)}
                </div>
            </div>
        </div>
    );
}