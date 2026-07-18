import { useQuery } from "@tanstack/react-query";

import { getAllKriteria } from "../services/kriteria.service";

export const useKriteria = () => {
    return useQuery({
        queryKey: ["kriteria"],

        queryFn: getAllKriteria,
    });
};