/**
 * PlannerContext — manages the selected date, planner entry, and tasks.
 *
 * Handles:
 * - Date selection (date input + day-of-week buttons)
 * - Loading planner data per date from the API
 * - Task CRUD with optimistic UI updates
 * - Autosaved text fields (goal/reminder/note) with debounce
 */
import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef,
} from "react";
import * as plannerApi from "../api/planner.api";
import type { PlannerEntry, Task } from "../api/planner.api";

function todayISO(): string {
    return new Date().toISOString().split("T")[0];
}

interface PlannerContextValue {
    // Date control
    selectedDate: string;
    setSelectedDate: (date: string) => void;

    // Entry state
    entry: PlannerEntry | null;
    isLoadingEntry: boolean;

    // Text field state (controlled for autosave)
    goal: string;
    reminder: string;
    note: string;
    setGoal: (v: string) => void;
    setReminder: (v: string) => void;
    setNote: (v: string) => void;

    // Task state
    tasks: Task[];
    addTask: (text: string) => Promise<void>;
    toggleTask: (taskId: string) => Promise<void>;
    editTask: (taskId: string, text: string) => Promise<void>;
    removeTask: (taskId: string) => Promise<void>;

    // Save status
    saveError: string | null;
    clearSaveError: () => void;
}

const PlannerContext = createContext<PlannerContextValue | null>(null);

const DEBOUNCE_MS = 600;

export function PlannerProvider({ children }: { children: React.ReactNode }) {
    const [selectedDate, setSelectedDateRaw] = useState<string>(todayISO());
    const [entry, setEntry] = useState<PlannerEntry | null>(null);
    const [isLoadingEntry, setIsLoadingEntry] = useState(false);

    // Controlled text fields (for instant UI + debounced save)
    const [goal, setGoalRaw] = useState("");
    const [reminder, setReminderRaw] = useState("");
    const [note, setNoteRaw] = useState("");

    const [tasks, setTasks] = useState<Task[]>([]);
    const [saveError, setSaveError] = useState<string | null>(null);

    // Debounce timers
    const goalTimer = useRef<ReturnType<typeof setTimeout>>();
    const reminderTimer = useRef<ReturnType<typeof setTimeout>>();
    const noteTimer = useRef<ReturnType<typeof setTimeout>>();

    // ── Load entry when date changes ─────────────────────────────────────────
    useEffect(() => {
        let cancelled = false;
        setIsLoadingEntry(true);
        setEntry(null);
        setTasks([]);
        setGoalRaw("");
        setReminderRaw("");
        setNoteRaw("");

        plannerApi
            .getPlanner(selectedDate)
            .then((e) => {
                if (cancelled) return;
                setEntry(e);
                setGoalRaw(e.goal);
                setReminderRaw(e.reminder);
                setNoteRaw(e.note);
                setTasks(e.tasks);
            })
            .catch(() => {
                if (!cancelled) setSaveError("Failed to load planner. Please refresh.");
            })
            .finally(() => {
                if (!cancelled) setIsLoadingEntry(false);
            });

        return () => {
            cancelled = true;
        };
    }, [selectedDate]);

    // ── Debounced text savers ─────────────────────────────────────────────────
    const saveText = useCallback(
        (field: "goal" | "reminder" | "note", value: string) => {
            plannerApi.updatePlanner(selectedDate, { [field]: value }).catch(() => {
                setSaveError("Autosave failed. Your changes may not be saved.");
            });
        },
        [selectedDate]
    );

    const setGoal = useCallback(
        (v: string) => {
            setGoalRaw(v);
            clearTimeout(goalTimer.current);
            goalTimer.current = setTimeout(() => saveText("goal", v), DEBOUNCE_MS);
        },
        [saveText]
    );

    const setReminder = useCallback(
        (v: string) => {
            setReminderRaw(v);
            clearTimeout(reminderTimer.current);
            reminderTimer.current = setTimeout(() => saveText("reminder", v), DEBOUNCE_MS);
        },
        [saveText]
    );

    const setNote = useCallback(
        (v: string) => {
            setNoteRaw(v);
            clearTimeout(noteTimer.current);
            noteTimer.current = setTimeout(() => saveText("note", v), DEBOUNCE_MS);
        },
        [saveText]
    );

    // ── Task mutations ────────────────────────────────────────────────────────
    const addTask = useCallback(
        async (text: string) => {
            try {
                const task = await plannerApi.addTask(selectedDate, text, tasks.length);
                setTasks((prev) => [...prev, task]);
            } catch {
                setSaveError("Failed to add task. Please try again.");
                throw new Error("Add task failed");
            }
        },
        [selectedDate, tasks.length]
    );

    const toggleTask = useCallback(async (taskId: string) => {
        // Optimistic update
        setTasks((prev) =>
            prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
        );
        try {
            const updated = await plannerApi.updateTask(taskId, {
                completed: !tasks.find((t) => t.id === taskId)?.completed,
            });
            setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
        } catch {
            // Revert optimistic update
            setTasks((prev) =>
                prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
            );
            setSaveError("Failed to update task.");
        }
    }, [tasks]);

    const editTask = useCallback(async (taskId: string, text: string) => {
        if (!text.trim()) return;
        try {
            const updated = await plannerApi.updateTask(taskId, { text });
            setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
        } catch {
            setSaveError("Failed to update task.");
        }
    }, []);

    const removeTask = useCallback(async (taskId: string) => {
        // Optimistic removal
        setTasks((prev) => prev.filter((t) => t.id !== taskId));
        try {
            await plannerApi.deleteTask(taskId);
        } catch {
            setSaveError("Failed to delete task.");
        }
    }, []);

    // ── Date setter with validation ───────────────────────────────────────────
    const setSelectedDate = useCallback((date: string) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(Date.parse(date))) return;
        setSelectedDateRaw(date);
    }, []);

    const clearSaveError = useCallback(() => setSaveError(null), []);

    return (
        <PlannerContext.Provider
            value={{
                selectedDate,
                setSelectedDate,
                entry,
                isLoadingEntry,
                goal,
                reminder,
                note,
                setGoal,
                setReminder,
                setNote,
                tasks,
                addTask,
                toggleTask,
                editTask,
                removeTask,
                saveError,
                clearSaveError,
            }}
        >
            {children}
        </PlannerContext.Provider>
    );
}

export function usePlanner(): PlannerContextValue {
    const ctx = useContext(PlannerContext);
    if (!ctx) throw new Error("usePlanner must be used inside <PlannerProvider>");
    return ctx;
}
