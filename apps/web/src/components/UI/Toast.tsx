/**
 * Toast — small non-intrusive notification for save errors.
 * Auto-dismisses after 5 seconds.
 */
import { useEffect } from "react";

interface Props {
    message: string;
    onClose: () => void;
    type?: "error" | "success";
}

export default function Toast({ message, onClose, type = "error" }: Props) {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const colors =
        type === "error"
            ? "bg-pink-pastel text-brown border border-pink-deep/30"
            : "bg-peach-300 text-brown border border-peach-400/30";

    return (
        <div
            role="alert"
            className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl shadow-card
        ${colors} font-hand text-sm flex items-center gap-3 animate-slide-up max-w-xs`}
        >
            <span>{type === "error" ? "⚠️" : "✅"}</span>
            <span className="flex-1">{message}</span>
            <button
                onClick={onClose}
                aria-label="Dismiss notification"
                className="text-brown/60 hover:text-brown transition-colors cursor-pointer"
            >
                ✕
            </button>
        </div>
    );
}
