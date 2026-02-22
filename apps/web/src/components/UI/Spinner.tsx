/**
 * Spinner — cute centered loading indicator.
 */
export default function Spinner({ size = "lg" }: { size?: "sm" | "md" | "lg" }) {
    const sizeMap = {
        sm: "w-5 h-5 border-2",
        md: "w-8 h-8 border-2",
        lg: "w-12 h-12 border-4",
    };

    return (
        <div className="flex flex-col items-center gap-3">
            <div
                className={`${sizeMap[size]} rounded-full border-peach-300 border-t-peach-500 animate-spin`}
            />
            {size === "lg" && (
                <span className="text-brown/60 font-hand text-sm">Loading...</span>
            )}
        </div>
    );
}
