import { createBrowserRouter } from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardIndex from "../pages/dashboard/DashboardIndex";
import WisataIndex from "../pages/dashboard/wisata/WisataIndex";
import SpkIndex from "../pages/dashboard/spk/SpkIndex";
import RatingIndex from "../pages/dashboard/rating/RatingIndex";
import KriteriaIndex from "../pages/dashboard/kriteria/KriteriaIndex";
import ProtectedRoutes from "./ProtectedRoutes";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <div>HOME</div>,
    },
    {
        path: "/login",
        element: <LoginPage />,
    },
    {
        element: <ProtectedRoutes />,
        children: [
            {
                element: <DashboardLayout />,
                children: [
                    {
                        path: "/dashboard",
                        element: <DashboardIndex />,
                    },
                    {
                        path: "/dashboard/wisata",
                        element: <WisataIndex />,
                    },
                    {
                        path: "/dashboard/spk",
                        element: <SpkIndex />,
                    },
                    {
                        path: "/dashboard/rating",
                        element: <RatingIndex />,
                    },
                    {
                        path: "/dashboard/kriteria",
                        element: <KriteriaIndex />,
                    },
                ],
            },
        ],
    },
]);