import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ratingSchema } from "../../schema/rating.schema";
import type { RatingFormData } from "../../schema/rating.schema";
import { useCreateRating } from "../../hooks/useRatingMutation";

interface Props{
    wisataId:number;
}

export default function RatingForm({
    wisataId,
}:Props){
    const mutation = useCreateRating(wisataId);

    const {
        register,
        handleSubmit,
        reset,
        formState:{errors},
    } = useForm<RatingFormData>({
        resolver:zodResolver(ratingSchema),

        defaultValues:{
            wahana:5,
            kebersihan:5,
            spot_foto:5,
            popularitas:5,
        }
    });

    const onSubmit = async(
        data:RatingFormData
    )=>{
        await mutation.mutateAsync(data);

        alert("Terima kasih atas review Anda!");
        reset();
    };

    return (
        <div 
        className="
        border-2
        border-black
        rounded-2xl
        bg-orange-50
        p-8
        "
        >
            <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            >
                <input
                placeholder="Nama"
                className="w-full border-2 border-black p-3 rounded-xl"
                {...register("nama_penilai")}
                />
                <p className="text-red-500 text-sm">
                    {errors.nama_penilai?.message}
                </p>

                {[
                    "wahana",
                    "kebersihan",
                    "spot_foto",
                    "popularitas",
                ].map((field)=>(
                    <div key={field}>
                        <label className="font-semibold capitalize">
                            {field.replace("_"," ")}
                        </label>

                        <select
                        className="w-full border-2 border-black p-3 rounded-xl"
                        {...register(field as keyof RatingFormData,{
                            valueAsNumber:true
                        })}
                        >
                        {
                            [1,2,3,4,5].map((n)=>(
                                <option
                                key={n}
                                value={n}
                                >
                                    {n}
                                </option>
                            ))
                        }
                        </select>
                    </div>
                    ))
                }

                <textarea
                rows={4}
                placeholder="Bagikan pengalamanmu"
                className="w-full border-2 border-black p-3 rounded-xl"
                {...register("review")}
                />
                <p className="text-red-500 text-sm">
                    {errors.review?.message}
                </p>

                <button
                type="submit"
                className="px-6 py-3 bg-orange-400 border-2 hover:cursor-pointer border-black rounded-xl font-bold"
                >
                    Kirim Review
                </button>
            </form>
        </div>
    )
}