import axios from "../lib/axios";
import type { RatingSummary, RatingDetail } from "../types/rating";

export const getRatingSummary = async (): Promise<RatingSummary[]> => {
    const res = await axios.get("/rating/summary");
    return res.data.data;
};

export const getRatingDetail = async (id: number): Promise<RatingDetail[]> => {
    const res = await axios.get(`/rating/detail/${id}`);
    return res.data.data;
};