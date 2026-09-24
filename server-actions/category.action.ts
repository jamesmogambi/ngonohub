// server-actions/category.action.ts
"use server";

import { sql } from "@/lib/db";
import { revalidatePath, revalidateTag } from "next/cache";
import { unstable_cache } from "next/cache";
import { Category, CategoryResponse, CategoryInput } from "@/types/category";

function serializeCategory(row: any): Category {
    return {
        id: row.id,
        name: row.name,
        thumbnail: row.thumbnail,
        createdAt: row.createdAt ?? row.created_at,
        updatedAt: row.updatedAt ?? row.updated_at,
    };
}

export const getAllCategories = unstable_cache(
    async (): Promise<CategoryResponse> => {
        try {
            const rows = await sql`SELECT id, name, thumbnail, created_at AS "createdAt", updated_at AS "updatedAt" FROM categories ORDER BY created_at DESC`;
            const categories: Category[] = rows.map(serializeCategory);
            return { success: true, data: categories };
        } catch (error) {
            console.error("Error fetching categories from MySQL:", error);
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error",
            };
        }
    },
    ["all-categories"],
    { revalidate: 604800 },
);

export const getCategoryById = unstable_cache(
    async (id: string): Promise<CategoryResponse> => {
        try {
            const rows = await sql`
                SELECT id, name, thumbnail, created_at AS "createdAt", updated_at AS "updatedAt"
                FROM categories WHERE id = ${id}
            `;

            if (rows.length === 0) {
                return { success: false, error: "Category not found" };
            }

            const category = serializeCategory(rows[0]);
            return { success: true, data: category };
        } catch (error) {
            console.error("Error fetching category from MySQL:", error);
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error",
            };
        }
    },
    ["category-by-id"],
    { revalidate: 604800 },
);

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

        const duplicateNames = new Set<string>();
        const duplicateErrors: Array<{ index: number; name: string; error: string }> = [];

        for (const cat of validCategories) {
            const rows = await sql`SELECT id FROM categories WHERE name = ${cat.name} LIMIT 1`;
            if (rows.length > 0) {
                duplicateErrors.push({
                    index: validCategories.indexOf(cat),
                    name: cat.name,
                    error: "Category with this name already exists in MySQL",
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
                error: "All categories already exist in MySQL",
                errors: [...validationErrors, ...duplicateErrors],
            };
        }

        const createdCategories: Category[] = [];

        for (const cat of categoriesToCreate) {
            const id = crypto.randomUUID();
            const now = new Date().toISOString();

            await sql`
                INSERT INTO categories (id, name, thumbnail, created_at, updated_at)
                VALUES (${id}, ${cat.name}, ${cat.thumbnail || ""}, ${now}, ${now})
            `;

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
            message: `Successfully created ${createdCategories.length} categories in MySQL`,
            succeeded: createdCategories.length,
            failed: allErrors.length,
            errors: allErrors.length > 0 ? allErrors : undefined,
        };
    } catch (error) {
        console.error("Error creating categories in MySQL:", error);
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

        const existing = await sql`SELECT * FROM categories WHERE id = ${id} LIMIT 1`;

        if (existing.length === 0) {
            return { success: false, error: "Category not found in MySQL" };
        }

        if (name && name !== existing[0].name) {
            const nameCheck = await sql`SELECT id FROM categories WHERE name = ${name} LIMIT 1`;
            if (nameCheck.length > 0) {
                return {
                    success: false,
                    error: "Category with this name already exists in MySQL",
                };
            }
        }

        const updateParts: string[] = [];
        const values: any[] = [];
        let paramIdx = 1;

        if (name) {
            updateParts.push(`name = $${paramIdx}`);
            values.push(name);
            paramIdx++;
        }
        if (thumbnail !== null) {
            updateParts.push(`thumbnail = $${paramIdx}`);
            values.push(thumbnail);
            paramIdx++;
        }
        updateParts.push(`updated_at = NOW()`);

        if (updateParts.length > 0) {
            await sql.query(
                `UPDATE categories SET ${updateParts.join(", ")} WHERE id = $${paramIdx}`,
                values,
            );
        }

        const updated = await sql`SELECT * FROM categories WHERE id = ${id} LIMIT 1`;
        const category = serializeCategory(updated[0]);

        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");
        revalidatePath(`/categories/${id}`);

        return { success: true, data: category };
    } catch (error) {
        console.error("Error updating category in MySQL:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function deleteCategory(id: string): Promise<CategoryResponse> {
    try {
        const existing = await sql`SELECT id FROM categories WHERE id = ${id} LIMIT 1`;

        if (existing.length === 0) {
            return { success: false, error: "Category not found in MySQL" };
        }

        await sql`DELETE FROM categories WHERE id = ${id}`;

        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");

        return {
            success: true,
            message: "Category deleted successfully from MySQL",
        };
    } catch (error) {
        console.error("Error deleting category from MySQL:", error);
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

        for (const id of ids) {
            await sql`DELETE FROM categories WHERE id = ${id}`;
        }

        revalidateTag("all-categories");
        revalidateTag("category-by-id");
        revalidatePath("/categories");

        return {
            success: true,
            message: `Successfully deleted ${ids.length} categories from MySQL`,
            succeeded: ids.length,
            failed: 0,
        };
    } catch (error) {
        console.error("Error deleting categories from MySQL:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}
