import { useState } from "react";

import RatingCard from "../../../components/RatingCard";
import ReviewCard from "../../../components/ReviewCard";

import {
    useRatingSummary,
    useRatingDetail,
} from "../../../hooks/useRating";

export default function RatingIndex() {

    const { data: summary } = useRatingSummary();

    console.log("SUMMARY");
    console.log(summary);

    const [selected, setSelected] = useState<number>();

    const { data: reviews } = useRatingDetail(selected);

    return (

        <div className="grid grid-cols-3 gap-8">
            <section className="space-y-4">
                <h2 className="text-3xl font-black">
                    Tempat Wisata
                </h2>

                {
                    summary?.map((item) => (
                        <RatingCard
                            key={item.id_tmpt_wst}
                            data={item}
                            active={
                                selected === item.id_tmpt_wst
                            }

                            onClick={() =>
                                setSelected(item.id_tmpt_wst)
                            }
                        />
                    ))
                }
            </section>

            <section className="col-span-2">
                <h2 className="text-3xl font-black mb-6">
                    Review Pengunjung
                </h2>

                <div className="space-y-4">
                    {
                        reviews?.length ?
                            reviews.map((item) => (
                                <ReviewCard
                                    key={item.rating_id}
                                    data={item}
                                />
                            ))
                        :

                            <div
                                className="
                                border-2
                                border-dashed
                                border-black
                                rounded-xl
                                p-10
                                text-center
                                "
                            >
                                Pilih tempat wisata
                            </div>
                    }
                </div>
            </section>
        </div>
    );
}