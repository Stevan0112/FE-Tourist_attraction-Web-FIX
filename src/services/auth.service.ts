import api from "../lib/axios";
import type { LoginPayload, LoginResponse } from "../types/auth";

export const loginService = async (
    payload: LoginPayload
): Promise<LoginResponse> => {
    const { data } = await api.post<LoginResponse>(
        "/auth/login",
        payload
    );

    return data;
};