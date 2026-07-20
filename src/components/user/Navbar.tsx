import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-orange-100/80 backdrop-blur border-b-2 border-black">
            <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">
                <div>
                    <h1 className="font-black text-2xl">
                        Wisata Tegal
                    </h1>

                    <p className="text-sm">
                        Jelajahi Kabupaten Tegal
                    </p>
                </div>

                <nav className="flex gap-8 font-semibold">
                    <NavLink to="/">
                        Home
                    </NavLink>
                    <NavLink to="/destinasi">
                        Destinasi
                    </NavLink>
                    <NavLink to="/rekomendasi">
                        Rekomendasi
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}