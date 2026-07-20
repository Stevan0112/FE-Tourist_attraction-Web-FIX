import { useQuery } from "@tanstack/react-query";

import type { Rating } from "../types/rating";
import {
    getRatingSummary,
    getRatingDetail,
    getRatingByWisata
} from "../services/rating.service";

import type { RatingSummary, RatingDetail } from "../types/rating";

export const useRatingSummary = () =>
    useQuery<RatingSummary[]>({
        queryKey: ["rating-summary"],
        queryFn: getRatingSummary,
    });

export const useRatingDetail = (id?: number) =>
    useQuery<RatingDetail[]>({
        queryKey: ["rating-detail", id],
        queryFn: () => getRatingDetail(id!),
        enabled: !!id,
    });

export const useRatingByWisata = (
    id: number
) => {
    return useQuery<Rating[]>({
        queryKey: [
            "rating-wisata",
            id,
        ],
        queryFn: () => getRatingByWisata(id),
        enabled: !!id
    });
};