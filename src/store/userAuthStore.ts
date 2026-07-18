import { create } from "zustand";

interface User {
    user_id: number;
    username: string;
    role: string;
}

interface AuthState {
    token: string | null;
    user: User | null;
    login: (
        token: string,
        user: User
    ) => void;
    logout: () => void;
}

const savedUser = localStorage.getItem("user");

function getStoredUser() {
    if (!savedUser) return null;

    try {
        return JSON.parse(savedUser);
    } catch {
        return null;
    }
}

export const useAuthStore = create<AuthState>((set) => ({
    token: localStorage.getItem("token"),

    user: getStoredUser(),

    login: (token, user) => {
        localStorage.setItem(
            "token",
            token
        );

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        set({
            token,
            user
        });
    },

    logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        set({
            token: null,
            user: null
        });
    }
}));