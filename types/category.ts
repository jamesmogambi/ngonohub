// types/category.ts
export interface Category {
    id: string;
    name: string;
    thumbnail: string;
    createdAt: string; // Changed from Timestamp to string (ISO format)
    updatedAt: string; // Changed from Timestamp to string (ISO format)
}

export interface CategoryInput {
    name: string;
    thumbnail?: string;
}

export interface CategoryResponse {
    success: boolean;
    data?: Category | Category[];
    error?: string;
    message?: string;
    errors?: Array<{ index: number; name: string; error: string }>;
    succeeded?: number;
    failed?: number;
}

// This type is for internal Firestore use only
export interface CategoryFirestoreData {
    name: string;
    thumbnail: string;
    createdAt: FirebaseFirestore.FieldValue;
    updatedAt: FirebaseFirestore.FieldValue;
}
