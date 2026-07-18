import { UserCircle2 } from "lucide-react";

import { useAuthStore } from "../store/userAuthStore";

export default function DashboardNavbar() {

    const user =
        useAuthStore(
            state => state.user
        );

    return (
        <header className="sticky top-0 z-20 border-b-4 border-black bg-white px-8 py-5 flex justify-between">
            <h1 className="text-2xl font-bold">
                Dashboard
            </h1>

            <div className="flex items-center gap-3">
                <UserCircle2 />

                <span>
                    {user?.username}
                </span>
            </div>
        </header>
    );
}