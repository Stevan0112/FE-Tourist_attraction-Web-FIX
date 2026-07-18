import { useQuery } from "@tanstack/react-query";
import { getSaw } from "../services/saw.service";

export const useSaw = () => {
    return useQuery({
        queryKey:["saw"],

        queryFn:getSaw
    });
};