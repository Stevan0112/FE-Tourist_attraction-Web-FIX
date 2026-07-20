import axiosInstance from "../lib/axios";
import type { Recommendation } from "../types/recommendation";

interface Params{
    budget?:string;
    kategori?:string;
    rating?:string;
}

export const getRecommendation = async(
    params:Params
):Promise<Recommendation[]>=>{
    const response =
    await axiosInstance.get(
        "/saw/recommendation",
        {
            params
        }
    );

    return response.data.data;
};