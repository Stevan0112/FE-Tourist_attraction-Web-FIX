import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBobot } from "../services/kriteria.service";

export const useUpdateBobot = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            bobot,
        }: {
            id: number;
            bobot: number;
        }) => updateBobot(id, bobot),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["kriteria"],
            });
        },
    });
};