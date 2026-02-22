/**
 * AuthContext — manages authentication state globally.
 *
 * On mount: reads token from localStorage and validates against /auth/me.
 * Exposes: user, token, isLoading, login(), signup(), logout()
 */
import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from "react";
import * as authApi from "../api/auth.api";
import type { User } from "../api/auth.api";

interface AuthContextValue {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true); // true until initial auth check

    // On mount: restore session from localStorage
    useEffect(() => {
        const storedToken = localStorage.getItem("dp_token");
        if (!storedToken) {
            setIsLoading(false);
            return;
        }

        setToken(storedToken);
        authApi
            .getMe()
            .then((u) => setUser(u))
            .catch(() => {
                // Token invalid/expired — clear it
                localStorage.removeItem("dp_token");
                setToken(null);
            })
            .finally(() => setIsLoading(false));
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const data = await authApi.login(email, password);
        localStorage.setItem("dp_token", data.token);
        setToken(data.token);
        setUser(data.user);
    }, []);

    const signup = useCallback(async (email: string, password: string) => {
        const data = await authApi.signup(email, password);
        localStorage.setItem("dp_token", data.token);
        setToken(data.token);
        setUser(data.user);
    }, []);

    const logout = useCallback(async () => {
        try {
            await authApi.logout();
        } catch {
            // Ignore server error — local clear is what matters
        } finally {
            localStorage.removeItem("dp_token");
            setToken(null);
            setUser(null);
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
    return ctx;
}
