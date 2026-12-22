// server-actions/category.action.ts
// Data fetching backed by MongoDB (replaces MySQL).
"use server";

import { getDatabase } from "@/lib/mongodb";
import { CATEGORY_COLLECTION } from "@/lib/schemas";
import { revalidatePath, revalidateTag } from "next/cache";
import { Category, CategoryResponse, CategoryInput } from "@/types/category";

function serializeCategory(doc: any): Category {
    return {
        id: doc._id,
        name: doc.name,
        thumbnail: doc.thumbnail,
        createdAt: doc.createdAt ?? doc.created_at,
        updatedAt: doc.updatedAt ?? doc.updated_at,
    };
}

export async function getAllCategories(): Promise<CategoryResponse> {
    try {
        const db = (await getDatabase()) as any;
        const docs = await db
            .collection(CATEGORY_COLLECTION)
            .find({})
            .sort({ createdAt: -1 })
            .toArray();
        const categories: Category[] = docs.map(serializeCategory);
        return { success: true, data: categories };
    } catch (error) {
        console.error("Error fetching categories from MongoDB:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function getCategoryById(id: string): Promise<CategoryResponse> {
    try {
        const db = (await getDatabase()) as any;
        const doc = await db
            .collection(CATEGORY_COLLECTION)
            .findOne({ _id: id });

        if (!doc) {
            return { success: false, error: "Category not found" };
        }

        const category = serializeCategory(doc);
        return { success: true, data: category };
    } catch (error) {
        console.error("Error fetching category from MongoDB:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function createCategories(
    categoriesInput: CategoryInput[],
): Promise<CategoryResponse> {
    try {
        if (!categoriesInput || categoriesInput.length === 0) {
            return { success: false, error: "No categories provided" };
        }

        const validCategories: CategoryInput[] = [];
        const validationErrors: Array<{ index: number; name: string; error: string }> = [];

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

        const db = (await getDatabase()) as any;
        const duplicateNames = new Set<string>();
        const duplicateErrors: Array<{ index: number; name: string; error: string }> = [];

        for (const cat of validCategories) {
            const existing = await db
                .collection(CATEGORY_COLLECTION)
                .findOne({ name: cat.name });
            if (existing) {
                duplicateErrors.push({
                    index: validCategories.indexOf(cat),
                    name: cat.name,
                    error: "Category with this name already exists in MongoDB",
                });
                duplicateNames.add(cat.name);
            }
        }

        const categoriesToCreate = validCategories.filter(
            (cat) => !duplicateNames.has(cat.name),
        );

        if (categoriesToCreate.length === 0) {
            return {
                success: false,
                error: "All categories already exist in MongoDB",
                errors: [...validationErrors, ...duplicateErrors],
                succeeded: 0,
                failed: [...validationErrors, ...duplicateErrors].length,
            };
        }

        const createdCategories: Category[] = [];
        const now = new Date().toISOString();

        for (const cat of categoriesToCreate) {
            const id = crypto.randomUUID();

            const doc = {
                _id: id,
                name: cat.name,
                thumbnail: cat.thumbnail || "",
                createdAt: now,
                updatedAt: now,
            };

            await db.collection(CATEGORY_COLLECTION).insertOne(doc);

            createdCategories.push({
                id,
                name: cat.name,
                thumbnail: cat.thumbnail || "",
                createdAt: now,
                updatedAt: now,
            });
        }

        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");
        revalidatePath("/api/categories");

        const allErrors = [...validationErrors, ...duplicateErrors];

        return {
            success: true,
            data: createdCategories,
            message: `Successfully created ${createdCategories.length} categories in MongoDB`,
            succeeded: createdCategories.length,
            failed: allErrors.length,
            errors: allErrors.length > 0 ? allErrors : undefined,
        };
    } catch (error) {
        console.error("Error creating categories in MongoDB:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function updateCategory(id: string, formData: FormData): Promise<CategoryResponse> {
    try {
        const name = formData.get("name") as string | null;
        const thumbnail = formData.get("thumbnail") as string | null;

        const db = (await getDatabase()) as any;
        const existing = await db
            .collection(CATEGORY_COLLECTION)
            .findOne({ _id: id });

        if (!existing) {
            return { success: false, error: "Category not found in MongoDB" };
        }

        if (name && name !== existing.name) {
            const nameCheck = await db
                .collection(CATEGORY_COLLECTION)
                .findOne({ name });
            if (nameCheck) {
                return {
                    success: false,
                    error: "Category with this name already exists in MongoDB",
                };
            }
        }

        const updateData: Record<string, any> = {};
        if (name) updateData.name = name;
        if (thumbnail !== null) updateData.thumbnail = thumbnail;
        updateData.updatedAt = new Date().toISOString();

        if (Object.keys(updateData).length > 0) {
            await db
                .collection(CATEGORY_COLLECTION)
                .updateOne({ _id: id }, { $set: updateData });
        }

        const updated = await db
            .collection(CATEGORY_COLLECTION)
            .findOne({ _id: id });
        const category = serializeCategory(updated);

        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");
        revalidatePath(`/categories/${id}`);

        return { success: true, data: category };
    } catch (error) {
        console.error("Error updating category in MongoDB:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function deleteCategory(id: string): Promise<CategoryResponse> {
    try {
        const db = (await getDatabase()) as any;
        const existing = await db
            .collection(CATEGORY_COLLECTION)
            .findOne({ _id: id });

        if (!existing) {
            return { success: false, error: "Category not found in MongoDB" };
        }

        await db.collection(CATEGORY_COLLECTION).deleteOne({ _id: id });

        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");

        return {
            success: true,
            message: "Category deleted successfully from MongoDB",
        };
    } catch (error) {
        console.error("Error deleting category from MongoDB:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function deleteCategories(ids: string[]): Promise<CategoryResponse> {
    try {
        if (!ids || ids.length === 0) {
            return { success: false, error: "No category IDs provided" };
        }

        const db = (await getDatabase()) as any;
        for (const id of ids) {
            await db.collection(CATEGORY_COLLECTION).deleteOne({ _id: id });
        }

        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");

        return {
            success: true,
            message: `Successfully deleted ${ids.length} categories from MongoDB`,
            succeeded: ids.length,
            failed: 0,
        };
    } catch (error) {
        console.error("Error deleting categories from MongoDB:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}
