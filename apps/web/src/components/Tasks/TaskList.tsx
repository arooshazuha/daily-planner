/**
 * TaskList — the full To Do List panel.
 * Shows all tasks, progress bar, and an "Add task" input at the bottom.
 * Triggers confetti when all tasks are completed.
 */
import { useState, KeyboardEvent, useEffect, useRef } from "react";
import { usePlanner } from "../../context/PlannerContext";
import TaskItem from "./TaskItem";
import ProgressBar from "./ProgressBar";

// Simple confetti effect
function launchConfetti() {
    const colors = ["#ffcba4", "#ff8c50", "#f9c4c4", "#ffd700", "#98e6a0"];
    for (let i = 0; i < 40; i++) {
        const el = document.createElement("div");
        el.className = "confetti-particle";
        el.style.cssText = `
      left: ${Math.random() * 100}vw;
      top: -20px;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
      animation-delay: ${Math.random() * 0.5}s;
      animation-duration: ${1.5 + Math.random() * 1}s;
    `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 3000);
    }
}

export default function TaskList() {
    const { tasks, addTask, isLoadingEntry } = usePlanner();
    const [newTaskText, setNewTaskText] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const wasAllCompleted = useRef(false);

    const completedCount = tasks.filter((t) => t.completed).length;
    const totalCount = tasks.length;

    // Confetti when all tasks done
    useEffect(() => {
        if (totalCount > 0 && completedCount === totalCount && !wasAllCompleted.current) {
            launchConfetti();
            wasAllCompleted.current = true;
        } else if (completedCount < totalCount) {
            wasAllCompleted.current = false;
        }
    }, [completedCount, totalCount]);

    const handleAddTask = async () => {
        const text = newTaskText.trim();
        if (!text) return;
        setIsAdding(true);
        try {
            await addTask(text);
            setNewTaskText("");
        } catch {
            // Error handled by context
        } finally {
            setIsAdding(false);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleAddTask();
    };

    return (
        <div className="flex flex-col gap-3 h-full">
            {/* Header */}
            <div className="flex items-center gap-2">
                <span className="text-2xl">🐰</span>
                <h2 className="text-xl text-brown font-hand">To Do List</h2>
            </div>

            {/* Progress bar */}
            {totalCount > 0 && (
                <ProgressBar total={totalCount} completed={completedCount} />
            )}

            {/* Task list */}
            <div
                className="flex flex-col gap-1.5 flex-1 overflow-y-auto max-h-80 pr-1"
                role="list"
                aria-label="Tasks"
            >
                {isLoadingEntry ? (
                    <div className="flex items-center justify-center py-6 text-brown/50 text-sm font-hand">
                        Loading tasks...
                    </div>
                ) : tasks.length === 0 ? (
                    <div className="flex items-center justify-center py-6 text-brown/40 text-sm font-hand text-center">
                        No tasks yet! Add one below 🌸
                    </div>
                ) : (
                    tasks.map((task) => <TaskItem key={task.id} task={task} />)
                )}
            </div>

            {/* Add task row */}
            <div className="flex items-center gap-2 mt-auto pt-2 border-t border-peach-200/50">
                <input
                    ref={inputRef}
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Add a new task..."
                    aria-label="New task input"
                    maxLength={500}
                    disabled={isAdding}
                    className="task-input flex-1 disabled:opacity-60"
                />
                <button
                    onClick={handleAddTask}
                    disabled={!newTaskText.trim() || isAdding}
                    aria-label="Add task"
                    className="w-9 h-9 rounded-full bg-peach-400 text-white flex items-center justify-center
            flex-shrink-0 border-none cursor-pointer transition-all duration-200
            hover:bg-peach-500 active:scale-90 disabled:opacity-40 disabled:cursor-not-allowed
            shadow-soft"
                >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                            d="M7 1V13M1 7H13"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
}
