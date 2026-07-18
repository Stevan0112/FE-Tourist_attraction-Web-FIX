import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import DashboardNavbar from "../components/DashboardNavbar";

export default function DashboardLayout() {
    return (
        <div className="flex h-screen bg-orange-50">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                <DashboardNavbar />

                <main className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}