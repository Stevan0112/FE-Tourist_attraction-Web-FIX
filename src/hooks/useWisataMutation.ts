import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createWisata } from "../services/wisata.service";
import { deleteWisata } from "../services/wisata.service";
import { updateWisata } from "../services/wisata.service";

export const useCreateWisata = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createWisata,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wisata"],
            });
        },
    });
};

export const useDeleteWisata = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteWisata,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wisata"],
            });
        },
    });
};

export const useUpdateWisata = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateWisata,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["wisata"],
            });
        },
    });
};