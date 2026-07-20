import { useWisata } from "../../hooks/useWisata";
import DestinationCard from "./DestinationCard";

export default function TopDestination() {

    const { data: wisata } = useWisata();

    if (!wisata) return null;

    return (

        <section className="max-w-7xl mx-auto px-8 py-20">

            <div className="flex justify-between items-end mb-10">

                <div>

                    <p className="text-orange-600 font-semibold">
                        Pilihan Terbaik
                    </p>

                    <h2 className="text-4xl font-black">
                        Top Destinasi
                    </h2>

                </div>

            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                {wisata
                    .slice(0, 3)
                    .map((item, index) => (

                        <DestinationCard
                            key={item.id_tmpt_wst}
                            wisata={item}
                            rank={index + 1}
                        />

                    ))}

            </div>

        </section>

    );

}