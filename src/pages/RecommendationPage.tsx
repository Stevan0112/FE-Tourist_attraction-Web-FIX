import { useState } from "react";

import { useRecommendation } from "../hooks/useRecommendation";

export default function RecommendationPage() {
    const [step,setStep]=useState(1);
    const [budget,setBudget]=useState("");
    const [kategori,setKategori]=useState("");
    const [rating,setRating]=useState("");

    const recommendation =
    useRecommendation(
        budget,
        kategori,
        rating
    );

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex justify-center gap-4 mb-12">
            {[
                "Biaya",
                "Kategori",
                "Rating",
                "Hasil"
                ].map((title,index)=>(
                <div
                key={title}
                className="
                flex
                flex-col
                items-center
                "
                >
                    <div
                    className={`
                    w-12
                    h-12
                    rounded-full
                    border-2
                    border-black
                    flex
                    items-center
                    justify-center
                    font-black
                    ${
                        step>=index+1
                        ?
                        "bg-orange-400"
                        :
                        "bg-white"
                    }
                    `}
                    >
                        {index+1}
                    </div>

                    <p className="mt-2 font-semibold">
                        {title}
                    </p>
                </div>
            ))}
            </div>

            <div
            className="
            max-w-2xl
            mx-auto
            border-2
            border-black
            rounded-3xl
            bg-white
            p-8
            shadow-[8px_8px_0_black]
            "
            >
                {/* Budget */}
                {
                    step===1 && (
                    <>
                    <h2 className="text-3xl font-black mb-6">
                        Pilih Budget
                    </h2>

                    <div className="space-y-4">
                    {
                        [
                            "<10000",
                            "10000-20000",
                            "20000-50000",
                            ">50000"
                        ].map((item)=>(
                            <button
                            key={item}
                            onClick={()=>{
                                setBudget(item);
                            }}
                            className={`
                            w-full
                            border-2
                            border-black
                            rounded-xl
                            p-4
                            ${
                                budget===item
                                ?
                                "bg-orange-300"
                                :
                                "bg-white"
                            }
                            `}
                            >
                                {item}
                            </button>
                        ))
                    }
                    </div>

                    <div className="mt-8 text-right">
                        <button
                        disabled={!budget}
                        onClick={()=>setStep(2)}
                        className="
                        bg-orange-400
                        px-6
                        py-3
                        rounded-xl
                        border-2
                        border-black
                        "
                        >
                            Selanjutnya →
                        </button>
                    </div>
                    </>
                    )
                }

                {/* Kategori */}
                {
                    step===2 && (
                    <>
                    <h2 className="text-3xl font-black mb-6">
                        Pilih Kategori
                    </h2>

                    <div className="space-y-4">
                    {
                        [
                            "Alam",
                            "Budaya",
                            "Religi",
                            "Edukasi",
                            "Rekreasi"
                        ].map((item)=>(
                            <button
                                key={item}
                                onClick={()=>{
                                    setKategori(item);
                                }}
                                className={`
                                w-full
                                border-2
                                border-black
                                rounded-xl
                                p-4
                                ${
                                    kategori===item
                                    ?
                                    "bg-orange-300"
                                    :
                                    "bg-white"
                                }
                                `}
                            >
                                {item}
                            </button>
                        ))
                    }
                    </div>

                    <div className="mt-8 flex justify-between">
                        <button
                            onClick={() => setStep(1)}
                            className="
                            px-6
                            py-3
                            border-2
                            border-black
                            rounded-xl
                            "
                        >
                            ← Kembali
                        </button>
                        <button
                            disabled={!kategori}
                            onClick={()=>setStep(3)}
                            className="
                            bg-orange-400
                            px-6
                            py-3
                            rounded-xl
                            border-2
                            border-black
                            "
                        >
                            Selanjutnya →
                        </button>
                    </div>
                    </>
                    )
                }

                {/* Rating */}
                {
                    step===3 && (
                    <>
                    <h2 className="text-3xl font-black mb-6">
                        Pilih Rating
                    </h2>

                    <div className="space-y-4">
                    {
                        [
                            "<2",
                            "2-3",
                            "3-4",
                            ">4"
                        ].map((item)=>(
                            <button
                            key={item}
                            onClick={()=>{
                                setRating(item);
                            }}
                            className={`
                            w-full
                            border-2
                            border-black
                            rounded-xl
                            p-4
                            ${
                                rating===item
                                ?
                                "bg-orange-300"
                                :
                                "bg-white"
                            }
                            `}
                            >
                                {item}
                            </button>
                        ))
                    }
                    </div>

                    <div className="mt-8 flex justify-between">
                        <button
                            onClick={() => setStep(2)}
                            className="
                            px-6
                            py-3
                            border-2
                            border-black
                            rounded-xl
                            "
                        >
                            ← Kembali
                        </button>
                        <button
                        disabled={!kategori}
                        onClick={()=>setStep(4)}
                        className="
                        bg-orange-400
                        px-6
                        py-3
                        rounded-xl
                        border-2
                        border-black
                        "
                        >
                            Lihat Hasil →
                        </button>
                    </div>
                    </>
                    )
                }

                {/* Hasil */}
                {
                    step===4 && (
                    <>
                    <h2
                    className="
                    text-3xl
                    font-black
                    mb-8
                    "
                    >
                        Hasil Rekomendasi
                    </h2>

                    {
                        recommendation.isLoading &&
                        <p>Menghitung rekomendasi...</p>
                    }

                    {
                        recommendation.data?.length===0 && (
                            <div
                            className="
                            text-center
                            p-10
                            border-2
                            border-dashed
                            rounded-xl
                            "
                            >
                                😥
                                <p className="mt-4">
                                    Tidak ada tempat wisata yang sesuai.
                                </p>
                            </div>
                        )
                    }

                    {
                        recommendation.data?.map((item)=>(
                            <div
                                key={item.id_tmpt_wst}
                                className="
                                border-2
                                border-black
                                rounded-xl
                                p-5
                                mb-5
                                "
                            >
                                <h3 className="font-black">
                                    #{item.ranking} {item.nama_tempat}
                                </h3>

                                <p>
                                    ⭐ {item.avg_rating}
                                </p>

                                <p>
                                    Rp {item.biaya.toLocaleString("id-ID")}
                                </p>

                                <p>
                                    Nilai SAW :
                                    {item.nilai_saw}
                                </p>
                            </div>
                        ))
                    }
                    <button
                    onClick={()=>{
                        setStep(1);
                        setBudget("");
                        setKategori("");
                        setRating("");
                    }}
                    className="
                    mt-8
                    px-6
                    py-3
                    border-2
                    border-black
                    rounded-xl
                    "
                    >
                    Ulangi Pilihan
                    </button>
                    </>
                    )
                }
            </div>
        </div>
    );
};