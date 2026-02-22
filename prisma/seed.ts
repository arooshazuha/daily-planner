/**
 * Seed script - creates a demo user + sample planner entry.
 * Run with: npx prisma db seed  (from apps/api directory)
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    const email = "demo@planner.com";
    const password = "demo1234";

    // Check if demo user already exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        console.log("Demo user already exists, skipping seed.");
        return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
        data: {
            email,
            passwordHash,
        },
    });

    const today = new Date().toISOString().split("T")[0];

    const entry = await prisma.plannerEntry.create({
        data: {
            userId: user.id,
            date: today,
            goal: "Build something amazing today! 🚀",
            reminder: "Stay hydrated, take breaks every hour 💧",
            note: "This is a demo account. Sign up with your own email to get started!",
        },
    });

    await prisma.task.createMany({
        data: [
            { entryId: entry.id, userId: user.id, text: "Review project requirements", completed: true, orderIndex: 0 },
            { entryId: entry.id, userId: user.id, text: "Set up development environment", completed: true, orderIndex: 1 },
            { entryId: entry.id, userId: user.id, text: "Design database schema", completed: false, orderIndex: 2 },
            { entryId: entry.id, userId: user.id, text: "Build authentication system", completed: false, orderIndex: 3 },
            { entryId: entry.id, userId: user.id, text: "Create UI components", completed: false, orderIndex: 4 },
        ],
    });

    console.log(`✅ Seeded demo user: ${email} / ${password}`);
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
