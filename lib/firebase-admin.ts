// lib/firebase-admin.ts
import {initializeApp, getApps, cert, App} from "firebase-admin/app";
import {CollectionReference, getFirestore, Firestore} from "firebase-admin/firestore";
import {CategoryFirestoreData} from "@/types/category";
import {UserFirestoreData} from "@/types/user";
import {SupportTicket} from "@/types/support";
import {getStorage, Storage} from "firebase-admin/storage";

let app: App;
let adminDb: Firestore;
let storage: Storage;
let bucket: any;
let categoriesCollection: CollectionReference<CategoryFirestoreData>;
let usersCollection: CollectionReference<UserFirestoreData>;

// Validate required environment variables
const requiredEnvVars = [
    "ADMIN_PROJECT_ID",
    "ADMIN_CLIENT_EMAIL",
    "ADMIN_PRIVATE_KEY",
    "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
];

for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
        throw new Error(`Missing required environment variable: ${envVar}`);
    }
}

// Initialize Firebase Admin if it hasn't been initialized yet
if (!getApps().length) {
    try {
        const privateKey = process.env.ADMIN_PRIVATE_KEY
            ? process.env.ADMIN_PRIVATE_KEY.replace(/\\n/g, "\n").replace(/"/g, "")
            : undefined;

        if (!privateKey) {
            console.error("❌ ADMIN_PRIVATE_KEY is missing!");
        }

        app = initializeApp({
            credential: cert({
                projectId: process.env.ADMIN_PROJECT_ID,
                clientEmail: process.env.ADMIN_CLIENT_EMAIL,
                privateKey: privateKey,
            }),
            // Make sure this is set correctly
            storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        });
        console.log("✅ Firebase Admin initialized successfully");
    } catch (error) {
        console.error("❌ Error initializing Firebase Admin:", error);
        throw error;
    }
} else {
    app = getApps()[0];
    console.log("✅ Using existing Firebase Admin instance");
}

// Initialize Firestore
adminDb = getFirestore(app);

// Initialize Storage - FIX: Pass bucket name explicitly
storage = getStorage(app);
// Explicitly pass the bucket name to the bucket() method
const bucketName = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
if (!bucketName) {
    throw new Error("Storage bucket name is not defined in environment variables");
}
bucket = storage.bucket(bucketName);

// Initialize Categories Collection Reference
categoriesCollection = adminDb.collection(
    "categories",
) as CollectionReference<CategoryFirestoreData>;

// Initialize Users Collection Reference
usersCollection = adminDb.collection("users") as CollectionReference<UserFirestoreData>;

// Initialize Support Tickets Collection Reference
const supportTicketsCollection = adminDb.collection("support_tickets") as CollectionReference<SupportTicket>;

export {app, adminDb, categoriesCollection, usersCollection, supportTicketsCollection, storage, bucket};
