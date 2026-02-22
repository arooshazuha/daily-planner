/**
 * TaskItem — single task row with checkbox, editable text, and delete button.
 * Delete icon only visible on hover.
 * Completed tasks show strikethrough + faded style.
 */
import { useState, useRef, KeyboardEvent } from "react";
import { usePlanner } from "../../context/PlannerContext";
import type { Task } from "../../api/planner.api";

interface Props {
    task: Task;
}

export default function TaskItem({ task }: Props) {
    const { toggleTask, editTask, removeTask } = usePlanner();
    const [editingText, setEditingText] = useState(task.text);
    const [isEditing, setIsEditing] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleCheckboxChange = () => {
        toggleTask(task.id);
    };

    const handleEditStart = () => {
        if (!task.completed) {
            setIsEditing(true);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    };

    const handleEditBlur = () => {
        setIsEditing(false);
        if (editingText.trim() && editingText !== task.text) {
            editTask(task.id, editingText.trim());
        } else {
            setEditingText(task.text); // revert if empty
        }
    };

    const handleEditKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            inputRef.current?.blur();
        }
        if (e.key === "Escape") {
            setEditingText(task.text);
            setIsEditing(false);
        }
    };

    return (
        <div
            className="group flex items-center gap-2 py-1 animate-fade-in"
            role="listitem"
        >
            {/* Checkbox */}
            <button
                onClick={handleCheckboxChange}
                aria-label={task.completed ? "Mark task incomplete" : "Mark task complete"}
                aria-checked={task.completed}
                role="checkbox"
                className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center
          transition-all duration-200 cursor-pointer
          ${task.completed
                        ? "bg-peach-500 border-peach-500 text-white"
                        : "border-task-check bg-white hover:border-peach-400"
                    }`}
            >
                {task.completed && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path
                            d="M1 4L3.5 6.5L9 1"
                            stroke="white"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                )}
            </button>

            {/* Task text input */}
            <div className="flex-1 relative">
                {isEditing ? (
                    <input
                        ref={inputRef}
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onBlur={handleEditBlur}
                        onKeyDown={handleEditKeyDown}
                        className="task-input"
                        aria-label="Edit task"
                        maxLength={500}
                    />
                ) : (
                    <div
                        onClick={handleEditStart}
                        className={`task-input cursor-text min-h-[38px] flex items-center
              ${task.completed ? "line-through text-brown/40" : ""}
              ${!task.completed ? "hover:bg-peach-200/60" : ""}`}
                        tabIndex={task.completed ? -1 : 0}
                        onKeyDown={(e) => e.key === "Enter" && handleEditStart()}
                        role={task.completed ? "none" : "button"}
                        aria-label={task.completed ? undefined : `Edit: ${task.text}`}
                    >
                        {task.text}
                    </div>
                )}
            </div>

            {/* Delete button — visible on hover */}
            <button
                onClick={() => removeTask(task.id)}
                aria-label="Delete task"
                className="w-7 h-7 rounded-full flex items-center justify-center text-brown/30
          opacity-0 group-hover:opacity-100 transition-all duration-200
          hover:bg-pink-pastel hover:text-pink-deep cursor-pointer
          flex-shrink-0"
            >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                        d="M2 2L10 10M10 2L2 10"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                    />
                </svg>
            </button>
        </div>
    );
}
