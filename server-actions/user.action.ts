"use server";

import { usersCollection } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { revalidatePath } from "next/cache";
import { User, UserResponse, UserInput, UserFirestoreData } from "@/types/user";

// Helper function to serialize Firestore user data for client components
function serializeUser(doc: any): User {
    const data = doc.data();
    return {
        id: doc.id,
        uid: data.uid,
        username: data.username,
        dateOfBirth: data.dateOfBirth?.toDate?.()?.toISOString() || null,
        gender: data.gender || null,
        country: data.country || null,
        city: data.city || null,
        relationship: data.relationship || null,
        sexualOrientation: data.sexualOrientation || null,
        website: data.website || null,
        education: data.education || null,
        about: data.about || null,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    };
}

/**
 * Creates a new user in Firestore when they sign up successfully.
 * @param userInput The user data from sign up
 * @returns UserResponse
 */
export async function createUser(userInput: UserInput): Promise<UserResponse> {
    try {
        const { uid, username } = userInput;

        if (!uid || !username) {
            return { success: false, error: "Missing required fields: uid or username" };
        }

        // Check if user already exists
        const existingUserQuery = await usersCollection.where("uid", "==", uid).limit(1).get();

        if (!existingUserQuery.empty) {
            const existingUser = serializeUser(existingUserQuery.docs[0]);
            return {
                success: true,
                data: existingUser,
                message: "User already exists",
            };
        }

        // Prepare Firestore data
        const userData: UserFirestoreData = {
            uid,
            username,
            dateOfBirth: userInput.dateOfBirth || null,
            gender: userInput.gender || null,
            country: userInput.country || null,
            city: userInput.city || null,
            relationship: userInput.relationship || null,
            sexualOrientation: userInput.sexualOrientation || null,
            website: userInput.website || null,
            education: userInput.education || null,
            about: userInput.about || null,
            createdAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
        };

        // Create user document
        // We can use the clerk uid as the document ID if we want,
        // but the existing logic in MongoDB used auto-generated IDs and searched by uid.
        // To match the patterns in category.action.ts, we'll let Firestore generate the ID.
        const docRef = await usersCollection.add(userData);
        const newDoc = await docRef.get();
        const newUser = serializeUser(newDoc);

        revalidatePath("/members"); // Adjust path as needed for your application

        return {
            success: true,
            data: newUser,
            message: "User created successfully in Firestore",
        };
    } catch (error) {
        console.error("Error creating user in Firestore:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}
