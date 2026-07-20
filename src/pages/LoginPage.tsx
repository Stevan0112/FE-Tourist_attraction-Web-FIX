import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useAuthStore } from "../store/userAuthStore";
import { useNavigate } from "react-router-dom";

import { loginService } from "../services/auth.service";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const schema = z.object({
    username: z.string().min(1, "Username wajib diisi"),
    password: z.string().min(1, "Password wajib diisi"),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const login = useAuthStore(
        (state) => state.login
    );

    const [loading, setLoading] = useState(false);
    const [showPassword,setShowPassword]=useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const username = register("username");
    const password = register("password");

    const onSubmit = async (data: FormData) => {
        setLoading(true);
        setErrorMessage("");
        try {
            const result = await loginService(data);
            login(
                result.data.token,
                result.data.user
            );
            navigate("/dashboard");
        } catch (err: any) {
            console.error(err);
            setErrorMessage(
                err.response?.data?.message ?? "Username atau Password salah."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
        className="
        bg-white
        border-4
        border-black
        rounded-3xl
        p-10
        shadow-[10px_10px_0_black]
        "
        >
            <h2
            className="
            text-3xl
            font-black
            mb-8
            "
            >
            Login Admin
            </h2>
            <p className="text-gray-600 mb-6">
                Masukkan akun administrator untuk mengakses dashboard.
            </p>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-2">
                    <label className="font-bold">
                    Username
                    </label>

                    <input
                    placeholder="Username"
                    className="
                    w-full
                    border-2
                    border-black
                    rounded-xl
                    p-3
                    "
                    {...username}
                    onChange={(e) => {username.onChange(e); setErrorMessage("");}}
                    />
                    <p className="text-red-500 text-sm">
                        {errors.username?.message}
                    </p>
                </div>
                <div className="space-y-2">
                    <label className="font-bold">
                    Password
                    </label>

                    <div className="relative">
                        <input
                        type={ showPassword ? "text" : "password" }
                        placeholder="Password"
                        className="
                        w-full
                        border-2
                        border-black
                        rounded-xl
                        p-3
                        pr-12
                        "
                        {...password}
                        onChange={(e) => {password.onChange(e); setErrorMessage("");}}
                        />
                        <button
                        type="button"
                        onClick={()=>setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        >
                            { showPassword ? <EyeOff size={20}/> : <Eye size={20}/> }
                        </button>
                    </div>
                    <p className="text-red-500 text-sm">
                        {errors.password?.message}
                    </p>
                </div>

                {
                    errorMessage && (
                        <div
                            className="
                            border-2
                            border-red-500
                            bg-red-100
                            text-red-700
                            rounded-xl
                            p-3
                            font-semibold
                            "
                        >
                            ❌ {errorMessage}
                        </div>
                    )
                }
                <button
                type="submit"
                className="
                w-full
                py-4
                rounded-xl
                bg-orange-400
                border-2
                border-black
                font-black
                shadow-[5px_5px_0_black]
                hover:translate-x-1
                hover:translate-y-1
                hover:shadow-none
                transition
                "
                >
                    { loading ? "Memverifikasi..." : "Masuk ke Dashboard" }
                </button>
            </form>
        </div>
    );
}