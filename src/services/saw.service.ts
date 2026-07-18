import axiosInstance from "../lib/axios";

export const getSaw = async () => {
    const response = await axiosInstance.get("/saw");

    return response.data.data;
};