/**
 * DaySelector — shows S M T W T F S buttons for the current week.
 * The active day is highlighted. Clicking a day loads that date's planner.
 */
import { usePlanner } from "../../context/PlannerContext";

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

function getWeekDates(dateStr: string): string[] {
    const date = new Date(dateStr + "T12:00:00"); // noon to avoid DST shifts
    const dayOfWeek = date.getDay(); // 0=Sun
    const sunday = new Date(date);
    sunday.setDate(date.getDate() - dayOfWeek);

    return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(sunday);
        d.setDate(sunday.getDate() + i);
        return d.toISOString().split("T")[0];
    });
}

export default function DaySelector() {
    const { selectedDate, setSelectedDate } = usePlanner();
    const weekDates = getWeekDates(selectedDate);

    return (
        <div className="flex items-center gap-1" role="group" aria-label="Day of week selector">
            {weekDates.map((date, i) => {
                const isActive = date === selectedDate;
                return (
                    <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        aria-label={`Select ${date}`}
                        aria-pressed={isActive}
                        className={`day-btn ${isActive ? "active" : "bg-cream-200 hover:bg-peach-300"}`}
                    >
                        {DAY_LABELS[i]}
                    </button>
                );
            })}
        </div>
    );
}
