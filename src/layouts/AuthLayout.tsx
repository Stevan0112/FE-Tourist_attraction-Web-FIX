import { MapPinned, Trophy, Star } from "lucide-react";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
    return (
        <div
            className="
            min-h-screen
            bg-linear-to-br
            from-orange-200
            via-orange-100
            to-yellow-100
            flex
            items-center
            justify-center
            px-6
            "
        >
            <div
                className="
                max-w-6xl
                w-full
                grid
                lg:grid-cols-2
                gap-10
                items-center
                "
            >
                {/* Branding */}
                <section className="hidden lg:block">
                    <div className="flex items-center gap-4 mb-8">
                        <MapPinned
                            size={60}
                            className="text-orange-500"
                        />

                        <div>
                            <h1 className="text-5xl font-black">
                                Wisata Tegal
                            </h1>

                            <p className="mt-2 text-xl">
                                Sistem Rekomendasi Tempat Wisata
                            </p>
                        </div>
                    </div>

                    <p className="text-lg leading-8 mb-8">
                        Kelola data destinasi wisata,
                        kriteria, rating pengunjung,
                        dan hasil rekomendasi menggunakan
                        metode <b>Simple Additive Weighting (SAW)</b>.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <span className="badge">
                            <Trophy size={18}/>
                            Metode SAW
                        </span>

                        <span className="badge">
                            <Star size={18}/>
                            Rating Pengunjung
                        </span>

                        <span className="badge">
                            <MapPinned size={18}/>
                            Kabupaten Tegal
                        </span>
                    </div>
                </section>

                {/* Form */}
                <Outlet />
            </div>
        </div>
    );
}