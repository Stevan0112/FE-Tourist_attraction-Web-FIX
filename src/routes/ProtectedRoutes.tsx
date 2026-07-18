import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/userAuthStore";

export default function ProtectedRoutes() {
    const token =
        useAuthStore(
            (state) => state.token
        );

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}