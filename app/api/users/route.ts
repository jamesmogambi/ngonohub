// app/api/users/route.ts
// EXAMPLE USERS API — demonstration only.
// This route has NO authentication and NO authorization.
// It is intended as a reference for MongoDB CRUD operations; secure it before production use.
import { NextRequest } from "next/server";
import { z } from "zod";
import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

const createUserSchema = z.object({
    username: z.string().min(3).max(32),
    email: z.string().email().optional().or(z.literal("")),
    displayName: z.string().min(1).max(64).optional(),
});

type User = {
    _id: ObjectId;
    username: string;
    email?: string;
    displayName?: string;
    createdAt: Date;
    updatedAt: Date;
};

function serializeUser(user: User) {
    return {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
}

export async function GET() {
    try {
        const db = await getDatabase();
        const users = await db
            .collection<User>("users")
            .find({}, { projection: { password: 0 } })
            .sort({ createdAt: -1 })
            .limit(20)
            .toArray();

        return Response.json(
            {
                users: users.map(serializeUser),
                limit: 20,
            },
            { status: 200 },
        );
    } catch {
        return Response.json({ error: "Failed to fetch users" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const parsed = createUserSchema.safeParse(body);
        if (!parsed.success) {
            return Response.json(
                { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
                { status: 400 },
            );
        }

        const { username, email, displayName } = parsed.data;
        const now = new Date();

        const db = await getDatabase();
        const doc: User = {
            _id: new ObjectId(),
            username,
            email: email || undefined,
            displayName: displayName || undefined,
            createdAt: now,
            updatedAt: now,
        };
        const result = await db.collection<User>("users").insertOne(doc);

        const user = await db
            .collection<User>("users")
            .findOne({ _id: result.insertedId });

        if (!user) {
            return Response.json({ error: "Failed to create user" }, { status: 500 });
        }

        return Response.json({ user: serializeUser(user) }, { status: 201 });
    } catch {
        return Response.json({ error: "Failed to create user" }, { status: 500 });
    }
}
