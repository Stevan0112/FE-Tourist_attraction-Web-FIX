import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRating } from "../services/rating.service";

export const useCreateRating = (
    wisataId: number
) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: any) =>
            createRating(wisataId, data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "rating-wisata",
                    wisataId
                ]
            });

            queryClient.invalidateQueries({
                queryKey: [
                    "wisata",
                    wisataId
                ]
            });
        }
    });
};