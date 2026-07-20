import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <section className="max-w-7xl mx-auto px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <p className="font-semibold text-orange-600">
                        Kabupaten Tegal
                    </p>

                    <h1 className="text-6xl font-black leading-tight mt-4">
                        Temukan
                        <br />
                        Destinasi
                        <br />
                        Terbaik.
                    </h1>

                    <p className="mt-8 text-lg leading-relaxed text-gray-700">
                        Jelajahi wisata alam,
                        budaya,
                        religi,
                        edukasi,
                        hingga rekreasi dengan rekomendasi berbasis Sistem Pendukung Keputusan.
                    </p>

                    <div className="flex gap-4 mt-10">
                        <Link
                            to="/destinasi"
                            className="px-6 py-3 bg-orange-400 border-2 border-black shadow-[5px_5px_0_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
                        >
                            Jelajahi Destinasi
                        </Link>

                        <Link
                            to="/rekomendasi"
                            className="px-6 py-3 bg-white border-2 border-black"
                        >
                            Lihat Rekomendasi
                        </Link>
                    </div>
                </div>

                <div>
                    <img
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
                        className="rounded-3xl border-2 border-black shadow-[10px_10px_0_black] object-cover h-125 w-full"
                    />
                </div>
            </div>
        </section>
    );
}