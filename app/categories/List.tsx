"use client";
import EmptyList from "@/components/EmptyList";
import React, { useEffect } from "react";
import CategoryItem from "./CategoryItem";
import { filterCategories, useCategoryStore } from "@/lib/stores/categoryStore";
import { Category } from "@/types/category";

interface Prop {
    categories: Category[];
}

const List = ({ categories }: Prop) => {
    const { setCategories } = useCategoryStore();
    const stored = useCategoryStore((s) => s.categories);
    const searchTerm = useCategoryStore((s) => s.searchTerm);

    // Hydrate the store once from server-fetched categories.
    useEffect(() => {
        setCategories(categories);
    }, [categories, setCategories]);

    // Pull from the store; fall back to the server prop on first render
    // so there's no flash of an empty list.
    const source = stored.length > 0 ? stored : categories;
    const visible = filterCategories(source, searchTerm);

    if (!visible.length) return <EmptyList />;
    return (
        <div className="grid grid-cols-1 py-8 gap-y-7 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
            {visible.map((category, o) => (
                <CategoryItem key={category.id + o} category={category} />
            ))}
        </div>
    );
};

export default List;
