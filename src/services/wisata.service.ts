import axiosInstance from "../lib/axios";
import type { Wisata } from "../types/wisata";
import type { WisataFormData } from "../schema/wisata.schema";

export const getAllWisata = async (): Promise<Wisata[]> => {
    const response = await axiosInstance.get("/wisata");
    return response.data.data;
};

export const createWisata = async (data: WisataFormData) => {
    const response = await axiosInstance.post(
        "/wisata",
        data
    );

    return response.data;
};

export const deleteWisata = async (id: number) => {
    const response = await axiosInstance.delete(
        `/wisata/${id}`
    );

    return response.data;
};

export const updateWisata = async ({
    id,
    data,
}: {
    id: number;
    data: WisataFormData;
}) => {
    const response = await axiosInstance.put(
        `/wisata/${id}`,
        data
    );

    return response.data;
};