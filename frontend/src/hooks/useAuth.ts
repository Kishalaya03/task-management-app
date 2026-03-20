"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/api";
import toast from "react-hot-toast";

export function useAuth() {
  const router = useRouter();
  const { setAuth, clearAuth, user, isAuthenticated } = useAuthStore();

  const login = async (email: string, password: string) => {
    const { data } = await api.post("/auth/login", { email, password });
    setAuth(data.data.user, data.data.accessToken, data.data.refreshToken);
    toast.success("Welcome back!");

    router.replace("/dashboard");
  };

  const register = async (name: string, email: string, password: string) => {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
    });
    setAuth(data.data.user, data.data.accessToken, data.data.refreshToken);
    toast.success("Account created!");

    router.replace("/dashboard");
  };

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        await api.post("/auth/logout", { refreshToken });
      }
    } finally {
      clearAuth();

      router.replace("/login");
      toast.success("Logged out successfully");
    }
  };

  return { login, register, logout, user, isAuthenticated };
}
