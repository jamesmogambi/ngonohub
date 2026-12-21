// types/category.ts
export interface Category {
    id: string;
    name: string;
    thumbnail: string;
    createdAt: string;
    updatedAt: string;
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