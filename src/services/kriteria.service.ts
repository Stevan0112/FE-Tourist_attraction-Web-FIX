import axiosInstance from "../lib/axios";
import type { Kriteria } from "../types/kriteria";

export const getAllKriteria = async (): Promise<Kriteria[]> => {
    const response = await axiosInstance.get("/kriteria");
    return response.data.data;
};

export const updateBobot = async (
    id: number,
    bobot: number
) => {
    const response = await axiosInstance.put(
        `/kriteria/${id}`,
        {
            bobot,
        }
    );

    return response.data;
};

// export const createKriteria = async (data: Omit<Kriteria, "id_kriteria">) => {
//     const response = await axiosInstance.post("/kriteria", data);
//     return response.data;
// };

// export const updateKriteria = async (
//     id: number,
//     data: Omit<Kriteria, "id_kriteria">
// ) => {
//     const response = await axiosInstance.put(`/kriteria/${id}`, data);
//     return response.data;
// };

// export const deleteKriteria = async (id: number) => {
//     const response = await axiosInstance.delete(`/kriteria/${id}`);
//     return response.data;
// };