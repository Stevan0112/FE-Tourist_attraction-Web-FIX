import { useQuery } from "@tanstack/react-query";

import { getRecommendation } from "../services/recommendation.service";

export const useRecommendation = (
    budget?:string,
    kategori?:string,
    rating?:string
)=>{
    return useQuery({
        queryKey:[
            "recommendation",
            budget,
            kategori,
            rating
        ],

        queryFn:()=>
            getRecommendation({
                budget,
                kategori,
                rating
            }),

        enabled:
            !!budget &&
            !!kategori &&
            !!rating
    });
};