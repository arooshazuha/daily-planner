/**
 * SignupPage — full-page signup with cute peach branding.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthForm from "../components/Auth/AuthForm";

export default function SignupPage() {
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (email: string, password: string) => {
        setError(null);
        setIsLoading(true);
        try {
            await signup(email, password);
            navigate("/planner", { replace: true });
        } catch (err: unknown) {
            const msg =
                (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
                "Sign up failed. Please try again.";
            setError(msg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-bg flex items-center justify-center p-4 min-h-screen">
            {/* Decorative blobs */}
            <div className="fixed top-0 right-0 w-64 h-64 bg-peach-300/30 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-80 h-80 bg-pink-pastel/20 rounded-full -translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

            <div className="relative z-10 w-full max-w-md animate-slide-up">
                <div className="peach-card p-8 flex flex-col gap-6">
                    {/* Header */}
                    <div className="text-center flex flex-col items-center gap-2">
                        <div className="text-5xl mb-2">🌸</div>
                        <h1 className="text-3xl font-hand text-brown">Join Daily Planner</h1>
                        <p className="text-brown/60 font-hand text-base">
                            Start organizing your days with joy ✨
                        </p>
                    </div>

                    <AuthForm
                        mode="signup"
                        onSubmit={handleSubmit}
                        onSwitchMode={() => navigate("/login")}
                        isLoading={isLoading}
                        error={error}
                    />
                </div>
            </div>
        </div>
    );
}
