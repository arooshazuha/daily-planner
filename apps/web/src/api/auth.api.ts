import apiClient from "./client";

export interface User {
    id: string;
    email: string;
    createdAt: string;
}

export async function signup(email: string, password: string) {
    const res = await apiClient.post<{ user: User; token: string }>("/auth/signup", {
        email,
        password,
    });
    return res.data;
}

export async function login(email: string, password: string) {
    const res = await apiClient.post<{ user: User; token: string }>("/auth/login", {
        email,
        password,
    });
    return res.data;
}

export async function logout() {
    await apiClient.post("/auth/logout");
}

export async function getMe() {
    const res = await apiClient.get<{ user: User }>("/auth/me");
    return res.data.user;
}
