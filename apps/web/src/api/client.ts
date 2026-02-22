/**
 * Axios client for the Daily Planner API.
 * Automatically attaches JWT token from localStorage to every request.
 * On 401, clears token and redirects to login.
 */
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "";

export const apiClient = axios.create({
    baseURL: `${BASE_URL}/api/v1`,
    headers: { "Content-Type": "application/json" },
    timeout: 10000,
});

// ── Request interceptor: attach token ────────────────────────────────────────
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("dp_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ── Response interceptor: handle 401 globally ────────────────────────────────
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("dp_token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default apiClient;
