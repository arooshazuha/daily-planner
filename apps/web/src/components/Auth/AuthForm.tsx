/**
 * AuthForm — reusable login/signup form.
 * Handles validation, loading state, and displays inline errors.
 */
import { useState, FormEvent } from "react";
import Spinner from "../UI/Spinner";

interface Props {
    mode: "login" | "signup";
    onSubmit: (email: string, password: string) => Promise<void>;
    onSwitchMode: () => void;
    isLoading: boolean;
    error: string | null;
}

export default function AuthForm({
    mode,
    onSubmit,
    onSwitchMode,
    isLoading,
    error,
}: Props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [validationError, setValidationError] = useState("");

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setValidationError("");

        if (!email.includes("@")) {
            setValidationError("Please enter a valid email address.");
            return;
        }
        if (password.length < 8) {
            setValidationError("Password must be at least 8 characters.");
            return;
        }
        if (mode === "signup" && password !== confirmPassword) {
            setValidationError("Passwords don't match.");
            return;
        }

        await onSubmit(email, password);
    };

    const displayError = validationError || error;

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {/* Email */}
            <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-brown font-hand text-base ml-1">
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@planner.com"
                    required
                    className="task-input px-5 py-3 rounded-2xl text-base"
                    disabled={isLoading}
                />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
                <label htmlFor="password" className="text-brown font-hand text-base ml-1">
                    Password
                </label>
                <input
                    id="password"
                    type="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={8}
                    className="task-input px-5 py-3 rounded-2xl text-base"
                    disabled={isLoading}
                />
            </div>

            {/* Confirm Password (signup only) */}
            {mode === "signup" && (
                <div className="flex flex-col gap-1">
                    <label
                        htmlFor="confirmPassword"
                        className="text-brown font-hand text-base ml-1"
                    >
                        Confirm Password
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="task-input px-5 py-3 rounded-2xl text-base"
                        disabled={isLoading}
                    />
                </div>
            )}

            {/* Error message */}
            {displayError && (
                <div
                    role="alert"
                    className="bg-pink-pastel text-brown rounded-2xl px-4 py-3 text-sm font-hand border border-pink-deep/30"
                >
                    ⚠️ {displayError}
                </div>
            )}

            {/* Submit button */}
            <button
                type="submit"
                disabled={isLoading}
                className="btn-peach py-3 text-base font-hand mt-1 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {isLoading ? (
                    <>
                        <Spinner size="sm" />
                        <span>{mode === "login" ? "Signing in..." : "Creating account..."}</span>
                    </>
                ) : mode === "login" ? (
                    "🌸 Sign In"
                ) : (
                    "🐰 Create Account"
                )}
            </button>

            {/* Switch mode */}
            <p className="text-center text-sm text-brown/70 font-hand">
                {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                <button
                    type="button"
                    onClick={onSwitchMode}
                    className="text-peach-600 underline cursor-pointer bg-transparent border-none font-hand"
                >
                    {mode === "login" ? "Sign up" : "Sign in"}
                </button>
            </p>
        </form>
    );
}
