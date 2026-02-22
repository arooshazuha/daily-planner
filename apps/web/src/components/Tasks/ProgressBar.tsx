/**
 * ProgressBar — shows completed tasks count with a cute peach bar.
 */
interface Props {
    total: number;
    completed: number;
}

export default function ProgressBar({ total, completed }: Props) {
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
                <span className="text-sm text-brown/70 font-hand">
                    {completed} / {total} Completed
                </span>
                <span className="text-sm text-brown/50 font-hand">{pct}%</span>
            </div>
            <div
                className="w-full h-3 bg-peach-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${completed} of ${total} tasks completed`}
            >
                <div
                    className="h-full bg-gradient-to-r from-peach-400 to-peach-500 rounded-full progress-fill transition-all duration-500"
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}
