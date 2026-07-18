import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useAuthStore } from "../store/userAuthStore";
import { useNavigate } from "react-router-dom";

import { loginService } from "../services/auth.service";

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

    const onSubmit = async (data: FormData) => {
        try {
            const result = await loginService(data);
            login(
                result.data.token,
                result.data.user
            );

            navigate("/dashboard");
        } catch (err: any) {
            console.error(err);
            console.log(err.response);
            console.log(err.response?.data);
            alert("Login gagal");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4 w-80"
            >
                <h1 className="text-3xl font-bold">
                    Login
                </h1>

                <input
                    {...register("username")}
                    placeholder="Username"
                    className="border p-2 w-full rounded"
                />

                <p className="text-red-500 text-sm">
                    {errors.username?.message}
                </p>

                <input
                    type="password"
                    {...register("password")}
                    placeholder="Password"
                    className="border p-2 w-full rounded"
                />

                <p className="text-red-500 text-sm">
                    {errors.password?.message}
                </p>

                <button
                    className="bg-blue-600 text-white p-2 rounded w-full"
                >
                    Login
                </button>
            </form>
        </div>
    );
}