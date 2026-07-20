import { useQuery } from "@tanstack/react-query";
import { getAllWisata } from "../services/wisata.service";
import { getWisataById } from "../services/wisata.service";

export const useWisata = () => {
    return useQuery({
        queryKey: ["wisata"],
        queryFn: getAllWisata,
    });
};

export const useWisataDetail = (
    id: number
) => {
    return useQuery({
        queryKey: [
            "wisata",
            id,
        ],
        queryFn: () => getWisataById(id),
        enabled: !!id,
    });
};