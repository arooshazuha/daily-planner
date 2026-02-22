/**
 * Auth service: handles signup, login, and token generation.
 * Uses bcryptjs for password hashing and jsonwebtoken for JWT.
 */
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { createError } from "../middleware/errorHandler";
import type { SignupInput, LoginInput } from "../validators/auth.validator";

const prisma = new PrismaClient();

const SALT_ROUNDS = 12;

function signToken(userId: string, email: string): string {
    const secret = process.env.JWT_SECRET!;
    const expiresIn = process.env.JWT_EXPIRES_IN || "7d";
    return jwt.sign({ userId, email }, secret, { expiresIn } as jwt.SignOptions);
}

export async function signup(input: SignupInput) {
    // Check for existing email (friendly error, not exposing timing info)
    const existing = await prisma.user.findUnique({
        where: { email: input.email },
        select: { id: true },
    });

    if (existing) {
        throw createError("An account with this email already exists.", 409);
    }

    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

    const user = await prisma.user.create({
        data: { email: input.email, passwordHash },
        select: { id: true, email: true, createdAt: true },
    });

    const token = signToken(user.id, user.email);

    return { user, token };
}

export async function login(input: LoginInput) {
    const user = await prisma.user.findUnique({
        where: { email: input.email },
    });

    // Use constant-time comparison to prevent user enumeration
    const DUMMY_HASH = "$2a$12$dummyhashfortimingnormalization000000000000000000000000";
    const valid = user
        ? await bcrypt.compare(input.password, user.passwordHash)
        : await bcrypt.compare(input.password, DUMMY_HASH);

    if (!user || !valid) {
        throw createError("Invalid email or password.", 401);
    }

    const token = signToken(user.id, user.email);

    return {
        user: { id: user.id, email: user.email, createdAt: user.createdAt },
        token,
    };
}

export async function getMe(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, createdAt: true },
    });

    if (!user) throw createError("User not found.", 404);
    return user;
}
