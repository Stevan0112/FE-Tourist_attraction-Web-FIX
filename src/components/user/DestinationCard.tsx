import { Link } from "react-router-dom";
import type { Wisata } from "../../types/wisata";

interface Props {
    wisata: Wisata;
    rank?: number;
}

export default function DestinationCard({
    wisata,
    rank,
}: Props) {
    return (
        <Link
            to={`/detail/${wisata.id_tmpt_wst}`}
            className="group block bg-white border-2 border-black rounded-2xl overflow-hidden shadow-[6px_6px_0_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
        >
            <div className="relative">
                <img
                    src={wisata.gambar}
                    className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
                />

                {rank && (
                    <span className="absolute top-4 left-4 bg-orange-400 border-2 border-black px-3 py-1 font-black rounded-lg">
                        #{rank}
                    </span>
                )}
            </div>

            <div className="p-5">
                <span className="inline-block text-sm bg-orange-100 border border-black px-3 py-1 rounded-full">
                    {wisata.kategori}
                </span>

                {
                    wisata.jumlah_review > 0
                    ? (
                        <div className="mt-3 flex items-center gap-2">
                            <span className="text-yellow-500">
                                ⭐
                            </span>

                            <span className="font-semibold">
                                {wisata.avg_rating}
                            </span>

                            <span className="text-gray-500">
                                ({wisata.jumlah_review} Review)
                            </span>
                        </div>
                    )
                    : (
                        <p className="mt-3 italic text-gray-500">
                            Belum ada review
                        </p>
                    )
                }

                <h3 className="mt-4 text-2xl font-black">
                    {wisata.nama_tempat}
                </h3>

                <p className="mt-3 text-gray-600 line-clamp-3">
                    {wisata.deskripsi}
                </p>

                <div className="mt-6 flex justify-between items-center">
                    <span className="font-bold text-orange-600">
                        Rp {wisata.biaya.toLocaleString("id-ID")}
                    </span>

                    <span className="font-semibold group-hover:underline">
                        Detail →
                    </span>
                </div>
            </div>
        </Link>
    );
}