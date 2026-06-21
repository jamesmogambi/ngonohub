// actions/categoryActions.ts
"use server";

import { categoriesCollection } from "@/lib/firebase-admin";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { revalidatePath, revalidateTag } from "next/cache";
import { unstable_cache } from "next/cache";
import { Category, CategoryResponse, CategoryInput, CategoryFirestoreData } from "@/types/category";

// Helper function to serialize Firestore data for client components
function serializeCategory(doc: any): Category {
    const data = doc.data();
    return {
        id: doc.id,
        name: data.name,
        thumbnail: data.thumbnail,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    };
}

function serializeCategoryFromData(id: string, data: any): Category {
    return {
        id,
        name: data.name,
        thumbnail: data.thumbnail,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    };
}

// ==========================================
// READ OPERATIONS - Cached for 7 days
// ==========================================

// Get all categories from Firestore
export const getAllCategories = unstable_cache(
    async (): Promise<CategoryResponse> => {
        try {
            const snapshot = await categoriesCollection.get();
            const categories: Category[] = [];

            snapshot.forEach((doc) => {
                categories.push(serializeCategory(doc));
            });

            return { success: true, data: categories };
        } catch (error) {
            console.error("Error fetching categories from Firestore:", error);
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error",
            };
        }
    },
    ["all-categories"],
    { revalidate: 604800 }, // 7 days
);

// Get single category by ID from Firestore
export const getCategoryById = unstable_cache(
    async (id: string): Promise<CategoryResponse> => {
        try {
            const docRef = categoriesCollection.doc(id);
            const doc = await docRef.get();

            if (!doc.exists) {
                return { success: false, error: "Category not found" };
            }

            const category = serializeCategory(doc);

            return { success: true, data: category };
        } catch (error) {
            console.error("Error fetching category from Firestore:", error);
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error",
            };
        }
    },
    ["category-by-id"],
    { revalidate: 604800 }, // 7 days
);

// ==========================================
// WRITE OPERATIONS - Never cached
// ==========================================

// Create multiple categories in Firestore
export async function createCategories(
    categoriesInput: CategoryInput[],
): Promise<CategoryResponse> {
    try {
        if (!categoriesInput || categoriesInput.length === 0) {
            return { success: false, error: "No categories provided" };
        }

        // Validate inputs
        const validCategories: CategoryInput[] = [];
        const validationErrors: Array<{
            index: number;
            name: string;
            error: string;
        }> = [];

        categoriesInput.forEach((cat, index) => {
            if (!cat.name || cat.name.trim() === "") {
                validationErrors.push({
                    index,
                    name: cat.name || "unnamed",
                    error: "Category name is required",
                });
            } else {
                validCategories.push({
                    ...cat,
                    name: cat.name.trim(),
                    thumbnail: cat.thumbnail?.trim() || "",
                });
            }
        });

        if (validCategories.length === 0) {
            return {
                success: false,
                error: "No valid categories to create",
                errors: validationErrors,
            };
        }

        // Check for existing categories in Firestore
        const existingNames = new Set<string>();
        const duplicateErrors: Array<{
            index: number;
            name: string;
            error: string;
        }> = [];

        for (const cat of validCategories) {
            const existingQuery = await categoriesCollection
                .where("name", "==", cat.name)
                .limit(1)
                .get();

            if (!existingQuery.empty) {
                duplicateErrors.push({
                    index: validCategories.indexOf(cat),
                    name: cat.name,
                    error: "Category with this name already exists in Firestore",
                });
            }
        }

        // Filter out duplicates
        const categoriesToCreate = validCategories.filter(
            (cat) => !duplicateErrors.some((err) => err.name === cat.name),
        );

        if (categoriesToCreate.length === 0) {
            return {
                success: false,
                error: "All categories already exist in Firestore",
                errors: [...validationErrors, ...duplicateErrors],
            };
        }

        // Use Firestore batch write to create multiple categories
        const batch = categoriesCollection.firestore.batch();
        const createdCategories: Category[] = [];
        const now = new Date(); // Use regular Date for serialization

        for (const cat of categoriesToCreate) {
            const docRef = categoriesCollection.doc();
            const categoryData = {
                name: cat.name,
                thumbnail: cat.thumbnail || "",
                createdAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp(),
            };

            batch.set(docRef, categoryData);

            // Store serialized category for response (using ISO strings)
            createdCategories.push({
                id: docRef.id,
                name: cat.name,
                thumbnail: cat.thumbnail || "",
                createdAt: now.toISOString(),
                updatedAt: now.toISOString(),
            });
        }

        await batch.commit();

        // Invalidate category caches after creation
        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");
        revalidatePath("/api/categories");

        const allErrors = [...validationErrors, ...duplicateErrors];

        return {
            success: true,
            data: createdCategories,
            message: `Successfully created ${createdCategories.length} categories in Firestore`,
            succeeded: createdCategories.length,
            failed: allErrors.length,
            errors: allErrors.length > 0 ? allErrors : undefined,
        };
    } catch (error) {
        console.error("Error creating categories in Firestore:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

// Update a category in Firestore
export async function updateCategory(id: string, formData: FormData): Promise<CategoryResponse> {
    try {
        const name = formData.get("name") as string | null;
        const thumbnail = formData.get("thumbnail") as string | null;

        const docRef = categoriesCollection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return { success: false, error: "Category not found in Firestore" };
        }

        const currentData: any = doc.data();

        // If updating name, check for uniqueness in Firestore
        if (name && name !== currentData.name) {
            const existingCategory = await categoriesCollection
                .where("name", "==", name)
                .limit(1)
                .get();

            if (!existingCategory.empty) {
                return {
                    success: false,
                    error: "Category with this name already exists in Firestore",
                };
            }
        }

        const updateData: Partial<CategoryFirestoreData> = {
            updatedAt: FieldValue.serverTimestamp(),
        };

        if (name) updateData.name = name;
        if (thumbnail) updateData.thumbnail = thumbnail;

        await docRef.update(updateData);

        const updatedDoc = await docRef.get();
        const updatedData = updatedDoc.data()!;

        // Serialize the updated category
        const category = serializeCategoryFromData(updatedDoc.id, updatedData);

        // Invalidate category caches after update
        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");
        revalidatePath(`/categories/${id}`);

        return { success: true, data: category };
    } catch (error) {
        console.error("Error updating category in Firestore:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

// Delete a category from Firestore
export async function deleteCategory(id: string): Promise<CategoryResponse> {
    try {
        const docRef = categoriesCollection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return { success: false, error: "Category not found in Firestore" };
        }

        await docRef.delete();

        // Invalidate category caches after deletion
        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");

        return {
            success: true,
            message: "Category deleted successfully from Firestore",
        };
    } catch (error) {
        console.error("Error deleting category from Firestore:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

// Delete multiple categories from Firestore
export async function deleteCategories(ids: string[]): Promise<CategoryResponse> {
    try {
        if (!ids || ids.length === 0) {
            return { success: false, error: "No category IDs provided" };
        }

        const batch = categoriesCollection.firestore.batch();

        for (const id of ids) {
            const docRef = categoriesCollection.doc(id);
            batch.delete(docRef);
        }

        await batch.commit();

        // Invalidate category caches after bulk deletion
        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");

        return {
            success: true,
            message: `Successfully deleted ${ids.length} categories from Firestore`,
            succeeded: ids.length,
            failed: 0,
        };
    } catch (error) {
        console.error("Error deleting categories from Firestore:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}
