// types/user.ts
import { FieldValue } from "firebase-admin/firestore";

export interface User {
    id: string;
    uid: string;
    username: string;
    dateOfBirth?: string | null;
    gender?: "MAN" | "FEMALE" | "SHEMALE" | null;
    country?: string | null;
    city?: string | null;
    relationship?: "SINGLE" | "MARRIED" | "OPEN" | null;
    sexualOrientation?: "HETERO" | "GAY" | "LESBIAN" | "BISEXUAL" | null;
    website?: string | null;
    education?: string | null;
    about?: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface UserInput {
    uid: string;
    username: string;
    dateOfBirth?: Date | null;
    gender?: "MAN" | "FEMALE" | "SHEMALE" | null;
    country?: string | null;
    city?: string | null;
    relationship?: "SINGLE" | "MARRIED" | "OPEN" | null;
    sexualOrientation?: "HETERO" | "GAY" | "LESBIAN" | "BISEXUAL" | null;
    website?: string | null;
    education?: string | null;
    about?: string | null;
}

export interface UserFirestoreData {
    uid: string;
    username: string;
    dateOfBirth?: Date | null;
    gender?: "MAN" | "FEMALE" | "SHEMALE" | null;
    country?: string | null;
    city?: string | null;
    relationship?: "SINGLE" | "MARRIED" | "OPEN" | null;
    sexualOrientation?: "HETERO" | "GAY" | "LESBIAN" | "BISEXUAL" | null;
    website?: string | null;
    education?: string | null;
    about?: string | null;
    createdAt: FieldValue;
    updatedAt: FieldValue;
}

export interface UserResponse {
    success: boolean;
    data?: User | User[];
    error?: string;
    message?: string;
}
