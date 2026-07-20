import { useWisata } from "../hooks/useWisata";
import { useState } from "react";
import { Search } from "lucide-react";
import DestinationCard from "../components/user/DestinationCard";

export default function DestinasiIndex() {
    const [search, setSearch] = useState("");
    const [kategori, setKategori] = useState("Semua");

    const { data } = useWisata();
    const kategoriList = [
        "Semua",
        "Alam",
        "Budaya",
        "Religi",
        "Edukasi",
        "Rekreasi",
    ];

    const filtered = data?.filter((item) => {
        const cocokNama =
            item.nama_tempat
                .toLowerCase()
                .includes(search.toLowerCase());

        const cocokKategori =
            kategori === "Semua"
                ? true
                : item.kategori === kategori;
        return cocokNama && cocokKategori;
    });

    return (
        <section className="max-w-7xl mx-auto px-8 py-20">
            <div className="text-center">
                <p className="font-semibold text-orange-600">
                    Kabupaten Tegal
                </p>

                <h1 className="text-5xl font-black mt-2">
                    Semua Destinasi
                </h1>

                <p className="mt-4 text-gray-600">
                    Temukan destinasi wisata terbaik sesuai keinginanmu.
                </p>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto mt-12">
                <Search
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2"
                />
                <input
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    placeholder="Cari tempat wisata..."
                    className="
                        w-full
                        pl-12
                        pr-4
                        py-4
                        border-2
                        border-black
                        rounded-xl
                        bg-white
                    "
                />
            </div>

            {/* Filter */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
                {kategoriList.map((item) => (
                    <button
                        key={item}
                        onClick={() =>
                            setKategori(item)
                        }
                        className={`
                            px-5
                            py-2
                            border-2
                            border-black
                            rounded-full
                            transition
                            hover:cursor-pointer
                            ${
                                kategori === item
                                    ? "bg-orange-400 shadow-[4px_4px_0_black]"
                                    : "bg-white"
                            }
                        `}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {/* Contents */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-4">
                {
                    filtered?.map((item) => (
                        <DestinationCard
                            key={item.id_tmpt_wst}
                            wisata={item}
                        />
                    ))
                }
            </div>

            {/* Cek jika filter atau search tidak menemukan data */}
            {
                filtered?.length === 0 && (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-bold">
                            Tidak ada destinasi ditemukan.
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Coba gunakan kata kunci lain.
                        </p>
                    </div>
                )
            }
        </section>
    );
}