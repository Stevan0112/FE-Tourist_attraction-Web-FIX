import axios from "../lib/axios";
import type { RatingSummary, RatingDetail } from "../types/rating";
import type { RatingFormData } from "../schema/rating.schema";

export const getRatingSummary = async (): Promise<RatingSummary[]> => {
    const res = await axios.get("/rating/summary");
    return res.data.data;
};

export const getRatingDetail = async (id: number): Promise<RatingDetail[]> => {
    const res = await axios.get(`/rating/detail/${id}`);
    return res.data.data;
};

export const getRatingByWisata = async (
    id: number
) => {
    const { data } = await axios.get(
        `/rating/wisata/${id}`
    );
    return data.data;
};

export const createRating = async (
    wisataId: number,
    data: RatingFormData
) => {
    const response = await axios.post(
        "/rating",
        {
            id_tmpt_wst: wisataId,
            ...data,
        }
    );
    return response.data;
};