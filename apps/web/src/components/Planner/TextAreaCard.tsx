/**
 * TextAreaCard — reusable card for Goal, Reminder, Note fields.
 * Autosave is handled by PlannerContext; this is a controlled component.
 */

interface Props {
    title: string;
    emoji?: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
    rows?: number;
    id: string;
}

export default function TextAreaCard({
    title,
    emoji = "",
    value,
    onChange,
    placeholder = "Write something...",
    rows = 5,
    id,
}: Props) {
    return (
        <div className="peach-card p-4 flex flex-col gap-2 h-full">
            <div className="flex items-center justify-between">
                <label htmlFor={id} className="text-brown font-hand text-lg font-normal">
                    {title} <span className="text-xs ml-1">:</span>
                </label>
                {emoji && <span className="text-lg">{emoji}</span>}
            </div>
            <textarea
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                rows={rows}
                aria-label={title}
                className="w-full bg-peach-100/60 rounded-2xl p-3 font-hand text-base
                   text-brown placeholder:text-brown/40 border-none outline-none
                   focus:ring-2 focus:ring-peach-400/40 transition-all duration-200
                   flex-1"
            />
        </div>
    );
}
