import { Pencil, Trash2, Wallet } from "lucide-react";
import type { Wisata } from "../types/wisata";

interface Props {
    wisata: Wisata;
    onEdit: (wisata: Wisata) => void;
    onDelete: (id: number) => void;
}

export default function WisataCard({
    wisata,
    onEdit,
    onDelete,
}: Props) {
    return (
        <div className="overflow-hidden rounded-xl border-2 border-black bg-white">
            <img
                src={wisata.gambar}
                alt={wisata.nama_tempat}
                className="h-52 w-full object-cover"
                onError={(e) => {
                    e.currentTarget.src =
                        "https://placehold.co/600x400?text=No+Image";
                }}
            />

            <div className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black">
                        {wisata.nama_tempat}
                    </h3>

                    <span className="rounded border-2 border-black bg-orange-300 px-2 py-1 text-xs font-bold">
                        {wisata.kategori}
                    </span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                    <Wallet size={16} />
                    Rp {wisata.biaya.toLocaleString("id-ID")}
                </div>

                <p className="line-clamp-3 text-sm text-gray-700">
                    {wisata.deskripsi}
                </p>

                <div className="flex gap-3 pt-2">
                    <button
                        onClick={() => onEdit(wisata)}
                        className="flex flex-1 items-center justify-center gap-2 border-2 border-black bg-sky-300 py-2 shadow-[4px_4px_0_black] transition hover:cursor-pointer hover:-translate-x-1 hover:-translate-y-1"
                    >
                        <Pencil size={18} />
                        Edit
                    </button>

                    <button
                        onClick={() => onDelete(wisata.id_tmpt_wst)}
                        className="flex flex-1 items-center justify-center gap-2 border-2 border-black bg-red-300 py-2 shadow-[4px_4px_0_black] transition hover:cursor-pointer hover:-translate-x-1 hover:-translate-y-1"
                    >
                        <Trash2 size={18} />
                        Hapus
                    </button>
                </div>
            </div>
        </div>
    );
}