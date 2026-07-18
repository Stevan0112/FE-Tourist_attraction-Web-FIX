import WisataForm from "../../../components/WisataForm";
import WisataCard from "../../../components/WisataCard";
import { useWisata } from "../../../hooks/useWisata";
import { useDeleteWisata } from "../../../hooks/useWisataMutation";

import { useState } from "react";
import type { Wisata } from "../../../types/wisata";

export default function WisataIndex() {
    const { data: wisata } = useWisata();

    const deleteMutation = useDeleteWisata();
    const handleDelete = async (id: number) => {
        if (!confirm("Yakin ingin menghapus?")) return;
        await deleteMutation.mutateAsync(id);
    };

    const [selected, setSelected] = useState<Wisata | null>(null);

    return (
        <div className="space-y-8">
            <WisataForm
            selected={selected}
            clearSelected={() => setSelected(null)}
            />

            <section>
                <h2 className="mb-6 mt-10 text-3xl font-black">
                    Daftar Tempat Wisata
                </h2>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {wisata?.map((item) => (
                        <WisataCard
                            key={item.id_tmpt_wst}
                            wisata={item}
                            onEdit={(data) => setSelected(data)}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}