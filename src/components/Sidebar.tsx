import {
    LayoutDashboard,
    MapPinned,
    Star,
    ClipboardList,
    Trophy,
    LogOut
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/userAuthStore";
import { NavLink } from "react-router-dom";

const menus = [

    {
        title: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard"
    },

    {
        title: "Tempat Wisata",
        icon: MapPinned,
        path: "/dashboard/wisata"
    },

    {
        title: "Rating",
        icon: Star,
        path: "/dashboard/rating"
    },

    {
        title: "Kriteria",
        icon: ClipboardList,
        path: "/dashboard/kriteria"
    },

    {
        title: "SAW Ranking",
        icon: Trophy,
        path: "/dashboard/spk"
    }

];

export default function Sidebar() {
    const navigate = useNavigate();
    const logout = useAuthStore((state) => state.logout);

    return (
        <aside className="w-72 h-screen bg-orange-400 border-r-4 border-black flex flex-col shrink-0">
            <div className="p-6 border-b-4 border-black">
                <h1 className="text-2xl font-black">
                    Wisata Jateng
                </h1>

                <p className="text-sm">
                    Admin Panel
                </p>
            </div>

            <nav className="flex-1 p-4 space-y-3">
                {
                    menus.map((menu) => {
                        const Icon = menu.icon;

                        return (
                            <NavLink
                                key={menu.path}
                                to={menu.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 border-2 border-black rounded-xl font-semibold transition-all                                    
                                    ${
                                        isActive
                                            ? "bg-white shadow-[4px_4px_0px_0px_#000]"
                                            : "hover:bg-white"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                {menu.title}
                            </NavLink>
                        );
                    })
                }
            </nav>

            <button
            onClick={() => {
                logout();
                navigate("/login");
            }}
            className="m-4 p-3 bg-red-500 text-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_#000] hover:cursor-pointer hover:shadow-none hover:translate-y-1 hover:translate-x-1 transition"
            >
                <div className="flex items-center gap-2">
                    <LogOut size={20}/>
                    Logout
                </div>
            </button>
        </aside>
    );
}