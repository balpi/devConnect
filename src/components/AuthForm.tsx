import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import type { AppDispatch } from "../store";
import { login } from "../features/auth/authSlice";
import { useDispatch } from "react-redux";

const registerSchema = z.object({
  email: z.string().email({ message: "Please enter an email" }),
  password: z.string().min(8, {
    message: "Password must be 8 characters or more",
  }),
});

type formData = z.infer<typeof registerSchema>;

export default function AuthForm({ mode }: { mode: "register" | "login" }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formData>({
    resolver: zodResolver(registerSchema),
  });
  const dispatch = useDispatch<AppDispatch>();

  const onSubmit = (data: formData) => {
    const fakeUser = {
      id: "1",
      email: data.email,
    };
    const fakeToken = "jwt-token-fake-by-serhat";
    dispatch(login({ user: fakeUser, token: fakeToken }));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white dark:bg-gray-800 p-8 rounded shadow-md w-80 space-y-4"
    >
      <h2 className="text-xl font-bold text-center text-gray-800 dark:text-gray-200">
        {mode === "register" ? "Kayıt Ol" : "Giriş Yap"}
      </h2>

      <div>
        <input
          {...register("email")}
          placeholder="Email"
          className="w-full p-2 rounded border dark:bg-gray-700 dark:text-white"
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <input
          type="password"
          {...register("password")}
          placeholder="Şifre"
          className="w-full p-2 rounded border dark:bg-gray-700 dark:text-white"
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
      >
        {mode === "register" ? "Kayıt Ol" : "Giriş Yap"}
      </button>
    </form>
  );
}
