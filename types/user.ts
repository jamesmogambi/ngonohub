// types/user.ts
import {FieldValue} from "firebase-admin/firestore";

import {Video} from "@/types/video";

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
    watchLater?: string[];
    watchHistory?: string[];
    favorites?: string[];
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
    watchLater?: string[];
    watchHistory?: string[];
    favorites?: string[];
    createdAt: FieldValue;
    updatedAt: FieldValue;
}

export interface UserResponse {
    success: boolean;
    data?: User | User[] | Video | Video[];
    error?: string;
    message?: string;
}
