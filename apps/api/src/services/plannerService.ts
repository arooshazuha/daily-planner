/**
 * Planner service: get or create per-user daily entries.
 * Uses upsert to ensure a single entry per (userId, date).
 */
import { PrismaClient } from "@prisma/client";
import { createError } from "../middleware/errorHandler";
import type { UpdatePlannerInput } from "../validators/planner.validator";

const prisma = new PrismaClient();

/**
 * Get or create a planner entry for a given user + date.
 * Returns the entry with its tasks sorted by orderIndex.
 */
export async function getOrCreateEntry(userId: string, date: string) {
    // Try to find existing entry
    let entry = await prisma.plannerEntry.findUnique({
        where: { userId_date: { userId, date } },
        include: {
            tasks: { orderBy: { orderIndex: "asc" } },
        },
    });

    // Auto-create empty entry if first time visiting this date
    if (!entry) {
        entry = await prisma.plannerEntry.create({
            data: { userId, date },
            include: { tasks: { orderBy: { orderIndex: "asc" } } },
        });
    }

    return entry;
}

/**
 * Update goal, reminder, and/or note for an entry.
 * Upserts the entry (creates if missing).
 */
export async function updateEntry(
    userId: string,
    date: string,
    data: UpdatePlannerInput
) {
    // Ensure entry exists (needed for upsert to attach tasks properly)
    const entry = await prisma.plannerEntry.upsert({
        where: { userId_date: { userId, date } },
        update: {
            ...(data.goal !== undefined && { goal: data.goal }),
            ...(data.reminder !== undefined && { reminder: data.reminder }),
            ...(data.note !== undefined && { note: data.note }),
        },
        create: {
            userId,
            date,
            goal: data.goal ?? "",
            reminder: data.reminder ?? "",
            note: data.note ?? "",
        },
        include: { tasks: { orderBy: { orderIndex: "asc" } } },
    });

    return entry;
}

/**
 * Verify an entry belongs to the given user. Throws 403 if not.
 */
export async function verifyEntryOwner(entryId: string, userId: string) {
    const entry = await prisma.plannerEntry.findUnique({
        where: { id: entryId },
        select: { userId: true },
    });

    if (!entry) throw createError("Planner entry not found.", 404);
    if (entry.userId !== userId) throw createError("Forbidden.", 403);

    return entry;
}
