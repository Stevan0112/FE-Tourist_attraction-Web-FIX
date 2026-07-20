import { useParams } from "react-router-dom";
import { useWisataDetail } from "../hooks/useWisata";
import { useRatingByWisata } from "../hooks/useRating";

import { Link } from "react-router-dom";
import RatingForm from "../components/user/RatingForm";

export default function DetailIndex() {
    const { id } = useParams();
    const wisata = useWisataDetail(Number(id));
    const review = useRatingByWisata(Number(id));

    if (
        wisata.isLoading ||
        review.isLoading
    ) {
        return (
            <p>Loading...</p>
        );
    }

    console.log(wisata);
    console.log(wisata.data);

    if (!wisata.data) {
        return (
            <p>Data wisata tidak ditemukan.</p>
        );
    }
    if (!review.data) {
        return (
            <p>Belum ada review</p>
        );
    }

    const item = wisata.data;
    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <Link
            to="/destinasi"
            className="
            inline-flex
            mb-8
            font-bold
            hover:text-orange-500
            "
            >
            ← Kembali
            </Link>
            
            <img
                src={item.gambar}
                className="
                    w-full
                    aspect-video
                    object-cover
                    rounded-3xl
                "
            />

            <div className="mt-8">
                <h1
                    className="
                        text-5xl
                        font-black
                    "
                >
                    {item.nama_tempat}
                </h1>

                <span
                className="
                inline-block
                mt-4
                px-4
                py-2
                bg-orange-200
                border-2
                border-black
                rounded-full
                font-semibold
                "
                >

                    {item.kategori}
                </span>
            </div>

            <div
            className="
            flex
            gap-4
            mt-6
            items-center
            "
            >
                <div
                className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                bg-yellow-100
                border-2
                border-black
                rounded-full
                font-bold
                "
                >
                    ⭐ {item.avg_rating}
                </div>

                <span>
                    ({item.jumlah_review} Review)
                </span>
            </div>

            <p
            className="
            mt-4
            text-4xl
            font-black
            text-orange-600
            "
            >
                Rp {item.biaya.toLocaleString("id-ID")}
            </p>

            <section className="mt-12">
                <h2
                className="
                    text-3xl
                    font-black
                "
                >
                    Tentang Tempat Wisata
                </h2>

                <p
                className="
                    mt-4
                    leading-8
                "
                >
                    {item.deskripsi}
                </p>
            </section>

            <section className="mt-16">
                <h2
                className="text-3xl font-black mb-8"
                >
                    Bagikan Pengalamanmu
                </h2>

                <RatingForm
                wisataId={item.id_tmpt_wst}
                />
            </section>

            <section className="mt-16">
                <h2
                className="
                text-3xl
                font-black
                mb-8
                "
                >
                Review Pengunjung
                </h2>

                <div
                className="
                space-y-6
                "
                >
                {
                review.data.map((item)=>(
                    <div
                    key={item.rating_id}
                    className="
                    border-2
                    border-black
                    rounded-xl
                    p-6
                    bg-white
                    "
                    >
                        <p>
                        ⭐ {item.rata_rata}
                        </p>

                        <h3
                        className="
                        font-bold
                        mt-2
                        "
                        >
                        {item.nama_penilai}
                        </h3>

                        <p
                        className="
                        mt-3
                        text-gray-700
                        "
                        >
                        {item.review || "Tidak ada komentar."}
                        </p>

                        <p
                        className="
                        mt-4
                        text-sm
                        text-gray-500
                        "
                        >
                        {
                        new Date(item.date)
                        .toLocaleDateString(
                        "id-ID"
                        )
                        }
                        </p>
                    </div>
                ))
                }
                </div>
            </section>

            {
                review.data.length===0 && (
                <div
                className="
                border-2
                border-dashed
                rounded-xl
                p-10
                text-center
                "
                >
                    Belum ada review.
                </div>
                )
            }
        </div>
    );
}