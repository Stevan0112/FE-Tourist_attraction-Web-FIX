import { useSaw } from "../../../hooks/useSaw";
import { useKriteria } from "../../../hooks/useKriteria";

export default function SpkIndex() {
    const {
        data:saw,
        isLoading
    } = useSaw();

    const {
        data:kriteria
    } = useKriteria();
    if(isLoading){
        return <p>Loading...</p>;
    }

    return(
        <div className="space-y-8">
            {/* Section 1 */}
            <div className="bg-white border-2 border-black rounded-xl p-6">
                <h2 className="text-2xl font-black mb-4">
                    Kriteria & Bobot
                </h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full border">
                        <thead>
                            <tr className="bg-orange-300">
                                <th className="border p-2">Kriteria</th>
                                <th className="border p-2">Atribut</th>
                                <th className="border p-2">Bobot</th>
                            </tr>
                        </thead>
                        <tbody>
                        {
                            kriteria?.map((item:any)=>(
                            <tr key={item.id_kriteria}>
                                <td className="border p-2">
                                    {item.nama_kriteria}
                                </td>
                                <td className="border p-2">
                                    {item.atribut}
                                </td>
                                <td className="border p-2">
                                    {item.bobot}
                                </td>
                            </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white border-2 border-black rounded-xl p-6">
                <h2 className="text-2xl font-black mb-4">
                    Matriks Keputusan
                </h2>
                <div className="overflow-auto">
                    <table className="min-w-full border">
                        <thead>
                            <tr className="bg-orange-300">
                                <th className="border p-2">Nama</th>
                                <th className="border p-2">Biaya</th>
                                <th className="border p-2">Wahana</th>
                                <th className="border p-2">Kebersihan</th>
                                <th className="border p-2">Spot Foto</th>
                                <th className="border p-2">Popularitas</th>
                            </tr>
                        </thead>
                        <tbody>
                        {
                            saw?.map((item:any)=>(
                            <tr key={item.id_tmpt_wst}>
                                <td className="border p-2">{item.nama_tempat}</td>
                                <td className="border p-2">{item.biaya}</td>
                                <td className="border p-2">{item.wahana}</td>
                                <td className="border p-2">{item.kebersihan}</td>
                                <td className="border p-2">{item.spot_foto}</td>
                                <td className="border p-2">{item.popularitas}</td>
                            </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white border-2 border-black rounded-xl p-6">
                <h2 className="text-2xl font-black mb-4">
                    Normalisasi
                </h2>
                <div className="overflow-auto">
                    <table className="min-w-full border">
                        <thead>
                            <tr className="bg-orange-300">
                                <th className="border p-2">Nama</th>
                                <th className="border p-2">Biaya</th>
                                <th className="border p-2">Wahana</th>
                                <th className="border p-2">Kebersihan</th>
                                <th className="border p-2">Spot</th>
                                <th className="border p-2">Popularitas</th>
                            </tr>
                        </thead>
                        <tbody>
                        {
                        saw?.map((item:any)=>(
                            <tr key={item.id_tmpt_wst}>
                                <td className="border p-2">{item.nama_tempat}</td>
                                <td className="border p-2">{item.normalisasi.biaya}</td>
                                <td className="border p-2">{item.normalisasi.wahana}</td>
                                <td className="border p-2">{item.normalisasi.kebersihan}</td>
                                <td className="border p-2">{item.normalisasi.spot_foto}</td>
                                <td className="border p-2">{item.normalisasi.popularitas}</td>
                            </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white border-2 border-black rounded-xl p-6">
                <h2 className="text-2xl font-black mb-4">
                    Ranking SAW
                </h2>
                <div className="overflow-auto">
                    <table className="min-w-full border">
                        <thead>
                            <tr className="bg-orange-300">
                                <th className="border p-2">Ranking</th>
                                <th className="border p-2">Nama</th>
                                <th className="border p-2">Kategori</th>
                                <th className="border p-2">Skor</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                            saw?.map((item:any)=>(
                            <tr key={item.id_tmpt_wst}>
                                <td className="border p-2">
                                {
                                    item.ranking===1
                                    ?"🥇"
                                    :item.ranking===2
                                    ?"🥈"
                                    :item.ranking===3
                                    ?"🥉"
                                    :item.ranking
                                }
                                </td>
                                <td className="border p-2">{item.nama_tempat}</td>
                                <td className="border p-2">{item.kategori}</td>
                                <td className="border p-2">
                                    <b>
                                    {item.skor}
                                    </b>
                                </td>
                            </tr>
                            ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}