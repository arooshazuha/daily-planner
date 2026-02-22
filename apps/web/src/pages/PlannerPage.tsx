/**
 * PlannerPage — the main application page.
 *
 * Layout matches the provided design image:
 * ┌──────────────────────────────────────────────────┐
 * │  🐰 Daily Planner     Date: [____]               │
 * │                        S M T W T F S              │
 * ├──────────────────┬───────────────────────────────┤
 * │  To Do List      │  Goal For Today               │
 * │  [tasks...]      │  [textarea]                   │
 * │                  ├───────────────────────────────┤
 * │                  │  Reminder                     │
 * │                  │  [textarea]                   │
 * ├──────────────────┴───────────────────────────────┤
 * │  Note: [textarea...]                             │
 * └──────────────────────────────────────────────────┘
 */
import { useState } from "react";
import { usePlanner } from "../context/PlannerContext";
import { useAuth } from "../context/AuthContext";
import DaySelector from "../components/Planner/DaySelector";
import TextAreaCard from "../components/Planner/TextAreaCard";
import TaskList from "../components/Tasks/TaskList";
import Toast from "../components/UI/Toast";
import Spinner from "../components/UI/Spinner";

export default function PlannerPage() {
    const {
        selectedDate,
        setSelectedDate,
        goal, setGoal,
        reminder, setReminder,
        note, setNote,
        isLoadingEntry,
        saveError,
        clearSaveError,
    } = usePlanner();
    const { user, logout } = useAuth();
    const [dateInput, setDateInput] = useState(selectedDate);
    const [dateError, setDateError] = useState("");

    const handleDateChange = (value: string) => {
        setDateInput(value);
        setDateError("");
        if (/^\d{4}-\d{2}-\d{2}$/.test(value) && !isNaN(Date.parse(value))) {
            setSelectedDate(value);
        } else if (value.length === 10) {
            setDateError("Invalid date. Please use YYYY-MM-DD.");
        }
    };

    const handleLogout = async () => {
        await logout();
    };

    return (
        <div className="page-bg min-h-screen relative overflow-hidden">
            {/* Background decorative blobs */}
            <div className="fixed top-0 left-0 w-72 h-72 bg-pink-pastel/20 rounded-full -translate-x-1/3 -translate-y-1/3 blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-96 h-96 bg-peach-300/15 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto p-4 md:p-6 lg:p-8">

                {/* ─── TOP HEADER ─────────────────────────────────────────────────── */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">

                    {/* Title + Bunny */}
                    <div className="flex items-center gap-3">
                        <span className="text-4xl md:text-5xl">🐰</span>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-hand text-brown leading-tight">
                                Daily
                            </h1>
                            <h1 className="text-3xl md:text-4xl font-hand text-brown leading-tight">
                                Planner
                            </h1>
                        </div>
                    </div>

                    {/* Date + Day Selector */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                            <label htmlFor="date-picker" className="text-brown font-hand text-lg font-normal">
                                Date:
                            </label>
                            <div className="flex flex-col gap-1">
                                <input
                                    id="date-picker"
                                    type="date"
                                    value={dateInput}
                                    onChange={(e) => handleDateChange(e.target.value)}
                                    aria-label="Select planner date"
                                    className="bg-peach-300 text-brown font-hand text-base rounded-full
                    px-4 py-2 border-none outline-none shadow-soft cursor-pointer
                    focus:ring-2 focus:ring-peach-400/40 transition-all"
                                />
                                {dateError && (
                                    <span className="text-xs text-pink-deep font-hand ml-2">{dateError}</span>
                                )}
                            </div>
                        </div>
                        <DaySelector />
                    </div>

                    {/* User info + Logout */}
                    <div className="flex items-center gap-3 sm:ml-auto">
                        <span className="text-sm text-brown/60 font-hand hidden sm:block max-w-32 truncate">
                            {user?.email}
                        </span>
                        <button
                            onClick={handleLogout}
                            aria-label="Logout"
                            className="btn-peach text-sm py-2 px-4"
                        >
                            Logout 👋
                        </button>
                    </div>
                </div>

                {/* ─── MAIN CONTENT GRID ──────────────────────────────────────────── */}
                {isLoadingEntry ? (
                    <div className="flex items-center justify-center py-24">
                        <Spinner />
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">

                        {/* Two-column row: Task list (left) + Goal+Reminder (right) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {/* LEFT — To Do List */}
                            <div className="peach-card p-5 animate-fade-in">
                                {/* Bunny ears decoration at top-center */}
                                <div className="flex justify-center -mt-8 mb-2 pointer-events-none select-none">
                                    <span className="text-3xl">🐰</span>
                                </div>
                                <TaskList />
                            </div>

                            {/* RIGHT — Goal + Reminder stacked */}
                            <div className="flex flex-col gap-4">
                                {/* Goal For Today */}
                                <div className="flex-1 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                                    <TextAreaCard
                                        id="goal"
                                        title="Goal For Today"
                                        emoji="💛"
                                        value={goal}
                                        onChange={setGoal}
                                        placeholder="What do you want to achieve today?"
                                        rows={5}
                                    />
                                </div>

                                {/* Reminder */}
                                <div className="flex-1 animate-fade-in" style={{ animationDelay: "0.15s" }}>
                                    <TextAreaCard
                                        id="reminder"
                                        title="Reminder"
                                        emoji="🤍"
                                        value={reminder}
                                        onChange={setReminder}
                                        placeholder="Don't forget..."
                                        rows={5}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* BOTTOM — Note (full width) */}
                        <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                            <TextAreaCard
                                id="note"
                                title="Note"
                                emoji="✨"
                                value={note}
                                onChange={setNote}
                                placeholder="Jot down anything on your mind..."
                                rows={4}
                            />
                        </div>

                        {/* Decorative doodle row */}
                        <div className="flex items-center justify-center gap-6 py-2 text-2xl select-none pointer-events-none">
                            <span>🥕</span>
                            <span>⭐</span>
                            <span>🌸</span>
                            <span>💜</span>
                            <span>🌿</span>
                        </div>

                    </div>
                )}
            </div>

            {/* Toast for autosave errors */}
            {saveError && (
                <Toast message={saveError} onClose={clearSaveError} type="error" />
            )}
        </div>
    );
}
