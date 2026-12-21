import { create } from "zustand";
import { Category } from "@/types/category";

interface CategoryState {
    categories: Category[];
    searchTerm: string;
    setCategories: (categories: Category[]) => void;
    setSearchTerm: (term: string) => void;
}

export const useCategoryStore = create<CategoryState>((set) => ({
    categories: [],
    searchTerm: "",
    setCategories: (categories) => set({ categories }),
    setSearchTerm: (term) => set({ searchTerm: term }),
}));

export const filterCategories = (categories: Category[], term: string): Category[] => {
    if (!term.trim()) return categories;
    const t = term.toLowerCase();
    return categories.filter((c) => c.name.toLowerCase().includes(t));
};

export const useFilteredCategories = (): Category[] => {
    const { categories, searchTerm } = useCategoryStore();
    return filterCategories(categories, searchTerm);
};
