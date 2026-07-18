export interface LoginPayload {
    username: string;
    password: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        token: string;
        user: {
            user_id: number;
            username: string;
            role: string;
        };
    };
}