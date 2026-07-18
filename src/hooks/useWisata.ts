import { useQuery } from "@tanstack/react-query";
import { getAllWisata } from "../services/wisata.service";

export const useWisata = () => {

    return useQuery({
        queryKey: ["wisata"],
        queryFn: getAllWisata,
    });

};