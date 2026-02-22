import apiClient from "./client";

export interface Task {
    id: string;
    entryId: string;
    userId: string;
    text: string;
    completed: boolean;
    orderIndex: number;
    createdAt: string;
    updatedAt: string;
}

export interface PlannerEntry {
    id: string;
    userId: string;
    date: string;
    goal: string;
    reminder: string;
    note: string;
    createdAt: string;
    updatedAt: string;
    tasks: Task[];
}

export async function getPlanner(date: string) {
    const res = await apiClient.get<{ entry: PlannerEntry }>(`/planner/${date}`);
    return res.data.entry;
}

export async function updatePlanner(
    date: string,
    data: { goal?: string; reminder?: string; note?: string }
) {
    const res = await apiClient.put<{ entry: PlannerEntry }>(`/planner/${date}`, data);
    return res.data.entry;
}

export async function addTask(date: string, text: string, orderIndex?: number) {
    const res = await apiClient.post<{ task: Task }>(`/planner/${date}/tasks`, {
        text,
        orderIndex,
    });
    return res.data.task;
}

export async function updateTask(
    taskId: string,
    data: { text?: string; completed?: boolean; orderIndex?: number }
) {
    const res = await apiClient.patch<{ task: Task }>(`/tasks/${taskId}`, data);
    return res.data.task;
}

export async function deleteTask(taskId: string) {
    await apiClient.delete(`/tasks/${taskId}`);
}
