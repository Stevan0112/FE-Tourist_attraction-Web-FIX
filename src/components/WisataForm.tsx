import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

import { wisataSchema } from "../schema/wisata.schema";
import type { WisataFormData } from "../schema/wisata.schema";
import type { Wisata } from "../types/wisata";

import { useCreateWisata } from "../hooks/useWisataMutation";
import { useUpdateWisata } from "../hooks/useWisataMutation";

interface Props{
    selected?: Wisata | null;
    clearSelected:()=>void;
}

export default function WisataForm({selected, clearSelected}: Props) {
    const mutation = useCreateWisata();
    const updateMutation = useUpdateWisata();

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm<WisataFormData>({
        resolver: zodResolver(wisataSchema),
        defaultValues: {
            kategori: "Alam",
        },
    });

    const image = watch("gambar");

    useEffect(() => {
        console.log("SELECTED BERUBAH");
        console.log(selected);

        if (!selected) return;

        reset({
            nama_tempat: selected.nama_tempat,
            kategori: selected.kategori,
            biaya: selected.biaya,
            deskripsi: selected.deskripsi,
            gambar: selected.gambar,
        });
    }, [selected, reset]);

    const onSubmit = async (data: WisataFormData) => {
        try {
            if (selected) {
                await updateMutation.mutateAsync({
                    id: selected.id_tmpt_wst,
                    data,
                });

                alert("Berhasil mengubah data");
                clearSelected?.();
            } else {
                await mutation.mutateAsync(data);

                alert("Berhasil menambahkan wisata");
            }

            reset({
                nama_tempat: "",
                kategori: "Alam",
                biaya: 0,
                deskripsi: "",
                gambar: "",
            });
        } catch {
            alert("Terjadi kesalahan");
        }
    };

    return (
    <div className="border-2 border-black bg-white rounded-xl p-6">
        <h2 className="text-2xl font-black mb-6">
            Tambah Tempat Wisata
        </h2>

        <form
        onSubmit={handleSubmit(
            onSubmit,
            (errors) => {
                console.log("VALIDATION ERROR");
                console.log(errors);
            }
        )}
        className="grid grid-cols-2 gap-6"
        >
            <div className="space-y-4">
                <input
                placeholder="Nama Tempat"
                className="w-full border-2 border-black p-3"
                {...register("nama_tempat")}
                />
                <p className="text-red-500">
                {errors.nama_tempat?.message}
                </p>

                <select
                className="w-full border-2 border-black p-3"
                {...register("kategori")}
                >
                    <option value="Alam">Alam</option>
                    <option value="Budaya">Budaya</option>
                    <option value="Religi">Religi</option>
                    <option value="Edukasi">Edukasi</option>
                    <option value="Rekreasi">Rekreasi</option>
                </select>

                <input
                type="number"
                placeholder="Biaya"
                className="w-full border-2 border-black p-3"
                {...register("biaya", {
                    valueAsNumber: true,
                })}
                />
                <p className="text-red-500">
                {errors.biaya?.message}
                </p>

                <textarea
                rows={5}
                placeholder="Deskripsi"
                className="w-full border-2 border-black p-3"
                {...register("deskripsi")}
                />
                <p className="text-red-500">
                {errors.deskripsi?.message}
                </p>

                <input
                placeholder="URL Gambar"
                className="w-full border-2 border-black p-3"
                {...register("gambar")}
                />
                <p className="text-red-500">
                {errors.gambar?.message}
                </p>
            </div>

            <div className="space-y-4">
                <div className="aspect-video border-2 border-black rounded overflow-hidden">
                    {
                    image?
                    <img
                    src={image}
                    className="w-full h-full object-cover"
                    onError={(e)=>{
                    e.currentTarget.src="https://placehold.co/600x400?text=No+Image";
                    }}
                    />

                    :

                    <div className="h-full flex items-center justify-center">
                        No Preview
                    </div>
                    }
                </div>

                <button
                disabled={mutation.isPending}
                type="submit"
                className="px-6 py-3 bg-orange-400 border-2 border-black shadow-[4px_4px_0_black] hover:cursor-pointer hover:shadow-none hover:translate-y-1 hover:translate-x-1 transition"
                >
                {selected
                    ? (updateMutation.isPending ? "Mengupdate..." : "Update")
                    : (mutation.isPending ? "Menyimpan..." : "Simpan")
                }
                </button>
                {selected && (
                    <button
                        type="button"
                        onClick={() => {
                            clearSelected?.();

                            reset({
                                nama_tempat: "",
                                kategori: "Alam",
                                biaya: 0,
                                deskripsi: "",
                                gambar: "",
                            });
                        }}
                        className="w-full border-2 border-black bg-white px-6 py-3 mt-3 shadow-[4px_4px_0_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
                    >
                        Batal
                    </button>
                )}
            </div>
        </form>
    </div>
    );
}