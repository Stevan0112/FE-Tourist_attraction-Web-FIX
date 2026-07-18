import { useKriteria } from "../../../hooks/useKriteria";
import { useUpdateBobot } from "../../../hooks/useUpdateBobot";
import { useState, useEffect } from "react";

export default function KriteriaPage() {
    // Query
    const { data, isLoading } = useKriteria();

    // Mutation
    const mutation = useUpdateBobot();

    // State bobot
    const [bobot, setBobot] = useState<Record<number, number>>({});

    // isi bobot dari database
    useEffect(() => {
        if (!data) return;
        const temp: Record<number, number> = {};

        data.forEach((item) => {
            temp[item.id_kriteria] = Number(item.bobot);
        });

        setBobot(temp);
    }, [data]);

    // total bobot
    const totalBobot = Object.values(bobot)
        .reduce((a, b) => a + b, 0);

    // simpan
    const handleSave = async () => {
        try {
            for (const id in bobot) {
                await mutation.mutateAsync({
                    id: Number(id),
                    bobot: bobot[Number(id)],
                });
            }

            alert("Bobot berhasil diperbarui");
        } catch {
            alert("Gagal memperbarui bobot");
        }
    };

    if (isLoading) {
        return <p>Loading...</p>;
    }

    return (
        <div>
            <div className="space-y-6">
                <div className="border-2 border-black bg-white p-6 rounded-xl">
                    <h1 className="text-3xl font-black mb-4">
                        Pengaturan Bobot Kriteria
                    </h1>

                    <div className="overflow-auto">
                        <table className="min-w-full border">
                            <thead>
                                <tr className="bg-orange-300">
                                    <th className="border p-3">
                                        Nama
                                    </th>
                                    <th className="border p-3">
                                        Atribut
                                    </th>
                                    <th className="border p-3">
                                        Bobot
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {
                                    data?.map((item) => (
                                        <tr key={item.id_kriteria}>
                                            <td className="border p-3">
                                                {item.nama_kriteria}
                                            </td>
                                            <td className="border p-3">
                                                {item.atribut}
                                            </td>
                                            <td className="border p-3">
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    min={0}
                                                    max={1}
                                                    className="border rounded px-2 py-1 w-24"
                                                    value={bobot[item.id_kriteria] ?? 0}
                                                    onChange={(e) =>
                                                        setBobot({
                                                            ...bobot,
                                                            [item.id_kriteria]:
                                                                Number(e.target.value),
                                                        })
                                                    }
                                                />
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="border-2 border-black bg-white rounded-xl p-6 flex justify-between items-center">
                    <div>
                        <p className="font-bold">
                            Total Bobot
                        </p>

                        <p>
                            {totalBobot.toFixed(2)}
                        </p>
                        {
                            Math.abs(totalBobot - 1) < 0.001
                            ?
                            <p className="text-green-600">
                                ✅ Total Bobot = 1
                            </p>
                            :
                            <p className="text-red-600">
                                ❌ Total Bobot harus = 1
                            </p>
                        }
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={Math.abs(totalBobot - 1) > 0.001}
                        className="border-2 border-black bg-orange-400 px-6 py-2 rounded-lg shadow-[4px_4px_0px_black] hover:cursor-pointer hover:shadow-none hover:translate-y-1 hover:translate-x-1 transition disabled:opacity-50"
                    >
                        Simpan Perubahan
                    </button>
                </div>
            </div>
        </div>
    );
}